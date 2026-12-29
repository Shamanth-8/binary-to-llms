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

## Learn it, level by level

**1. Beginner.** C++ adds classes, templates and a big standard library to C, while staying fast. Games, browsers, trading systems and engines use it. Start with types, loops, functions, `std::string` and `std::vector`.

**2. Confident.** Learn classes, references, the standard containers (`vector`, `map`, `unordered_map`) and algorithms (`sort`, `find_if`), and **RAII**: objects that clean up after themselves when they go out of scope.

**3. Advanced.** Advanced C++: smart pointers (`unique_ptr`, `shared_ptr`), move semantics, templates and concepts, lambdas, concurrency, and modern C++17 and C++20 style.

**4. Master's level.** Master's level: the memory model, template metaprogramming, compiler behaviour and high-performance design (see M6).

## See it in code

```cpp
#include <algorithm>
#include <iostream>
#include <memory>
#include <string>
#include <unordered_map>
#include <vector>

struct Train {
    std::string name;
    int minutes;
    ~Train() { std::cout << "  (freed " << name << ")\n"; }   // RAII: cleanup is automatic
};

int main() {
    std::vector<std::unique_ptr<Train>> trains;
    trains.push_back(std::make_unique<Train>(Train{"Shatabdi", 300}));
    trains.push_back(std::make_unique<Train>(Train{"Vande Bharat", 270}));
    trains.push_back(std::make_unique<Train>(Train{"Express", 420}));

    std::sort(trains.begin(), trains.end(),
              [](const auto& a, const auto& b) { return a->minutes < b->minutes; });
    for (const auto& t : trains) std::cout << t->name << ": " << t->minutes << " min\n";

    std::unordered_map<std::string, int> fares{{"sleeper", 450}, {"AC 3-tier", 1150}};
    std::cout << "AC 3-tier fare: Rs " << fares["AC 3-tier"] << "\n";
    std::cout << "leaving main...\n";
}
```

**What you should see:** Trains sorted by travel time with a lambda, a quick map lookup, and then each train freed automatically when the program ends: no `delete` anywhere.

```text
  (freed Shatabdi)
  (freed Vande Bharat)
  (freed Express)
Vande Bharat: 270 min
Shatabdi: 300 min
Express: 420 min
AC 3-tier fare: Rs 1150
leaving main...
  (freed Vande Bharat)
  (freed Shatabdi)
  (freed Express)
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Evolving a language in and for the real world: C++ 1991-2006](https://doi.org/10.1145/1238844.1238848) (Stroustrup, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Thriving in a crowded and changing world: C++ 2006-2020](https://doi.org/10.1145/3386320) (Stroustrup, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *A Tour of C++* (Stroustrup, first published 2013). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
