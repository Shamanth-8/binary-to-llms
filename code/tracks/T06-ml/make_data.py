"""Make a MADE-UP customer churn dataset for Track 6.

A fictional mobile-plan company. Every row is random; the churn rule below is invented
so the model has a real pattern to find. Writes data/churn.csv (800 rows).
Run:  python make_data.py
"""
from pathlib import Path

import numpy as np
import pandas as pd

rng = np.random.default_rng(7)
N = 800

df = pd.DataFrame({
    "customer_id": [f"C{i:04d}" for i in range(1, N + 1)],
    "tenure_months": rng.integers(1, 61, N),
    "plan": rng.choice(["Basic", "Standard", "Premium"], N, p=[0.5, 0.35, 0.15]),
    "contract": rng.choice(["Monthly", "Annual"], N, p=[0.65, 0.35]),
    "payment_method": rng.choice(["UPI", "Card", "NetBanking"], N, p=[0.55, 0.3, 0.15]),
    "autopay": rng.choice([0, 1], N, p=[0.45, 0.55]),
    "support_tickets_90d": rng.poisson(1.2, N),
    "avg_daily_data_gb": np.round(rng.gamma(2.0, 0.8, N), 2),
})
price = {"Basic": 199, "Standard": 399, "Premium": 699}
df["monthly_charge"] = df["plan"].map(price) + rng.integers(-20, 60, N)

# The invented "truth": short tenure, monthly contracts, many tickets and no autopay raise churn
logit = (0.8
         - 0.05 * df["tenure_months"]
         + 1.1 * (df["contract"] == "Monthly")
         + 0.45 * df["support_tickets_90d"]
         - 0.9 * df["autopay"]
         + 0.002 * (df["monthly_charge"] - 300)
         - 0.25 * df["avg_daily_data_gb"])
df["churned"] = (rng.random(N) < 1 / (1 + np.exp(-logit))).astype(int)

# Real data has gaps: blank out a few values so the pipeline must handle them
for col in ["avg_daily_data_gb", "payment_method"]:
    df.loc[rng.random(N) < 0.04, col] = np.nan

out = Path(__file__).parent / "data"
out.mkdir(exist_ok=True)
df.to_csv(out / "churn.csv", index=False)
print(f"Wrote {len(df)} synthetic rows, churn rate {df['churned'].mean():.1%}")
