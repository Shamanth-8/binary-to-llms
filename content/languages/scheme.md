---
name: "Scheme and Racket"
year: 1975
by: "Guy Steele and Gerald Jay Sussman"
shelf: "Functional and logic"
typing: "dynamic, strong"
runs: "interpreted or compiled"
files: ".scm, .rkt"
books: [C6]
order: 42
---

A tiny, elegant Lisp made for teaching and for inventing languages.

## What it is

Scheme keeps only a handful of rules and builds everything from them. It was the language of a famous MIT textbook, Structure and Interpretation of Computer Programs. Racket grew from Scheme and is a workshop for making new languages.

> **Real-life example:** Many people met programming through a university course taught in Scheme or Racket.

## A first taste

```scheme
#lang racket
(define books '("Binary" "Logic" "Scheme"))
(for ([title books] [n (in-naturals 1)])
  (printf "~a. ~a\n" n title))
```

To run it:

```bash
racket hello.rkt
```

## Good at

- Learning the big ideas
- Building small languages
- Very consistent

## Watch out for

- Rare in industry
- Several dialects that differ slightly

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Write a small calculator that understands brackets.

### Level 2: Confident

- Recursion and lists
- Higher-order functions
- Local state

### Level 3: Advanced

- Continuations
- Hygienic macros
- Make a language in Racket

### Level 4: Master's level

- Lambda calculus
- Semantics
- Language-oriented programming

**A master's-size project:** Design a small teaching language in Racket and try it with a beginner.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Scheme: an interpreter for extended lambda calculus](https://doi.org/10.1023/A:1010035624696) (Sussman and others, 1998). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Structure and Interpretation of Computer Programs* (Abelson and Sussman, first published 1985). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [Racket documentation](https://docs.racket-lang.org/) (Racket project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
