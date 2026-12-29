from pathlib import Path

import pytest

from logscope.parser import Level, parse_lines
from logscope.stats import Summary, filter_records, summarize

SAMPLES = Path(__file__).parent.parent / "samples"


@pytest.fixture
def app_records():
    return list(parse_lines(SAMPLES.joinpath("app.log").read_text().splitlines()))


def test_summary_counts(app_records):
    s = summarize(app_records)
    assert s.total == 8                         # the garbage line is skipped
    assert s.by_level["ERROR"] == 3
    assert s.by_component["db"] == 4
    assert s.top_errors.most_common(1) == [("connection refused", 2)]
    assert s.error_rate == pytest.approx(3 / 8)


def test_summary_of_nothing():
    s = summarize([])
    assert s.total == 0 and s.error_rate == 0.0 and s.first is None


def test_summarize_works_on_a_generator():
    lines = (SAMPLES / "app.log").read_text().splitlines()
    assert summarize(parse_lines(lines)).total == 8


@pytest.mark.parametrize("level, component, expected", [
    (Level.ERROR, None, 3),
    (Level.WARN, None, 4),
    (Level.ERROR, "db", 2),
    (Level.DEBUG, "web", 2),
])
def test_filter(app_records, level, component, expected):
    assert len(list(filter_records(app_records, level, component))) == expected


def test_merge():
    a = summarize(parse_lines((SAMPLES / "app.log").read_text().splitlines()))
    b = summarize(parse_lines((SAMPLES / "worker.log").read_text().splitlines()))
    m = a.merge(b)
    assert m.total == 13
    assert m.top_errors["connection refused"] == 3
    assert m.first is not None and m.first.hour == 8
    assert Summary().merge(Summary()).first is None
