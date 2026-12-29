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
