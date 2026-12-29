---
name: "Haskell"
year: 1990
by: "A committee of researchers"
shelf: "Functional and logic"
typing: "static, strong, inferred"
runs: "compiled to machine code"
files: ".hs"
books: [C7]
order: 35
---

Pure functional programming: a function's answer depends only on its input.

## What it is

Researchers had a dozen similar languages and agreed on one, named after the logician Haskell Curry. Functions cannot quietly change things, and anything that touches the outside world is marked in its type. Values are worked out only when needed.

> **Real-life example:** Ideas proven in Haskell, such as type classes, later shaped Rust, Swift and Scala.

## A first taste

```haskell
main :: IO ()
main = mapM_ putStrLn (zipWith label [1 :: Int ..] books)
  where
    books = ["Binary", "Logic", "Haskell"]
    label n title = show n ++ ". " ++ title
```

To run it:

```bash
runghc hello.hs
```

## Good at

- Very dependable code
- Learning a new way to think
- Compilers and finance

## Watch out for

- A steep climb at first
- Memory use can be hard to predict

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A calculator that reads and solves simple sums.

### Level 2: Confident

- Types and pattern matching
- Maps, folds and recursion
- Type classes

### Level 3: Advanced

- Monads in practice
- Laziness and memory
- Property-based tests

### Level 4: Master's level

- Type theory
- Effects
- Proofs about programs

**A master's-size project:** Write an interpreter for a small language with a type checker, and test it with random programs.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A history of Haskell: being lazy with class](https://doi.org/10.1145/1238844.1238856) (Hudak and others, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [How to make ad-hoc polymorphism less ad hoc](https://doi.org/10.1145/75277.75283) (Wadler and others, 1989). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [QuickCheck: a lightweight tool for random testing of Haskell programs](https://doi.org/10.1145/351240.351266) (Claessen and others, 2000). Paper. Read it with a question in mind: what has changed since it was published?
4. *Programming in Haskell* (Hutton, first published 2007). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
