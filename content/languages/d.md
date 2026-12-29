---
name: "D"
year: 2001
by: "Walter Bright"
shelf: "Close to the machine"
typing: "static, strong"
runs: "compiled to machine code"
files: ".d"
books: [M6]
order: 6
---

A redesign of C++ with quicker compiling and optional garbage collection.

## What it is

Walter Bright had written C++ compilers for years and wanted a cleaner language with the same power. D keeps the familiar look of C while adding built-in strings, arrays, unit tests and code that runs at compile time.

> **Real-life example:** D is used by a few trading, advertising and tool-making companies that want C++ speed with quicker development.

## A first taste

```d
import std.stdio;

void main() {
    auto books = ["Binary", "Logic", "D"];
    foreach (i, title; books) {
        writefln("%d. %s", i + 1, title);
    }
}
```

To run it:

```bash
rdmd hello.d
```

## Good at

- Fast compiling
- Built-in unit tests
- Reads easily if you know C or Java

## Watch out for

- Small job market
- Fewer libraries than C++ or Rust

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A program that reads a text file and prints its ten most common words.

### Level 2: Confident

- Ranges and slices
- Contracts and unit tests
- Work with C libraries

### Level 3: Advanced

- Templates and compile-time functions
- Memory safety modes
- Fibers and threads

### Level 4: Master's level

- Language design history
- Garbage collection choices
- Metaprogramming

**A master's-size project:** Write one parser three ways, by hand, with ranges and generated at compile time, and compare them.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Origins of the D programming language](https://doi.org/10.1145/3386323) (Bright and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [D language documentation](https://dlang.org/spec/spec.html) (D Language Foundation). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
