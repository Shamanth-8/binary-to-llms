---
name: "Bash and shell"
year: 1989
by: "Brian Fox, following Stephen Bourne's shell"
shelf: "Everyday scripting"
typing: "untyped, all text"
runs: "interpreted"
files: ".sh"
books: [M0, T9]
order: 30
---

The language you type into a terminal, saved in a file.

## What it is

A shell starts other programs and connects them. Bash scripts save those commands so that a job can be repeated. The pipe symbol sends the output of one program straight into the next.

> **Real-life example:** Automatic backups, server setup and app releases are very often a shell script.

## A first taste

```bash
#!/usr/bin/env bash
set -euo pipefail

for title in "Binary" "Logic" "Bash"; do
  echo "On the shelf: $title"
done | sort
```

To run it:

```bash
bash hello.sh
```

## Good at

- Gluing programs together
- Automating a server
- Already there on Linux and Mac

## Watch out for

- Spaces and quotes cause surprises
- Hard to manage beyond a hundred lines

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A script that makes a dated backup of a folder.

### Level 2: Confident

- Pipes and redirection
- Loops and tests
- Quote every variable

### Level 3: Advanced

- Safe error handling
- Traps and jobs
- Test scripts

### Level 4: Master's level

- Formal meaning of the shell
- Automatic parallel pipelines
- Reliability of operations scripts

**A master's-size project:** Collect fifty public scripts, find their most common mistakes and measure how many a checker finds.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The UNIX time-sharing system](https://doi.org/10.1145/361011.361061) (Ritchie and others, 1974). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Executable formal semantics for the POSIX shell](https://doi.org/10.1145/3371111) (Greenberg and others, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Bash manual](https://www.gnu.org/software/bash/manual/) (GNU project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
