---
name: "Crystal"
year: 2014
by: "Ary Borenszweig and Manas"
shelf: "Big general-purpose languages"
typing: "static, inferred"
runs: "compiled to machine code"
files: ".cr"
books: [M7]
order: 22
---

The friendly look of Ruby with the speed of a compiled language.

## What it is

Crystal's makers loved writing Ruby and wanted it to run faster. The compiler works out types by itself, so the code stays short while mistakes are still caught early.

> **Real-life example:** Small teams use Crystal for web services where Ruby felt too slow.

## A first taste

```crystal
books = ["Binary", "Logic", "Crystal"]
books.each_with_index(1) do |title, number|
  puts "#{number}. #{title}"
end
```

To run it:

```bash
crystal run hello.cr
```

## Good at

- Pleasant to read
- Fast
- Catches missing values at compile time

## Watch out for

- Small community
- Compiling large programs is slow

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A web page that shows a random quote.

### Level 2: Confident

- Types that the compiler works out
- Blocks
- Shards packages

### Level 3: Advanced

- Fibers and channels
- Macros
- Call C code

### Level 4: Master's level

- Type inference across a whole program
- Compile times
- Language design

**A master's-size project:** Port a slow Ruby tool and explain where the speed came from.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Crystal reference](https://crystal-lang.org/reference/) (Crystal project). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Communicating sequential processes](https://doi.org/10.1145/359576.359585) (Hoare, 1978). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
