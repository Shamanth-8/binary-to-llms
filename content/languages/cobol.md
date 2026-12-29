---
name: "COBOL"
year: 1959
by: "The CODASYL committee, building on Grace Hopper's work"
shelf: "Big general-purpose languages"
typing: "static"
runs: "compiled"
files: ".cob, .cbl"
books: [M7]
order: 21
---

Business programs written in near-English, still handling a great deal of money.

## What it is

COBOL was designed so that managers could read it: ADD TAX TO TOTAL is real code. It handles exact decimal money very well. Banks, insurers and governments wrote huge systems in it, and replacing them is risky, so they are still running.

> **Real-life example:** A cash withdrawal may still pass through COBOL on a bank's mainframe.

## A first taste

```text
identification division.
program-id. hello.
data division.
working-storage section.
01 books pic 9(3) value 42.
procedure division.
    display "Hello, library! Books: " books.
    stop run.
```

To run it:

```bash
cobc -x -free hello.cob && ./hello
```

## Good at

- Exact decimal money
- Proven over many decades
- Demand for people who can maintain it

## Watch out for

- Very wordy
- Needs mainframe knowledge in most jobs

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A payslip calculator with exact rounding.

### Level 2: Confident

- Records and files
- Paragraphs and PERFORM
- Exact money sums

### Level 3: Advanced

- Work with databases
- Batch jobs
- Test old programs

### Level 4: Master's level

- Understand very large old systems
- Automatic translation
- Risk of migration

**A master's-size project:** Document one open-source COBOL program so well that a newcomer can change it, and test that on someone.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The early history of COBOL](https://doi.org/10.1145/960118.808378) (Sammet, 1978). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [GnuCOBOL](https://gnucobol.sourceforge.io/) (GnuCOBOL project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
