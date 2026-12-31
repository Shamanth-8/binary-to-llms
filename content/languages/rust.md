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

This page is a complete course. You need no other page and no earlier knowledge. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Run your first program

1. Install Rust with `rustup`, from rustup.rs. On Windows it will also ask you to install the C++ build tools.
2. Open a new terminal and type these three lines. **Cargo** is Rust's helper: it makes projects, fetches libraries, and builds and runs your code.

```bash
cargo new hello
cd hello
cargo run
```

3. The code is in `src/main.rs`:

```rust
fn main() {
    println!("Hello");
}
```
```text
Hello
```

Every program starts at `main`. `println!` shows a line of text. The `!` marks a macro, which is code that writes code. For now, treat it as an instruction like any other.

In the lessons below, short pieces go inside `main`.

#### Values and names

`let` gives a value a name. A name cannot be changed later unless you say `mut` ("mutable").

> **Real-life example:** A normal `let` is written in pen, `let mut` in pencil. Someone who reads your code sees at once what may change.

```rust
let price = 40;
let name = "Asha";
let rate = 0.5;
let mut count = 3;
let total = price * count;
count += 1;
println!("{name} pays {total}, count {count}, rate {rate}");
println!("{} {}", 7 / 2, 7.0 / 2.0);
```
```text
Asha pays 120, count 4, rate 0.5
3 3.5
```

Each value has a type, and Rust usually works it out: `i32` is a whole number, `f64` a decimal, `bool` true or false. You can also write it: `let price: i32 = 40;`. Rust never mixes number types by itself. Convert with `as` or `from`: `f64::from(price)`.

**Predict:** remove `mut` from `count`. What happens? *(Answer: "cannot assign twice to immutable variable". The compiler shows the line and even suggests adding `mut`.)*

#### Choices and loops

```rust
for m in [35, 72, 95] {
    let word = if m >= 90 {
        "excellent"
    } else if m >= 50 {
        "pass"
    } else {
        "try again"
    };
    println!("{m} {word}");
}
let mut coins = 10;
while coins >= 4 {
    coins -= 4;
}
println!("left {coins}");
for i in 1..4 {
    print!("{i} ");
}
println!();
```
```text
35 try again
72 pass
95 excellent
left 2
1 2 3 
```

In Rust `if` gives back a value, so it can stand to the right of `=`. Note that the values inside have no semicolon. `1..4` means 1, 2, 3, and `1..=4` includes the 4.

#### Functions

```rust
fn with_tax(price: f64, percent: f64) -> f64 {
    price * (100.0 + percent) / 100.0
}

fn main() {
    println!("{:.2}", with_tax(100.0, 18.0));
}
```
```text
118.00
```

You must write the types of what goes in and, after `->`, of what comes out. The last line has **no semicolon**: that makes it the answer. With a semicolon it would be an instruction that gives nothing back.

**Predict:** add a semicolon after `/ 100.0`. What does the compiler say? *(Answer: "mismatched types: expected `f64`, found `()`". `()` means "nothing", and the message points at the semicolon.)*

#### Vectors and text

```rust
let mut fruits = vec!["mango", "apple"];
fruits.push("banana");
println!("{} {} {:?}", fruits[0], fruits.len(), fruits);
println!("{:?} {:?}", fruits.get(1), fruits.get(9));

let mut text = String::from("Hi");
text.push_str(" Ravi");
println!("{text}");
```
```text
mango 3 ["mango", "apple", "banana"]
Some("apple") None
Hi Ravi
```

`fruits[9]` would stop the program with a clear message (a **panic**). `get` gives `Some(value)` or `None` instead, and you decide. `{:?}` prints a value the way a programmer wants to see it.

There are two kinds of text: `String` owns its letters and can grow, `&str` only looks at text that lives somewhere else.

**You are ready for level 2 when** you can write, without looking, a function that takes a `&[i32]` and returns the largest number.

#### Theory recap

Rust is a compiled language that runs as fast as C and C++ but refuses to compile programs that would misuse memory. It is used for command-line tools, web servers, browsers, operating systems (parts of the Linux kernel and Windows), blockchains and game engines. You install it with `rustup`, which gives you the compiler `rustc` and the build tool **Cargo**.

Variables are made with `let` and are **immutable by default**: `let x = 5;` cannot change, `let mut count = 0;` can. Rust infers most types, but you can write them: `let price: f64 = 9.5;`. Common types are integers (`i32`, `u64`, `usize`), floats (`f64`), `bool`, `char` and two kinds of text: `&str` (a borrowed slice of text) and `String` (owned, growable text).

Functions are written `fn area(w: f64, h: f64) -> f64 { w * h }`; the last expression without a semicolon is the return value. Choices use `if` (which is an expression, so `let size = if n > 10 { "big" } else { "small" };` works) and **`match`**, which checks a value against patterns and must cover every case. Loops are `loop`, `while` and `for x in 1..=5`.

Rust's compiler messages are famously helpful: they show the exact code, explain the problem and often suggest the fix. Reading them slowly is the fastest way to learn the language. `cargo new myapp` makes a project, `cargo run` builds and runs it, and `cargo check` just checks for errors quickly.

#### Worked example

> **Real-life example:** A college club wants a tiny tool that reads a list of exam marks, gives each a grade and counts how many passed.

1. Store marks in a vector (`vec!`), Rust's growable list.
2. Write a function that turns a mark into a grade with `match` on ranges.
3. Loop over the marks with `for`, using `mut` for the pass counter.
4. Print with `println!`, Rust's formatting macro.

#### Code

```rust
fn grade(mark: u32) -> &'static str {
    match mark {
        90..=100 => "A",
        75..=89 => "B",
        60..=74 => "C",
        40..=59 => "D",
        _ => "F",                       // every other value
    }
}

fn main() {
    let marks = vec![92, 67, 38, 81, 55, 100, 74];
    let mut passed = 0;
    for (i, &m) in marks.iter().enumerate() {
        let g = grade(m);
        if g != "F" {
            passed += 1;
        }
        println!("student {}: {:>3} -> {}", i + 1, m, g);
    }
    let average = marks.iter().sum::<u32>() as f64 / marks.len() as f64;
    println!("passed {} of {}, average {:.1}", passed, marks.len(), average);
}
```

**What you should see:** Each student's mark and grade, then 6 of 7 passed and the class average.

```text
student 1:  92 -> A
student 2:  67 -> C
student 3:  38 -> F
student 4:  81 -> B
student 5:  55 -> D
student 6: 100 -> A
student 7:  74 -> C
passed 6 of 7, average 72.4
```

#### Try it yourself

1. What happens if you remove `mut` from `let mut passed = 0;`? *(Answer: the compiler refuses: `cannot assign twice to immutable variable`, and suggests adding `mut`)*
2. What happens if you delete the `_ => "F"` line? *(Answer: the build fails because `match` must cover every possible `u32`; the error lists the missing values such as `101_u32..=u32::MAX`)*

#### Common mistakes

- Forgetting `mut` and then trying to change a variable.
- Adding a semicolon after a function's last expression, which turns the return value into `()` and causes a type error.
- Mixing integer types, such as adding an `i32` to a `u64`; convert explicitly with `as` or `into()`.

#### More worked examples

##### Counting words in text

> **Real-life example:** A writer wants to know which words they overuse in a blog post before publishing it.

`split_whitespace` breaks text into words, `trim_matches` strips punctuation, and a `HashMap` counts them. Sorting a vector of pairs by count, then by word, gives a stable top list.

```rust
use std::collections::HashMap;

fn main() {
    let text = "Rust is fast. Rust is safe. Learning Rust is fun, and fast code is fun to write.";
    let mut counts: HashMap<String, u32> = HashMap::new();
    for word in text.split_whitespace() {
        let w = word.trim_matches(|c: char| !c.is_alphanumeric()).to_lowercase();
        *counts.entry(w).or_insert(0) += 1;
    }
    let mut pairs: Vec<(String, u32)> = counts.into_iter().collect();
    pairs.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(&b.0)));
    for (word, n) in pairs.iter().take(4) {
        println!("{:<6} {}", word, n);
    }
    println!("total words: {}", text.split_whitespace().count());
}
```

**What you should see:** The four most used words ("is" first, then "rust") with their counts, and the total number of words.

```text
is     4
rust   3
fast   2
fun    2
total words: 17
```

**Try it yourself.** What does `*counts.entry(w).or_insert(0) += 1` do in plain words? *(Answer: find the count for this word, insert 0 if it is new, then add 1 to it in place)*

##### Tuples, arrays and shadowing in a unit converter

> **Real-life example:** A weather app shows temperatures in both Celsius and Fahrenheit and keeps a week of readings.

An array has a fixed length known at compile time; a tuple groups values of different types. **Shadowing** reuses a name with `let`, often to change a value's type, which is different from `mut`.

```rust
fn to_f(c: f64) -> f64 {
    c * 9.0 / 5.0 + 32.0
}

fn min_max(readings: &[f64]) -> (f64, f64) {
    let mut lo = readings[0];
    let mut hi = readings[0];
    for &r in readings {
        if r < lo { lo = r; }
        if r > hi { hi = r; }
    }
    (lo, hi)
}

fn main() {
    let week: [f64; 7] = [24.5, 26.0, 29.5, 31.0, 28.0, 22.5, 25.0];
    let (lo, hi) = min_max(&week);
    println!("coolest {:.1} C / {:.1} F, hottest {:.1} C / {:.1} F", lo, to_f(lo), hi, to_f(hi));
    let input = "  27 ";
    let input: f64 = input.trim().parse().expect("not a number");   // shadowing: text becomes a number
    println!("{} C is {} F", input, to_f(input));
}
```

**What you should see:** The week's coolest and hottest temperatures in both units, then the text "27" turned into a number and converted.

```text
coolest 22.5 C / 72.5 F, hottest 31.0 C / 87.8 F
27 C is 80.6 F
```

**Try it yourself.** Why does `week` have the type `[f64; 7]` rather than `Vec<f64>`? *(Answer: the readings are a fixed seven values known when writing the code; a `Vec` is for lists that can grow or shrink)*

#### Project for this level: a word-count command-line tool

This is the "Build this first" project above, done the way real Rust tools are built.

1. Run `cargo new wc_tool` and open `src/main.rs`.
2. Read the file name from `std::env::args()` and the file with `std::fs::read_to_string`.
3. Print lines, words and characters, like the Unix `wc` command.
4. Handle a missing file with a clear message instead of a panic.

**Done when:** `cargo run -- notes.txt` prints the same counts as `wc notes.txt`.

**Stretch goal:** add a `--top 10` option that lists the most common words.

### Level 2: Confident

#### Ownership

This is what makes Rust special. Three rules:

1. Every value has one **owner**, a variable.
2. When the owner's block ends, the value is cleaned up.
3. Assigning it, or passing it to a function, **moves** it to a new owner.

> **Real-life example:** A library book has one borrower on record. When you hand it to a friend and the record changes, you can no longer read it, and only your friend has to return it.

```rust
let a = String::from("Binary");
let b = a;
let c = b.clone();
println!("{b} {c}");
let x = 5;
let y = x;
println!("{x} {y}");
```
```text
Binary Binary
5 5
```

After `let b = a`, using `a` is a compile error. If both were owners, both would free the same memory. `clone` makes a real second copy. Small, simple values such as numbers are just copied, so `x` stays usable.

**Predict:** you call `show(b)` where `fn show(s: String)`, and then print `b`. Does it compile? *(Answer: no. `b` moved into the function and was cleaned up at its end. Lend it instead: next lesson.)*

#### Borrowing

`&` lends a value without giving it away. You may have **either** any number of readers (`&T`) **or** one writer (`&mut T`), never both at once.

```rust
fn length(s: &String) -> usize {
    s.len()
}

fn shout(s: &mut String) {
    s.push('!');
}

fn main() {
    let mut s = String::from("Hi");
    println!("{}", length(&s));
    shout(&mut s);
    println!("{s}");
}
```
```text
2
Hi!
```

This one rule prevents two families of bugs: reading a list while someone else changes it, and data races between threads.

When the compiler complains, do not fight it by adding `clone` everywhere. Ask: who should own this, and who only needs to look at it?

**Predict:** `let first = &v[0]; v.push(4); println!("{first}");` Why is this refused? *(Answer: `push` may move the vector's memory, and `first` would point at the old place. In C++ this compiles and sometimes crashes.)*

#### Structs, enums and match

An `enum` is a type that is one of several things, and each can carry its own data. `match` must cover every case.

```rust
enum Order {
    Waiting,
    Shipped { tracking: String },
    Cancelled(String),
}

fn describe(o: &Order) -> String {
    match o {
        Order::Waiting => "packing".to_string(),
        Order::Shipped { tracking } => format!("on its way: {tracking}"),
        Order::Cancelled(reason) => format!("cancelled: {reason}"),
    }
}

fn main() {
    let orders = [Order::Waiting, Order::Shipped { tracking: "IN42".into() }, Order::Cancelled("sold out".into())];
    for o in &orders {
        println!("{}", describe(o));
    }
}
```
```text
packing
on its way: IN42
cancelled: sold out
```

If you add a fourth case, the compiler lists every `match` that must change.

#### Errors are values

Rust has no `null` and no exceptions. `Option<T>` is `Some(value)` or `None`. `Result<T, E>` is `Ok(value)` or `Err(error)`. You cannot reach the value without dealing with the other case.

```rust
use std::num::ParseIntError;

fn sum(lines: &str) -> Result<i32, ParseIntError> {
    let mut total = 0;
    for line in lines.lines() {
        total += line.trim().parse::<i32>()?;
    }
    Ok(total)
}

fn main() {
    println!("{:?}", sum("72\n95"));
    match sum("72\nabsent") {
        Ok(n) => println!("{n}"),
        Err(e) => println!("Problem: {e}"),
    }
}
```
```text
Ok(167)
Problem: invalid digit found in string
```

The `?` means: if it is an error, return it to my caller at once, otherwise give me the value. `unwrap()` stops the program on an error. It is fine in experiments and wrong in a program others depend on.

#### Traits and iterators

A **trait** is a set of methods that a type can promise to have. **Iterators** build a chain of steps.

```rust
trait Area {
    fn area(&self) -> f64;
}
struct Square(f64);
impl Area for Square {
    fn area(&self) -> f64 { self.0 * self.0 }
}

fn total(shapes: &[impl Area]) -> f64 {
    shapes.iter().map(|s| s.area()).sum()
}

fn main() {
    println!("{}", total(&[Square(1.0), Square(2.0)]));
    let even: Vec<i32> = (1..=6).filter(|n| n % 2 == 0).map(|n| n * n).collect();
    println!("{even:?}");
}
```
```text
5
[4, 16, 36]
```

`|n| n * n` is a **closure**, a small function without a name. The chain does nothing until something such as `collect` or `sum` asks, and it compiles to a loop as fast as one written by hand.

#### Theory recap

**Ownership** is Rust's central idea. Every value has exactly one owner; when the owner goes out of scope, the value is dropped and its memory freed. Assigning a `String` to another variable **moves** it, so the old name can no longer be used. Simple types like integers are `Copy` and are copied instead.

Instead of moving, you can **borrow** a value with a reference: `&s` lends it for reading, `&mut s` for changing. The rule the compiler checks is: at any moment, either any number of shared `&` borrows or exactly one `&mut` borrow, and no reference may outlive the value. This rule is what rules out use-after-free bugs and data races at compile time.

Rust has no `null` and no exceptions. A value that may be missing is an `Option<T>` (`Some(x)` or `None`), and an operation that may fail returns a `Result<T, E>` (`Ok(x)` or `Err(e)`). You handle them with `match`, with methods like `unwrap_or`, or pass errors up with the `?` operator.

**Structs** group data, **enums** list alternatives (each variant can hold data), and **traits** describe shared behaviour, like interfaces. **Generics** (`fn largest<T: PartialOrd>(items: &[T]) -> &T`) let one function work for many types, and the compiler makes a fast specialised copy for each.

#### Worked example

> **Real-life example:** A small bank app keeps account balances. A withdrawal must never take a balance below zero, and an unknown account must be reported, not crash the program.

1. Define an `Account` struct and a `BankError` enum for the ways a withdrawal can fail.
2. Store accounts in a `HashMap`, Rust's dictionary.
3. Write `withdraw` returning `Result<u64, BankError>`; borrow the map mutably to change a balance.
4. Handle each outcome with `match`, and show a move versus a borrow.

#### Code

```rust
use std::collections::HashMap;

#[derive(Debug)]
enum BankError {
    NoSuchAccount(String),
    NotEnoughMoney { needed: u64, available: u64 },
}

struct Account {
    owner: String,
    balance: u64,
}

fn withdraw(accounts: &mut HashMap<u32, Account>, id: u32, amount: u64) -> Result<u64, BankError> {
    let acc = accounts.get_mut(&id).ok_or(BankError::NoSuchAccount(format!("#{}", id)))?;
    if acc.balance < amount {
        return Err(BankError::NotEnoughMoney { needed: amount, available: acc.balance });
    }
    acc.balance -= amount;
    Ok(acc.balance)
}

fn describe(acc: &Account) -> String {         // borrows, does not take ownership
    format!("{} has Rs {}", acc.owner, acc.balance)
}

fn main() {
    let mut accounts = HashMap::new();
    accounts.insert(1, Account { owner: String::from("Asha"), balance: 5000 });
    accounts.insert(2, Account { owner: String::from("Ravi"), balance: 800 });

    for (id, amount) in [(1, 1200), (2, 1000), (3, 50)] {
        match withdraw(&mut accounts, id, amount) {
            Ok(left) => println!("account {}: withdrew {}, Rs {} left", id, amount, left),
            Err(e) => println!("account {}: refused, {:?}", id, e),
        }
    }
    println!("{}", describe(&accounts[&1]));

    let name = String::from("Meera");
    let moved = name;                 // ownership moves; `name` can no longer be used
    println!("moved string: {}", moved);
}
```

**What you should see:** Asha's withdrawal succeeds, Ravi's is refused with the amount needed and available, account 3 is reported as missing, then Asha's new balance and the moved string.

```text
account 1: withdrew 1200, Rs 3800 left
account 2: refused, NotEnoughMoney { needed: 1000, available: 800 }
account 3: refused, NoSuchAccount("#3")
Asha has Rs 3800
moved string: Meera
```

#### Try it yourself

1. Add `println!("{}", name);` after `let moved = name;`. What does the compiler say? *(Answer: `borrow of moved value: name`, pointing at the move and suggesting `.clone()` if you really need two copies)*
2. What does the `?` after `ok_or(...)` do? *(Answer: if the account is missing it returns the `Err` from `withdraw` straight away; otherwise it unwraps the `&mut Account`)*

#### Common mistakes

- Calling `.unwrap()` everywhere, which turns every error into a crash; handle `Result` properly or use `?`.
- Fighting the borrow checker by cloning everything; often the real fix is to borrow (`&`) or to shorten how long a borrow lives.
- Holding a `&mut` borrow from a map while trying to read another entry of the same map.

#### Diagram

How the borrow rules decide what compiles:

```mermaid
flowchart TD
    V[A value with one owner] --> Q{What do you need?}
    Q -- read it --> S[Shared borrows: any number of &]
    Q -- change it --> M[One &mut borrow, nothing else at the same time]
    Q -- give it away --> MV[Move: old name becomes unusable]
    S --> E[Borrows must end before the owner is dropped]
    M --> E
```

#### More worked examples

##### Traits and generics for shapes

> **Real-life example:** A drawing app needs the area of every shape on the canvas, whatever kind it is.

A trait describes behaviour that many types share. `Box<dyn Shape>` lets one vector hold different shapes (dynamic dispatch), while a generic function with a trait bound is specialised at compile time (static dispatch).

```rust
trait Shape {
    fn area(&self) -> f64;
    fn name(&self) -> String;
}

struct Circle { r: f64 }
struct Rect { w: f64, h: f64 }

impl Shape for Circle {
    fn area(&self) -> f64 { std::f64::consts::PI * self.r * self.r }
    fn name(&self) -> String { format!("circle r={}", self.r) }
}
impl Shape for Rect {
    fn area(&self) -> f64 { self.w * self.h }
    fn name(&self) -> String { format!("rect {}x{}", self.w, self.h) }
}

fn largest<T: PartialOrd + Copy>(items: &[T]) -> T {
    let mut best = items[0];
    for &x in items { if x > best { best = x; } }
    best
}

fn main() {
    let canvas: Vec<Box<dyn Shape>> = vec![Box::new(Circle { r: 2.0 }), Box::new(Rect { w: 3.0, h: 4.5 }), Box::new(Circle { r: 1.0 })];
    for s in &canvas {
        println!("{:<12} area {:.2}", s.name(), s.area());
    }
    let total: f64 = canvas.iter().map(|s| s.area()).sum();
    println!("total area {:.2}", total);
    println!("largest number {}, largest letter {}", largest(&[3, 9, 4]), largest(&['q', 'z', 'a']));
}
```

**What you should see:** Each shape's name and area, the total area, then one generic `largest` function working on both numbers and letters.

```text
circle r=2   area 12.57
rect 3x4.5   area 13.50
circle r=1   area 3.14
total area 29.21
largest number 9, largest letter z
```

**Try it yourself.** What is the difference between `Vec<Box<dyn Shape>>` and a generic `fn f<T: Shape>`? *(Answer: the boxed version picks the method at run time and can mix types in one list; the generic version is compiled separately for each type and is slightly faster but holds one type at a time)*

##### Parsing records with your own error type

> **Real-life example:** A school imports student records from a CSV export. Bad lines must be reported clearly, not crash the import.

Implementing `Display` gives an error a readable message, and the `?` operator passes errors up. Collecting into `Result<Vec<_>, _>` stops at the first error; handling each line separately reports all of them.

```rust
use std::fmt;

#[derive(Debug)]
struct Student { name: String, age: u8 }

#[derive(Debug)]
enum ParseError { MissingField(usize), BadAge(usize, String) }

impl fmt::Display for ParseError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ParseError::MissingField(line) => write!(f, "line {}: expected name,age", line),
            ParseError::BadAge(line, v) => write!(f, "line {}: '{}' is not a valid age", line, v),
        }
    }
}

fn parse_line(n: usize, line: &str) -> Result<Student, ParseError> {
    let (name, age) = line.split_once(',').ok_or(ParseError::MissingField(n))?;
    let age: u8 = age.trim().parse().map_err(|_| ParseError::BadAge(n, age.trim().to_string()))?;
    Ok(Student { name: name.trim().to_string(), age })
}

fn main() {
    let csv = "Asha, 20\nRavi,twenty\nMeera,19\nKiran\nDev, 300";
    let mut good = Vec::new();
    for (i, line) in csv.lines().enumerate() {
        match parse_line(i + 1, line) {
            Ok(s) => good.push(s),
            Err(e) => println!("skipped {}", e),
        }
    }
    println!("imported {:?}", good.iter().map(|s| (&s.name, s.age)).collect::<Vec<_>>());
}
```

**What you should see:** Three bad lines reported with their line numbers and reasons (a word instead of a number, a missing field, and 300, which does not fit in a `u8`), then the two students imported.

```text
skipped line 2: 'twenty' is not a valid age
skipped line 4: expected name,age
skipped line 5: '300' is not a valid age
imported [("Asha", 20), ("Meera", 19)]
```

**Try it yourself.** Why is age 300 rejected even though it is a number? *(Answer: `u8` holds only 0 to 255, so `parse::<u8>` fails; the type itself rules out impossible ages)*

#### Project for this level: a to-do list saved to a file

It practises structs, enums, `Result`, files and error handling together.

1. Model a task as a struct with a title and an enum status (`Todo`, `Done`).
2. Support `add`, `done <n>` and `list` commands from the command line.
3. Save to a text file, one task per line, and load it at start-up.
4. Return `Result` from every function that can fail, and print errors nicely in `main`.

**Done when:** tasks survive closing and reopening the program, and a broken file gives a clear message.

**Stretch goal:** switch the file format to JSON with the widely used `serde` and `serde_json` crates.

### Level 3: Advanced

#### Lifetimes

A reference must not outlive what it points at. Usually the compiler sees this alone. When a function takes several references and returns one, you must say which input the answer depends on.

```rust
fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let a = String::from("binary");
    let b = String::from("logic");
    println!("{}", longer(&a, &b));
}
```
```text
binary
```

`'a` does not make anything live longer. It is a statement: "the answer is valid as long as both inputs are". The compiler checks each caller against it. If lifetimes spread through your whole program, a struct is probably borrowing something that it should own.

#### Shared ownership

| You need | Use |
|---|---|
| One owner, on the heap | `Box<T>` |
| Several owners, one thread | `Rc<T>` |
| Several owners, many threads | `Arc<T>` |
| Changing something that is shared, one thread | `RefCell<T>` (checked while running) |
| Changing something that is shared, many threads | `Mutex<T>` or `RwLock<T>` |

#### Fearless threads

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let count = Arc::new(Mutex::new(0));
    let handles: Vec<_> = (0..4)
        .map(|_| {
            let count = Arc::clone(&count);
            thread::spawn(move || {
                for _ in 0..1000 {
                    *count.lock().unwrap() += 1;
                }
            })
        })
        .collect();
    for h in handles {
        h.join().unwrap();
    }
    println!("{}", *count.lock().unwrap());
}
```
```text
4000
```

The data sits **inside** the lock, so you cannot forget to lock it. Two marker traits do the rest: `Send` means "may move to another thread" and `Sync` means "may be shared". `Rc` is not `Send`, so using it here is a compile error, not a bug at three in the morning. Rust prevents data races. It does not prevent deadlocks.

#### Async and unsafe

An `async fn` returns a **future**, which does nothing until something runs it. Rust has no built-in runner, and most projects use the library Tokio. Do not calculate for long, or hold an ordinary lock, across an `.await`.

`unsafe` allows five extra actions, such as following a raw pointer. It does not switch off the other rules. It means: "I have checked what the compiler cannot". Keep such blocks tiny, write a `// SAFETY:` comment saying why it is right, wrap them in a safe function, and run the tests under Miri, which detects many kinds of undefined behaviour.

#### Theory recap

**Lifetimes** name how long a reference is valid. Usually the compiler infers them, but when a function returns a reference you sometimes write them: `fn longest<'a>(a: &'a str, b: &'a str) -> &'a str` says the result lives no longer than both inputs. Lifetimes add no run-time cost; they are checks.

**Iterators** and **closures** give expressive, fast code: `orders.iter().filter(|o| o.paid).map(|o| o.amount).sum::<u64>()`. Rust's iterators are **zero-cost abstractions**: the compiler turns the chain into a loop as fast as one written by hand.

**Fearless concurrency**: the same ownership rules apply to threads. To share data between threads you wrap it in `Arc` (an atomically reference-counted pointer) and, to change it, in a `Mutex`. If you forget, the program does not compile, because types that are unsafe to share do not implement the `Send` and `Sync` traits. Channels (`std::sync::mpsc`) pass messages between threads.

**Async** Rust (`async fn`, `.await`) handles thousands of network connections on a few threads, using a runtime library such as Tokio. **Unsafe** blocks let you do what the compiler cannot check, such as calling C code or using raw pointers; good Rust keeps them small, documented and wrapped in a safe interface.

#### Worked example

> **Real-life example:** A video platform processes uploaded clips on all CPU cores at once and keeps a shared count of finished clips, without the data races that plague the same code in C.

1. Make a list of clip sizes and split the work across 4 threads.
2. Share a counter with `Arc<Mutex<u32>>`; each thread locks it to add its results.
3. Send each thread's total back through a channel.
4. Use an iterator chain to find the largest clip, and a function with lifetimes to return the longer of two titles.

#### Code

```rust
use std::sync::{mpsc, Arc, Mutex};
use std::thread;

fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let clips: Vec<u64> = (1..=20).map(|n| n * 37 % 101 + 10).collect();   // sizes in MB
    let done = Arc::new(Mutex::new(0u32));
    let (tx, rx) = mpsc::channel();

    let mut handles = Vec::new();
    for (worker, chunk) in clips.chunks(5).enumerate() {
        let chunk = chunk.to_vec();
        let done = Arc::clone(&done);
        let tx = tx.clone();
        handles.push(thread::spawn(move || {
            let total: u64 = chunk.iter().map(|mb| mb * 2).sum();   // pretend work
            *done.lock().unwrap() += chunk.len() as u32;
            tx.send((worker, total)).unwrap();
        }));
    }
    drop(tx);
    for h in handles {
        h.join().unwrap();
    }
    let mut results: Vec<(usize, u64)> = rx.iter().collect();
    results.sort();
    println!("per-worker output: {:?}", results);
    println!("clips finished: {}", *done.lock().unwrap());

    let biggest = clips.iter().copied().max().unwrap();
    let small: Vec<u64> = clips.iter().filter(|&&mb| mb < 30).copied().collect();
    println!("largest clip {} MB, small clips {:?}", biggest, small);
    println!("longer title: {}", longest("Rust in 10 minutes", "Ownership"));
}
```

**What you should see:** Four workers' totals collected through the channel and sorted, all 20 clips counted by the shared counter, the largest and the small clips from iterator chains, and the longer title.

```text
per-worker output: [(0, 604), (1, 636), (2, 466), (3, 700)]
clips finished: 20
largest clip 107 MB, small clips [20, 13, 23]
longer title: Rust in 10 minutes
```

#### Try it yourself

1. Replace `Arc<Mutex<u32>>` with a plain `u32` that each thread adds to. What happens? *(Answer: it does not compile: each thread would borrow the counter, but a thread may outlive the function that owns it, so the compiler reports that the variable does not live long enough; adding `move` instead gives each thread its own copy and the count is lost)*
2. Why call `drop(tx)` before reading from `rx`? *(Answer: the receiver's loop ends only when every sender is gone; the original `tx` would otherwise keep it waiting forever)*

#### Common mistakes

- Locking a `Mutex` and holding the guard across slow work, which makes threads wait.
- Using `Rc` instead of `Arc` between threads; the compiler rejects it because `Rc` is not `Send`.
- Writing large `unsafe` blocks without explaining why they are sound.

#### More worked examples

##### Writing your own iterator

> **Real-life example:** A finance app generates monthly instalment dates on demand rather than building a huge list in memory.

Any type that implements the `Iterator` trait's `next` method gets every iterator adapter for free: `take`, `filter`, `map`, `sum` and the rest. Here a struct produces the Fibonacci sequence lazily.

```rust
struct Fib { a: u64, b: u64 }

impl Iterator for Fib {
    type Item = u64;
    fn next(&mut self) -> Option<u64> {
        let out = self.a;
        self.a = self.b;
        self.b = self.b.checked_add(out)?;     // stop instead of overflowing
        Some(out)
    }
}

fn main() {
    let first: Vec<u64> = Fib { a: 0, b: 1 }.take(12).collect();
    println!("first 12: {:?}", first);
    let even_sum: u64 = Fib { a: 0, b: 1 }.take_while(|&x| x < 4_000_000).filter(|x| x % 2 == 0).sum();
    println!("sum of even terms below four million: {}", even_sum);
    println!("terms before u64 overflows: {}", Fib { a: 0, b: 1 }.count());
    let threshold = 100;
    let first_big = Fib { a: 0, b: 1 }.find(|&x| x > threshold);   // a closure capturing `threshold`
    println!("first term above {}: {:?}", threshold, first_big);
}
```

**What you should see:** The first 12 Fibonacci numbers, the sum of even terms below four million (4,613,732), how many terms fit before a 64-bit overflow, and the first term above 100.

```text
first 12: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]
sum of even terms below four million: 4613732
terms before u64 overflows: 92
first term above 100: Some(144)
```

**Try it yourself.** Why does `Fib { .. }.count()` finish instead of running forever? *(Answer: `checked_add` returns `None` on overflow, and the `?` then makes `next` return `None`, which ends the iterator)*

##### A small calculator parser with enums and recursion

> **Real-life example:** Spreadsheet apps parse formulas like `2 * (3 + 4)` before working them out. Compilers start the same way.

An enum describes the shape of an expression tree, and `Box` lets the tree contain itself. A recursive-descent parser reads numbers, brackets and operators, respecting that `*` binds tighter than `+`.

```rust
#[derive(Debug)]
enum Expr { Num(f64), Add(Box<Expr>, Box<Expr>), Sub(Box<Expr>, Box<Expr>), Mul(Box<Expr>, Box<Expr>), Div(Box<Expr>, Box<Expr>) }

struct Parser { chars: Vec<char>, pos: usize }

impl Parser {
    fn peek(&mut self) -> Option<char> {
        while self.pos < self.chars.len() && self.chars[self.pos] == ' ' { self.pos += 1; }
        self.chars.get(self.pos).copied()
    }
    fn expr(&mut self) -> Expr {                       // expr := term (('+'|'-') term)*
        let mut left = self.term();
        while let Some(op) = self.peek() {
            if op != '+' && op != '-' { break; }
            self.pos += 1;
            let right = self.term();
            left = if op == '+' { Expr::Add(Box::new(left), Box::new(right)) } else { Expr::Sub(Box::new(left), Box::new(right)) };
        }
        left
    }
    fn term(&mut self) -> Expr {                       // term := factor (('*'|'/') factor)*
        let mut left = self.factor();
        while let Some(op) = self.peek() {
            if op != '*' && op != '/' { break; }
            self.pos += 1;
            let right = self.factor();
            left = if op == '*' { Expr::Mul(Box::new(left), Box::new(right)) } else { Expr::Div(Box::new(left), Box::new(right)) };
        }
        left
    }
    fn factor(&mut self) -> Expr {                     // factor := number | '(' expr ')'
        if self.peek() == Some('(') {
            self.pos += 1;
            let e = self.expr();
            self.peek(); self.pos += 1;                // skip ')'
            return e;
        }
        let start = self.pos;
        while self.pos < self.chars.len() && (self.chars[self.pos].is_ascii_digit() || self.chars[self.pos] == '.') { self.pos += 1; }
        Expr::Num(self.chars[start..self.pos].iter().collect::<String>().parse().unwrap())
    }
}

fn eval(e: &Expr) -> f64 {
    match e {
        Expr::Num(n) => *n,
        Expr::Add(a, b) => eval(a) + eval(b),
        Expr::Sub(a, b) => eval(a) - eval(b),
        Expr::Mul(a, b) => eval(a) * eval(b),
        Expr::Div(a, b) => eval(a) / eval(b),
    }
}

fn main() {
    for src in ["2 * (3 + 4)", "2 * 3 + 4", "100 / 8 - 2.5"] {
        let tree = Parser { chars: src.chars().collect(), pos: 0 }.expr();
        println!("{:<14} = {}", src, eval(&tree));
    }
    println!("{:?}", Parser { chars: "1 + 2 * 3".chars().collect(), pos: 0 }.expr());
}
```

**What you should see:** Three formulas worked out correctly, with multiplication before addition unless brackets say otherwise, then the tree for 1 + 2 * 3 showing the multiplication nested inside the addition.

```text
2 * (3 + 4)    = 14
2 * 3 + 4      = 10
100 / 8 - 2.5  = 10
Add(Num(1.0), Mul(Num(2.0), Num(3.0)))
```

**Try it yourself.** Why does the enum need `Box<Expr>` instead of plain `Expr` inside `Add`? *(Answer: a type cannot contain itself directly, because its size would be infinite; a `Box` is a fixed-size pointer to a value on the heap)*

#### Project for this level: a multi-threaded file checksummer

It brings together threads, channels, iterators and real files.

1. Walk a folder recursively and collect every file path.
2. Split the paths across a pool of worker threads, one per CPU core.
3. In each worker, read the file in chunks and compute a simple checksum (or SHA-256 with a well-known crate).
4. Send results back over a channel and print duplicates: files with the same checksum.

**Done when:** it finds two copies of the same photo in a test folder, and gives the same results with 1 or 8 threads.

**Stretch goal:** rewrite the reading part with async and compare the speed.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### Ownership in theory

Ownership comes from **linear logic**, where a fact can be used up. Classical logic lets you use a fact as often as you like. Linear logic treats it like a coin: spend it, and it is gone. Rust's types are **affine**: a value may be used at most once, so you may also just drop it. Add borrowing for a limited time, and you get a language in which programs are practical to write.

#### Is Rust really safe?

The type checker guarantees safe code. But the standard library is full of `unsafe`, for example inside `Vec` and `Mutex`. Why trust the whole? **RustBelt** (on the reading list) answers this. It does not ask whether a type is *written* safely. It gives each type a meaning in a logic about ownership (Iris), and lists what a library with `unsafe` inside must prove so that **any** safe program using it stays safe. The proofs are checked by a machine, and the work found a real bug in the standard library: a missing condition that allowed a data race through `MutexGuard`.

#### What may unsafe code do?

The compiler wants to assume that a `&mut` has no rival, because then it can optimise well. Raw pointers can break that. **Stacked Borrows** and its successor **Tree Borrows** are precise proposals for which accesses are allowed. Miri implements both, so you can test your code against them. The final rules are not fixed yet: this is a language whose definition is still being researched while it runs in kernels and browsers.

#### Where the checker is too strict

The borrow checker is sound but not complete: it refuses some programs that are fine. The present version follows the flow of the code (non-lexical lifetimes). The next, called Polonius, tracks which loans a reference can come from, and accepts more. Every step must stay fast and explainable. A rule that nobody understands does not help.

#### Open questions to work on

- How much `unsafe` in public libraries is needed, and how much is habit?
- Can tools such as Verus, Creusot or Kani make proofs part of an ordinary working day?
- Which compiler messages help learners most? Measure it.

**A master's-size project:** Wrap an unsafe data structure in a safe interface and argue carefully why it can never be misused. Write the invariant first, then show for each public function that it holds before and after, and let Miri and a fuzzer try to prove you wrong.

#### Theory recap

At master's and PhD level, Rust is a case study in type systems. Its ownership model is related to **affine types** (a value can be used at most once) and to **region-based memory management**, where lifetimes are regions of the program. The borrow checker in today's compiler uses **non-lexical lifetimes**, and its successor, **Polonius**, reformulates borrow checking as a dataflow problem over origins to accept more correct programs.

Formal work proves that the rules really are sound. **RustBelt** (POPL 2018) built a machine-checked proof, in the Iris separation logic framework, that safe Rust is memory safe and that key standard library types using `unsafe` inside, such as `Arc`, `Mutex` and `RefCell`, are safe to use. **Stacked Borrows** and its successor **Tree Borrows** define precisely which pointer uses are allowed in unsafe code, and the **Miri** interpreter checks programs against them.

**Verification tools** go further: Prusti, Creusot, Verus and Kani let you prove functional properties such as "this function never panics" or "this sort returns a sorted permutation". The Rust for Linux project and safety-critical industries (the Ferrocene qualified toolchain) push these ideas into practice.

Compiler internals are also a rich topic: macros (declarative `macro_rules!` and procedural macros that transform syntax trees), trait resolution, monomorphisation of generics, and the MIR intermediate representation on which borrow checking runs before LLVM generates machine code.

#### Worked example

> **Real-life example:** A database team wraps a hand-written, unsafe ring buffer for its hot path. To keep the rest of the code safe, they expose only a safe interface and argue why no caller can misuse it.

1. Store items in a fixed-size array of `Option<T>` with head and tail positions, all private.
2. Expose only `push`, `pop` and `len`, which keep the invariant that `len <= capacity` and positions stay in range.
3. Write a declarative macro that builds a buffer from a list, showing compile-time code generation.
4. Check the invariant after many operations.

#### Code

```rust
struct Ring<T> {
    slots: Vec<Option<T>>,
    head: usize,      // next item to pop
    len: usize,       // invariant: len <= slots.len()
}

impl<T> Ring<T> {
    fn with_capacity(cap: usize) -> Self {
        Ring { slots: (0..cap).map(|_| None).collect(), head: 0, len: 0 }
    }
    fn push(&mut self, item: T) -> Result<(), T> {
        if self.len == self.slots.len() {
            return Err(item);                          // full: hand the item back
        }
        let tail = (self.head + self.len) % self.slots.len();
        self.slots[tail] = Some(item);
        self.len += 1;
        Ok(())
    }
    fn pop(&mut self) -> Option<T> {
        if self.len == 0 {
            return None;
        }
        let item = self.slots[self.head].take();
        self.head = (self.head + 1) % self.slots.len();
        self.len -= 1;
        item
    }
    fn len(&self) -> usize { self.len }
}

macro_rules! ring {
    ($cap:expr; $($x:expr),* $(,)?) => {{
        let mut r = Ring::with_capacity($cap);
        $( r.push($x).ok().expect("capacity too small"); )*
        r
    }};
}

fn main() {
    let mut r = ring![3; "order-1", "order-2"];
    println!("push order-3: {:?}", r.push("order-3"));
    println!("push order-4 when full: {:?}", r.push("order-4"));
    println!("pop: {:?}, {:?}", r.pop(), r.pop());
    let mut nums: Ring<u32> = Ring::with_capacity(4);
    let mut accepted = 0;
    for i in 0..1000u32 {
        if i % 3 == 0 { nums.pop(); }
        if nums.push(i).is_ok() { accepted += 1; }
        assert!(nums.len() <= 4);                       // the invariant always holds
    }
    println!("accepted {} of 1000 pushes, final length {}", accepted, nums.len());
    println!("size of Option<Box<u8>>: {} bytes, same as a pointer", std::mem::size_of::<Option<Box<u8>>>());
}
```

**What you should see:** A push that succeeds, a push refused when the buffer is full (the item is handed back in `Err`), two pops in order, the invariant holding through 1,000 operations, and Rust's niche optimisation storing `Option<Box<u8>>` in the size of one pointer.

```text
push order-3: Ok(())
push order-4 when full: Err("order-4")
pop: Some("order-1"), Some("order-2")
accepted 337 of 1000 pushes, final length 4
size of Option<Box<u8>>: 8 bytes, same as a pointer
```

#### Try it yourself

1. Why does `push` return `Result<(), T>` instead of panicking when full? *(Answer: it hands ownership of the item back to the caller, so nothing is lost and the caller decides what to do)*
2. Why is `Option<Box<u8>>` no larger than a pointer? *(Answer: a `Box` can never be null, so the compiler uses the null value to mean `None`; this is called a niche optimisation)*

#### Common mistakes

- Making fields public, which lets callers break the invariant the safe interface relies on.
- Assuming code with no `unsafe` cannot panic; indexing and `unwrap` still can, and verification tools exist to prove they don't.
- Treating macros as functions; they expand to code at compile time and can produce confusing errors if written loosely.

#### Diagram

Where Rust's checks happen in the compiler:

```mermaid
flowchart LR
    S[source] --> M[macro expansion]
    M --> T[type and trait checking]
    T --> MIR[MIR: borrow checking here]
    MIR --> MO[monomorphise generics]
    MO --> L[LLVM: optimise to machine code]
```

#### Research questions

- Can Polonius-style borrow checking accept common patterns that today's checker rejects, without slowing compilation?
- How much of a real codebase, such as Rust drivers in the Linux kernel, can be verified panic-free or functionally correct with tools like Verus or Kani?
- What is the right aliasing model for unsafe Rust: how do Stacked Borrows and Tree Borrows trade optimisation power against programs people actually write?

#### More worked examples

##### A safe interface over unsafe code: split_at_mut

> **Real-life example:** Image-processing code needs to change the left and right halves of one buffer at the same time, which the borrow checker cannot prove is safe on its own.

The standard library's `split_at_mut` is built like this: an `unsafe` block creates two non-overlapping mutable slices from raw pointers, and the safe function around it checks the one condition that makes that sound. The `SAFETY` comment records the argument.

```rust
fn split_halves(buf: &mut [u8], mid: usize) -> (&mut [u8], &mut [u8]) {
    assert!(mid <= buf.len(), "mid out of range");
    let len = buf.len();
    let ptr = buf.as_mut_ptr();
    // SAFETY: the two ranges [0, mid) and [mid, len) do not overlap and both lie
    // inside `buf`, which stays mutably borrowed for the lifetime of the result.
    unsafe {
        (std::slice::from_raw_parts_mut(ptr, mid),
         std::slice::from_raw_parts_mut(ptr.add(mid), len - mid))
    }
}

fn main() {
    let mut pixels: Vec<u8> = (0..8).map(|i| i * 10).collect();
    let (left, right) = split_halves(&mut pixels, 4);
    for p in left.iter_mut() { *p += 1; }           // brighten the left half
    for p in right.iter_mut() { *p /= 2; }          // dim the right half
    println!("{:?}", pixels);
    let (a, b) = pixels.split_at_mut(4);            // the standard library version
    a[0] = b[0];
    println!("after copying: first pixel {}", pixels[0]);
}
```

**What you should see:** The left half brightened and the right half dimmed in one buffer, then the standard library's own `split_at_mut` doing the same safely.

```text
[1, 11, 21, 31, 20, 25, 30, 35]
after copying: first pixel 20
```

**Try it yourself.** What would go wrong if the `assert!` were removed? *(Answer: a caller could pass `mid` larger than the buffer, and the unsafe code would create a slice pointing past the end of the memory: undefined behaviour)*

##### Zero-cost types with PhantomData

> **Real-life example:** Engineering software once lost a spacecraft because one team used imperial units and another metric. Rust can make mixing units a compile error that costs nothing at run time.

A generic struct with a `PhantomData` marker records a unit in the type only. Adding metres to feet does not compile, yet the struct is exactly the size of one `f64`.

```rust
use std::marker::PhantomData;
use std::ops::Add;

#[derive(Debug, Clone, Copy)]
struct Metres;
#[derive(Debug, Clone, Copy)]
struct Feet;

#[derive(Debug, Clone, Copy)]
struct Length<U> { value: f64, unit: PhantomData<U> }

impl<U> Length<U> {
    fn new(value: f64) -> Self { Length { value, unit: PhantomData } }
}
impl<U> Add for Length<U> {                       // only the same unit can be added
    type Output = Length<U>;
    fn add(self, other: Self) -> Self { Length::new(self.value + other.value) }
}
impl Length<Feet> {
    fn to_metres(self) -> Length<Metres> { Length::new(self.value * 0.3048) }
}

fn main() {
    let runway: Length<Metres> = Length::new(2500.0);
    let extension: Length<Feet> = Length::new(1000.0);
    // let wrong = runway + extension;            // does not compile: Metres vs Feet
    let total = runway + extension.to_metres();
    println!("total runway {:.1} m", total.value);
    println!("size of Length<Metres>: {} bytes, size of f64: {} bytes",
             std::mem::size_of::<Length<Metres>>(), std::mem::size_of::<f64>());
}
```

**What you should see:** The runway length after converting feet to metres first, and proof that the unit marker adds no bytes: both sizes are 8.

```text
total runway 2804.8 m
size of Length<Metres>: 8 bytes, size of f64: 8 bytes
```

**Try it yourself.** What happens if you uncomment the `wrong` line? *(Answer: the compiler refuses with a type mismatch, expecting `Length<Metres>` but finding `Length<Feet>`; the bug is caught before the program exists)*

#### Project for this level: a safe wrapper over a C library, or a verified function

Both are what research and industry mean by trustworthy systems code.

1. Option A: pick a small C library (for example a checksum function), call it through `extern "C"`, and wrap every unsafe call in a safe Rust API.
2. Write a `SAFETY` comment for each unsafe block and run the tests under Miri to catch undefined behaviour.
3. Option B: take a function such as binary search and prove with Kani or Verus that it never panics and returns a correct index.
4. Write a short report on what the tool proved, what it assumed, and what it could not check.

**Done when:** the tests pass under Miri, or the verifier proves the property you stated.

**Stretch goal:** compare the speed of your safe wrapper with calling the C function directly, and explain any difference.

## Project: a task list for the terminal, step by step

You will build a small tool that keeps tasks in a file, with clear errors and no crashes. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: a task.** It has a text and is done or not. How do you write one as a single line in a file, and read it back? Which can fail?

<details><summary>Show step 1</summary>

```rust
#[derive(Debug, PartialEq)]
struct Task { text: String, done: bool }

impl Task {
    fn to_line(&self) -> String {
        format!("[{}] {}", if self.done { 'x' } else { ' ' }, self.text)
    }
    fn from_line(line: &str) -> Option<Task> {
        if let Some(text) = line.strip_prefix("[x] ") {
            Some(Task { text: text.to_string(), done: true })
        } else {
            line.strip_prefix("[ ] ").map(|text| Task { text: text.to_string(), done: false })
        }
    }
}

fn main() {
    let t = Task { text: "Buy milk".into(), done: true };
    println!("{}", t.to_line());
    println!("{} {:?}", Task::from_line(&t.to_line()) == Some(t), Task::from_line("rubbish"));
}
```
```text
[x] Buy milk
true None
```

Writing always works. Reading can fail, so it returns an `Option`. The test "write, read, compare" catches many bugs at once.

</details>

**Step 2: list what can go wrong.** The file cannot be read, a line is damaged, the task number does not exist, the command is unknown. Which type holds "exactly one of these"?

<details><summary>Show step 2</summary>

```rust
use std::fmt;

enum Problem { File(std::io::Error), BadLine(usize), NoTask(usize), Usage }

impl fmt::Display for Problem {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Problem::File(e) => write!(f, "file trouble: {e}"),
            Problem::BadLine(n) => write!(f, "line {n} is damaged"),
            Problem::NoTask(n) => write!(f, "there is no task {n}"),
            Problem::Usage => write!(f, "use: add TEXT, done NUMBER, or list"),
        }
    }
}
impl From<std::io::Error> for Problem {
    fn from(e: std::io::Error) -> Self { Problem::File(e) }
}

fn main() { println!("{}; {}", Problem::NoTask(7), Problem::BadLine(2)); }
```
```text
there is no task 7; line 2 is damaged
```

`From` lets `?` turn a file error into a `Problem` by itself.

</details>

**Step 3: put it together.**

<details><summary>Show the whole program</summary>

```rust
use std::{env, fmt, fs, io, path::Path};

struct Task { text: String, done: bool }

impl Task {
    fn to_line(&self) -> String {
        format!("[{}] {}", if self.done { 'x' } else { ' ' }, self.text)
    }
    fn from_line(line: &str) -> Option<Task> {
        if let Some(text) = line.strip_prefix("[x] ") {
            Some(Task { text: text.to_string(), done: true })
        } else {
            line.strip_prefix("[ ] ").map(|text| Task { text: text.to_string(), done: false })
        }
    }
}

enum Problem { File(io::Error), BadLine(usize), NoTask(usize), Usage }

impl fmt::Display for Problem {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Problem::File(e) => write!(f, "file trouble: {e}"),
            Problem::BadLine(n) => write!(f, "line {n} is damaged"),
            Problem::NoTask(n) => write!(f, "there is no task {n}"),
            Problem::Usage => write!(f, "use: add TEXT, done NUMBER, or list"),
        }
    }
}
impl From<io::Error> for Problem {
    fn from(e: io::Error) -> Self { Problem::File(e) }
}

fn load(path: &Path) -> Result<Vec<Task>, Problem> {
    let text = match fs::read_to_string(path) {
        Ok(text) => text,
        Err(e) if e.kind() == io::ErrorKind::NotFound => String::new(),
        Err(e) => return Err(e.into()),
    };
    text.lines()
        .enumerate()
        .map(|(i, line)| Task::from_line(line).ok_or(Problem::BadLine(i + 1)))
        .collect()
}

fn save(path: &Path, tasks: &[Task]) -> Result<(), Problem> {
    let text: String = tasks.iter().map(|t| t.to_line() + "\n").collect();
    Ok(fs::write(path, text)?)
}

fn run(path: &Path, args: &[&str]) -> Result<String, Problem> {
    let mut tasks = load(path)?;
    match args {
        ["add", words @ ..] if !words.is_empty() => {
            tasks.push(Task { text: words.join(" "), done: false });
            save(path, &tasks)?;
            Ok(format!("added {}", tasks.len()))
        }
        ["done", number] => {
            let n: usize = number.parse().map_err(|_| Problem::Usage)?;
            let task = n.checked_sub(1).and_then(|i| tasks.get_mut(i)).ok_or(Problem::NoTask(n))?;
            task.done = true;
            save(path, &tasks)?;
            Ok(format!("done {n}"))
        }
        ["list"] => Ok(tasks.iter().enumerate()
            .map(|(i, t)| format!("{}. {}", i + 1, t.to_line()))
            .collect::<Vec<_>>()
            .join("\n")),
        _ => Err(Problem::Usage),
    }
}

fn main() {
    let args: Vec<String> = env::args().skip(1).collect();
    let words: Vec<&str> = args.iter().map(String::as_str).collect();
    let path = Path::new("tasks.txt");
    let demo: [&[&str]; 6] = [&["add", "Buy", "milk"], &["add", "Call Ravi"], &["done", "2"], &["done", "7"], &["dance"], &["list"]];
    let commands: Vec<&[&str]> = if words.is_empty() { demo.to_vec() } else { vec![&words] };
    for command in commands {
        match run(path, command) {
            Ok(message) => println!("{message}"),
            Err(problem) => println!("Problem: {problem}"),
        }
    }
}
```
```text
added 1
added 2
done 2
Problem: there is no task 7
Problem: use: add TEXT, done NUMBER, or list
1. [ ] Buy milk
2. [x] Call Ravi
```

Use it with `cargo run -- add Water the plants`. Without a command it shows this demo. `collect` turned many `Result`s into one: the first damaged line stops the loading and is reported.

</details>

**Step 4: make it yours.**

1. Beginner: add a `remove` command.
2. Confident: write `#[test]` functions for `run`, and use `cargo test`.
3. Advanced: if the computer stops in the middle of `save`, the file can be half written. Write to a second file first, then rename it.
4. Master's: state the property "load after save gives the same tasks", and test it with random texts (the `proptest` library). Which text breaks it? Look closely at line breaks.

## Test yourself

```tutor
# Values and functions -> values-and-names
? `let x = 5; x = 6;` What happens?
* It does not compile
- `x` is 6
- `x` stays 5
~ Pen or pencil?
! Without `mut` a name keeps its value.
? What is `9 / 2` in Rust?
= 4
~ Both are whole numbers.
! Whole number division drops the rest.
? What does this function return?
| fn f() -> i32 {
|     let a = 2;
|     a + 3
| }
= 5
~ Which line has no semicolon?
! The last expression without a semicolon is the answer.
# Ownership -> ownership
? `let a = String::from("x"); let b = a;` Who owns the text now?
= b
~ Can a value have two owners?
! It moved. Using `a` afterwards is an error.
? Why can you still use `x` after `let y = x;` when `x` is a number?
* Numbers are copied
- Numbers have two owners
- `y` borrows `x`
~ What happens to small, simple values on assignment?
! Types that are `Copy` are duplicated, not moved.
? When is a `String` freed?
* When its owner's block ends
- When the garbage collector runs
- When you call `free`
~ Rust has no collector. What does rule 2 say?
! The owner's end is the value's end.
# Borrowing -> borrowing
? How many `&mut` references to one value may be active at the same time?
= 1 || one
~ Any number of readers, or how many writers?
! One writer, and no readers beside it.
? Why is this refused?
| let first = &v[0];
| v.push(4);
| println!("{first}");
* `push` changes `v` while `first` is still reading from it
- `first` needs a type
- `v` has only one item
~ What might `push` do to the vector's memory?
! The vector may move, and `first` would point at the old place.
? A function only needs to read a text. Which parameter fits best?
* `&str`
- `String`
- `&mut String`
~ Does it need to own or change it?
! `&str` only looks, and accepts parts of texts as well.
# Enums and errors -> errors-are-values
? What does `v.get(9)` give on a vector of 3 items?
= None
~ `get` never panics. What stands for "not there"?
! `get` returns an `Option`: `Some(...)` or `None`.
? What does `?` do with an `Err`?
* It returns it to the caller
- It prints it
- It ignores it
~ Does the function go on after it?
! The function ends at once and hands the error up.
? You add a case to an enum. What does the compiler do?
* It points at every `match` that misses it
- Nothing
- It adds an empty case
~ What must `match` cover?
! A `match` must be complete, so each gap is an error.
# Traits and lifetimes -> lifetimes
? What does `(1..=3).map(|n| n * 2).sum::<i32>()` give?
= 12
~ Which numbers come out of `map`? Is 3 included?
! 2 + 4 + 6.
? What does `'a` do in `fn longer<'a>(a: &'a str, b: &'a str) -> &'a str`?
* It says how long the answer may be used
- It makes the inputs live longer
- It copies the inputs
~ Does writing it change anything while the program runs?
! It is a statement for the checker, nothing more.
? An iterator chain without `collect`, `sum` or a loop. What happens?
* Nothing is calculated
- It runs once
- It panics
~ Who asks for the items?
! Iterators are lazy.
# Threads and unsafe -> fearless-threads
? Which type shares ownership between threads?
= Arc || Arc<T>
~ It is the atomic version of `Rc`.
! `Arc` counts its owners with atomic operations.
? Which problem can safe Rust still have?
* A deadlock
- A data race
- Use after free
~ Two of these are what ownership and borrowing rule out.
! Two threads can still wait for each other's locks.
? What does an `unsafe` block mean?
* The author promises what the compiler cannot check
- The code is broken
- All checks are off
~ Which rules still apply inside it?
! Borrowing rules still hold. Five extra actions are allowed, on your word.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The Rust language](https://doi.org/10.1145/2663171.2663188) (Matsakis and others, 2014). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [RustBelt: securing the foundations of the Rust programming language](https://doi.org/10.1145/3158154) (Jung and others, 2017). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [The Rust Programming Language](https://doc.rust-lang.org/book/) (Rust project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
