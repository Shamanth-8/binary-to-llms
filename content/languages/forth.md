---
name: "Forth"
year: 1970
by: "Charles H. Moore"
shelf: "Close to the machine"
typing: "untyped"
runs: "small interactive compiler"
files: ".fs, .fth"
books: [M3]
order: 10
---

A tiny language where everything happens on a stack of numbers.

## What it is

In Forth you put values on a pile, and words take them off and put results back. 2 3 + leaves 5. New words are built from old ones, so a program grows its own vocabulary. A whole Forth system can fit in a few kilobytes.

> **Real-life example:** Forth was first used to control telescopes, and it has flown on space missions where memory was scarce.

## A first taste

```forth
: square ( n -- n*n ) dup * ;
." Hello, library! " cr
7 square . cr
```

To run it:

```bash
gforth hello.fs -e bye
```

## Good at

- Fits on tiny computers
- You can talk to the machine live
- Teaches how stacks work

## Watch out for

- Reads backwards at first
- Little protection from mistakes

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Define a word that converts Celsius to Fahrenheit.

### Level 2: Confident

- Think with the stack
- Define your own words
- Store values in memory

### Level 3: Advanced

- Words that build words
- Write a tiny Forth
- Run it on a small chip

### Level 4: Master's level

- Threaded code
- Stack machines
- Compare interpreters

**A master's-size project:** Write a Forth from scratch on a microcontroller and measure its size and speed.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The evolution of Forth](https://doi.org/10.1145/154766.155369) (Rather and others, 1993). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Starting Forth* (Brodie, first published 1981). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
