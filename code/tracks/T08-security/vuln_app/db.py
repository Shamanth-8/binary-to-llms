"""
Track 8, build-along (b): the database layer of the deliberately vulnerable lab app.

Every function is marked VULNERABLE or FIXED. The vulnerable ones exist only so you
can see the bug, attack it on your own machine, and then compare with the fix.
Never copy a VULNERABLE function into a real project.
"""

import hashlib
import hmac
import os
import sqlite3

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "lab.db")


def _scrypt(password: str, salt: bytes) -> bytes:
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32)


def reset_db(path: str = DB_PATH) -> None:
    """Create a fresh lab database with three made-up users."""
    if os.path.exists(path):
        os.remove(path)
    conn = sqlite3.connect(path)
    conn.execute("""CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        username TEXT UNIQUE,
        pw_sha256 TEXT,      -- legacy column: unsalted SHA-256 (bad, used by the VULNERABLE login)
        pw_salt BLOB,        -- used by the FIXED login
        pw_scrypt BLOB,      -- used by the FIXED login
        secret_note TEXT
    )""")
    for name, pw, note in [("admin", "S3cure!Lab#2026", "the admin's private note"),
                           ("asha", "correct horse battery", "asha's private note"),
                           ("ravi", "monsoon-rain-42", "ravi's private note")]:
        salt = os.urandom(16)
        conn.execute("INSERT INTO users (username, pw_sha256, pw_salt, pw_scrypt, secret_note) "
                     "VALUES (?, ?, ?, ?, ?)",
                     (name, hashlib.sha256(pw.encode()).hexdigest(), salt, _scrypt(pw, salt), note))
    conn.commit()
    conn.close()


def connect(path: str = DB_PATH) -> sqlite3.Connection:
    return sqlite3.connect(path)


# --------------------------------------------------------------------------
# VULNERABLE: builds SQL by pasting user input into the string.
# Try username:  admin' --     with any password. The quote closes the string
# and "--" turns the rest of the query (the password check) into a comment.
# --------------------------------------------------------------------------
def login_vulnerable(conn: sqlite3.Connection, username: str, password: str):
    pw_hash = hashlib.sha256(password.encode()).hexdigest()
    query = (f"SELECT username, secret_note FROM users "
             f"WHERE username = '{username}' AND pw_sha256 = '{pw_hash}'")
    print("[vulnerable] running SQL:", query)          # so you can watch it break
    return conn.execute(query).fetchone()


# --------------------------------------------------------------------------
# FIXED: parameterised query. The "?" placeholder sends the username to the
# database as DATA, never as SQL code, so quotes and "--" lose their power.
# The password is checked in Python with a salted, slow hash.
# --------------------------------------------------------------------------
def login_fixed(conn: sqlite3.Connection, username: str, password: str):
    row = conn.execute("SELECT username, secret_note, pw_salt, pw_scrypt FROM users "
                       "WHERE username = ?", (username,)).fetchone()
    if row is None:
        return None
    name, note, salt, stored = row
    if hmac.compare_digest(_scrypt(password, salt), stored):
        return (name, note)
    return None


# --------------------------------------------------------------------------
# VULNERABLE search: try   ' OR '1'='1   to dump every user's note.
# --------------------------------------------------------------------------
def search_vulnerable(conn: sqlite3.Connection, term: str):
    query = f"SELECT username, secret_note FROM users WHERE username = '{term}'"
    print("[vulnerable] running SQL:", query)
    return conn.execute(query).fetchall()


# FIXED search: placeholder again.
def search_fixed(conn: sqlite3.Connection, term: str):
    return conn.execute("SELECT username, secret_note FROM users WHERE username = ?",
                        (term,)).fetchall()
