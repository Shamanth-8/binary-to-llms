"""A tiny web app to practise DevOps on: Docker, CI and docker-compose.

Without DATABASE_URL it counts visits in memory.
With DATABASE_URL (set by docker-compose) it counts them in PostgreSQL.
"""
import os

from flask import Flask, jsonify

app = Flask(__name__)
DATABASE_URL = os.environ.get("DATABASE_URL")
memory_count = 0


def count_visit():
    """Add one visit and return the new total."""
    global memory_count
    if not DATABASE_URL:
        memory_count += 1
        return memory_count
    import psycopg                                  # only needed when a database is used
    with psycopg.connect(DATABASE_URL) as conn:     # commits when the block ends
        conn.execute("CREATE TABLE IF NOT EXISTS visits (id SERIAL PRIMARY KEY, at TIMESTAMP DEFAULT now())")
        conn.execute("INSERT INTO visits DEFAULT VALUES")
        return conn.execute("SELECT count(*) FROM visits").fetchone()[0]


@app.get("/")
def home():
    return jsonify(message="Hello from a container!", visits=count_visit())


@app.get("/health")
def health():
    """Load balancers, Docker and Kubernetes call this to check the app is alive."""
    return jsonify(status="ok")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))
