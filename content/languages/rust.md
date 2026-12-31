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
