---
name: "Nim"
year: 2008
by: "Andreas Rumpf"
shelf: "Close to the machine"
typing: "static, strong"
runs: "translated to C, then compiled"
files: ".nim"
books: [M5]
order: 7
---

Looks a lot like Python and runs like C.

## What it is

Nim uses indentation and short, readable lines, then translates your program into C and compiles that. You get small, fast programs without the ceremony of most compiled languages.

> **Real-life example:** People pick Nim for small command-line tools, games and hobby hardware projects.

## A first taste

```nim
let books = ["Binary", "Logic", "Nim"]
for i, title in books:
  echo i + 1, ". ", title
```

To run it:

```bash
nim r hello.nim
```

## Good at

- Readable and fast
- Small single-file programs
- Powerful macros

## Watch out for

- Small community
- Fewer ready-made libraries

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A number guessing game.

### Level 2: Confident

- Types, sequences and tables
- Procedures and iterators
- Package your tool

### Level 3: Advanced

- Templates and macros
- Choose a memory manager
- Compile to C and JavaScript

### Level 4: Master's level

- Metaprogramming theory
- Effect systems
- Compiler internals

**A master's-size project:** Design a tiny language inside Nim with macros and explain its error messages.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Nim manual](https://nim-lang.org/docs/manual.html) (Nim project). Official or free guide. Read its contents page first, then keep it open while you work.
2. *Crafting Interpreters* (Nystrom, first published 2021). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
