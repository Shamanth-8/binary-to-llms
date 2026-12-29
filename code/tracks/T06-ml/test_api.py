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
