import asyncio
import json
from pathlib import Path

from logscope.aio import summarize_many
from logscope.cli import main

SAMPLES = Path(__file__).parent.parent / "samples"


def test_summarize_many_reads_files_concurrently():
    paths = [SAMPLES / "app.log", SAMPLES / "worker.log"]
    result = asyncio.run(summarize_many(paths, max_open=2))
    assert set(result) == set(paths)
    assert result[SAMPLES / "worker.log"].total == 5


def test_cli_summary_json(capsys):
    code = main(["summary", str(SAMPLES / "app.log"), str(SAMPLES / "worker.log"), "--json"])
    assert code == 0
    data = json.loads(capsys.readouterr().out)
    assert data["ALL"]["total"] == 13
    assert data["ALL"]["by_level"]["ERROR"] == 5


def test_cli_errors_filter(capsys):
    assert main(["errors", str(SAMPLES / "app.log"), "--component", "auth"]) == 0
    out = capsys.readouterr().out.strip().splitlines()
    assert out == ["2026-12-27 09:04:45 ERROR [auth] token expired"]


def test_cli_missing_file(capsys, tmp_path):
    assert main(["summary", str(tmp_path / "nope.log")]) == 2
    assert "not found" in capsys.readouterr().err
