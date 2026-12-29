---
name: "Clojure"
year: 2007
by: "Rich Hickey"
shelf: "Functional and logic"
typing: "dynamic, strong"
runs: "bytecode on the JVM"
files: ".clj"
books: [M7]
order: 40
---

A modern Lisp that runs on the Java platform.

## What it is

Clojure treats data as values that never change: to update a list you make a new version that quietly shares most of the old one. That removes many bugs in programs that do several things at once.

> **Real-life example:** Nubank, one of the largest digital banks, built its systems with Clojure.

## A first taste

```clojure
(def books ["Binary" "Logic" "Clojure"])

(doseq [[n title] (map-indexed vector books)]
  (println (str (inc n) ". " title)))
```

To run it:

```bash
clojure -M hello.clj
```

## Good at

- Working with data
- Trying code live as you write
- Uses any Java library

## Watch out for

- Brackets take getting used to
- Error messages can be long

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A program that groups a reading list by author.

### Level 2: Confident

- Maps, vectors and functions
- Work at the REPL
- Sequences

### Level 3: Advanced

- Macros
- Atoms and transactions
- Specs for data

### Level 4: Master's level

- Persistent data structures
- Transactional memory
- Language history

**A master's-size project:** Implement a persistent map and compare it with the built-in one.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A history of Clojure](https://doi.org/10.1145/3386321) (Hickey, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Clojure reference](https://clojure.org/reference/reader) (Clojure project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
