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
