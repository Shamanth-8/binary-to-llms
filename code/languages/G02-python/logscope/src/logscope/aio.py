"""Read many log files at the same time with asyncio."""
from __future__ import annotations

import asyncio
from pathlib import Path

from .parser import parse_lines
from .stats import Summary, summarize


def _summarize_file(path: Path) -> Summary:
    with path.open(encoding="utf-8", errors="replace") as f:
        return summarize(parse_lines(f))


async def summarize_file(path: Path, limit: asyncio.Semaphore) -> tuple[Path, Summary]:
    # File reads block, so run each one in a worker thread. The semaphore caps how many run at once.
    async with limit:
        summary = await asyncio.to_thread(_summarize_file, path)
    return path, summary


async def summarize_many(paths: list[Path], max_open: int = 8) -> dict[Path, Summary]:
    limit = asyncio.Semaphore(max_open)
    results = await asyncio.gather(*(summarize_file(p, limit) for p in paths))
    return dict(results)


def summarize_many_sync(paths: list[Path], max_open: int = 8) -> dict[Path, Summary]:
    """Convenience wrapper for code that is not async itself."""
    return asyncio.run(summarize_many(paths, max_open))
