# Guide G4: Rust from scratch

**For:** anyone who has met pointers in C and wants C's speed without its memory bugs · **Before this:** [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md) (pointers, stack and heap, `malloc`/`free`), [Lesson 6: C++ from scratch](../main-path/06-cpp-from-scratch.md), [Lesson 12: Choosing a language](../main-path/12-choosing-a-language.md) · **Time to read:** about 75 minutes, plus an evening of building

## What you'll learn

- Why a Mozilla side project became the first new language accepted into the Linux kernel
- Cargo, variables, mutability and Rust's types
- **Ownership, borrowing and lifetimes**, slowly, with memory pictures and the real compiler errors
- Structs, enums and pattern matching, `Option` and `Result`, and error handling with `?`
- Traits and generics, collections, iterators and closures
- Modules and testing with `cargo test`
- Fearless concurrency with threads, channels, `Arc` and `Mutex`
- `unsafe` and calling C, and where Rust is used today
- Build along: a word-frequency command-line tool with unit and integration tests

---

## 1. How this field got here

In Lesson 5 you met the classic C bugs: buffer overflows, use-after-free, double free, dangling pointers. They are not just crashes. They are the most common way attackers break into software. Microsoft has said that about **70%** of the security bugs it fixes each year are memory-safety bugs, and Google's Chrome team has reported a similar share. Garbage-collected languages (Python, Java, Go) avoid these bugs but pay with a run-time collector, which is a problem for kernels, browsers, games and embedded devices.

Rust's promise: memory safety **without** a garbage collector, checked at **compile time**.

| Year | Milestone |
|---|---|
| 2006 | **Graydon Hoare**, a programmer at Mozilla, starts Rust as a personal project |
| 2009 to 2010 | Mozilla sponsors it and announces it publicly; it is used to build **Servo**, an experimental browser engine |
| **2015** | **Rust 1.0** (May), with a promise that stable code keeps compiling |
| 2016 onwards | Voted the "most loved" (later "most admired") language in the Stack Overflow developer survey year after year |
| 2017 | Firefox ships Servo's Rust CSS engine to all users |
| 2021 | The independent **Rust Foundation** is formed, backed by AWS, Google, Huawei, Microsoft and Mozilla |
| 2022 | **Linux 6.1** merges initial Rust support, the first language besides C (and assembly) accepted for kernel code |
| 2022 to 2024 | Google writes new Android system code in memory-safe languages, Rust among them, and reports memory-safety bugs falling from about 76% of Android's vulnerabilities in 2019 to about 24% in 2024. Microsoft starts shipping Rust inside Windows, including parts of the kernel |
| 2023 to 2024 | US government cybersecurity agencies publicly urge software makers to move to memory-safe languages, Rust among them |

The key idea is simple to state: **every piece of memory has exactly one owner, and the compiler tracks who owns what and who is borrowing it.** When the owner goes away, the memory is freed, automatically and at a known moment. If your code could ever use memory after it is freed, the program does not compile.

## 2. Cargo and your first program

Install with **rustup** (the official installer). It gives you `rustc` (the compiler) and **Cargo**, which builds, runs, tests and downloads libraries (called **crates**, from crates.io). Think pip, venv, make and pytest in one tool.

```bash
cargo new hello        # creates hello/Cargo.toml and hello/src/main.rs
cd hello
cargo run              # compile and run: prints "Hello, world!"
cargo build --release  # optimised build in target/release/
cargo test             # run tests
cargo clippy           # linter with helpful suggestions
cargo fmt              # format the code
```

```rust
fn main() {
    println!("Hello, world!");   // println! is a macro (the ! says so)
}
```

Rust compiles to native machine code through LLVM, the same back end as the `clang` C compiler, so the result is about as fast as C.

## 3. Variables, mutability and types

From `concepts/src/bin/01_variables.rs`:

```rust
let x = 5;              // immutable by default
let mut count = 0;      // mut opts in to change
count += 1;

let input = "42";
let input: i32 = input.parse().expect("not a number");   // shadowing: a new variable
```

Variables are **immutable unless you say `mut`**. When you see `mut`, you know that value changes, which makes code easier to reason about.

| Type | Meaning |
|---|---|
| `i8 i16 i32 i64 i128` | Signed integers of that many bits. `i32` is the default |
| `u8 u16 u32 u64 u128` | Unsigned (never negative). `u8` is a byte |
| `usize`, `isize` | Pointer-sized (64-bit on your laptop); used for indexes and lengths |
| `f32`, `f64` | Floating point; `f64` is the default |
| `bool` | `true` / `false` |
| `char` | One Unicode scalar value, always 4 bytes, so `'ಕ'` fits |
| `(i32, f64)` | A tuple |
| `[i32; 4]` | A fixed-size array of four `i32` |

Overflow does not pass silently: in a debug build `255u8 + 1` panics (stops with an error), and you can choose explicitly with `checked_add` (returns `None` on overflow) or `wrapping_add` (wraps to 0).

`if`, `match` and blocks are **expressions**: they produce values. A function returns its last expression if it has no semicolon:

```rust
let grade = if marks[2] >= 90 { "O" } else { "A" };
fn square(n: i32) -> i32 {
    n * n          // no semicolon: this is the return value
}
```

## 4. Ownership: the big idea

Recall from Lesson 5 that small fixed-size values live on the **stack**, and data that grows lives on the **heap**. A Rust `String` is three numbers on the stack (pointer, length, capacity) pointing to text on the heap, exactly what you would build by hand in C.

The three ownership rules:

1. Each value has one variable that **owns** it.
2. There is only **one owner at a time**.
3. When the owner goes out of scope, the value is **dropped** (its memory freed).

Now watch what assignment does to a `String` (`02_ownership.rs`):

```rust
let s1 = String::from("Bangalore");
let s2 = s1;           // MOVE
println!("{s1}");      // compile error
```

```
before let s2 = s1:                  after: ownership MOVED to s2
stack          heap                  stack          heap
s1: ptr ----> "Bangalore"            s1: (invalid)
    len 9                            s2: ptr ----> "Bangalore"
    cap 9                                len 9
                                         cap 9
```

Copying only the stack part would give two owners of the same heap text, and when both went out of scope it would be freed twice: the C **double free** bug. Rust avoids it by declaring `s1` dead after the move. Here is the real compiler message, from `compiler-errors/e1_use_after_move.rs`:

```
error[E0382]: borrow of moved value: `s1`
 --> e1_use_after_move.rs:4:16
  |
2 |     let s1 = String::from("hello");
  |         -- move occurs because `s1` has type `String`, which does not implement the `Copy` trait
3 |     let s2 = s1;
  |              -- value moved here
4 |     println!("{s1} {s2}");
  |                ^^ value borrowed here after move
  |
help: consider cloning the value if the performance cost is acceptable
  |
3 |     let s2 = s1.clone();
  |                ++++++++
```

Rust's error messages are famously good: they point at each line involved and suggest a fix. Read them slowly; they teach you the language.

- `.clone()` makes a real deep copy of the heap data, when you actually want two.
- Simple stack-only types (integers, floats, `bool`, `char`) are **`Copy`**: assignment copies them and both stay usable.
- Passing a value to a function **moves** it too. After `takes_ownership(s3)`, `s3` is gone, and the function frees it when it returns.

**Drop** runs at the end of each scope, in reverse order of creation. The `Noisy` type in `02_ownership.rs` prints when it is dropped:

```
entering inner scope
  leaving inner scope
  drop(second) called: memory freed here
  drop(first) called: memory freed here
back in main
```

No `free`, no garbage collector, no leaks: the compiler inserts the cleanup for you. This pattern (a resource is released when its owner goes out of scope) is called **RAII**, and C++ uses it too (Lesson 6). It works for files, locks and network connections as well as memory.

## 5. Borrowing: using without owning

Moving everything into functions would be painful. Instead you **borrow** with a **reference**, written `&`. From `03_borrowing.rs`:

```rust
fn length(s: &String) -> usize { s.len() }   // borrows, reads
fn shout(s: &mut String) { s.push('!'); }     // borrows mutably, changes

let mut city = String::from("Bengaluru");
println!("length = {}", length(&city));       // city is still ours
shout(&mut city);                             // "Bengaluru!"
```

```
city (owner) ----> "Bengaluru!" on the heap
   ^
   |  &city: a pointer to the owner, with no right to free
 length's s
```

**The borrowing rules**, checked by the part of the compiler called the **borrow checker**:

> At any moment you may have **either** any number of shared references `&T` **or** exactly one mutable reference `&mut T`, but not both. And a reference must never outlive the value it points to.

"Many readers or one writer" is exactly the rule that prevents data races between threads and iterator invalidation within one thread. A classic C++ bug, compiled as Rust (`e2_change_while_borrowed.rs`):

```rust
let mut list = vec![1, 2, 3];
let first = &list[0];      // a reference into the vector's heap buffer
list.push(4);              // push may move the buffer to a bigger one...
println!("{first}");       // ...leaving first pointing at freed memory
```

```
error[E0502]: cannot borrow `list` as mutable because it is also borrowed as immutable
 --> e2_change_while_borrowed.rs:4:5
  |
3 |     let first = &list[0];
  |                  ---- immutable borrow occurs here
4 |     list.push(4);
  |     ^^^^^^^^^^^^ mutable borrow occurs here
5 |     println!("{first}");
  |                ----- immutable borrow later used here
```

In C++ this compiles and may crash much later. In Rust it never compiles. The compiler is smart about where a borrow ends: a reference counts only until its last use, so in `03_borrowing.rs` two shared references are used, then a mutable one is taken afterwards, and that is allowed.

**Slices** are borrowed views into part of something: `&str` is a view into string data and `&[i32]` into an array or vector. Prefer `&str` over `&String` in function parameters, because it accepts both `String`s and literals (clippy will remind you).

```rust
fn first_word(s: &str) -> &str {
    match s.find(' ') { Some(i) => &s[..i], None => s }
}
let middle: &[i32] = &marks[1..4];    // [74, 95, 58]
```

## 6. Lifetimes: how long a borrow is valid

A reference must not outlive its owner. In C you can return a pointer to a local variable and get garbage. In Rust (`e3_dangling.rs`):

```rust
fn dangle() -> &String {
    let s = String::from("gone soon");
    &s                     // s is dropped when the function ends
}
```

```
error[E0106]: missing lifetime specifier
 --> e3_dangling.rs:1:16
  |
1 | fn dangle() -> &String {
  |                ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from
help: instead, you are more likely to want to return an owned value
```

The fix is to return the owned `String`, moving it out. A **lifetime** is the compiler's name for "the stretch of code during which a reference is valid". Usually the compiler works them out itself. When a function returns a reference and has several reference inputs, you name the relationship with a lifetime parameter like `'a`:

```rust
fn longer<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() >= y.len() { x } else { y }
}
```

Read `'a` as: "the result is valid only as long as **both** inputs are". Lifetimes do not change how long anything lives; they are labels that let the compiler check your promise. A struct that holds a reference also needs one: `struct Highlight<'a> { text: &'a str }`.

## 7. Structs, enums and pattern matching

A **struct** groups data, and `impl` adds methods (`04_structs_enums.rs`):

```rust
#[derive(Debug, Clone, PartialEq)]     // auto-generate printing, cloning, ==
struct Student { name: String, marks: u32 }

impl Student {
    fn new(name: &str, marks: u32) -> Self { Student { name: name.to_string(), marks } }
    fn passed(&self) -> bool { self.marks >= 40 }        // &self: reads
    fn add_bonus(&mut self, b: u32) { self.marks = (self.marks + b).min(100); }  // &mut self: changes
}
```

Rust **enums** are much more powerful than C enums: each variant can carry its own data. A value is exactly one variant at a time.

```rust
enum Shape {
    Circle { radius: f64 },
    Rectangle { w: f64, h: f64 },
    Triangle(f64, f64, f64),
}
impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle { radius } => std::f64::consts::PI * radius * radius,
            Shape::Rectangle { w, h } => w * h,
            Shape::Triangle(a, b, c) => { let s = (a + b + c) / 2.0; (s * (s - a) * (s - b) * (s - c)).sqrt() }
        }
    }
}
```

`match` compares a value against **patterns** and pulls data out of them. It must be **exhaustive**: add a `Hexagon` variant and every `match` that forgets it stops compiling, which is a gift when you refactor. Patterns can have guards: `Command::Remove(i) if *i == 0 => ...`.

## 8. `Option` and `Result`: no null, no exceptions

Rust has no `null`. A value that might be missing is an `Option<T>`, an ordinary enum:

```rust
enum Option<T> { Some(T), None }      // defined in the standard library

match find(&class, "Ravi") {
    Some(st) => println!("found {} with {}", st.name, st.marks),
    None => println!("no student called Ravi"),
}
let marks = find(&class, "Ravi").map(|s| s.marks).unwrap_or(0);
```

You cannot use the student without handling `None`, so the "null pointer exception" class of bugs disappears.

Rust also has no exceptions. A function that can fail returns `Result<T, E>`: `Ok(value)` or `Err(error)`. The **`?` operator** means "if this is an `Err`, return it from my function right now; otherwise give me the value". From `05_errors.rs`:

```rust
fn average_from_file(path: &str) -> Result<f64, GradeError> {
    let text = fs::read_to_string(path)?;   // io error? return it early
    let marks = parse_marks(&text)?;        // parse error? return it early
    let total: u32 = marks.iter().map(|&m| m as u32).sum();
    Ok(total as f64 / marks.len().max(1) as f64)
}
```

`GradeError` is our own enum with variants `Io`, `Parse { line, source }` and `OutOfRange { line, value }`. It implements `Display` for the message, and `From<std::io::Error>` so `?` can convert an I/O error into it automatically.

```
average = 78.75
error: line 2: invalid digit found in string
error: could not read file: No such file or directory (os error 2)
error: line 2: 150 is not between 0 and 100
```

`.unwrap()` and `.expect("msg")` take the value or **panic** (crash with a message). They are fine in tests and quick experiments; real code should handle the error or pass it up with `?`. Panics are for bugs, `Result` is for expected failures like a missing file.

## 9. Traits and generics

A **trait** is a set of methods a type promises to provide, like a Java interface or a Python protocol (`06_traits_generics.rs`):

```rust
trait Describe {
    fn name(&self) -> String;
    fn describe(&self) -> String { format!("This is {}", self.name()) }  // default method
}
impl Describe for Phone { fn name(&self) -> String { format!("{} phone", self.model) } }
```

**Generics** write code once for many types. A **trait bound** says what the type must be able to do:

```rust
fn largest<T: PartialOrd + Copy>(items: &[T]) -> T {
    let mut best = items[0];
    for &item in items { if item > best { best = item; } }
    best
}
largest(&[3, 9, 2, 7]);          // 9
largest(&['r', 'u', 's', 't']);  // 'u'
```

The compiler makes a separate, fully optimised copy of `largest` for each type you use (**monomorphisation**), so generics cost nothing at run time. When you need a list of *different* types sharing a trait, use a **trait object**, `Vec<Box<dyn Describe>>`, which looks up the method at run time through a table of function pointers, just like C++ virtual functions.

You also implement standard traits to plug into the language: `Display` controls how `{}` prints (`Rupees(149_950)` prints `Rs 1499.50`), `PartialEq` gives `==`, `Iterator` makes `for` loops work.

## 10. Collections, iterators and closures

The main collections are `Vec<T>` (growable array), `String`, `HashMap<K, V>` and `HashSet<T>`. Index with `v[i]` (panics if out of range, never reads garbage) or `v.get(i)` (returns an `Option`).

**Closures** are anonymous functions that can capture variables: `|m| m * 2`. **Iterators** chain them, and like Python generators they are **lazy**: nothing runs until something like `collect`, `sum` or `count` asks for values. From `07_collections_iterators.rs`:

```rust
let doubled: Vec<u32> = marks.iter().map(|m| m * 2).collect();
let total: u32 = marks.iter().sum();
let pass_mark = 60;
let count = marks.iter().filter(|m| **m >= pass_mark).count();

let mut freq: HashMap<&str, usize> = HashMap::new();
for w in text.split_whitespace() {
    *freq.entry(w).or_insert(0) += 1;     // the counting idiom
}
```

```
ನಮಸ್ಕಾರ Rust: 26 bytes but 12 chars
```

That line is a reminder that a Rust `String` is UTF-8 bytes: `len()` counts bytes, `chars().count()` counts characters. Iterator chains compile to the same machine code as a hand-written loop, another **zero-cost abstraction**.

## 11. Modules, crates and tests

Code is organised into **modules** (`mod`), and `pub` makes an item visible outside its module; everything is private by default. A **crate** is one compilation unit: a binary (with `main.rs`) or a library (with `lib.rs`). The build-along puts its logic in `src/lib.rs` and keeps `src/main.rs` thin, so the logic is easy to test.

Tests live right next to the code:

```rust
#[cfg(test)]          // only compiled for `cargo test`
mod tests {
    use super::*;     // bring in everything from the parent module
    #[test]
    fn top_n_sorts_by_count_then_word() {
        let f = count_words("b a b c a b d", 1);
        assert_eq!(top_n(&f, 3), vec![("b", 3), ("a", 2), ("c", 1)]);
    }
}
```

Files in a `tests/` folder are **integration tests**: they use the crate from outside, like a real user. Ours run the compiled program as a child process using the path Cargo provides in `env!("CARGO_BIN_EXE_wordfreq")`.

## 12. Fearless concurrency

The same ownership rules that stop memory bugs stop **data races** (two threads touching the same data at once, with at least one writing). The phrase the Rust community uses is **fearless concurrency**. From `08_concurrency.rs`:

```rust
let data = vec![1, 2, 3];
let h = thread::spawn(|| println!("{data:?}"));   // borrows data
```

```
error[E0373]: closure may outlive the current function, but it borrows `data`, which is owned by the current function
help: to force the closure to take ownership of `data` (and any other referenced variables), use the `move` keyword
```

The thread might outlive `main`'s `data`, so the compiler refuses. Write `move ||` and the thread owns its data. The three main tools:

| Tool | What it does | Like |
|---|---|---|
| `thread::spawn(move \|\| ...)` and `join()` | Run code on a new OS thread and wait for it | `pthread_create` in C |
| `mpsc::channel()` | Send values from many producer threads to one consumer; sending moves ownership | a queue between threads |
| `Arc<Mutex<T>>` | `Arc` is a thread-safe reference-counted pointer (shared ownership); `Mutex` lets one thread at a time reach the data | a lock around shared state |

```rust
let counter = Arc::new(Mutex::new(0u64));
for _ in 0..8 {
    let counter = Arc::clone(&counter);
    hs.push(thread::spawn(move || {
        for _ in 0..1000 { *counter.lock().unwrap() += 1; }
    }));
}
```

```
worker 0 found 5133 primes
worker 1 found 4459 primes
worker 2 found 4256 primes
worker 3 found 4136 primes
primes below 200000: 17984
counter = 8000 (always 8000, no data race possible)
```

Forget the `Mutex` and try to change a shared number from several threads and the program does not compile. In C the same mistake compiles and gives a different wrong answer on each run. For async network servers, most Rust projects use the **Tokio** crate, which is beyond this lesson.

## 13. `unsafe` and calling C

Some things cannot be checked by the compiler: talking to hardware, calling C libraries, writing the very lowest-level data structures. For these Rust has `unsafe` blocks, where you may dereference raw pointers and call foreign functions. It does not switch off the borrow checker; it lets you do a few extra things and makes you responsible for them. From `09_unsafe_ffi.rs`:

```rust
extern "C" {
    fn strlen(s: *const c_char) -> usize;      // from the C library
}
fn c_strlen(s: &str) -> usize {
    let c = CString::new(s).expect("no interior NUL bytes");   // add the '\0' C expects
    unsafe { strlen(c.as_ptr()) }
}
```

The pattern to copy: keep the `unsafe` part tiny and wrap it in a **safe function** whose checks guarantee it is used correctly. `#[no_mangle] pub extern "C" fn rust_square(...)` goes the other way and lets C call Rust. This **FFI** (foreign function interface) is how Rust code enters existing C projects such as the Linux kernel, one driver at a time. In the newer 2024 edition the declaration is written `unsafe extern "C"`, to make the danger visible.

## 14. Where Rust is used

| Area | Examples |
|---|---|
| Operating systems | Rust drivers in Linux; Android system components; parts of Windows |
| Browsers and networking | Firefox components; Cloudflare's proxy infrastructure; AWS Firecracker, the micro-VM behind Lambda |
| Developer tools | ripgrep; Python's **uv** and **ruff** (fast package manager and linter); many JavaScript bundlers and linters |
| Data and AI | Polars (DataFrames); Hugging Face's `tokenizers` library, used under Python; inference engines |
| Embedded and WebAssembly | Microcontrollers with no operating system; code compiled to run fast inside browsers |

For a Python developer the most useful trick is **PyO3**: write the slow inner loop in Rust and import it from Python like any module, which is how `tokenizers` and Polars work.

## 15. How AI is changing it

- **The compiler is a strict reviewer for AI-written code.** Code an assistant writes in Rust either passes the borrow checker or fails with a precise message, and you can paste that message back to the assistant. A whole class of memory bugs that slip through in AI-written C cannot slip through here.
- **Translating old C.** Moving C code to Rust is slow, careful work, and using AI to help translate is an active area of research and industry projects. The output still needs human review, especially around `unsafe` blocks.
- **AI infrastructure.** Tokenizers, data loaders and model servers increasingly have Rust cores under Python front ends, so reading Rust is a real advantage for an ML engineer.

---

## Build along

All code is in [`code/languages/G04-rust/`](../../../code/languages/G04-rust/). Its README lists every program and what was tested.

1. `concepts/`: one program per section, `cargo run --bin 01_variables` to `09_unsafe_ffi`.
2. `compiler-errors/`: five programs that fail on purpose. Compile each with `rustc` and read the error before looking at the lesson.
3. **The project: `wordfreq/`**, a word-frequency counter using only the standard library.

```bash
cd wordfreq
cargo run -- sample.txt --top 5 --min-len 4
```

```
37 words, 33 unique
compile       2 ##
memory        2 ##
ownership     2 ##
rust          2 ##
become        1 #
```

It reads a file or standard input (`echo "to be or not to be" | cargo run -- -n 2`), takes `--top` and `--min-len`, prints a help text with `-h`, and exits with code 2 on bad options or a missing file instead of panicking. The design is worth copying:

| File | Holds |
|---|---|
| `src/lib.rs` | `Config`, an `ArgError` enum with `Display`, `parse_args` (generic over any iterator of `String`s, so tests can pass a `Vec`), `words`, `count_words` (a `HashMap`), `top_n` (sort by count, then alphabetically), `report`, and 8 unit tests |
| `src/main.rs` | Reads input, calls the library, turns errors into an exit code with `std::process::ExitCode` |
| `tests/cli.rs` | 4 integration tests that run the real binary: file input, standard input, a bad option, a missing file |

```bash
cargo test     # 12 tests, all pass
cargo clean    # delete target/ when done
```

A real bug the tests caught: the first version found word characters with `char::is_alphanumeric`, and the Kannada test failed, because Kannada vowel signs are Unicode combining marks, not letters. The fix was to split on separators (whitespace and punctuation) instead. Always test with text in your own language.

## Key terms

- **Cargo**, **crate**, **rustup**, **clippy**
- **Immutable by default**, **`mut`**, **shadowing**, **expression**
- **Ownership**, **move**, **`Copy`**, **`clone`**, **drop**, **RAII**
- **Borrowing**, **shared reference `&T`**, **mutable reference `&mut T`**, **borrow checker**, **slice (`&str`, `&[T]`)**
- **Lifetime**, **`'a`**, **dangling reference**
- **Enum with data**, **pattern matching**, **exhaustive `match`**
- **`Option`**, **`Result`**, **`?` operator**, **panic**
- **Trait**, **trait bound**, **generic**, **monomorphisation**, **trait object (`dyn`)**, **zero-cost abstraction**
- **Iterator**, **lazy evaluation**, **closure**
- **Data race**, **`move` closure**, **channel**, **`Arc`**, **`Mutex`**
- **`unsafe`**, **raw pointer**, **FFI**, **`extern "C"`**

## Check yourself

1. After `let s2 = s1;` with `s1` a `String`, why can you no longer use `s1`? Why is the same line fine when `s1` is an `i32`?
2. State the borrowing rule in one sentence, and explain which C++ bug it prevents in the `list.push(4)` example.
3. What does `?` do on a `Result`, and what must be true about the function it is used in?
4. Why will Rust refuse to compile a program where eight threads add to a plain shared `u64` without a `Mutex`, when C compiles the same idea happily?

## Try this next

1. **Add `--stopwords FILE`** to `wordfreq`: read one word per line into a `HashSet<String>` and skip those words when counting. Add a new `ArgError` variant for a missing value, and write the unit test first.
2. **Parallel word count.** Split the input lines into four chunks, count each in its own thread with `thread::scope`, then merge the four `HashMap`s. Check with `cargo test` that the result equals the single-threaded one.
3. **Call Rust from C.** Build a small library crate with `crate-type = ["cdylib"]` exporting `#[no_mangle] pub extern "C" fn add(a: i32, b: i32) -> i32`, then write a C program from Lesson 5 that declares and calls it, and link the two with `gcc`.

## Go deeper (MTech / PhD level)

- *The Rust Programming Language* by Steve Klabnik and Carol Nichols ("the book"), free from the Rust project at https://doc.rust-lang.org/book/: the complete official introduction.
- *Programming Rust* by Jim Blandy, Jason Orendorff and Leonora Tindall: deeper treatment of ownership, traits, concurrency and `unsafe`, for systems programmers.
- *Rust for Rustaceans* by Jon Gjengset: intermediate to advanced idioms, API design, and how the type system really works.
- "RustBelt: Securing the Foundations of the Rust Programming Language" by Ralf Jung and others (POPL 2018): the formal proof that Rust's safety rules hold, even around carefully written `unsafe` libraries.
- *The Rustonomicon*, from the Rust project: the dark arts of `unsafe` Rust, memory layout and what "undefined behaviour" means in Rust.

**Previous:** [Guide G3: JavaScript and TypeScript](G03-javascript-and-typescript.md) · **Next:** [Guide G5: Go from scratch](G05-go-from-scratch.md)

**Back to:** [README](../../reference/contents.md)
