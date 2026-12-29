"""Turn raw text lines into LogRecord objects."""
from __future__ import annotations

import re
from collections.abc import Iterable, Iterator
from dataclasses import dataclass
from datetime import datetime
from enum import IntEnum


class Level(IntEnum):
    """Log levels, ordered so that Level.ERROR > Level.INFO works."""
    DEBUG = 10
    INFO = 20
    WARN = 30
    ERROR = 40


# 2026-12-27 10:00:01 ERROR [db] connection refused
LINE_RE = re.compile(
    r"^(?P<ts>\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})\s+"
    r"(?P<level>DEBUG|INFO|WARN|ERROR)\s+"
    r"\[(?P<component>[\w.-]+)\]\s+"
    r"(?P<message>.*)$"
)


@dataclass(frozen=True, slots=True)
class LogRecord:
    timestamp: datetime
    level: Level
    component: str
    message: str


def parse_line(line: str) -> LogRecord | None:
    """Parse one line. Returns None for lines that do not match the format."""
    m = LINE_RE.match(line.strip())
    if m is None:
        return None
    return LogRecord(
        timestamp=datetime.strptime(m["ts"], "%Y-%m-%d %H:%M:%S"),
        level=Level[m["level"]],
        component=m["component"],
        message=m["message"],
    )


def parse_lines(lines: Iterable[str]) -> Iterator[LogRecord]:
    """A generator: reads lazily, so a 10 GB log never has to fit in memory."""
    for line in lines:
        record = parse_line(line)
        if record is not None:
            yield record
