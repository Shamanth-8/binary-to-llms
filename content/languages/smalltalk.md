---
name: "Smalltalk"
year: 1972
by: "Alan Kay, Dan Ingalls and Adele Goldberg at Xerox PARC"
shelf: "First languages and classics"
typing: "dynamic, strong"
runs: "runs in its own living world"
files: ".st"
books: [M9]
order: 73
---

Where object-oriented programming and windows on a screen grew up.

## What it is

In Smalltalk everything is an object, and objects only send each other messages. The programming tools live in the same world as your program, so you can change it while it runs. The modern version, Pharo, is free.

> **Real-life example:** The windows, menus and mouse you use every day were developed alongside Smalltalk.

## A first taste

```smalltalk
| books |
books := #('Binary' 'Logic' 'Smalltalk').
books withIndexDo: [:title :n |
    Transcript show: n printString , '. ' , title; cr].
```

To try it: run it in a Pharo playground.

## Good at

- Understanding objects properly
- Changing a program while it runs
- Tiny syntax

## Watch out for

- Few jobs
- Lives apart from ordinary files and tools

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Open Pharo and make a counter object with buttons.

### Level 2: Confident

- Messages and blocks
- Collections
- Explore in the live browser

### Level 3: Advanced

- Test-first design
- Change the tools themselves
- Reflection

### Level 4: Master's level

- The ideas behind objects
- Live programming
- Virtual machines

**A master's-size project:** Build a small live programming tool and study whether it shortens debugging.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The early history of Smalltalk](https://doi.org/10.1145/154766.155364) (Kay, 1993). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Pharo documentation](https://pharo.org/documentation) (Pharo project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
