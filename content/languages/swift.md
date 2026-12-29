---
name: "Swift"
year: 2014
by: "Chris Lattner and Apple"
shelf: "Big general-purpose languages"
typing: "static, strong"
runs: "compiled to machine code"
files: ".swift"
books: [T3]
order: 15
---

Apple's language for iPhone, iPad, Mac and Watch apps.

## What it is

Swift replaced Objective-C as the main way to write Apple apps. It is quick, reads clearly and forces you to handle missing values. With SwiftUI you describe what the screen should look like and the system draws it.

> **Real-life example:** Most new iPhone apps are written in Swift.

## A first taste

```swift
let books = ["Binary", "Logic", "Swift"]
for (number, title) in books.enumerated() {
    print("\(number + 1). \(title)")
}
```

To run it:

```bash
swift hello.swift
```

## Good at

- Apple apps
- Clear and safe by default
- Fast

## Watch out for

- Building apps needs a Mac
- Less common away from Apple platforms

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A habit tracker with a list and a tick box.

### Level 2: Confident

- Optionals and value types
- Protocols
- Handle errors

### Level 3: Advanced

- Actors and async code
- Generics in depth
- Measure an app

### Level 4: Master's level

- Ownership in Swift
- Protocol-oriented design
- Compiler internals

**A master's-size project:** Compare value and reference designs of one data model for speed, memory and bugs.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The Swift Programming Language](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/) (Swift project). Official or free guide. Read its contents page first, then keep it open while you work.
2. [LLVM: A compilation framework for lifelong program analysis and transformation](https://doi.org/10.1109/cgo.2004.1281665) (Lattner and others, 2004). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
