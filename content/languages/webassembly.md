---
name: "WebAssembly"
year: 2017
by: "The W3C and the main browser makers"
shelf: "Web, documents and formats"
typing: "static, low level"
runs: "run in a browser or a sandbox"
files: ".wasm, .wat"
books: [T1]
order: 54
---

A compact machine-like format that lets fast languages run in the browser.

## What it is

Few people write WebAssembly by hand. You write C++, Rust or Go and compile it to a .wasm file, which the browser runs at close to native speed inside a safe sandbox. It also runs outside browsers, on servers and devices.

> **Real-life example:** Figma's design editor runs its C++ engine in the browser through WebAssembly.

## A first taste

```text
(module
  (func $add (param $a i32) (param $b i32) (result i32)
    local.get $a
    local.get $b
    i32.add)
  (export "add" (func $add)))
```

To run it:

```bash
wat2wasm add.wat -o add.wasm
```

## Good at

- Heavy work on a web page
- Bringing old programs to the web
- Safe sandbox

## Watch out for

- Needs JavaScript to touch the page
- Harder to debug

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Run a ready-made module in a browser
2. Read its text form
3. Write an add function
4. Call it from JavaScript

**Build this first:** Compile a small Rust function and call it from a web page.

### Level 2: Confident

- Share memory with JavaScript
- Compile C or Rust to it
- Measure the speed

### Level 3: Advanced

- Run it outside the browser
- Threads and vectors
- Shrink modules

### Level 4: Master's level

- Formal semantics
- Sandboxing
- Compilers for it

**A master's-size project:** Compare one program as native code, WebAssembly and JavaScript, and explain the gaps.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Bringing the web up to speed with WebAssembly](https://doi.org/10.1145/3062341.3062363) (Haas and others, 2017). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [WebAssembly specification](https://webassembly.github.io/spec/core/) (W3C community). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
