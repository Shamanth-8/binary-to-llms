"""Train, evaluate and save a churn model, and log the run.
Run:  python train.py                 (logistic regression)
      python train.py --model forest  (random forest)
"""
import argparse
import json
import time
from pathlib import Path

import joblib
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (classification_report, confusion_matrix, f1_score,
                             roc_auc_score)
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

HERE = Path(__file__).parent
NUMERIC = ["tenure_months", "monthly_charge", "support_tickets_90d", "avg_daily_data_gb", "autopay"]
CATEGORICAL = ["plan", "contract", "payment_method"]

parser = argparse.ArgumentParser()
parser.add_argument("--model", choices=["logreg", "forest"], default="logreg")
args = parser.parse_args()

df = pd.read_csv(HERE / "data" / "churn.csv")
X, y = df[NUMERIC + CATEGORICAL], df["churned"]   # customer_id is an ID, not a feature

# 1. Split FIRST, so the test set never influences any choice we make
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)

# 2. Preprocessing lives inside the pipeline, so it is learned from training data only
preprocess = ColumnTransformer([
    ("num", Pipeline([("impute", SimpleImputer(strategy="median")),
                      ("scale", StandardScaler())]), NUMERIC),
    ("cat", Pipeline([("impute", SimpleImputer(strategy="most_frequent")),
                      ("onehot", OneHotEncoder(handle_unknown="ignore"))]), CATEGORICAL),
])
models = {
    "logreg": LogisticRegression(max_iter=1000, class_weight="balanced"),
    "forest": RandomForestClassifier(n_estimators=300, min_samples_leaf=5,
                                     class_weight="balanced", random_state=42),
}
pipe = Pipeline([("prep", preprocess), ("model", models[args.model])])

# 3. A baseline tells you whether the model learned anything at all
base = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)
print(f"Baseline accuracy (always predict the majority class): {base.score(X_test, y_test):.3f}")

# 4. Cross-validation on the training set to compare options fairly
cv_auc = cross_val_score(pipe, X_train, y_train, cv=5, scoring="roc_auc")
print(f"5-fold CV ROC AUC: {cv_auc.mean():.3f} ± {cv_auc.std():.3f}")

# 5. Fit on all training data, then touch the test set exactly once
pipe.fit(X_train, y_train)
proba = pipe.predict_proba(X_test)[:, 1]
pred = (proba >= 0.5).astype(int)
print(classification_report(y_test, pred, target_names=["stayed", "churned"]))
print("Confusion matrix [[TN FP] [FN TP]]:\n", confusion_matrix(y_test, pred))

metrics = {"model": args.model, "cv_auc": round(float(cv_auc.mean()), 4),
           "test_auc": round(float(roc_auc_score(y_test, proba)), 4),
           "test_f1_churn": round(float(f1_score(y_test, pred)), 4)}
print(metrics)

# 6. Save the WHOLE pipeline (preprocessing + model) so serving uses identical steps
(HERE / "models").mkdir(exist_ok=True)
joblib.dump({"pipeline": pipe, "features": NUMERIC + CATEGORICAL, "metrics": metrics},
            HERE / "models" / "churn_model.joblib")

# 7. Tiny experiment log: one line per run (MLflow does this properly, see the track)
log = HERE / "models" / "runs.csv"
row = pd.DataFrame([{"time": time.strftime("%Y-%m-%d %H:%M"), **metrics}])
row.to_csv(log, mode="a", header=not log.exists(), index=False)
(HERE / "models" / "metrics.json").write_text(json.dumps(metrics, indent=2))
print("Saved models/churn_model.joblib and logged the run to models/runs.csv")
