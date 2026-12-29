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
