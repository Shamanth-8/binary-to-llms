---
name: "Regular expressions"
year: 1951
by: "Stephen Kleene (theory), Ken Thompson (first tools)"
shelf: "Web, documents and formats"
typing: "patterns, not programming"
runs: "run inside other languages"
files: "used everywhere"
books: [C7]
order: 56
---

A tiny pattern language for finding text.

## What it is

Regular expressions started as a piece of maths. Thompson put them into a text editor in the 1960s, and now almost every language and editor understands them. \d means a digit, + means one or more, and brackets capture a part.

> **Real-life example:** The box that tells you a phone number is not valid is often checking a regular expression.

## A first taste

```python
import re

text = "Lent 2026-01-04, returned 2026-01-18"
for year, month, day in re.findall(r"(\d{4})-(\d{2})-(\d{2})", text):
    print(day, month, year)
```

To run it:

```bash
python3 hello.py
```

## Good at

- Searching and replacing text
- Checking what people type
- Works in most editors

## Watch out for

- Long patterns are hard to read
- Wrong tool for nested text such as HTML

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Match an exact word
2. Match any digit
3. Repeat with + and *
4. Test on sample text

**Build this first:** Find every date in a document.

### Level 2: Confident

- Groups and choices
- Anchors
- Replace text

### Level 3: Advanced

- Look-around
- Avoid patterns that run for ages
- Know when to use a parser

### Level 4: Master's level

- Automata theory
- Matching engines
- Finding slow patterns automatically

**A master's-size project:** Write a matcher based on state machines and show an input where a backtracking engine is far slower.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Regular expression search algorithm](https://doi.org/10.1145/363347.363387) (Thompson, 1968). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Introduction to the Theory of Computation* (Sipser, first published 1996). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
