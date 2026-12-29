# Track 6 code: machine learning engineering

Code for [Track 6: Machine learning engineering](../../../content/books/tracks/T06-machine-learning-engineering.md).

**All data here is synthetic.** `make_data.py` invents 800 customers of a made-up mobile-plan
company, with a churn pattern baked in on purpose so the model has something to learn.

## Setup (once)

```bash
cd code/tracks/T06-ml
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python make_data.py          # (re)writes data/churn.csv; a copy is already included
```

## Run

| Step | Command | Result |
|---|---|---|
| Train + evaluate | `python train.py` | Prints baseline, cross-validation AUC, test report; saves `models/churn_model.joblib`; appends a line to `models/runs.csv` |
| Try another model | `python train.py --model forest` | Same, with a random forest (overwrites the saved model; compare in `runs.csv`) |
| Serve | `uvicorn serve:app --reload` | API on http://127.0.0.1:8000, try it at http://127.0.0.1:8000/docs |
| Test the API | `python test_api.py` (or `pytest -q`) | 3 checks: health, sensible ordering, bad input rejected |
| Container (optional) | `docker build -t churn-api .` then `docker run -p 8000:8000 churn-api` | The same API packaged with Docker (not tested here) |

Example request once the server runs:

```bash
curl -X POST http://127.0.0.1:8000/predict -H "Content-Type: application/json" \
  -d '{"tenure_months":3,"monthly_charge":420,"support_tickets_90d":3,"autopay":0,"plan":"Standard","contract":"Monthly"}'
```

`models/` is created when you train and is not included. Tested with Python 3.13,
scikit-learn 1.10, FastAPI 0.168 (December 2026); on this synthetic data logistic regression
gets a test ROC AUC of about 0.79.
