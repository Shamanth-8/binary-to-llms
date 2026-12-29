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
