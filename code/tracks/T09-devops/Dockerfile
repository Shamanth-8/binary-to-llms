# 1. Start from a small official Python image
FROM python:3.12-slim

# 2. Don't write .pyc files; print logs straight away
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1

WORKDIR /app

# 3. Install dependencies first, so Docker can reuse this layer when only code changes
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 4. Copy the code and run as a normal user, not root
COPY . .
RUN useradd --create-home appuser
USER appuser

EXPOSE 8000
# 5. gunicorn is a production web server; Flask's built-in one is for development only
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "2", "app:app"]
