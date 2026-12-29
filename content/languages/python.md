---
name: "Python"
year: 1991
by: "Guido van Rossum"
shelf: "Everyday scripting"
typing: "dynamic, strong"
runs: "bytecode in an interpreter"
files: ".py"
books: [G2, M12, M14]
order: 23
---

Reads almost like English, and is the first language of AI and data.

## What it is

Python puts readability first. Indentation shows the structure, and a huge standard library covers most everyday jobs. Heavy number work is handed to fast C code underneath, which is why a slow language can train very large AI models.

> **Real-life example:** Data teams, scientists and AI labs use Python every day; many people also use it to rename files or tidy spreadsheets.

## A first taste

```python
books = ["Binary", "Logic", "Python"]
for number, title in enumerate(books, start=1):
    print(f"{number}. {title}")
print("Longest:", max(books, key=len))
```

To run it:

```bash
python3 hello.py
```

## Good at

- Learning to program
- Data, AI and automation
- A library for nearly everything

## Watch out for

- Slower than compiled languages
- Managing versions and packages can be confusing

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A script that sorts your Downloads folder by file type.

### Level 2: Confident

- Lists, dictionaries and functions
- Read files and handle errors
- Use packages in a virtual environment

### Level 3: Advanced

- Generators, decorators and type hints
- Profile and speed up code
- Test and package a library

### Level 4: Master's level

- How interpreters and just-in-time compilers work
- Array computing
- Reproducible research code

**A master's-size project:** Speed up one real script in three ways, such as better algorithms, NumPy and compiled code, and explain each gain.

## Learn it, level by level

**1. Beginner.** Python reads almost like English, so it is the usual first language. Learn variables, numbers and strings, `if`, `for` and `while`, and lists and dictionaries. Indentation (spaces at the start of a line) shows which lines belong together.

**2. Confident.** Write functions, read and write files, handle errors with `try` and `except`, and use modules from the standard library. Learn virtual environments and `pip`, then a few key libraries for your field (pandas for data, requests for the web).

**3. Advanced.** Advanced Python: classes and dataclasses, generators and iterators, decorators, context managers (`with`), type hints checked by a tool, testing with pytest, and `asyncio` for many network tasks at once. Know when to reach for NumPy because pure loops are slow.

**4. Master's level.** Master's level: how CPython runs code (bytecode, reference counting, the GIL and its removal in newer versions), writing C or Rust extensions, packaging, and profiling large programs.

## See it in code

```python
from dataclasses import dataclass
from collections import Counter
from functools import lru_cache

@dataclass
class Order:
    dish: str
    price: int

orders = [Order("dosa", 60), Order("idli", 40), Order("dosa", 60), Order("vada", 30)]
popular = Counter(o.dish for o in orders)                      # count with one line
total = sum(o.price for o in orders)                           # a generator expression
print(f"most ordered: {popular.most_common(1)[0]}, takings Rs {total}")

def squares():                                                 # a generator: values on demand
    n = 1
    while True:
        yield n * n
        n += 1

gen = squares()
print("first five squares:", [next(gen) for _ in range(5)])

@lru_cache(maxsize=None)                                       # a decorator that remembers answers
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print("fib(90) =", fib(90))
```

**What you should see:** A dataclass with counting in one line, a generator that makes squares only when asked, and a decorator that makes a slow recursive function instant.

```text
most ordered: ('dosa', 2), takings Rs 190
first five squares: [1, 4, 9, 16, 25]
fib(90) = 2880067194370816120
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Tracing the meta-level: PyPy's tracing JIT compiler](https://doi.org/10.1145/1565824.1565827) (Bolz and others, 2009). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2) (Harris and others, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Fluent Python* (Ramalho, first published 2015). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
4. [Python tutorial](https://docs.python.org/3/tutorial/) (Python project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
