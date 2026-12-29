# Track T2: Backend development and APIs

**For:** anyone who knows some Python or JavaScript and SQL and wants to build the server side of apps: APIs, databases, sign-in and tests · **Before this:** [Lesson 10](../main-path/10-the-internet-and-the-web.md), [Lesson 11](../main-path/11-data-databases-and-sql.md), [Lesson 13](../main-path/13-how-modern-software-is-built.md), and [Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md) for working with AI tools · **Time:** about 8 to 10 weeks at 1 to 2 hours a day to reach "can build, test and deploy a real API"

## What you'll be able to build

- A REST API for notes in Python with FastAPI and SQLite, with automatic docs and a pytest test suite
- The same API in Node.js with Express, so you can see what a framework does for you and what it doesn't
- Sign-up, log-in and a protected route with properly salted and hashed passwords
- An API that the web app in [Track 1](T01-web-development.md) and the phone apps in [Track 3](T03-mobile-apps.md) can call
- A habit of testing and security-reviewing server code, especially code an AI tool wrote

---

## 1. How this field got here

The back end is everything the user doesn't see: receiving requests, checking who's asking, applying business rules, and reading and writing data.

| Year | What happened | Why it mattered |
|---|---|---|
| 1993 | **CGI**: a web server can run a program (often Perl or C) for each request | The first dynamic websites. Slow, because each request started a new process |
| 1995 | PHP | Code mixed straight into HTML pages. Easy to start, easy to make a mess |
| Late 1990s | **LAMP** (Linux, Apache, MySQL, PHP) and Java servlets; J2EE (1999) | Cheap open-source hosting for small sites; heavy, structured Java for banks and big companies |
| 2000 | Roy Fielding's PhD thesis describes **REST** | The design style behind most web APIs today: URLs for things, HTTP verbs for actions |
| 2004 | **Ruby on Rails** | "Convention over configuration": a working app with a database in minutes. Hugely influential |
| 2005 | **Django** (Python) | Rails-style productivity for Python, with a built-in admin panel |
| 2006 | Amazon Web Services launches S3 and EC2 | Rent servers by the hour instead of buying them. The start of the cloud |
| 2009 to 2010 | **Node.js** (2009), Express (2010), Flask (2010) | Light, fast servers; JavaScript on the back end |
| Early 2010s | JSON replaces XML for most APIs; mobile apps need APIs | The back end became an API server first, a page server second |
| 2013 to 2014 | Docker (2013), Kubernetes and AWS Lambda (2014), Spring Boot (2014) | Containers, orchestration and "serverless" functions; the word **microservices** spreads |
| 2015 | **GraphQL** open-sourced by Facebook; gRPC open-sourced by Google | Alternatives to REST for flexible queries and fast service-to-service calls |
| 2018 | **FastAPI** (Python) | Type hints become validation and automatic API docs. Popular for ML-backed services |

Two ideas run through this history. First, frameworks keep removing boilerplate (Rails and Django did it for pages, FastAPI did it for APIs). Second, the unit of deployment keeps shrinking: one big server, then many containers, then single functions.

**Monolith or microservices?** A **monolith** is one app with one codebase and one deploy. **Microservices** split it into many small services that talk over the network. Microservices help big teams work independently, but add network failures, harder debugging and more infrastructure. Start with a monolith. Most successful products did.

## 2. How AI changed it

- **Boilerplate is nearly free.** Copilots and agents write CRUD endpoints, data models, migrations and test skeletons in seconds.
- **Agents run the loop.** A coding agent can write an endpoint, run `pytest`, read the failure and fix it ([Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md)).
- **AI inside the back end.** Many new APIs exist to wrap an LLM: they hold the API key, build the prompt, call tools, stream the answer and log costs. RAG pipelines ([Lesson 19](../main-path/19-rag-embeddings-and-vector-databases.md)) and agents ([Lesson 20](../main-path/20-tool-use-and-agents.md)) are back-end work.
- **Docs and debugging.** Pasting a stack trace or a slow SQL query into a chat model is now the first step for many developers.

What still needs a human, and matters more than ever on the server:

- **Security.** The back end is where money, passwords and personal data live. Generated code commonly builds SQL with string formatting, skips permission checks ("is this note yours?"), logs secrets, or stores passwords badly.
- **Data design.** Tables, indexes, what happens on delete, how to migrate without downtime. Mistakes here are expensive to fix later.
- **Failure thinking.** What if the database is slow, the payment service times out, or the same request arrives twice?
- **Knowing it's correct.** Tests you understand are how you prove generated code works.

## 3. The stack today

| Layer | Popular choices | What a fresher should pick first |
|---|---|---|
| Language and framework | Python (FastAPI, Django, Flask), JavaScript or TypeScript (Express, NestJS), Java (Spring Boot), Go, C# (.NET) | **Python with FastAPI**, since you know Python. Add **Java with Spring Boot** if you target large Indian service and enterprise companies |
| Database | PostgreSQL, MySQL, SQLite, MongoDB | **PostgreSQL**. Use SQLite while learning |
| Talking to the database | Raw SQL, SQLAlchemy, Prisma, Django ORM | Raw SQL first (it's what you know), then **SQLAlchemy** |
| API style | REST, GraphQL, gRPC, WebSockets | **REST with JSON**. Learn the others when a job needs them |
| Auth | Sessions, JWT, OAuth 2.0 / "Sign in with Google", auth services | Understand sessions and hashing (project 3), then use a trusted library or service |
| Caching and queues | Redis, RabbitMQ, Kafka, Celery | **Redis** first |
| Testing | pytest, Jest, Vitest, JUnit | **pytest** |
| Packaging and deploy | Docker, Render, Railway, AWS, GCP, Azure | **Docker**, then deploy one app to a cloud platform |

**Our direct recommendation:** FastAPI plus PostgreSQL plus pytest plus Docker. It builds on your Python and SQL, it's the most common way to serve ML models and LLM features, and the concepts transfer directly to Express or Spring Boot.

## 4. Roadmap

**Stage 1: HTTP for real (1 week).** Methods, status codes, headers, JSON, query strings vs path parameters. Use `curl` and your browser's Network tab. Re-read [Lesson 10](../main-path/10-the-internet-and-the-web.md).

**Stage 2: Your first API (2 weeks).** FastAPI routes, request and response models with Pydantic, SQLite with parameterised queries, automatic docs at `/docs`, tests with pytest. Build project 1.

**Stage 3: A second framework (1 week).** Express routes, middleware, manual validation, Node's built-in test runner. Build project 2 and compare.

**Stage 4: Users and security (2 weeks).** Password hashing, sessions vs tokens (JWT), authorisation ("can this user touch this note?"), input validation, rate limiting, the OWASP Top 10, secrets in environment variables. Build project 3.

**Stage 5: Real databases (2 weeks).** PostgreSQL, SQLAlchemy, migrations with Alembic, indexes, transactions, avoiding N+1 queries.

**Stage 6: Production (2 weeks).** Docker and docker-compose, logging, configuration, background jobs, caching with Redis, CI that runs tests on every push, deploying to a cloud platform.

**Stage 7: Beyond (ongoing).** Pagination, file uploads, WebSockets, GraphQL, message queues, system design basics (load balancers, replicas, caching layers).

---

## 5. Build along (a): a notes REST API with FastAPI and SQLite

**Files:** `code/tracks/T02-backend/01-fastapi-notes/`. Setup:

```bash
cd code/tracks/T02-backend/01-fastapi-notes
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
pytest -q                       # 5 tests should pass
uvicorn main:app --reload       # then open http://127.0.0.1:8000/docs
```

The API follows REST: one URL for the collection, one per item, and the HTTP verb says what to do.

| Method and path | Does | Success code |
|---|---|---|
| `GET /notes` | List all notes | 200 |
| `GET /notes/{id}` | Get one note | 200 (or 404) |
| `POST /notes` | Create a note | 201 |
| `PUT /notes/{id}` | Replace a note's title and body | 200 (or 404) |
| `DELETE /notes/{id}` | Delete a note | 204 (or 404) |

`01-fastapi-notes/main.py`

```python
"""A small notes REST API with FastAPI and SQLite.

Run:   uvicorn main:app --reload
Docs:  http://127.0.0.1:8000/docs
"""
import os
import sqlite3
from datetime import datetime, timezone

from fastapi import Depends, FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

DB_PATH = os.environ.get("NOTES_DB", "notes.db")

app = FastAPI(title="Notes API", version="1.0")

# Let a web page on another port (or a phone app) call this API while you learn.
# In production, list your real front-end address instead of "*".
app.add_middleware(
    CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"]
)


class NoteIn(BaseModel):
    title: str = Field(min_length=1, max_length=100)
    body: str = Field(default="", max_length=5000)


class Note(NoteIn):
    id: int
    created_at: str


def get_db():
    """Open one database connection per request and always close it."""
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute(
        """CREATE TABLE IF NOT EXISTS notes (
               id INTEGER PRIMARY KEY AUTOINCREMENT,
               title TEXT NOT NULL,
               body TEXT NOT NULL DEFAULT '',
               created_at TEXT NOT NULL
           )"""
    )
    try:
        yield conn
    finally:
        conn.close()


def find_note(db: sqlite3.Connection, note_id: int) -> Note:
    row = db.execute("SELECT * FROM notes WHERE id = ?", (note_id,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Note not found")
    return Note(**dict(row))


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/notes", response_model=list[Note])
def list_notes(db: sqlite3.Connection = Depends(get_db)):
    rows = db.execute("SELECT * FROM notes ORDER BY id DESC").fetchall()
    return [Note(**dict(r)) for r in rows]


@app.get("/notes/{note_id}", response_model=Note)
def get_note(note_id: int, db: sqlite3.Connection = Depends(get_db)):
    return find_note(db, note_id)


@app.post("/notes", response_model=Note, status_code=201)
def create_note(note: NoteIn, db: sqlite3.Connection = Depends(get_db)):
    created = datetime.now(timezone.utc).isoformat(timespec="seconds")
    # The ? placeholders stop SQL injection: never build SQL with f-strings.
    cur = db.execute(
        "INSERT INTO notes (title, body, created_at) VALUES (?, ?, ?)",
        (note.title, note.body, created),
    )
    db.commit()
    return find_note(db, cur.lastrowid)


@app.put("/notes/{note_id}", response_model=Note)
def update_note(note_id: int, note: NoteIn, db: sqlite3.Connection = Depends(get_db)):
    find_note(db, note_id)  # 404 if it does not exist
    db.execute(
        "UPDATE notes SET title = ?, body = ? WHERE id = ?",
        (note.title, note.body, note_id),
    )
    db.commit()
    return find_note(db, note_id)


@app.delete("/notes/{note_id}", status_code=204)
def delete_note(note_id: int, db: sqlite3.Connection = Depends(get_db)):
    find_note(db, note_id)
    db.execute("DELETE FROM notes WHERE id = ?", (note_id,))
    db.commit()
    return Response(status_code=204)
```

`01-fastapi-notes/test_main.py`

```python
"""Tests for the notes API. Run with:  pytest -q"""
import pytest
from fastapi.testclient import TestClient

import main


@pytest.fixture
def client(tmp_path):
    main.DB_PATH = str(tmp_path / "test.db")  # a fresh, empty database per test
    return TestClient(main.app)


def test_health(client):
    assert client.get("/health").json() == {"status": "ok"}


def test_create_and_list(client):
    r = client.post("/notes", json={"title": "Buy milk", "body": "2 litres"})
    assert r.status_code == 201
    note = r.json()
    assert note["id"] == 1 and note["title"] == "Buy milk"

    notes = client.get("/notes").json()
    assert len(notes) == 1 and notes[0]["body"] == "2 litres"


def test_validation_rejects_empty_title(client):
    r = client.post("/notes", json={"title": ""})
    assert r.status_code == 422  # FastAPI checks the input for us


def test_update_and_delete(client):
    note_id = client.post("/notes", json={"title": "Draft"}).json()["id"]

    r = client.put(f"/notes/{note_id}", json={"title": "Final", "body": "done"})
    assert r.status_code == 200 and r.json()["title"] == "Final"

    assert client.delete(f"/notes/{note_id}").status_code == 204
    assert client.get(f"/notes/{note_id}").status_code == 404


def test_missing_note_is_404(client):
    assert client.get("/notes/999").status_code == 404
    assert client.put("/notes/999", json={"title": "x"}).status_code == 404
```

**What to notice:**

- **Pydantic models are your contract.** `NoteIn` says a title must be 1 to 100 characters. FastAPI rejects anything else with `422` before your code runs, and the same models build the interactive docs at `/docs`.
- **`Depends(get_db)`** is dependency injection: FastAPI opens a connection for each request and the `finally` block always closes it, even when an error is raised.
- **`?` placeholders.** The values are sent to SQLite separately from the SQL text, so a title like `'); DROP TABLE notes; --` is stored as harmless text. Building SQL with f-strings is the classic **SQL injection** bug.
- **The right status codes.** 201 for created, 204 for deleted with no body, 404 for missing, 422 for bad input. Clients (and interviewers) rely on these.
- **Each test gets a fresh database** through the `tmp_path` fixture, so tests never depend on each other or on your real data.

**Try it with curl:**

```bash
curl -X POST localhost:8000/notes -H "Content-Type: application/json" -d '{"title":"Buy milk"}'
curl localhost:8000/notes
```

## 6. Build along (b): the same API in Express

Writing the same API twice is the fastest way to see what is "backend" and what is "framework".

**Files:** `code/tracks/T02-backend/02-express-notes/`. Run `npm install`, then `npm test` and `npm start`. The tests in `server.test.js` start the app on a random free port and call it with `fetch`, using Node's built-in `node:test` runner, so no extra test library is needed.

`02-express-notes/package.json`

```json
{
  "name": "express-notes",
  "version": "1.0.0",
  "private": true,
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "test": "node --test"
  },
  "dependencies": {
    "express": "^5.1.0"
  }
}
```

`02-express-notes/server.js`

```javascript
// The same notes API as the FastAPI version, written with Node.js and Express.
// Data is kept in a JSON file so there is nothing native to compile.
// Run:  npm install  then  npm start   (http://localhost:3000/notes)
const express = require("express");
const fs = require("fs");

const DB_FILE = process.env.NOTES_FILE || "notes.json";

function load() {
  if (!fs.existsSync(DB_FILE)) return { nextId: 1, notes: [] };
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function save(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Express does not validate input for you, so we do it by hand.
function validate(body) {
  const { title, body: text = "" } = body || {};
  if (typeof title !== "string" || title.trim().length < 1 || title.length > 100) {
    return { error: "title must be 1 to 100 characters" };
  }
  if (typeof text !== "string" || text.length > 5000) {
    return { error: "body must be a string up to 5000 characters" };
  }
  return { title: title.trim(), body: text };
}

const app = express();
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/notes", (req, res) => {
  const { notes } = load();
  res.json([...notes].reverse()); // newest first, like the FastAPI version
});

app.get("/notes/:id", (req, res) => {
  const note = load().notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ detail: "Note not found" });
  res.json(note);
});

app.post("/notes", (req, res) => {
  const input = validate(req.body);
  if (input.error) return res.status(422).json({ detail: input.error });
  const data = load();
  const note = {
    id: data.nextId++,
    title: input.title,
    body: input.body,
    created_at: new Date().toISOString(),
  };
  data.notes.push(note);
  save(data);
  res.status(201).json(note);
});

app.put("/notes/:id", (req, res) => {
  const input = validate(req.body);
  if (input.error) return res.status(422).json({ detail: input.error });
  const data = load();
  const note = data.notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ detail: "Note not found" });
  note.title = input.title;
  note.body = input.body;
  save(data);
  res.json(note);
});

app.delete("/notes/:id", (req, res) => {
  const data = load();
  const before = data.notes.length;
  data.notes = data.notes.filter((n) => n.id !== Number(req.params.id));
  if (data.notes.length === before) {
    return res.status(404).json({ detail: "Note not found" });
  }
  save(data);
  res.status(204).end();
});

module.exports = app;

// Only start listening when run directly (not when the tests import it).
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Notes API on http://localhost:${port}`));
}
```

**What to notice:**

- **Express gives you less.** There's no built-in validation and no automatic docs, so `validate()` is written by hand. (Libraries like Zod fill this gap in real projects.)
- **Middleware.** `app.use(express.json())` runs on every request before your routes and turns the JSON body into `req.body`. Logging, auth and CORS are all middleware too.
- **Same contract, different language.** Same URLs, same status codes, same JSON shape. A front end can switch between the two servers without noticing. That is the point of an API.
- **`module.exports = app`** with `require.main === module` lets tests import the app without starting a real server on port 3000.
- **The JSON file is a stand-in.** It has no protection against two writes at once. In a real project use PostgreSQL through a library like `pg` or Prisma.

## 7. Build along (c): auth basics with hashed passwords

Almost every app needs accounts, and this is where beginners (and AI tools) most often get it dangerously wrong. This project shows the core ideas with only the standard library, so nothing is hidden.

**Files:** `code/tracks/T02-backend/03-auth-basics/`. Run `pytest -q` (4 tests) and `uvicorn auth_app:app --reload`.

`03-auth-basics/auth_app.py`

```python
"""Auth basics: sign up, log in, and a protected route.

Teaching version using only the Python standard library for hashing.
Run:   uvicorn auth_app:app --reload
"""
import hashlib
import hmac
import os
import secrets
import sqlite3

from fastapi import Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

DB_PATH = os.environ.get("AUTH_DB", "auth.db")
ITERATIONS = 600_000  # slow on purpose: makes guessing passwords expensive

app = FastAPI(title="Auth basics")


class Credentials(BaseModel):
    username: str = Field(min_length=3, max_length=30, pattern=r"^[a-zA-Z0-9_]+$")
    password: str = Field(min_length=8, max_length=128)


def hash_password(password: str, salt: bytes | None = None) -> str:
    """Return 'salt$hash' in hex. A new random salt for every user."""
    salt = salt or secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS)
    return salt.hex() + "$" + digest.hex()


def verify_password(password: str, stored: str) -> bool:
    salt_hex, _ = stored.split("$")
    candidate = hash_password(password, bytes.fromhex(salt_hex))
    return hmac.compare_digest(candidate, stored)  # constant-time compare


def get_db():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.executescript(
        """CREATE TABLE IF NOT EXISTS users (
               id INTEGER PRIMARY KEY AUTOINCREMENT,
               username TEXT UNIQUE NOT NULL,
               password_hash TEXT NOT NULL);
           CREATE TABLE IF NOT EXISTS sessions (
               token TEXT PRIMARY KEY,
               user_id INTEGER NOT NULL REFERENCES users(id));"""
    )
    try:
        yield conn
    finally:
        conn.close()


@app.post("/signup", status_code=201)
def signup(creds: Credentials, db: sqlite3.Connection = Depends(get_db)):
    try:
        db.execute(
            "INSERT INTO users (username, password_hash) VALUES (?, ?)",
            (creds.username, hash_password(creds.password)),
        )
        db.commit()
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=409, detail="Username already taken")
    return {"username": creds.username}


@app.post("/login")
def login(creds: Credentials, db: sqlite3.Connection = Depends(get_db)):
    user = db.execute(
        "SELECT * FROM users WHERE username = ?", (creds.username,)
    ).fetchone()
    # Same message for "no such user" and "wrong password": don't help attackers.
    if user is None or not verify_password(creds.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Wrong username or password")
    token = secrets.token_urlsafe(32)
    db.execute("INSERT INTO sessions (token, user_id) VALUES (?, ?)", (token, user["id"]))
    db.commit()
    return {"token": token, "token_type": "bearer"}


def current_user(
    authorization: str = Header(default=""), db: sqlite3.Connection = Depends(get_db)
):
    scheme, _, token = authorization.partition(" ")
    if scheme.lower() != "bearer" or not token:
        raise HTTPException(status_code=401, detail="Missing token")
    row = db.execute(
        """SELECT users.id, users.username FROM sessions
           JOIN users ON users.id = sessions.user_id WHERE sessions.token = ?""",
        (token,),
    ).fetchone()
    if row is None:
        raise HTTPException(status_code=401, detail="Invalid token")
    return dict(row)


@app.get("/me")
def me(user: dict = Depends(current_user)):
    return user


@app.post("/logout")
def logout(
    authorization: str = Header(default=""),
    user: dict = Depends(current_user),
    db: sqlite3.Connection = Depends(get_db),
):
    token = authorization.partition(" ")[2]
    db.execute("DELETE FROM sessions WHERE token = ?", (token,))
    db.commit()
    return {"logged_out": user["username"]}
```

`03-auth-basics/test_auth_app.py`

```python
"""Tests for auth basics. Run with:  pytest -q"""
import sqlite3

import pytest
from fastapi.testclient import TestClient

import auth_app

USER = {"username": "sham", "password": "correct-horse-42"}


@pytest.fixture
def client(tmp_path):
    auth_app.DB_PATH = str(tmp_path / "auth.db")
    auth_app.ITERATIONS = 1_000  # keep tests fast; production stays slow
    return TestClient(auth_app.app)


def test_signup_then_duplicate(client):
    assert client.post("/signup", json=USER).status_code == 201
    assert client.post("/signup", json=USER).status_code == 409


def test_password_is_not_stored_in_plain_text(client):
    client.post("/signup", json=USER)
    conn = sqlite3.connect(auth_app.DB_PATH)
    stored = conn.execute("SELECT password_hash FROM users").fetchone()[0]
    assert USER["password"] not in stored and "$" in stored


def test_short_password_rejected(client):
    r = client.post("/signup", json={"username": "sham", "password": "123"})
    assert r.status_code == 422


def test_login_and_protected_route(client):
    client.post("/signup", json=USER)
    assert client.post("/login", json={**USER, "password": "wrong-pass-1"}).status_code == 401

    token = client.post("/login", json=USER).json()["token"]
    headers = {"Authorization": f"Bearer {token}"}
    assert client.get("/me", headers=headers).json()["username"] == "sham"
    assert client.get("/me").status_code == 401

    assert client.post("/logout", headers=headers).status_code == 200
    assert client.get("/me", headers=headers).status_code == 401
```

**What to notice:**

- **Never store passwords, store hashes.** A hash is one-way: you can check a password against it, but not turn it back into the password. If your database leaks, attackers get hashes, not passwords.
- **Salt.** A fresh random salt per user means two people with the same password get different hashes, and precomputed "rainbow tables" are useless.
- **Slow on purpose.** PBKDF2 with 600,000 rounds takes a noticeable fraction of a second. Unnoticeable for one login, crushing for an attacker trying billions of guesses. A plain fast hash like a single SHA-256 is the wrong tool for passwords. In real projects, use a maintained library with **Argon2** or **bcrypt** (for example `argon2-cffi` or `pwdlib` in Python, `bcrypt` in Node).
- **`hmac.compare_digest`** compares in constant time, so response timing doesn't leak how many characters matched.
- **Same error for wrong user and wrong password**, so attackers can't use your login form to discover which usernames exist.
- **Sessions vs JWT.** Here, login creates a random token stored in a `sessions` table, and logout deletes it. A **JWT** is a signed token the server can check without a database lookup, which scales well but is harder to revoke. Learn both; use a well-known library for either.
- **Authentication vs authorisation.** This project answers "who are you?" (authentication). The next step is "may you do this?" (authorisation): add a `user_id` column to notes and make every query include `WHERE user_id = ?`. Forgetting that check is one of the most common real-world API bugs.

---

## 8. Working with AI tools in this field

**Prompts that get good back-end code:**

- State the stack, versions and rules: "FastAPI, SQLite with parameterised queries only, Pydantic v2 models, return proper status codes, include pytest tests using a temporary database."
- Ask for the contract first: "List the endpoints, request bodies, responses and status codes as a table. Don't write code yet." Review it, then ask for the code.
- Ask for the edge cases: "What happens with an empty body, a missing ID, a duplicate username, a very long string? Add a test for each."
- Paste the full error and the relevant code, not just "it doesn't work".

**Reviewing generated server code: a checklist**

- Is every SQL query parameterised? Search for f-strings, `+` or `%` near `SELECT`, `INSERT`, `UPDATE`, `DELETE`.
- Does every endpoint that touches a user's data check that it belongs to that user?
- Are passwords hashed with a slow, salted algorithm? Are tokens random enough (`secrets`, not `random`)?
- Are secrets read from environment variables, not written in code, logs or error messages?
- Is input validated on the server, with limits on size?
- Do error responses hide stack traces and internal details from users?
- Run the tests yourself, and add one the AI didn't think of.

**Security pitfalls to watch for:** SQL injection, missing authorisation checks, passwords in plain text or with fast hashes, hard-coded API keys, `CORS allow_origins=["*"]` left in production, no rate limit on login, verbose errors, and outdated dependencies (`pip-audit`, `npm audit`). [Track 8](T08-ethical-hacking-and-cybersecurity.md) shows these bugs from the attacker's side.

## 9. Jobs and next steps

**Role names freshers apply for in India:** Backend Developer, Python Developer, Node.js Developer, Java Developer (usually Spring Boot), Software Engineer or SDE-1 (backend), Associate Software Engineer, API Developer, and backend internships. AI startups increasingly post "AI Engineer" or "Backend Engineer (LLM)" roles that are mostly API and data work around a model.

**What your portfolio should show:**

- One deployed API with real users or realistic data, a PostgreSQL database and a public `/docs` page.
- Tests that run in CI on every push (a green badge in the README).
- Proper auth with authorisation checks, and a short note in the README on how you handled passwords and secrets.
- A Dockerfile so anyone can run it with one command.
- One back end that wraps an AI feature: an endpoint that calls an LLM, with the key on the server, a timeout, and a cost or rate limit.
- A README section on design choices: why this database, how the tables relate, what you'd change at 100 times the traffic.

**Next steps:** move project 1 to PostgreSQL with SQLAlchemy, add per-user notes using project 3's auth, write a Dockerfile, and deploy. Then connect it to the front end from [Track 1](T01-web-development.md) and the phone app from [Track 3](T03-mobile-apps.md).

---

## Key terms

- **API / REST / endpoint**: a program's interface over HTTP; a style using URLs and verbs; one URL plus method
- **CRUD**: create, read, update, delete, the four basic data operations
- **Status code**: the number in a response that says what happened (200, 201, 204, 401, 404, 422, 500)
- **Validation**: checking input shape and limits before using it
- **SQL injection**: user input changing the meaning of an SQL query; prevented with parameterised queries
- **Hashing and salting**: storing a one-way, per-user-randomised fingerprint of a password instead of the password
- **Authentication vs authorisation**: proving who you are vs checking what you may do
- **Session token / JWT**: a random ID the server looks up vs a signed token the server can verify by itself
- **Middleware**: code that runs on every request before or after your route handlers
- **Monolith / microservices**: one deployable app vs many small services talking over a network

## Check yourself

1. Why does `POST /notes` return 201 and `DELETE /notes/1` return 204? What would a client do differently with each?
2. Show how `f"SELECT * FROM users WHERE username = '{name}'"` can be abused, and rewrite it safely.
3. Why is a single SHA-256 of the password a bad way to store it, even with a salt? What should you use instead?
4. After adding login to the notes API, user A can read user B's note by guessing its ID. Which kind of check is missing, and how would you fix the SQL?

**Back to:** [README](../../reference/contents.md)
