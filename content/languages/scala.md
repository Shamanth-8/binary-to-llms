---
name: "Scala"
year: 2004
by: "Martin Odersky"
shelf: "Big general-purpose languages"
typing: "static, strong"
runs: "bytecode on the JVM"
files: ".scala"
books: [T5]
order: 17
---

Object-oriented and functional programming combined, on the Java platform.

## What it is

Scala lets you mix classes with functional ideas such as values that never change and pattern matching. It became famous through Apache Spark, a tool for processing data across many machines.

> **Real-life example:** Companies that sift through billions of clicks or payments often do it with Spark, which is written in Scala.

## A first taste

```scala
@main def hello(): Unit =
  val books = List("Binary", "Logic", "Scala")
  books.sortBy(_.length).foreach(b => println(s"On the shelf: $b"))
```

To run it:

```bash
scala run hello.scala
```

## Good at

- Big data with Spark
- Very expressive types
- Uses any Java library

## Watch out for

- Slow compiling
- Teams can write it in very different styles

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Count the most common words in a book.

### Level 2: Confident

- Case classes and pattern matching
- Collections
- Options instead of null

### Level 3: Advanced

- Givens and type classes
- Effects and concurrency
- Spark jobs

### Level 4: Master's level

- The theory of its types
- Macros
- Functional architecture

**A master's-size project:** Design a type-safe library whose wrong uses do not compile, and test it on other people.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The Essence of Dependent Object Types](https://doi.org/10.1007/978-3-319-30936-1_14) (Amin and others, 2016). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Programming in Scala* (Odersky, Spoon and Venners, first published 2008). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
