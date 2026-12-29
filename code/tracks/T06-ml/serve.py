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
