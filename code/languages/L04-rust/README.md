# Code for Language 4: Rust from scratch

Needs Rust 1.70 or newer from rustup (tested with rustc 1.100.1). Standard library only, no crates are downloaded.

## `concepts/`: one small program per idea

```bash
cd concepts
cargo run --bin 01_variables
```

| Binary | What it shows |
|---|---|
| `01_variables` | `let`, `mut`, shadowing, integer and float types, overflow checks, `if` as an expression, loops |
| `02_ownership` | moves, `clone`, `Copy` types, functions taking and giving back ownership, `Drop` order |
| `03_borrowing` | `&` and `&mut`, the borrowing rules, `&str` and array slices, lifetimes |
| `04_structs_enums` | structs, `impl`, methods, enums with data, `match`, guards, `Option` |
| `05_errors` | `Result`, the `?` operator, a custom error enum with `Display` and `From` |
| `06_traits_generics` | traits, default methods, generic functions with bounds, `impl Trait`, `dyn Trait` |
| `07_collections_iterators` | `Vec`, `String`, `HashMap`, `HashSet`, iterator adapters, closures |
| `08_concurrency` | threads, `move`, channels, `Arc<Mutex<T>>`, scoped threads |
| `09_unsafe_ffi` | raw pointers, `unsafe`, calling C's `abs`, `strlen`, `atoi` |

## `compiler-errors/`: programs that do NOT compile, on purpose

Try `rustc compiler-errors/e1_use_after_move.rs` and read the message. The lesson shows each error in full.

| File | Error code | Rule it breaks |
|---|---|---|
| `e1_use_after_move.rs` | E0382 | using a value after it was moved |
| `e2_change_while_borrowed.rs` | E0502 | changing a vector while a reference into it is alive |
| `e3_dangling.rs` | E0106 | returning a reference to a local variable |
| `e4_immutable.rs` | E0384 | changing a variable without `mut` |
| `e5_thread_borrow.rs` | E0373 | a thread borrowing data that may die first |

## Build along: `wordfreq/`, a word-frequency counter

```bash
cd wordfreq
cargo run -- sample.txt --top 5 --min-len 4
echo "to be or not to be" | cargo run -- -n 2
cargo test          # 8 unit tests in src/lib.rs + 4 integration tests in tests/cli.rs
cargo clippy        # optional linter
```

Delete `target/` when you are done (`cargo clean`); it holds the compiled files.

## What was tested here

- All nine concept binaries built and ran with the outputs shown in the lesson.
- All five `compiler-errors` files were compiled with `rustc --edition 2021` and failed with exactly the errors quoted in the lesson.
- `cargo test` in `wordfreq`: 12 of 12 tests pass. `cargo clippy --all-targets` on `wordfreq`: no warnings.
- `cargo clippy` on `concepts` gives three style hints on purpose (`&String` in `03_borrowing` to teach the idea before the better `&str`, and `%` instead of `is_multiple_of`, which is clearer for beginners).
- Builds used a target directory outside this folder, so no `target/` is left here.
