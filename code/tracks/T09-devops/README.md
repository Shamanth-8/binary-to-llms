# Track 9 code: DevOps and cloud

Code for [Track 9: DevOps and cloud](../../../content/books/tracks/T09-devops-and-cloud.md).
Treat this folder as the root of a small Git repository: copy it somewhere, run `git init`, and push it to GitHub to see CI run.

| File | What it is |
|---|---|
| `app.py` | Tiny Flask app: `/` counts visits, `/health` says ok |
| `test_app.py` | Two pytest tests |
| `requirements.txt` / `requirements-dev.txt` | What the app needs / what tests also need |
| `Dockerfile`, `.dockerignore` | Build a container image of the app |
| `docker-compose.yml` | Run the app and PostgreSQL together |
| `.github/workflows/ci.yml` | GitHub Actions: run tests, then build the image, on every push and pull request |
| `server-check.sh` | Linux health report using everyday commands (reads only) |

Hidden files: `.github/` and `.dockerignore` start with a dot. Use `ls -a` to see them.

## 1. Run it on your machine (no Docker)

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
pytest -v                          # 2 tests should pass
python app.py                      # then open http://localhost:8000
```

## 2. Run it in a container

Install Docker Desktop (Windows/Mac) or Docker Engine (Linux) first.

```bash
docker build -t devops-demo .
docker run --rm -p 8000:8000 devops-demo
curl http://localhost:8000/health
```

## 3. App + PostgreSQL with docker compose

```bash
docker compose up --build -d       # build and start both services in the background
curl http://localhost:8000/        # visits go up each time; they're stored in Postgres
docker compose logs web            # see the app's logs
docker compose down                # stop (data kept in the dbdata volume)
docker compose down -v             # stop and delete the data too
```

## 4. CI on GitHub

Push this folder as a repository to GitHub. The workflow in `.github/workflows/ci.yml` runs by itself; open the **Actions** tab to watch it.

## 5. Linux basics

```bash
bash server-check.sh
```

## What was tested

- `pytest`: both tests pass (Python 3.13, Flask 3.1).
- `docker build`: the image builds. The test machine sits behind a proxy, so the build there used a copy of the Dockerfile with one extra line to trust the proxy's certificate. You don't need that line.
- `docker compose up`: app and PostgreSQL 16 start, `/` counts 1, 2, 3, and the count survives `docker compose down` and `up` again.
- `ci.yml`: checked as valid YAML and its steps (install, pytest, docker build) were run by hand. It was **not run on GitHub** from here; push the repo to see it run.
- `server-check.sh`: runs on Linux. On macOS some commands (`free`, `ss`) are missing and the script prints a hint instead.
