---
name: "AWK"
year: 1977
by: "Aho, Weinberger and Kernighan"
shelf: "Everyday scripting"
typing: "dynamic"
runs: "interpreted"
files: ".awk"
books: [M8]
order: 32
---

One-line programs for text arranged in columns.

## What it is

AWK reads a file line by line, splits each line into columns, and runs your action on the lines that match a pattern. It is named after the initials of its three authors.

> **Real-life example:** Someone looking for the busiest visitor in a web server log often reaches for AWK.

## A first taste

```awk
# books.txt holds lines such as: Binary 40
{ total += $2; print $1, "has", $2, "pages" }
END { print "Total:", total }
```

To run it:

```bash
awk -f hello.awk books.txt
```

## Good at

- Adding up columns quickly
- On almost every Unix system
- Very short programs

## Watch out for

- Awkward for larger programs
- Not made for nested data such as JSON

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Total the second column of a bank statement.

### Level 2: Confident

- Fields and patterns
- Totals with arrays
- BEGIN and END

### Level 3: Advanced

- Reports from several files
- Functions
- Know when to switch to another tool

### Level 4: Master's level

- Data-driven programming
- Stream processing
- Text algorithms

**A master's-size project:** Process a very large log with AWK, Python and a database, and compare effort, time and memory.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Awk: a pattern scanning and processing language](https://doi.org/10.1002/spe.4380090403) (Aho and others, 1979). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *The AWK Programming Language* (Aho, Kernighan and Weinberger, first published 1988). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
