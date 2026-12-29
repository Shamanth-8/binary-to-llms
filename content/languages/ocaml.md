---
name: "OCaml"
year: 1996
by: "Xavier Leroy and colleagues at INRIA"
shelf: "Functional and logic"
typing: "static, strong, inferred"
runs: "compiled to machine code"
files: ".ml"
books: [C6]
order: 36
---

Practical functional programming with fast programs and helpful types.

## What it is

OCaml works out types for you, checks that you handled every case, and still lets you change values when that is simpler. It is a favourite for writing tools that read other programs.

> **Real-life example:** The first Rust compiler was written in OCaml, and the trading firm Jane Street uses it for most of its software.

## A first taste

```ocaml
let books = ["Binary"; "Logic"; "OCaml"]

let () =
  List.iteri (fun i title -> Printf.printf "%d. %s\n" (i + 1) title) books
```

To run it:

```bash
ocaml hello.ml
```

## Good at

- Compilers and checkers
- Fast and safe
- Finds forgotten cases

## Watch out for

- Small job market
- Fewer libraries than big languages

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A program that simplifies maths expressions.

### Level 2: Confident

- Variants and pattern matching
- Modules
- Immutable data

### Level 3: Advanced

- Functors
- Many cores with effects
- Write a compiler

### Level 4: Master's level

- Module system theory
- Type inference
- Program verification

**A master's-size project:** Add one new type feature to a small teaching language and show that it stays safe.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A modular module system](https://doi.org/10.1017/s0956796800003683) (Leroy, 2000). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Real World OCaml* (Minsky, Madhavapeddy and Hickey, first published 2013). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [OCaml manual](https://ocaml.org/manual/) (OCaml project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
