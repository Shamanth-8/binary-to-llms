---
name: "Zig"
year: 2016
by: "Andrew Kelley"
shelf: "Close to the machine"
typing: "static, strong"
runs: "compiled to machine code"
files: ".zig"
books: [M5]
order: 5
---

A modern, simpler take on C with no hidden behaviour.

## What it is

In Zig, if the code does not say that something happens, it does not happen: no hidden memory allocation and no hidden control flow. Ordinary Zig code can also run while the program is being compiled, which replaces C's preprocessor. The language is still changing, so examples can need small edits between versions.

> **Real-life example:** The Bun JavaScript runtime and the TigerBeetle financial database are written mostly in Zig.

## A first taste

```text
const std = @import("std");

pub fn main() void {
    const books = 3;
    std.debug.print("Hello, library! {d} books\n", .{books});
}
```

To run it:

```bash
zig run hello.zig
```

## Good at

- Clear, explicit low-level code
- Easy cross-compiling
- Uses C libraries directly

## Watch out for

- Still changing between versions
- Smaller community and fewer libraries

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Rewrite one of your small C programs and compare the two.

### Level 2: Confident

- Pass allocators by hand
- Handle errors as values
- Write tests beside the code

### Level 3: Advanced

- Run code while compiling
- Call C libraries
- Build for other machines

### Level 4: Master's level

- Study its compiler
- Compare memory strategies
- Language design trade-offs

**A master's-size project:** Port a small C library to Zig and report on size, speed and the mistakes the compiler caught.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Zig language reference](https://ziglang.org/documentation/master/) (Zig project). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Efficiently computing static single assignment form and the control dependence graph](https://doi.org/10.1145/115372.115320) (Cytron and others, 1991). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
