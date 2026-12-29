---
name: "Gleam"
year: 2024
by: "Louis Pilfold and the community"
shelf: "Functional and logic"
typing: "static, strong"
runs: "runs on the Erlang virtual machine or as JavaScript"
files: ".gleam"
books: [C9]
order: 45
---

A small, typed, friendly language on Erlang's dependable platform.

## What it is

Gleam joins two ideas: the never-go-down design of Erlang and a type checker that catches mistakes early. The language is deliberately small. Version 1.0 came out in 2024.

> **Real-life example:** Teams choose Gleam for web back ends when they like Elixir's platform but want types.

## A first taste

```text
import gleam/io
import gleam/list

pub fn main() {
  ["Binary", "Logic", "Gleam"]
  |> list.each(fn(title) { io.println("On the shelf: " <> title) })
}
```

To run it:

```bash
gleam run
```

## Good at

- Easy to learn
- Clear error messages
- Sturdy platform underneath

## Watch out for

- Young, with a small library collection
- Few jobs so far

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A small web API that returns a list of books.

### Level 2: Confident

- Custom types
- Results instead of exceptions
- Pipelines

### Level 3: Advanced

- Typed messages between processes
- Run on Erlang and JavaScript
- Publish a package

### Level 4: Master's level

- Types for message passing
- Fault tolerance
- Compiler internals

**A master's-size project:** Compare one service in Gleam and Elixir and list which bugs the types caught.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A history of Erlang](https://doi.org/10.1145/1238844.1238850) (Armstrong, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Gleam documentation](https://gleam.run/documentation/) (Gleam project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
