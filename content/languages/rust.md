---
name: "Rust"
year: 2015
by: "Graydon Hoare, then Mozilla and the community"
shelf: "Close to the machine"
typing: "static, strong"
runs: "compiled to machine code"
files: ".rs"
books: [G4]
order: 4
---

As fast as C, but the compiler refuses programs that would misuse memory.

## What it is

Rust gives every value one owner. When the owner goes away, the memory is freed, and the compiler checks that nobody else is still using it. Whole families of crashes and security holes are caught before the program ever runs. Hoare began it as a personal project; version 1.0 arrived in 2015.

> **Real-life example:** Parts of Firefox, the Linux kernel and many command-line tools are written in Rust.

## A first taste

```rust
fn main() {
    let books = vec!["Binary", "Logic", "Rust"];
    for (i, title) in books.iter().enumerate() {
        println!("{}. {}", i + 1, title);
    }
}
```

To run it:

```bash
rustc hello.rs && ./hello
```

## Good at

- Memory safety without a garbage collector
- Fast, dependable services and tools
- An excellent package tool, Cargo

## Watch out for

- The ownership rules take weeks to feel natural
- Compiling can be slow

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A command-line tool that counts the words in a file.

### Level 2: Confident

- Ownership, borrowing and lifetimes
- Handle errors with Result
- Use traits and generics

### Level 3: Advanced

- Async programs
- Fearless threads
- Small, well-explained unsafe blocks

### Level 4: Master's level

- Formal models of ownership
- Verified Rust
- Macros and compiler internals

**A master's-size project:** Wrap an unsafe data structure in a safe interface and argue carefully why it can never be misused.

## Learn it, level by level

**1. Beginner.** Rust is as fast as C but its compiler refuses programs that would misuse memory. Learn variables (immutable by default), functions, `if`, `match` and loops, and `cargo`, which builds and runs projects.

**2. Confident.** Learn **ownership** (every value has one owner), **borrowing** (`&` to look, `&mut` to change), structs, enums, `Option` and `Result` instead of null and exceptions, and the standard collections.

**3. Advanced.** Advanced Rust: traits and generics, lifetimes, iterators, error handling with `?`, smart pointers, fearless concurrency with threads and channels, and async Rust.

**4. Master's level.** Master's level: unsafe Rust and FFI, the borrow checker's theory, embedded and kernel Rust, and performance engineering (see G4).

## See it in code

```rust
use std::collections::HashMap;

#[derive(Debug)]
enum Reading { Temp(f64), Offline }

fn average(readings: &[Reading]) -> Option<f64> {        // borrow the slice, do not take it
    let temps: Vec<f64> = readings.iter()
        .filter_map(|r| match r { Reading::Temp(t) => Some(*t), Reading::Offline => None })
        .collect();
    if temps.is_empty() { None } else { Some(temps.iter().sum::<f64>() / temps.len() as f64) }
}

fn main() {
    let mut sensors: HashMap<&str, Vec<Reading>> = HashMap::new();
    sensors.insert("kitchen", vec![Reading::Temp(29.5), Reading::Offline, Reading::Temp(30.1)]);
    sensors.insert("garage", vec![Reading::Offline, Reading::Offline]);

    let mut names: Vec<_> = sensors.keys().collect();
    names.sort();
    for name in names {
        match average(&sensors[name]) {
            Some(avg) => println!("{name}: average {avg:.1} C"),
            None => println!("{name}: no readings, check the sensor"),
        }
    }
}
```

**What you should see:** The kitchen gets an average and the garage gets a warning instead of a crash, because `Option` forces the code to handle the "no data" case. The compiler checks all of it before the program runs.

```text
garage: no readings, check the sensor
kitchen: average 29.8 C
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The Rust language](https://doi.org/10.1145/2663171.2663188) (Matsakis and others, 2014). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [RustBelt: securing the foundations of the Rust programming language](https://doi.org/10.1145/3158154) (Jung and others, 2017). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [The Rust Programming Language](https://doc.rust-lang.org/book/) (Rust project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
