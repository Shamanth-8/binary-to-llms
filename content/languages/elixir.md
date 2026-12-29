---
name: "Elixir"
year: 2012
by: "José Valim"
shelf: "Functional and logic"
typing: "dynamic, strong"
runs: "bytecode on the Erlang virtual machine"
files: ".ex, .exs"
books: [C9]
order: 38
---

Modern, friendly code on a platform built to stay running.

## What it is

Elixir runs on Erlang's virtual machine, which was made for telephone exchanges. A program is made of many tiny processes; if one fails, a supervisor starts a fresh one while the rest keep going.

> **Real-life example:** Chat and live-updating apps with huge numbers of connected users are a natural fit; Discord uses Elixir.

## A first taste

```elixir
["Binary", "Logic", "Elixir"]
|> Enum.with_index(1)
|> Enum.each(fn {title, n} -> IO.puts("#{n}. #{title}") end)
```

To run it:

```bash
elixir hello.exs
```

## Good at

- Live, always-on services
- Handles many users at once
- Excellent Phoenix web framework

## Watch out for

- Slow at heavy number work
- Fewer jobs than larger languages

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A chat room with Phoenix.

### Level 2: Confident

- Pattern matching and pipes
- Processes and messages
- Test with ExUnit

### Level 3: Advanced

- Supervisors
- Live web pages with Phoenix
- Clusters

### Level 4: Master's level

- Actor model theory
- Fault tolerance
- Set-theoretic types

**A master's-size project:** Build a chat service, kill parts of it at random and measure how fast it recovers.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A history of Erlang](https://doi.org/10.1145/1238844.1238850) (Armstrong, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Elixir guides](https://hexdocs.pm/elixir/introduction.html) (Elixir project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
