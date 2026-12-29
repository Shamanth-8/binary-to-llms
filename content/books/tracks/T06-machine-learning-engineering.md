# Track T6: Machine learning engineering

**For:** students who can train a model in a notebook and want to ship one that other software can use; aiming at data scientist, ML engineer or MLOps roles · **Before this:** [Lesson 14](../main-path/14-classic-ai-and-machine-learning.md), [Lesson 15](../main-path/15-deep-learning.md), [Lesson 13](../main-path/13-how-modern-software-is-built.md), and ideally [Track 5](T05-data-analysis-and-bi.md) · **Time:** 6 to 8 weeks at a few hours a day

## What you'll be able to build

- An end-to-end churn model with an honest train/test split and a scikit-learn pipeline
- An evaluation that goes beyond accuracy: baseline, cross-validation, ROC AUC, precision and recall
- A saved model file that serving code loads without retraining
- A web API that returns predictions, with input validation and tests
- A simple experiment log, and the path to MLflow and Docker

All the code is in [`code/tracks/T06-ml/`](../../../code/tracks/T06-ml/). The data is synthetic: 800 customers of a made-up mobile-plan company, with a churn pattern baked in on purpose.

---

## 1. How this field got here

[Lesson 14](../main-path/14-classic-ai-and-machine-learning.md) told the research story. This is the engineering story: how "a model in a paper" became "a model in production".

| Year | Milestone | Why it mattered |
|---|---|---|
| 1990s to 2000s | Statistical ML (SVMs, decision trees, random forests in 2001) powers spam filters, credit scoring, recommendations | ML became a business tool, mostly inside big companies |
| 2006 to 2009 | The **Netflix Prize**: $1 million for beating Netflix's recommender by 10% | Showed the world that ensembles and careful evaluation win; the winning blend was too complex to deploy fully |
| 2007 | **scikit-learn** starts as a Google Summer of Code project (first public release 2010) | One consistent `fit` / `predict` API for dozens of algorithms |
| 2010 | **Kaggle** launches | Competitions taught a generation about validation and leakage |
| 2013 to 2014 | **Docker** (2013) and **Kubernetes** (2014) | Package code and its dependencies once, run it anywhere |
| 2014 | **XGBoost** | Gradient-boosted trees that still win on tabular data |
| 2015 to 2016 | **TensorFlow** (2015) and **PyTorch** (2016) | Deep learning frameworks for everyone ([Lesson 15](../main-path/15-deep-learning.md)) |
| 2015 | Google's paper **"Hidden Technical Debt in Machine Learning Systems"** | Pointed out that the model is a small box in a big system of data pipelines, config and monitoring |
| 2017 | Uber describes **Michelangelo**, its internal ML platform | Companies start building "ML platforms" for training, serving and monitoring |
| 2017 to 2018 | **Kubeflow** (Google, announced late 2017), **MLflow** (Databricks, 2018), **FastAPI** (2018) | Open tools for experiment tracking, pipelines and serving |
| late 2010s | **MLOps** becomes a job and a discipline | DevOps ideas (automation, testing, monitoring) applied to models |

The lesson the industry learned the hard way: **most ML projects fail not because of the algorithm but because of everything around it.** Data that leaks the answer into training, a model nobody can reproduce, features computed differently in training and in production, and no monitoring when the world changes. ML engineering is the discipline of avoiding those failures.

## 2. How AI changed it

Large language models changed this field in three ways.

1. **Copilots write the boilerplate.** Pipelines, FastAPI endpoints, Dockerfiles and test files are now drafted in seconds by coding assistants ([Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md)). The scarce skill moved from typing code to knowing whether the code is right.
2. **"Train or call?" is a new first question.** For text tasks like classifying support tickets, you might skip training and prompt an LLM, or use embeddings ([Lesson 19](../main-path/19-rag-embeddings-and-vector-databases.md)) as features for a small classifier. For tabular data like churn, fraud or demand, classic ML (gradient-boosted trees, logistic regression) is still usually cheaper, faster, easier to explain and more accurate.
3. **LLMs became features inside ML systems.** An LLM may extract fields from documents that then feed a scikit-learn model, or label training data that humans then spot-check.

What still needs a human:

- **Framing:** what exactly are we predicting, for whom, and what will someone do with the prediction? A churn score is useless if nobody calls the at-risk customers.
- **Leakage hunting:** a feature like "days since cancellation request" predicts churn perfectly because it *is* churn. AI assistants rarely catch this.
- **Choosing the metric and threshold:** missing a churner and wrongly flagging a loyal customer have different costs. That's a business decision.
- **Monitoring and responsibility:** noticing when the model drifts, and checking whether it treats groups of people unfairly.

## 3. The stack today

| Job | Common tools | Pick first |
|---|---|---|
| Data handling | pandas, Polars, SQL | **pandas** and SQL |
| Classic ML (tabular) | scikit-learn, XGBoost, LightGBM, CatBoost | **scikit-learn**, then **XGBoost** or LightGBM |
| Deep learning | PyTorch, TensorFlow/Keras, JAX | **PyTorch** (most research and most new jobs) |
| Experiment tracking | MLflow, Weights & Biases | **MLflow** (open source, runs locally) |
| Serving | FastAPI, BentoML, cloud endpoints | **FastAPI** |
| Packaging | Docker | **Docker** |
| Pipelines and scheduling | Airflow, Prefect, Kubeflow | Learn later; cron and a script first |
| Cloud ML platforms | AWS SageMaker, Google Vertex AI, Azure ML | Learn one when a job needs it |
| Monitoring | Evidently, custom dashboards | Log predictions first; tools later |

My direct recommendation for a fresher: **scikit-learn + XGBoost, FastAPI, MLflow and Docker, on top of solid pandas and SQL.** Add PyTorch next. That set lets you show a model that is trained properly, tracked, served and packaged, which is exactly what most "ML engineer" interviews probe.

## 4. Roadmap

**Stage 1: ML fundamentals (week 1 to 2)**
- Supervised learning: regression vs classification; train, validation and test sets
- Overfitting, bias and variance, regularisation, cross-validation
- Metrics: accuracy and why it misleads, precision, recall, F1, ROC AUC, confusion matrix, MAE/RMSE for regression

**Stage 2: doing it properly (week 2 to 4)**
- scikit-learn `Pipeline` and `ColumnTransformer`; imputation, scaling, one-hot encoding
- Data leakage and how pipelines prevent it
- Tree models: random forest, gradient boosting (XGBoost/LightGBM), feature importance
- **Project 1 below**

**Stage 3: shipping (week 4 to 6)**
- Saving models (joblib), versioning them, reproducible environments (`requirements.txt`, fixed random seeds)
- FastAPI, Pydantic validation, tests with pytest
- Docker basics; deploying to a free tier (Render, Hugging Face Spaces, a cloud VM)
- **Project 2 below**

**Stage 4: MLOps and beyond (week 6 to 8)**
- Experiment tracking with MLflow; model registry idea
- Monitoring: data drift, prediction drift, retraining triggers
- Deep learning with PyTorch on images or text; fine-tuning a small pretrained model
- When to use an LLM or embeddings instead of training ([Track 7](T07-ai-engineering-llm-apps-and-agents.md))

---

## 5. Build along (1): an end-to-end churn model

Set up once:

```bash
cd code/tracks/T06-ml
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python make_data.py        # writes data/churn.csv (synthetic, 800 rows; a copy is included)
```

The data has one row per customer: tenure, plan, contract type, payment method, autopay, support tickets in the last 90 days, data usage, monthly charge, and whether they churned. A few values are blank on purpose.

The training script, step by step. Read the numbered comments; each one is a habit interviewers look for.

```python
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
```

```bash
python train.py
python train.py --model forest
```

What you should see (numbers from a test run on this synthetic data):

```
Baseline accuracy (always predict the majority class): 0.569
5-fold CV ROC AUC: 0.784 ± 0.037
...
{'model': 'logreg', 'cv_auc': 0.7838, 'test_auc': 0.7875, 'test_f1_churn': 0.6667}
```

How to read it:

- **Baseline 0.57** means a "model" that always says "stays" is right 57% of the time. Any accuracy claim must beat that.
- **ROC AUC about 0.79** means that if you pick one churner and one non-churner at random, the model ranks the churner higher about 79% of the time.
- **Logistic regression beat the random forest here** (0.78 vs 0.75 in cross-validation). That's common when the true pattern is simple, and a good reminder to always try a simple model first.
- **The confusion matrix** shows the trade-off: with `class_weight="balanced"` the model catches more churners (recall 0.72) at the cost of more false alarms. Moving the 0.5 threshold changes that balance; pick it with the business, based on what a missed churner costs versus a wasted retention call.

Why the pipeline matters: if you scaled or imputed the *whole* dataset before splitting, the test set's statistics would leak into training and your scores would look better than reality. Inside a `Pipeline`, every step is fitted on training folds only, and the saved file carries the exact same preprocessing to production.

### Experiment tracking

`train.py` appends one line per run to `models/runs.csv`. That's the idea of experiment tracking in its simplest form: never lose track of which settings produced which score. The real tool is **MLflow**:

```python
# pip install mlflow   (then run `mlflow ui` and open http://127.0.0.1:5000)
# MLflow's API evolves; check the current MLflow docs if a call has changed.
import mlflow

mlflow.set_experiment("churn")
with mlflow.start_run():
    mlflow.log_param("model", args.model)
    mlflow.log_metrics({k: v for k, v in metrics.items() if k != "model"})
    mlflow.log_artifact("models/churn_model.joblib")
```

Add those lines at the end of `train.py`, run both models, and compare them side by side in the MLflow UI.

## 6. Build along (2): serve the model with FastAPI

A model is only useful when other software can ask it questions. FastAPI turns a Python function into a web API, and Pydantic rejects bad input before it reaches the model.

```python
"""Serve the saved churn model as a web API with FastAPI.
Run:  uvicorn serve:app --reload      then open http://127.0.0.1:8000/docs
"""
from pathlib import Path
from typing import Literal, Optional

import joblib
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel, Field

bundle = joblib.load(Path(__file__).parent / "models" / "churn_model.joblib")
pipe, FEATURES = bundle["pipeline"], bundle["features"]

app = FastAPI(title="Churn model (synthetic data demo)")


class Customer(BaseModel):
    # Validation: FastAPI rejects bad input with a clear 422 error before it reaches the model
    tenure_months: int = Field(ge=0, le=600)
    monthly_charge: float = Field(gt=0)
    support_tickets_90d: int = Field(ge=0)
    avg_daily_data_gb: Optional[float] = None      # missing is allowed; the pipeline imputes it
    autopay: Literal[0, 1]
    plan: Literal["Basic", "Standard", "Premium"]
    contract: Literal["Monthly", "Annual"]
    payment_method: Optional[str] = None


@app.get("/health")
def health():
    return {"status": "ok", "model_metrics": bundle["metrics"]}


@app.post("/predict")
def predict(c: Customer):
    row = pd.DataFrame([c.model_dump()])[FEATURES]
    p = float(pipe.predict_proba(row)[0, 1])
    return {"churn_probability": round(p, 3), "will_churn": p >= 0.5}
```

```bash
uvicorn serve:app --reload
# open http://127.0.0.1:8000/docs for an interactive page, or:
curl -X POST http://127.0.0.1:8000/predict -H "Content-Type: application/json" \
  -d '{"tenure_months":3,"monthly_charge":420,"support_tickets_90d":3,"autopay":0,"plan":"Standard","contract":"Monthly"}'
# -> {"churn_probability":0.877,"will_churn":true}
```

Tests make sure the API keeps working when you retrain or refactor. These don't check exact numbers (those change with every retrain); they check behaviour that should always hold:

```python
"""Quick tests for the API. Run:  python -m pytest -q test_api.py   (or just: python test_api.py)"""
from fastapi.testclient import TestClient

from serve import app

client = TestClient(app)
RISKY = {"tenure_months": 2, "monthly_charge": 450, "support_tickets_90d": 4,
         "avg_daily_data_gb": 0.5, "autopay": 0, "plan": "Standard",
         "contract": "Monthly", "payment_method": "UPI"}
LOYAL = {**RISKY, "tenure_months": 55, "support_tickets_90d": 0, "autopay": 1, "contract": "Annual"}


def test_health():
    assert client.get("/health").json()["status"] == "ok"


def test_risky_customer_scores_higher_than_loyal():
    risky = client.post("/predict", json=RISKY).json()["churn_probability"]
    loyal = client.post("/predict", json=LOYAL).json()["churn_probability"]
    assert risky > loyal


def test_bad_input_is_rejected():
    assert client.post("/predict", json={**RISKY, "plan": "Gold"}).status_code == 422


if __name__ == "__main__":
    test_health()
    test_risky_customer_scores_higher_than_loyal()
    test_bad_input_is_rejected()
    print("All 3 API tests passed")
```

```bash
python test_api.py      # or: pytest -q
```

### Package it with Docker

The code folder includes this Dockerfile. Train first, so the model file exists.

```dockerfile
# Package the churn API as a container (train first so models/churn_model.joblib exists).
#   docker build -t churn-api .
#   docker run -p 8000:8000 churn-api
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY serve.py .
COPY models/churn_model.joblib models/churn_model.joblib
EXPOSE 8000
CMD ["uvicorn", "serve:app", "--host", "0.0.0.0", "--port", "8000"]
```

Now anyone with Docker can run your model with two commands, on a laptop or a cloud server. Free hosting options change often; Render, Railway, Hugging Face Spaces and cloud free tiers have all offered ways to run a small container.

### What production adds (talk about this in interviews)

- **Logging every prediction** (inputs, output, model version, time) so you can debug and audit
- **Monitoring drift:** if new customers look different from training data (say, a new plan launches), performance silently drops. Tools like Evidently compare distributions.
- **Retraining on a schedule or on a trigger**, with the new model compared against the old one on the same test data before it replaces it
- **A model registry:** a record of which model version is live and how it was made

---

## 7. Working with AI tools in this field

Good uses:

- "Write a scikit-learn pipeline for these columns: ..." then read every line, especially what happens before the split.
- "What could leak the target in this feature list?" A useful second opinion, not a guarantee.
- Drafting FastAPI endpoints, Pydantic models, Dockerfiles and pytest files.
- Explaining an error message or a confusing metric.

Watch out for:

1. **Preprocessing before the split** (`scaler.fit(X)` on everything). The classic leakage bug, and AI-written code does it often.
2. **Reporting test scores you tuned on.** If you tried 50 settings and picked the best test score, that score is optimistic. Tune with cross-validation; touch the test set once.
3. **Plausible but wrong APIs.** Library versions change (scikit-learn renamed and removed arguments over the years). Run the code; read the error; check the docs.
4. **Private data.** Don't paste real customer records into public tools.

## 8. Jobs and next steps

Role names freshers apply for in India: **Junior / Associate Data Scientist**, **Machine Learning Engineer** (often "ML Engineer I" or "Associate ML Engineer"), **AI/ML Engineer**, **MLOps Engineer** (more often a second role after some backend or data experience), **Data Scientist Intern**, **Applied Scientist Intern**, and **Analytics Engineer** at data-heavy startups. Many service companies hire for "AI/ML" under a general Graduate Engineer Trainee title and assign teams later.

Portfolio ideas:

- **This churn project, deployed:** a public `/docs` page, a README with metrics and a short "what I'd do next" section
- **A tabular problem from Indian data:** crop yield, house prices from a public dataset, or rural credit risk, with an honest baseline and a deployed API
- **One deep learning project:** fine-tune a small pretrained image or text model with PyTorch and serve it the same way
- **A monitoring demo:** simulate drift in the synthetic data (change the plan mix) and show your monitor catching it

Next: [Track 7: AI engineering](T07-ai-engineering-llm-apps-and-agents.md), where the model is an LLM and the engineering is around it.

---

## Key terms

- **Train / validation / test split**: data to learn from, to tune on, and to report on once
- **Cross-validation**: rotating which part of the training data is used for validation
- **Pipeline**: preprocessing and model chained so they're fitted and saved together
- **Data leakage**: information from the answer or the test set sneaking into training
- **Baseline**: the simplest possible predictor, which your model must beat
- **ROC AUC / precision / recall**: ranking quality / how many flagged are real / how many real were caught
- **Serialisation (joblib)**: saving a trained model to a file
- **Serving**: running a model behind an API so other software can use it
- **Experiment tracking**: recording settings, metrics and artifacts for every run
- **Drift**: when live data or outcomes move away from what the model was trained on
- **MLOps**: practices for building, deploying and monitoring ML reliably

## Check yourself

1. Why does `train.py` split the data *before* doing any preprocessing, and how does the `Pipeline` help?
2. The baseline accuracy is 0.57 and your model's accuracy is 0.69. Why is ROC AUC a better headline metric here?
3. Why does the saved file contain the whole pipeline instead of just the logistic regression model?
4. Three months after launch, a new "Student" plan appears that wasn't in training data. What could go wrong, and how would you notice?

**Back to:** [README](../../reference/contents.md)
