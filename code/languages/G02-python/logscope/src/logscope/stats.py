"""Summaries and filters over LogRecords."""
from __future__ import annotations

from collections import Counter
from collections.abc import Iterable, Iterator
from dataclasses import dataclass, field
from datetime import datetime

from .parser import Level, LogRecord


@dataclass
class Summary:
    total: int = 0
    by_level: Counter[str] = field(default_factory=Counter)
    by_component: Counter[str] = field(default_factory=Counter)
    top_errors: Counter[str] = field(default_factory=Counter)
    first: datetime | None = None
    last: datetime | None = None

    @property
    def error_rate(self) -> float:
        """Fraction of records that are ERROR."""
        return self.by_level["ERROR"] / self.total if self.total else 0.0

    def merge(self, other: Summary) -> Summary:
        """Combine two summaries (used when several files are read at once)."""
        out = Summary(
            total=self.total + other.total,
            by_level=self.by_level + other.by_level,
            by_component=self.by_component + other.by_component,
            top_errors=self.top_errors + other.top_errors,
        )
        times = [t for t in (self.first, self.last, other.first, other.last) if t is not None]
        out.first = min(times) if times else None
        out.last = max(times) if times else None
        return out

    def to_dict(self) -> dict[str, object]:
        return {
            "total": self.total,
            "by_level": dict(self.by_level),
            "by_component": dict(self.by_component),
            "top_errors": self.top_errors.most_common(3),
            "error_rate": round(self.error_rate, 4),
            "first": self.first.isoformat() if self.first else None,
            "last": self.last.isoformat() if self.last else None,
        }


def summarize(records: Iterable[LogRecord]) -> Summary:
    """One pass over the records, so it also works on a generator."""
    s = Summary()
    for r in records:
        s.total += 1
        s.by_level[r.level.name] += 1
        s.by_component[r.component] += 1
        if r.level is Level.ERROR:
            s.top_errors[r.message] += 1
        if s.first is None or r.timestamp < s.first:
            s.first = r.timestamp
        if s.last is None or r.timestamp > s.last:
            s.last = r.timestamp
    return s


def filter_records(
    records: Iterable[LogRecord],
    min_level: Level = Level.DEBUG,
    component: str | None = None,
) -> Iterator[LogRecord]:
    """Keep records at or above min_level, optionally from one component only."""
    return (
        r for r in records
        if r.level >= min_level and (component is None or r.component == component)
    )
