---
name: "Erlang"
year: 1986
by: "Joe Armstrong, Robert Virding and Mike Williams at Ericsson"
shelf: "Functional and logic"
typing: "dynamic, strong"
runs: "bytecode on the BEAM virtual machine"
files: ".erl"
books: [C9]
order: 39
---

Built for telephone exchanges that must never go down.

## What it is

Ericsson needed software that could be repaired while calls continued. Erlang's answer is thousands of small processes that share nothing and send messages. Let it crash is its motto: restart the broken part cleanly.

> **Real-life example:** WhatsApp's servers were built on Erlang.

## A first taste

```erlang
#!/usr/bin/env escript
main(_) ->
    Books = ["Binary", "Logic", "Erlang"],
    [io:format("On the shelf: ~s~n", [Title]) || Title <- Books].
```

To run it:

```bash
escript hello.escript
```

## Good at

- Systems that must stay up
- Updating code while it runs
- Handling many connections

## Watch out for

- Unfamiliar syntax
- Weak at number crunching

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Two processes that play ping-pong with messages.

### Level 2: Confident

- Processes and messages
- Pattern matching
- Recursion

### Level 3: Advanced

- OTP behaviours
- Change code while it runs
- Find bottlenecks

### Level 4: Master's level

- Reliability in the presence of errors
- Actor theory
- Testing concurrent programs

**A master's-size project:** Reproduce a published fault-tolerance pattern and inject a hundred kinds of failure.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A history of Erlang](https://doi.org/10.1145/1238844.1238850) (Armstrong, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Programming Erlang* (Armstrong, first published 2007). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [Erlang documentation](https://www.erlang.org/doc/) (Erlang/OTP team). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
