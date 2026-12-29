from datetime import datetime

from logscope.parser import Level, parse_line, parse_lines


def test_parse_good_line():
    r = parse_line("2026-12-27 09:03:01 ERROR [db] connection refused")
    assert r is not None
    assert r.timestamp == datetime(2026, 12, 27, 9, 3, 1)
    assert r.level is Level.ERROR
    assert r.component == "db"
    assert r.message == "connection refused"


def test_bad_lines_return_none():
    assert parse_line("") is None
    assert parse_line("garbage") is None
    assert parse_line("2026-12-27 09:03:01 FATAL [db] unknown level") is None


def test_parse_lines_is_lazy_and_skips_garbage():
    lines = ["2026-12-27 09:00:00 INFO [a] one", "junk", "2026-12-27 09:00:01 WARN [b] two"]
    gen = parse_lines(lines)
    assert iter(gen) is gen                     # it is a generator, not a list
    assert [r.message for r in gen] == ["one", "two"]


def test_levels_are_ordered():
    assert Level.ERROR > Level.WARN > Level.INFO > Level.DEBUG
