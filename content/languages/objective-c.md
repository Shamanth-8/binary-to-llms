---
name: "Objective-C"
year: 1984
by: "Brad Cox and Tom Love"
shelf: "Big general-purpose languages"
typing: "static and dynamic"
runs: "compiled to machine code"
files: ".m, .h"
books: [T3]
order: 18
---

C plus Smalltalk-style messages: the language of early iPhone apps.

## What it is

Objective-C adds objects to C by letting them send each other messages, written in square brackets. NeXT adopted it, Apple bought NeXT, and it became the language of the Mac and then the iPhone until Swift arrived.

> **Real-life example:** Many older iPhone apps still contain Objective-C code that somebody has to look after.

## A first taste

```objectivec
#import <Foundation/Foundation.h>

int main(void) {
    @autoreleasepool {
        NSArray *books = @[@"Binary", @"Logic", @"Objective-C"];
        for (NSString *title in books) {
            NSLog(@"On the shelf: %@", title);
        }
    }
    return 0;
}
```

To run it:

```bash
clang -framework Foundation hello.m -o hello && ./hello
```

## Good at

- Maintaining older Apple apps
- Mixes freely with C and C++
- Very flexible while running

## Watch out for

- New Apple projects start in Swift
- Unusual syntax

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Read an old open-source iOS project and explain one class.

### Level 2: Confident

- Messages and classes
- Automatic reference counting
- Work with Apple's libraries

### Level 3: Advanced

- Blocks and queues
- The runtime
- Mix with Swift

### Level 4: Master's level

- Dynamic dispatch research
- Moving old code to Swift
- Language history

**A master's-size project:** Move a small module to Swift and record what became safer, slower or harder.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The origins of Objective-C at PPI/Stepstone and its evolution at NeXT](https://doi.org/10.1145/3386332) (Cox and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Programming with Objective-C](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/Introduction/Introduction.html) (Apple). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
