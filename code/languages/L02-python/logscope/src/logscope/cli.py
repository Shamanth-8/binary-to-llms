"""Command-line interface: `logscope summary ...` and `logscope errors ...`."""
from __future__ import annotations

import argparse
import json
import sys
from collections.abc import Sequence
from functools import reduce
from pathlib import Path

from .aio import summarize_many_sync
from .parser import Level, parse_lines
from .stats import Summary, filter_records


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(prog="logscope", description="Summarise and filter log files.")
    sub = p.add_subparsers(dest="command", required=True)

    s = sub.add_parser("summary", help="counts by level and component, top errors")
    s.add_argument("files", nargs="+", type=Path)
    s.add_argument("--json", action="store_true", help="print JSON instead of a table")

    e = sub.add_parser("errors", help="print matching lines")
    e.add_argument("file", type=Path)
    e.add_argument("--level", default="ERROR", choices=[lv.name for lv in Level])
    e.add_argument("--component", default=None)
    return p


def print_summary(name: str, s: Summary) -> None:
    print(f"== {name}: {s.total} records, error rate {s.error_rate:.1%}")
    if s.first and s.last:
        print(f"   from {s.first} to {s.last}")
    for level in Level:
        print(f"   {level.name:<6} {s.by_level[level.name]:>5}")
    print("   components: " + ", ".join(f"{c}={n}" for c, n in s.by_component.most_common()))
    for msg, n in s.top_errors.most_common(3):
        print(f"   top error x{n}: {msg}")


def main(argv: Sequence[str] | None = None) -> int:
    args = build_parser().parse_args(argv)

    if args.command == "summary":
        missing = [f for f in args.files if not f.exists()]
        if missing:
            print(f"logscope: file not found: {missing[0]}", file=sys.stderr)
            return 2
        per_file = summarize_many_sync(args.files)
        combined = reduce(Summary.merge, per_file.values(), Summary())
        if args.json:
            out = {str(p): s.to_dict() for p, s in per_file.items()}
            out["ALL"] = combined.to_dict()
            print(json.dumps(out, indent=2))
        else:
            for path, s in per_file.items():
                print_summary(str(path), s)
            if len(per_file) > 1:
                print_summary("ALL FILES", combined)
        return 0

    if args.command == "errors":
        if not args.file.exists():
            print(f"logscope: file not found: {args.file}", file=sys.stderr)
            return 2
        with args.file.open(encoding="utf-8", errors="replace") as f:
            for r in filter_records(parse_lines(f), Level[args.level], args.component):
                print(f"{r.timestamp} {r.level.name:<5} [{r.component}] {r.message}")
        return 0

    return 1   # not reached: argparse rejects unknown commands


if __name__ == "__main__":
    raise SystemExit(main())
