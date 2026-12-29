---
name: "C++"
year: 1985
by: "Bjarne Stroustrup"
shelf: "Close to the machine"
typing: "static"
runs: "compiled to machine code"
files: ".cpp, .hpp"
books: [M6, T4]
order: 3
---

C with classes, templates and a large toolbox, for big programs that must be fast.

## What it is

Stroustrup wanted the speed of C with better ways to organise large programs. C++ added classes, then templates, then smart pointers that clean up memory for you. It is one of the largest languages in use, and most teams agree on a smaller set of features to stick to.

> **Real-life example:** Many of the biggest video games, web browsers and film effects tools are built in C++.

## A first taste

```cpp
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> books{"Binary", "Logic", "C++"};
    for (const auto& title : books) {
        std::cout << "On the shelf: " << title << '\n';
    }
}
```

To try it: g++ -std=c++17 hello.cpp -o hello && ./hello.

## Good at

- Top speed with high-level tools
- Games, browsers, trading and simulation
- Decades of libraries

## Watch out for

- Very large, and slow to master
- Long compile times and difficult error messages

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A small inventory program that stores items in a vector and sorts them by price.

### Level 2: Confident

- Use the standard containers
- Let objects clean up after themselves
- Pass by value, reference and pointer

### Level 3: Advanced

- Templates and concepts
- Move semantics
- Threads and atomics

### Level 4: Master's level

- Compile-time programming
- Memory ordering proofs
- Language evolution

**A master's-size project:** Build a small container library and compare it with the standard one for speed and error messages.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Evolving a language in and for the real world: C++ 1991-2006](https://doi.org/10.1145/1238844.1238848) (Stroustrup, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Thriving in a crowded and changing world: C++ 2006-2020](https://doi.org/10.1145/3386320) (Stroustrup, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *A Tour of C++* (Stroustrup, first published 2013). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
