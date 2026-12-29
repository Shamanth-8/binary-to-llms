---
name: "Groovy"
year: 2007
by: "James Strachan and the community"
shelf: "Everyday scripting"
typing: "dynamic, optional static"
runs: "bytecode on the JVM"
files: ".groovy"
books: [T9]
order: 34
---

A relaxed, script-like cousin of Java.

## What it is

Groovy lets you write short scripts that use any Java library. Most people meet it inside other tools, where it describes how software is built.

> **Real-life example:** Jenkins pipelines, which test and release software automatically, are written in Groovy.

## A first taste

```groovy
def books = ['Binary', 'Logic', 'Groovy']
books.eachWithIndex { title, i ->
    println "${i + 1}. ${title}"
}
```

To run it:

```bash
groovy hello.groovy
```

## Good at

- Build scripts
- Short tests for Java code
- Easy for Java programmers

## Watch out for

- Kotlin has taken over some of its work
- Mistakes often appear only when it runs

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A Jenkins pipeline that runs your tests.

### Level 2: Confident

- Closures and collections
- Read and write files
- Write a build script

### Level 3: Advanced

- Build your own small language
- Test with Spock
- Static compilation

### Level 4: Master's level

- Metaprogramming
- History and design
- Build system research

**A master's-size project:** Speed up a slow Gradle build and show which change mattered most.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A history of the Groovy programming language](https://doi.org/10.1145/3386326) (King, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Groovy documentation](https://groovy-lang.org/documentation.html) (Apache). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
