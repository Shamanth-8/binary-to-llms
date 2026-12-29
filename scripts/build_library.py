#!/usr/bin/env python3
"""Build scripts/library.json for the Binary to LLMs library.

The Markdown files in content/ stay the source of truth. This script reads
them and writes one JSON index (the catalogue) that the website build
(scripts/build.mjs, run with `npm run build`) turns into the pages in site/:

* content/floors/<year>.md        -> one floor per year: title, era, books
                                     (front matter) and the story on its wall
* content/reference/timeline.md   -> the event plaques on each floor
* content/books/**                -> books (M main path, C CS core,
                                     G language guides, T tracks)
* content/reference/glossary.md   -> glossary terms for search
* content/reference/contents.md   -> "Start here" path, routes, shelf names
* content/updates/                -> the daily notes

Floors: a "Basement" for ideas before 1936, then one floor per year from
1936 to the current year (or the latest year in the timeline, if later).
A floor's books are the ones its front matter lists, then any others the
timeline links from that year. A year with no floor file, no events and no
books is a "landing".

Standard library only. Deterministic and idempotent: the same Markdown
always gives byte-for-byte the same library.json, and the file is only
rewritten when its content changes.

Usage:
    python3 scripts/build_library.py          # build (writes if changed)
    python3 scripts/build_library.py --check  # exit 1 if library.json is stale
"""

from __future__ import annotations

import argparse
import json
import posixpath
import re
import sys
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
ROOT = SCRIPTS_DIR.parent
OUT = SCRIPTS_DIR / "library.json"

# Where things live (repository-relative).
BOOKS_DIR = "content/books"
FLOORS_DIR = "content/floors"
UPDATES_DIR = "content/updates"
CONTENTS = "content/reference/contents.md"   # reading order, routes, shelf names
TIMELINE = "content/reference/timeline.md"
GLOSSARY = "content/reference/glossary.md"
TOPICS = "content/reference/topics.md"

SCHEMA_VERSION = 1
FIRST_YEAR = 1936          # first numbered floor; earlier years go to the basement
CURRENT_YEAR = 2026        # floors run at least up to this year

PARTS = {
    "M": {"name": "Main path", "short": "Main path", "order": 0,
          "blurb": "The story from binary to today's AI, one lesson at a time."},
    "C": {"name": "CS core", "short": "CS core", "order": 1,
          "blurb": "The university computer science syllabus, explained from zero."},
    "G": {"name": "Language guides", "short": "Languages", "order": 2,
          "blurb": "One programming language per guide, from first line to real projects."},
    "T": {"name": "Build-along tracks", "short": "Tracks", "order": 3,
          "blurb": "A whole field per track (web, games, security, AI...), built step by step."},
}

# Files that are documents, not books. They open in the reader from the info desk.
DOCS = [
    (CONTENTS, "Table of contents"),
    (TIMELINE, "The whole story on one page"),
    (GLOSSARY, "Plain-English definitions"),
    (TOPICS, "Books still to be written"),
    ("CHANGELOG.md", "What was added, by date"),
    (UPDATES_DIR + "/README.md", "About the daily notes"),
]

# If README.md has no parsable "Start here" list, this order is used.
DEFAULT_START_HERE = ["M0", "M1", "M2", "M3", "M7", "M4", "M5", "M6", "G2",
                      "M8", "M9", "M10", "M11", "M12", "M13", "M14", "M15",
                      "M16", "M17", "M18", "M19", "M20", "M21", "M22", "M23", "M24"]


H1_RE = re.compile(r"^#\s+(?:Lesson|CS Core|Guide|Track|Book)?\s*([MCGT])(\d+)\s*:\s*(.+?)\s*$")
LINK_RE = re.compile(r"\[([^\]]*)\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
ID_RE = re.compile(r"\b([MCGT])(\d{1,2})\b")
YEAR_RE = re.compile(r"\b(1[0-9]{3}|20[0-9]{2})(s)?\b")
MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split()


# --------------------------------------------------------------------------
# Small helpers
# --------------------------------------------------------------------------

def read(path: Path) -> str:
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def strip_md(text: str) -> str:
    """Markdown inline -> plain text (links keep their label)."""
    text = LINK_RE.sub(lambda m: m.group(1), text)
    text = re.sub(r"`([^`]*)`", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"(?<![\w*])\*([^*]+)\*(?!\w)", r"\1", text)
    text = re.sub(r"(?<!\w)_([^_]+)_(?!\w)", r"\1", text)
    text = re.sub(r"<[^>]+>", "", text)
    return re.sub(r"\s+", " ", text).strip()


def without_code(text: str) -> str:
    """Markdown with fenced and inline code removed (so code is never read as links)."""
    text = re.sub(r"^\s*(```|~~~).*?^\s*\1", " ", text, flags=re.S | re.M)
    return re.sub(r"`[^`\n]*`", " ", text)


def short_time(time: str) -> str:
    """'about 45 minutes, plus an hour of building' -> 'about 45 minutes'."""
    t = re.split(r",|;| \(| plus | at | for the | then ", time, maxsplit=1)[0].strip()
    return re.sub(r"\s+to read$", "", t)


def resolve(from_path: str, href: str) -> str | None:
    """Resolve a relative link in file `from_path` to a repo-relative path."""
    if re.match(r"^[a-z]+:", href) or href.startswith("#"):
        return None
    target = href.split("#", 1)[0].split("?", 1)[0]
    if not target:
        return None
    joined = posixpath.normpath(posixpath.join(posixpath.dirname(from_path), target))
    if joined.startswith(".."):
        return None
    return joined


def book_key(book_id: str) -> tuple:
    return (PARTS[book_id[0]]["order"], int(book_id[1:]))


def parse_table_rows(lines: list[str]) -> list[list[str]]:
    rows = []
    for line in lines:
        s = line.strip()
        if not (s.startswith("|") and s.endswith("|")):
            continue
        cells = [c.strip() for c in s[1:-1].split("|")]
        if all(re.fullmatch(r":?-{2,}:?", c) for c in cells if c):
            continue
        rows.append(cells)
    return rows


# --------------------------------------------------------------------------
# Years
# --------------------------------------------------------------------------

def parse_year(label: str) -> int | None:
    """Turn a timeline date label into the year of the floor it lives on.

    "1958 / 1959" -> 1958, "Late 1940s" -> 1947, "Mid 1990s" -> 1994,
    "Early 2000s" -> 2000, "1970s to 1980s" -> 1970, "1 Jan 1983" -> 1983,
    "Feb 2026" -> 2026, "Late 1990s to 2000s" -> 1997. Ranges and decades
    go on their first year.
    """
    text = strip_md(label).lower()
    m = YEAR_RE.search(text)
    if not m:
        return None
    year = int(m.group(1))
    if m.group(2):  # a decade such as "1940s"
        before = text[: m.start()]
        if re.search(r"\blate\s*$", before):
            year += 7
        elif re.search(r"\bmid(?:dle)?[\s-]*$", before):
            year += 4
    return year


def parse_era_year(era: str) -> int | None:
    """First year in a lesson's "Era" line ("late 1940s to 1950s" -> 1947)."""
    return parse_year(era) if era else None


# --------------------------------------------------------------------------
# Books
# --------------------------------------------------------------------------

def find_lesson_files() -> list[Path]:
    base = ROOT / BOOKS_DIR
    if not base.is_dir():
        return []
    return sorted(p for p in base.rglob("*.md")
                  if not any(x.startswith(".") for x in p.relative_to(base).parts))


def section_after(lines: list[str], heading_re: str) -> list[str]:
    """Lines under the first H2 matching heading_re, up to the next H2 or rule."""
    out, inside = [], False
    for line in lines:
        if re.match(r"^##\s", line):
            if inside:
                break
            inside = bool(re.match(heading_re, line, re.I))
            continue
        if inside:
            if line.strip() == "---":
                break
            out.append(line)
    return out


def meta_field(meta_line: str, names: list[str]) -> str:
    for part in meta_line.split(" · "):
        m = re.match(r"\*\*([^*]+?):\*\*\s*(.*)$", part.strip())
        if m and m.group(1).strip().lower() in names:
            return m.group(2).strip()
    return ""


def parse_book(path: Path, path_to_id: dict) -> dict | None:
    rel = path.relative_to(ROOT).as_posix()
    text = read(path)
    lines = text.split("\n")
    h1 = next((l for l in lines if l.startswith("# ")), "")
    m = H1_RE.match(h1)
    if not m:
        return None
    part, num, title = m.group(1), int(m.group(2)), strip_md(m.group(3))
    book_id = f"{part}{num}"

    # Metadata line: first bold-led line after the H1.
    meta_line = ""
    for line in lines[1:12]:
        if line.startswith("**"):
            meta_line = line.strip()
            break
    era = strip_md(meta_field(meta_line, ["era"]))
    time = strip_md(meta_field(meta_line, ["time to read", "time"]))
    audience = strip_md(meta_field(meta_line, ["for"]))
    before_raw = meta_field(meta_line, ["before this"])
    prereq_paths = [resolve(rel, href) for _, href in LINK_RE.findall(before_raw)]

    summary_lines = section_after(lines, r"^##\s+What you'?ll (learn|be able to|build|get)")
    summary = [strip_md(l.strip()[2:]) for l in summary_lines if l.strip().startswith(("- ", "* "))]

    # Words outside code blocks, for an honest reading-time estimate.
    prose = re.sub(r"```.*?```", " ", text, flags=re.S)
    words = len(re.findall(r"[A-Za-z0-9']+", prose))
    code_blocks = len(re.findall(r"^\s*```[A-Za-z0-9_+-]+", text, flags=re.M))
    headings = [strip_md(l[3:]) for l in lines if l.startswith("## ")]
    has_quiz = any(re.match(r"check yourself", h, re.I) for h in headings)

    links = [resolve(rel, href) for _, href in LINK_RE.findall(without_code(text))]
    code_dirs = sorted({p for p in links if p and p.startswith("code/")})
    code_dirs = sorted({posixpath.dirname(p) if p.endswith(".md") else p for p in code_dirs})

    return {
        "id": book_id,
        "part": part,
        "num": num,
        "title": title,
        "path": rel,
        "era": era,
        "era_year": parse_era_year(era),
        "reading_time": time,
        "reading_short": short_time(time),
        "minutes": max(5, round(words / 200 / 5) * 5),
        "audience": audience,
        "summary": summary,
        "_prereq_paths": [p for p in prereq_paths if p],
        "sections": len(headings),
        "code_examples": code_blocks,
        "code_dirs": code_dirs,
        "has_check_yourself": has_quiz,
        "words": words,
    }


def parse_readme_sections() -> dict:
    """contents.md: ### shelf headings for main-path lessons, keyed by path."""
    readme = ROOT / CONTENTS
    if not readme.exists():
        return {}
    out, heading = {}, ""
    for line in read(readme).split("\n"):
        if line.startswith("### ") or line.startswith("## "):
            heading = strip_md(line.lstrip("#").strip())
            heading = re.sub(r"^Part \d+:\s*", "", heading)
        for _, href in LINK_RE.findall(line):
            p = resolve(CONTENTS, href)
            if p and p not in out and line.strip().startswith("|"):
                out[p] = heading
    return out


def expand_ids(text: str, known: set) -> list[str]:
    """'M0, M1, M11 to M19 -> G2' -> ['M0','M1','M11',...,'M19','G2']."""
    ids = []
    for chunk in re.split(r"[,→;]|->|\band\b|\bthen\b|\bplus\b", text):
        rng = re.search(r"\b([MCGT])(\d+)\s+to\s+(?:[MCGT])?(\d+)\b", chunk)
        if rng:
            p, a, b = rng.group(1), int(rng.group(2)), int(rng.group(3))
            ids += [f"{p}{n}" for n in range(a, b + 1)]
        else:
            ids += [f"{p}{n}" for p, n in ID_RE.findall(chunk)]
    seen, out = set(), []
    for i in ids:
        if i in known and i not in seen:
            seen.add(i)
            out.append(i)
    return out


def parse_routes(known: set) -> list[dict]:
    readme = ROOT / CONTENTS
    if not readme.exists():
        return []
    lines = section_after(read(readme).split("\n"), r"^##\s+Suggested routes")
    routes = []
    for line in lines:
        m = re.match(r"^\s*[-*]\s+\*\*([^*]+?):?\*\*:?\s*(.+)$", line)
        if m:
            ids = expand_ids(m.group(2), known)
            if ids:
                routes.append({"name": m.group(1).rstrip(":"), "text": strip_md(m.group(2)), "books": ids})
    return routes


def parse_start_here(path_to_id: dict, known: set) -> list[str]:
    """Follow contents.md's 'Start here' list, expanding 'Lessons 1 to 3' and links."""
    readme = ROOT / CONTENTS
    if not readme.exists():
        return [b for b in DEFAULT_START_HERE if b in known]
    lines = section_after(read(readme).split("\n"), r"^##\s+Start here")
    ids = []
    for line in lines:
        if not re.match(r"^\s*(\d+\.|[-*])\s", line):
            continue
        # Visit linked books and "Lesson(s) N to M" mentions in reading order.
        tokens = []
        for m in LINK_RE.finditer(line):
            p = resolve(CONTENTS, m.group(2))
            if p in path_to_id:
                tokens.append((m.start(), [path_to_id[p]]))
        plain = LINK_RE.sub(lambda m: " " * len(m.group(0)), line)
        for m in re.finditer(r"Lessons?\s+(\d+)(?:\s+to\s+(\d+))?((?:,\s*\d+)*(?:,?\s+and\s+\d+)?)", plain):
            a = int(m.group(1))
            b = int(m.group(2)) if m.group(2) else a
            nums = list(range(a, b + 1)) + [int(x) for x in re.findall(r"\d+", m.group(3) or "")]
            tokens.append((m.start(), [f"M{n}" for n in nums]))
        for _, group in sorted(tokens):
            ids += group
    out, seen = [], set()
    for i in ids:
        if i in known and i not in seen:
            seen.add(i)
            out.append(i)
    # Anything in the default path that README didn't mention follows, in order.
    for i in DEFAULT_START_HERE:
        if i in known and i not in seen:
            seen.add(i)
            out.append(i)
    return out


# --------------------------------------------------------------------------
# Timeline
# --------------------------------------------------------------------------

def parse_timeline(path_to_id: dict) -> tuple[list[dict], list[dict]]:
    tl = ROOT / TIMELINE
    eras, events = [], []
    if not tl.exists():
        return eras, events
    era = None
    for line in read(tl).split("\n"):
        h = re.match(r"^##\s+(?:(\d+)\.\s*)?(.+?)\s*$", line)
        if h:
            title = h.group(2)
            rng = re.search(r"\((\d{4})\s+to\s+(\d{4}|today|now)\)", title)
            if rng:
                name = strip_md(title[: rng.start()]).strip()
                end = CURRENT_YEAR if not rng.group(2).isdigit() else int(rng.group(2))
                era = {"n": int(h.group(1)) if h.group(1) else len(eras) + 1,
                       "name": name, "start": int(rng.group(1)), "end": end}
                eras.append(era)
            else:
                era = None
            continue
        if era is None:
            continue
        for cells in parse_table_rows([line]):
            if len(cells) < 2 or cells[0].lower() in ("year", "date"):
                continue
            year = parse_year(cells[0])
            if year is None:
                continue
            learn = cells[2] if len(cells) > 2 else ""
            books, planned = [], []
            for _, href in LINK_RE.findall(learn):
                p = resolve(TIMELINE, href)
                if p in path_to_id and path_to_id[p] not in books:
                    books.append(path_to_id[p])
            for piece in LINK_RE.sub("", learn).split(","):
                piece = strip_md(piece).strip(" ,;")
                if piece:
                    planned.append(re.sub(r"\s*\((?:on the )?topic list\)", "", piece).strip())
            events.append({
                "label": strip_md(cells[0]),
                "year": year,
                "text": strip_md(cells[1]),
                "highlight": "**" in cells[1],
                "books": books,
                "planned": planned,
                "era": era["n"],
            })
    return eras, events


def era_for(year: int, eras: list[dict]) -> int | None:
    best = None
    for e in eras:
        if e["start"] <= year:
            best = e["n"]
    return best


# --------------------------------------------------------------------------
# Glossary and updates
# --------------------------------------------------------------------------

def parse_glossary(known: set) -> list[dict]:
    g = ROOT / GLOSSARY
    if not g.exists():
        return []
    terms, group = [], ""
    for line in read(g).split("\n"):
        if line.startswith("## "):
            group = strip_md(line[3:])
            continue
        m = re.match(r"^\s*[-*]\s+\*\*(.+?):\*\*\s*(.+)$", line)
        if not m:
            continue
        body = m.group(2).strip()
        refs = []
        tail = re.search(r"\(([^()]*)\)\s*$", body)
        if tail and ID_RE.search(tail.group(1)):
            refs = [f"{p}{n}" for p, n in ID_RE.findall(tail.group(1))]
            body = body[: tail.start()].strip()
        terms.append({
            "term": strip_md(m.group(1)),
            "definition": strip_md(body),
            "books": [r for r in refs if r in known],
            "group": group,
        })
    return terms


def parse_updates() -> list[dict]:
    d = ROOT / UPDATES_DIR
    if not d.is_dir():
        return []
    out = []
    for p in sorted(d.glob("*.md"), reverse=True):
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", p.stem):
            continue
        h1 = next((l for l in read(p).split("\n") if l.startswith("# ")), "# " + p.stem)
        out.append({"date": p.stem, "title": strip_md(h1[2:]), "path": f"{UPDATES_DIR}/{p.name}"})
    return out


# --------------------------------------------------------------------------
# Floor files (content/floors/<year>.md)
# --------------------------------------------------------------------------

def parse_front_matter(text: str) -> tuple[dict, str]:
    """A tiny YAML subset: `key: value`, quoted strings, numbers, [a, b] lists."""
    if not text.startswith("---\n"):
        return {}, text
    end = text.find("\n---", 4)
    if end < 0:
        return {}, text
    meta = {}
    for line in text[4:end].split("\n"):
        m = re.match(r"^([A-Za-z_][\w-]*):\s*(.*?)\s*$", line)
        if not m:
            continue
        key, val = m.group(1), m.group(2)
        if val.startswith("[") and val.endswith("]"):
            meta[key] = [v.strip().strip("'\"") for v in val[1:-1].split(",") if v.strip()]
        elif len(val) >= 2 and val[0] == val[-1] and val[0] in "'\"":
            meta[key] = val[1:-1]
        elif re.fullmatch(r"-?\d+", val):
            meta[key] = int(val)
        else:
            meta[key] = val
    body = text[end + 4:].lstrip("\n")
    return meta, body


def parse_floor_files(known: set, warnings: list) -> dict:
    """content/floors/*.md -> {floor key: {...}}. Keys are 'basement' or a year."""
    d = ROOT / FLOORS_DIR
    out = {}
    if not d.is_dir():
        return out
    for p in sorted(d.glob("*.md")):
        if p.stem != "basement" and not re.fullmatch(r"\d{4}", p.stem):
            continue
        meta, body = parse_front_matter(read(p))
        key = p.stem
        rel = p.relative_to(ROOT).as_posix()
        year = meta.get("year")
        if key != "basement" and year not in (None, int(key)):
            warnings.append(f"{rel}: front matter year {year} does not match the file name")
        books = []
        for b in meta.get("books") or []:
            if b in known:
                if b not in books:
                    books.append(b)
            else:
                warnings.append(f"{rel}: unknown book {b}")
        title = str(meta.get("title") or "").strip()
        short = re.sub(r"^(?:\d{4}|Basement)\s*:\s*", "", title).strip()
        out[key] = {
            "path": rel,
            "title": title,
            "short": short[:1].upper() + short[1:] if short else "",
            "era_name": str(meta.get("era") or "").strip(),
            "books": books,
            "has_story": bool(strip_md(body)),
        }
    return out


def floor_eras(floor_files: dict) -> list[dict]:
    """Group consecutive numbered floors by their era name, oldest first."""
    eras = []
    for key in sorted(k for k in floor_files if k != "basement"):
        name = floor_files[key]["era_name"]
        if not name:
            continue
        year = int(key)
        if eras and eras[-1]["name"] == name:
            eras[-1]["end"] = year
        else:
            eras.append({"n": len(eras) + 1, "name": name, "start": year, "end": year})
    for e in eras:
        e["slug"] = re.sub(r"[^a-z0-9]+", "-", e["name"].lower()).strip("-")
    return eras


# --------------------------------------------------------------------------
# Assemble
# --------------------------------------------------------------------------

def build() -> dict:
    warnings = []
    parsed = []
    for path in find_lesson_files():
        b = parse_book(path, {})
        if b:
            parsed.append(b)
    # Duplicate ids: keep the first path alphabetically, warn about the rest.
    books, seen = {}, set()
    for b in sorted(parsed, key=lambda b: b["path"]):
        if b["id"] in seen:
            warnings.append(f"duplicate book id {b['id']} in {b['path']} (ignored)")
            continue
        seen.add(b["id"])
        books[b["id"]] = b
    path_to_id = {b["path"]: b["id"] for b in books.values()}
    known = set(books)

    shelves = parse_readme_sections()
    for b in books.values():
        b["prereqs"] = [path_to_id[p] for p in b.pop("_prereq_paths") if p in path_to_id]
        b["section"] = shelves.get(b["path"], PARTS[b["part"]]["name"])
        if not b["summary"]:
            warnings.append(f"{b['id']}: no 'What you'll learn' list")

    timeline_eras, events = parse_timeline(path_to_id)
    floor_files = parse_floor_files(known, warnings)
    max_year = max([CURRENT_YEAR] + [e["year"] for e in events]
                   + [int(k) for k in floor_files if k != "basement"])
    # The lift groups floors by the eras named in the floor files; the
    # timeline's own chapters are the fallback when there are no floor files.
    eras = floor_eras(floor_files) or timeline_eras

    # Where each book appears on the timeline.
    for b in books.values():
        years = sorted({e["year"] for e in events if b["id"] in e["books"]})
        b["timeline_years"] = years
        if years:
            b["floor"] = "basement" if years[0] < FIRST_YEAR else str(years[0])
            b["placed_by"] = "timeline"
        elif b["era_year"]:
            y = min(max(b["era_year"], 0), max_year)
            b["floor"] = "basement" if y < FIRST_YEAR else str(y)
            b["placed_by"] = "era"
        else:
            b["floor"] = "reference"
            b["placed_by"] = "reference"

    ordered_ids = sorted(books, key=book_key)

    def floor_books(floor_key: str, evs: list[dict]) -> list[str]:
        """Books the floor file lists, in its order, then the timeline's others."""
        listed = list(floor_files.get(floor_key, {}).get("books", []))
        ids = {i for e in evs for i in e["books"]}
        ids |= {i for i, b in books.items() if b["floor"] == floor_key}
        return listed + sorted(ids - set(listed), key=book_key)

    def era_of(year: int) -> int | None:
        if year is None:
            ff = floor_files.get("basement")
        else:
            ff = floor_files.get(str(year))
        if ff and ff["era_name"]:
            for e in eras:
                if e["name"] == ff["era_name"]:
                    return e["n"]
        return era_for(year, eras) if year is not None else None

    def story(floor_key: str) -> dict:
        ff = floor_files.get(floor_key)
        if not ff:
            return {"story": None, "short": ""}
        return {"story": ff["path"] if ff["has_story"] else None, "short": ff["short"], "file": ff["path"]}

    floors = []
    base_events = [e for e in events if e["year"] < FIRST_YEAR]
    bf = floor_files.get("basement", {})
    floors.append({
        "key": "basement",
        "year": None,
        "label": "Basement",
        "title": bf.get("title") or f"Basement: ideas before {FIRST_YEAR}",
        "era": era_of(None),
        **story("basement"),
        "events": base_events,
        "books": floor_books("basement", base_events),
        "new_books": sorted([i for i, b in books.items() if b["floor"] == "basement"], key=book_key),
        "landing": False,
    })
    for year in range(FIRST_YEAR, max_year + 1):
        evs = [e for e in events if e["year"] == year]
        key = str(year)
        fb = floor_books(key, evs)
        ff = floor_files.get(key, {})
        if not ff:
            warnings.append(f"no floor file for {year} ({FLOORS_DIR}/{year}.md)")
        floors.append({
            "key": key,
            "year": year,
            "label": key,
            "title": ff.get("title") or key,
            "era": era_of(year),
            **story(key),
            "events": evs,
            "books": fb,
            "new_books": sorted([i for i, b in books.items() if b["floor"] == key], key=book_key),
            "landing": not evs and not fb and not ff,
        })
    for f in floors:
        for e in f["events"]:
            e.pop("era", None)

    reference = sorted([i for i, b in books.items() if b["floor"] == "reference"], key=book_key)

    for b in books.values():
        b.pop("era_year", None)
        b.pop("num", None)

    docs = [{"path": p, "title": t} for p, t in DOCS if (ROOT / p).exists()]

    # Broken links inside lessons (reported, not fatal).
    for b in books.values():
        for _, href in LINK_RE.findall(without_code(read(ROOT / b["path"]))):
            p = resolve(b["path"], href)
            if p and not (ROOT / p).exists():
                warnings.append(f"{b['id']}: link to missing file {p}")

    stats = {
        "floors": len(floors),
        "landings": sum(1 for f in floors if f["landing"]),
        "floors_with_story": sum(1 for f in floors if f.get("story")),
        "floors_with_books": sum(1 for f in floors if f["books"]),
        "events": len(events),
        "books": len(books),
        "books_by_part": {p: sum(1 for b in books.values() if b["part"] == p) for p in PARTS},
        "books_placed_by_era": sum(1 for b in books.values() if b["placed_by"] == "era"),
        "books_in_reference_wing": len(reference),
        "glossary_terms": 0,
    }

    glossary = parse_glossary(known)
    stats["glossary_terms"] = len(glossary)

    return {
        "schema": SCHEMA_VERSION,
        "title": "From binary to LLMs: the computing library",
        "first_year": FIRST_YEAR,
        "last_year": max_year,
        "parts": PARTS,
        "eras": eras,
        "timeline_eras": timeline_eras,
        "floors": floors,
        "reference_wing": reference,
        "books": [books[i] for i in ordered_ids],
        "start_here": parse_start_here(path_to_id, known),
        "routes": parse_routes(known),
        "glossary": glossary,
        "docs": docs,
        "updates": parse_updates(),
        "paths": {"books": BOOKS_DIR, "floors": FLOORS_DIR, "updates": UPDATES_DIR, "contents": CONTENTS,
                  "timeline": TIMELINE, "glossary": GLOSSARY, "topics": TOPICS},
        "code_readmes": sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / "code").rglob("README.md")
                               if not any(x.startswith(".") or x == "node_modules" for x in p.relative_to(ROOT).parts))
        if (ROOT / "code").is_dir() else [],
        "stats": stats,
        "warnings": sorted(set(warnings)),
    }


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--check", action="store_true", help="exit 1 if library.json is out of date")
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args()

    data = build()
    text = json.dumps(data, ensure_ascii=False, indent=1) + "\n"
    old = OUT.read_text(encoding="utf-8") if OUT.exists() else None

    if args.check:
        if old != text:
            print("library.json is out of date: run python3 scripts/build_library.py", file=sys.stderr)
            return 1
        return 0

    if old != text:
        OUT.write_text(text, encoding="utf-8")
        status = "written"
    else:
        status = "unchanged"
    if not args.quiet:
        s = data["stats"]
        print(f"library.json {status}: {s['floors']} floors ({s['landings']} landings), "
              f"{s['events']} events, {s['books']} books "
              f"({s['books_placed_by_era']} placed by era line, "
              f"{s['books_in_reference_wing']} in the reference wing), "
              f"{s['glossary_terms']} glossary terms")
        for w in data["warnings"]:
            print("  warning:", w)
    return 0


if __name__ == "__main__":
    sys.exit(main())
