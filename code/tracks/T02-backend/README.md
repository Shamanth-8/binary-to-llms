# Track 2 code: Backend development and APIs

Code for [Track 2: Backend development and APIs](../../../content/books/tracks/T02-backend-and-apis.md).

| Folder | What it is | Needs |
|---|---|---|
| `01-fastapi-notes/` | A notes REST API in Python with FastAPI, SQLite and pytest tests | Python 3.10 or newer |
| `02-express-notes/` | The same API in Node.js with Express, tested with Node's built-in test runner | Node.js 18 or newer |
| `03-auth-basics/` | Sign up, log in and a protected route, with salted, slow password hashing | Python 3.10 or newer |

## How to run the Python projects (01 and 03)

Use a virtual environment so packages stay inside the project:

```bash
cd 01-fastapi-notes            # or 03-auth-basics
python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt

pytest -q                      # run the tests
uvicorn main:app --reload      # for 03 use: uvicorn auth_app:app --reload
```

Then open http://127.0.0.1:8000/docs to try every endpoint from the browser (FastAPI builds this page for you).

The notes API stores data in `notes.db` (SQLite). The auth app uses `auth.db`. Delete them to start fresh.

To let a phone or emulator reach the API (Track 3), start it on all network interfaces:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

## How to run the Express project (02)

```bash
cd 02-express-notes
npm install
npm test        # runs server.test.js with node --test
npm start       # http://localhost:3000/notes
```

Data is kept in `notes.json`.

## How this code was checked

- `01-fastapi-notes`: 5 pytest tests pass (FastAPI 0.168, Python 3.13), plus a live `uvicorn` run checked with `curl`.
- `02-express-notes`: 2 `node --test` tests pass with Express 5.3 on Node 22.
- `03-auth-basics`: 4 pytest tests pass (signup, duplicate username, password not stored in plain text, login, protected route, logout).

You may see a deprecation warning about `httpx` from the FastAPI test client. The tests still pass; it does not affect your code.

Add a `.gitignore` with `.venv/`, `__pycache__/`, `node_modules/`, `*.db` and `notes.json`.
