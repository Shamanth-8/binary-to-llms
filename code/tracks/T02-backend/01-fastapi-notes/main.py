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
