# Guide G2: Python in depth

**For:** anyone who already writes everyday Python (loops, functions, lists, dicts) and wants to understand how it really works and write it like a professional · **Before this:** [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md), [Lesson 7: High-level languages, compilers and interpreters](../main-path/07-high-level-languages-compilers-interpreters.md), [Lesson 9: Personal computers and OOP](../main-path/09-personal-computers-and-oop.md), [Lesson 12: Choosing a language](../main-path/12-choosing-a-language.md) · **Time to read:** about 70 minutes, plus an evening of building

## What you'll learn

- Where Python came from, the Python 2 to 3 split, and why Python won data science and AI
- How CPython runs your code: source, bytecode (seen with `dis`) and the interpreter loop
- The data model: everything is an object, names are labels, and mutability
- Closures, decorators, generators, comprehensions, context managers and dunder methods
- Dataclasses, type hints and mypy, modules, packages, virtual environments, pip and uv
- The GIL, and when to use threads, processes or asyncio (plus the new free-threaded build)
- Profiling, NumPy vectorisation and dropping to C; testing with pytest; packaging with `pyproject.toml`
- Build along: `logscope`, a typed, tested, installable log analyser with an asyncio part

All code is in [code/languages/G02-python/](../../../code/languages/G02-python/README.md).

---

## 1. How Python got here

In late **1989** **Guido van Rossum**, a programmer at the CWI research institute in the Netherlands, started a hobby project over the Christmas holidays: a scripting language that was easy to read, sitting between shell scripts and C. He named it after the comedy show *Monty Python's Flying Circus*. The first public release came in **February 1991**.

| Year | Milestone |
|---|---|
| 1991 | Python 0.9.0 released, already with classes, exceptions, lists and dicts |
| 2000 | Python 2.0: list comprehensions and a garbage collector for reference cycles |
| 2006 to 2008 | NumPy (2006), scikit-learn (2007) and pandas (2008) appear |
| 2008 | **Python 3.0**: a deliberate break to fix old design mistakes |
| 2015 | Python 3.5: `async`/`await` and type hints (PEP 484). TensorFlow is released |
| 2016 | PyTorch released |
| 2018 | Guido steps down as "Benevolent Dictator For Life"; an elected steering council takes over |
| 2020 | **Python 2 reaches end of life** on 1 January; its last release, 2.7.18, ships in April |
| 2022 | Python 3.11 runs typical code noticeably faster (the "Faster CPython" work) |
| 2024 | Python 3.13: an experimental **free-threaded build** without the GIL, and an experimental JIT |
| 2025 | Python 3.14: the free-threaded build becomes officially supported, though still optional |

**Python 2 vs 3.** Python 3 changed things that broke old code on purpose: `print` became a function (`print("hi")` instead of `print "hi"`), strings became Unicode by default with a separate `bytes` type, and `5 / 2` became `2.5` (use `//` for whole-number division). Moving big codebases took more than a decade, which is why the end of Python 2 in 2020 was such a milestone. Today you will only meet Python 2 in very old systems.

**Why Python won data science and AI.** Python itself is slow for number crunching, but it is very good at **gluing fast code together**. NumPy put arrays of numbers in C memory and let Python describe what to do with them. That meant scientists could write readable code that ran at C speed. Then came pandas, scikit-learn, Jupyter notebooks, and finally TensorFlow and PyTorch, which did the same trick with GPUs (Lesson 15). Once researchers published in Python, everyone followed, and the network effect has kept it on top through the LLM era (Lessons 17 to 20).

## 2. How CPython runs your code

"Python" is the language; **CPython** is the main program that runs it, written in C (Lesson 5). Running `python3 app.py` goes through these steps:

```
app.py --tokenise--> tokens --parse--> syntax tree (AST) --compile--> bytecode --> interpreter loop
                                                                      (cached as __pycache__/*.pyc)
```

The **interpreter loop** is a big C `switch` that reads one bytecode instruction at a time and does it. You can see the bytecode with the standard `dis` module:

```python
import dis

def add_tax(price, rate=0.18):
    total = price * (1 + rate)
    return round(total, 2)

dis.dis(add_tax)
```

Real output on Python 3.13:

```
  7           LOAD_FAST                0 (price)
              LOAD_CONST               1 (1)
              LOAD_FAST                1 (rate)
              BINARY_OP                0 (+)
              BINARY_OP                5 (*)
              STORE_FAST               2 (total)

  8           LOAD_GLOBAL              1 (round + NULL)
              LOAD_FAST                2 (total)
              LOAD_CONST               2 (2)
              CALL                     2
              RETURN_VALUE
```

Like Java's bytecode (Guide G1), this is a **stack machine**: push `price`, push `1`, push `rate`, add the top two, multiply, store. The big difference from Java is that CPython has traditionally **interpreted** this forever instead of JIT-compiling it, and it must check types at run time on every `BINARY_OP` because `+` could mean adding ints, joining strings or calling your own `__add__`. That is why a pure Python loop is roughly 10 to 100 times slower than the same loop in C. Since 3.11, CPython **specialises** instructions it has seen with the same types many times (an add that always gets two ints gets a faster int-only version), which is a big part of the 3.11 speed-up. Exact instruction names change between versions, so your output may differ a little.

## 3. The data model: everything is an object

In Python, every value is an **object** with three things: an **identity** (`id(x)`, in CPython its memory address), a **type** (`type(x)`) and a **value**. Integers, strings, functions, classes and modules are all objects.

A variable is not a box holding a value, as in C. It is a **name** (a label) attached to an object. Assignment never copies; it attaches another label:

```python
a = [1, 2, 3]
b = a              # a second label on the SAME list
b.append(4)
print(a)           # [1, 2, 3, 4]
print(a is b)      # True: same object
c = a.copy()       # a genuinely new list
```

Objects are either **mutable** (can change in place: `list`, `dict`, `set`, most of your own classes) or **immutable** (cannot: `int`, `float`, `str`, `tuple`, `frozenset`). "Changing" an immutable object really makes a new one and moves the label: after `s += " Patel"`, `s` points to a new string.

| Check | Meaning |
|---|---|
| `x == y` | same **value** (calls `__eq__`) |
| `x is y` | same **object** (same identity). Use it for `None`: `if x is None` |

The most famous trap follows from this. A default argument is created **once**, when the function is defined:

```python
def add_item_bad(item, basket=[]):       # one shared list for every call!
    basket.append(item)
    return basket

def add_item_good(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket
```

`add_item_bad("apple")` then `add_item_bad("mango")` gives `['apple', 'mango']` the second time. Functions receive references, so a function can **mutate** an object you pass in, but **rebinding** the parameter (`lst = [...]`) only moves its local label.

CPython frees memory mainly by **reference counting**: each object counts how many labels point to it and is freed the moment that count hits zero. A separate **cycle collector** finds groups of objects that only point at each other. Compare Java's tracing GC (Guide G1) and C's manual `free` (Lesson 5).

## 4. Functions, closures and decorators

Functions are objects: you can store them, pass them and return them (`sorted(names, key=str.lower)` passes a function). Parameters can be positional-only (before `/`), collected (`*args` into a tuple, `**kwargs` into a dict) or keyword-only (after `*`).

A **closure** is a function that remembers variables from the function that created it, even after that function has returned:

```python
def make_counter():
    count = 0
    def counter():
        nonlocal count        # without this, count += 1 would create a new local variable
        count += 1
        return count
    return counter

c1 = make_counter()
c1(), c1(), c1()              # 1, 2, 3, and a second counter starts again at 1
```

A **decorator** is just a function that takes a function and returns a new one. The `@` line is shorthand for `slow_sum = timed(slow_sum)`:

```python
import functools, time

def timed(fn):
    @functools.wraps(fn)                 # keep the original name and docstring
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(f"{fn.__name__} took {(time.perf_counter() - start) * 1000:.2f} ms")
        return result
    return wrapper

@timed
def slow_sum(n):
    return sum(range(n))
```

A decorator that takes arguments, like `@retry(times=3)`, needs one more layer: `retry(3)` returns the real decorator. You use decorators all the time: `@property`, `@dataclass`, `@functools.lru_cache` (memoisation: `fib(80)` becomes instant), FastAPI's `@app.get("/")`, pytest's `@pytest.fixture`. `03_functions.py` has all of them.

## 5. Iterators, generators and comprehensions

A `for` loop works on anything **iterable**. Behind the scenes it calls `iter(x)` to get an **iterator**, then calls `next()` on it until it raises `StopIteration`. A class can do this with `__iter__` and `__next__`, but a **generator** is far easier: any function containing `yield`.

```python
def countdown(start):
    while start > 0:
        yield start            # hand back a value and PAUSE here, keeping all local variables
        start -= 1

list(countdown(5))             # [5, 4, 3, 2, 1]
```

Generators are **lazy**: they produce one value at a time, only when asked. An infinite generator is fine, and memory stays tiny. From `04_generators.py`:

```
list: 8,448,728 bytes, generator: 200 bytes
```

You can chain generators like Unix pipes (`message(only("ERROR", lines))`), and `yield from` hands over to another iterable, which makes recursive flattening easy. **Comprehensions** build collections in one readable line, and the parenthesised form is a generator expression:

```python
passed = [name for name, m in marks.items() if m >= 60]          # list
grades = {name: ("A" if m >= 80 else "B") for name, m in marks.items()}   # dict
letters = {name[0] for name in marks}                              # set
total = sum(x * x for x in range(1_000_000))                       # generator: no big list
```

## 6. Context managers

A `with` block guarantees clean-up, even if an error happens inside. You know it from files (`with open(...) as f:`). Any object with `__enter__` and `__exit__` works:

```python
class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self                         # this becomes the "as t" variable
    def __exit__(self, exc_type, exc, tb):
        print(f"{(time.perf_counter() - self.start) * 1000:.1f} ms")
        return False                        # False: let exceptions continue upwards
```

The quick way is a generator with `@contextlib.contextmanager`: code before `yield` is the setup, code after it (in a `finally`) is the clean-up. Real uses: database transactions that commit or roll back, locks, temporary directories, and `torch.no_grad()` in PyTorch.

## 7. Classes and dunder methods

Python's OOP (Lesson 9) is built on **dunder** ("double underscore") methods. Python's syntax calls them for you, so your own classes can behave like built-in types:

| You write | Python calls |
|---|---|
| `print(m)`, `str(m)` | `m.__str__()` (for users) |
| `repr(m)`, the REPL | `m.__repr__()` (for developers) |
| `a + b`, `a * 3` | `a.__add__(b)`, `a.__mul__(3)` |
| `a == b`, `a < b` | `__eq__`, `__lt__` |
| `len(p)`, `p[0]`, `x in p` | `__len__`, `__getitem__`, `__contains__` |
| `for x in p` | `__iter__` (or `__getitem__` as a fallback) |
| `with obj:` | `__enter__`, `__exit__` |
| `hash(m)`, used by sets and dict keys | `__hash__` |

`06_classes.py` builds a `Money` class where `Money(25050) + Money(1000)` prints `Rs 260.50`. **Properties** give attribute syntax with checks behind it (`s.cgpa = 11` raises an error). Inheritance uses `super().__init__(...)`, and Python allows multiple inheritance, resolving method lookups in a fixed order called the **MRO** (`Dog.__mro__`).

**Dataclasses** (Python 3.7) write `__init__`, `__repr__` and `__eq__` for you:

```python
from dataclasses import dataclass, field

@dataclass(order=True)
class Expense:
    amount: float
    category: str
    note: str = ""
    tags: list[str] = field(default_factory=list)     # never a bare [] default (section 3!)

@dataclass(frozen=True, slots=True)                  # immutable, and lighter in memory
class Point:
    x: float
    y: float
```

## 8. Type hints and mypy

Python is dynamically typed: types are checked only when code runs. Since Python 3.5 you can add **type hints**:

```python
def summarize(records: Iterable[LogRecord]) -> Summary: ...
def parse_line(line: str) -> LogRecord | None: ...
```

Python itself **ignores** hints at run time. Separate tools read them: **mypy** (the first big one, started by Jukka Lehtosalo), Pyright (which powers VS Code's Pylance) and others check your whole program before it runs, catching mistakes like passing a `str` where an `int` is expected or forgetting that a function can return `None`. It is static typing (Guide G1) that you add gradually. A **Protocol** describes "anything with an `area()` method" so duck typing stays checkable. In strict mode, mypy requires hints everywhere; our build-along passes `mypy --strict`. Libraries such as Pydantic and FastAPI also read hints at run time to validate data.

## 9. Modules, packages and environments

A **module** is a `.py` file; `import stats` runs it once and caches it. A **package** is a folder of modules, usually with an `__init__.py`. Python searches for imports in the folders listed in `sys.path`: your script's folder first, then the standard library, then **site-packages** where installed packages live. That order is why naming your own file `json.py` breaks `import json`.

`if __name__ == "__main__":` runs code only when the file is executed directly, not when imported. A `__main__.py` inside a package makes `python -m package` work.

A **virtual environment** is a private copy of site-packages for one project, so project A can use one version of a library and project B another:

```bash
python3 -m venv .venv            # create
source .venv/bin/activate        # use it (Windows: .venv\Scripts\activate)
pip install requests             # installs only into .venv
pip freeze > requirements.txt    # record exact versions
```

**pip** installs from **PyPI**, the Python package index. **uv** (from Astral, written in Rust, 2024) does the same jobs as pip, venv and more, much faster: `uv venv`, `uv pip install`, or full project management with `uv add` and `uv run`. Many new projects use it.

## 10. Errors and exceptions

Python reports problems by raising exceptions. All of them inherit from `BaseException`, and the ones you normally catch from `Exception`.

```python
try:
    value = int(text)
except ValueError as e:              # catch the specific error you expect
    print("not a number:", e)
else:
    print("parsed fine")             # runs only if no exception
finally:
    print("always runs")

class InsufficientFunds(Exception):  # your own exception type
    pass

raise RuntimeError("upload failed") from err    # chain: keeps the original cause
```

Rules of thumb: catch the narrowest exception you can; never write a bare `except:` that hides every bug; and prefer **"easier to ask forgiveness than permission"** (try it and catch the error) over checking everything first, which is the usual Python style. Unlike Java (Guide G1), Python has no checked exceptions.

## 11. The GIL and concurrency

CPython has a **Global Interpreter Lock (GIL)**: only one thread can run Python bytecode at a time. It exists because reference counting (section 3) would otherwise need a lock on every object. The GIL is **released** while a thread waits for I/O (network, disk, `sleep`) and by many C libraries such as NumPy during heavy maths. So:

| Tool | How it works | Good for | Real timings from `07_concurrency.py` (4 cores) |
|---|---|---|---|
| plain loop | one thing at a time | simple code | CPU: 0.64 s · I/O (20 waits of 0.2 s): 4.00 s |
| `threading` / `ThreadPoolExecutor` | OS threads sharing memory, one runs Python at a time | waiting work (I/O): web requests, files | CPU: 0.57 s (no gain) · I/O: 0.20 s |
| `multiprocessing` / `ProcessPoolExecutor` | separate processes, each with its own interpreter and GIL | CPU-heavy pure Python | CPU: 0.15 s (about 4x) |
| `asyncio` | one thread, an **event loop** switching between tasks at each `await` | thousands of network connections | I/O: 0.20 s |

**asyncio** in one picture: `async def` makes a **coroutine**; `await something` means "pause me here and let other tasks run until this is ready"; `asyncio.gather(...)` runs many at once; `asyncio.run(main())` starts the loop. It only helps if every slow step is awaitable. A blocking call (a normal file read, `time.sleep`) freezes the whole loop, so wrap it in `await asyncio.to_thread(func)`, as our build-along does.

**The free-threaded build.** PEP 703 made the GIL optional. Python 3.13 shipped an **experimental** separate build (often installed as `python3.13t`) with the GIL removed, using new techniques to make reference counting safe across threads. In 3.14 it became officially supported but is still optional, not the default. On that build, CPU-bound threads can finally run in parallel; single-threaded code is a little slower, and C extensions must be updated to support it. Check which build you have with `sys._is_gil_enabled()`; `07_concurrency.py` prints it. (Only the normal build was available here, so the free-threaded timings were not measured.)

## 12. Performance: measure, then fix

The first rule of speed: **profile before you optimise**, because the slow part is rarely where you guess. `cProfile` is built in:

```bash
python -m cProfile -s cumulative 08_performance.py
```

Real output (trimmed) for a function that builds a string and removes duplicates:

```
   ncalls  tottime  cumtime filename:lineno(function)
        1    0.006    0.406 08_performance.py:35(slow_report)
        1    0.376    0.376 08_performance.py:27(dedupe)
        1    0.023    0.023 08_performance.py:20(build_text)
```

`dedupe` used `if d not in unique_list`, which scans the list each time. Switching to a `set` and `",".join(...)` made the whole thing about **20 times** faster (397 ms to 19 ms). The ladder of fixes, cheapest first:

1. **Better algorithm or data structure** (sets and dicts for lookups, `collections.Counter`, `heapq`).
2. **Built-ins and the standard library**, which are written in C (`sum`, `sorted`, `join`, `itertools`).
3. **Vectorise with NumPy**: one call works on a whole array in C. A distance over a million numbers took 59 ms as a loop and 5 ms with NumPy.
4. **Drop to C** (or C++, Rust, or Cython) for a hot loop that can't be vectorised.

`09_call_c.py` shows step 4 with only the standard library. The loop is written in C (`fastsum.c`), compiled into a shared library with `gcc -O2 -shared -fPIC fastsum.c -o libfastsum.so`, and called with `ctypes`:

```python
lib = ctypes.CDLL("./libfastsum.so")
lib.cpu_task.argtypes = [ctypes.c_int64]
lib.cpu_task.restype = ctypes.c_int64
lib.cpu_task(10_000_000)          # Python: 0.47 s, C: 0.007 s, same answer
```

This is exactly how NumPy and PyTorch work: Python on top, C, C++ and CUDA underneath (Track 12). Real projects use **pybind11** (C++) or **PyO3** (Rust) to write extensions with less boilerplate.

## 13. Testing with pytest

**pytest** is the standard Python test tool. A test is any function named `test_...` in a file named `test_...py`, and you check things with a plain `assert`; pytest shows you exactly which values differed when it fails.

```python
from pathlib import Path
import pytest
from logscope.parser import Level, parse_line, parse_lines
from logscope.stats import filter_records

def test_parse_good_line():
    r = parse_line("2026-12-27 09:03:01 ERROR [db] connection refused")
    assert r is not None and r.level is Level.ERROR and r.component == "db"

@pytest.fixture                       # shared setup, passed in by parameter name
def app_records():
    return list(parse_lines(Path("samples/app.log").read_text().splitlines()))

@pytest.mark.parametrize("level, expected", [(Level.ERROR, 3), (Level.WARN, 4)])
def test_filter(app_records, level, expected):        # runs once per pair
    assert len(list(filter_records(app_records, level))) == expected

def test_bad_input():
    with pytest.raises(ValueError):
        int("x")
```

Built-in fixtures used in the build-along: `capsys` captures printed output, `tmp_path` gives a fresh temporary folder. Run `pytest` and it finds and runs everything.

## 14. Packaging a library with `pyproject.toml`

Modern Python projects describe themselves in one file, **`pyproject.toml`**, and use the **src layout**:

```
logscope/
├── pyproject.toml
├── src/logscope/        __init__.py, parser.py, stats.py, aio.py, cli.py, __main__.py
├── tests/               test_parser.py, test_stats.py, test_aio_and_cli.py
└── samples/             app.log, worker.log
```

```toml
[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "logscope"
version = "0.1.0"
requires-python = ">=3.10"
dependencies = []

[project.optional-dependencies]
dev = ["pytest>=8", "mypy>=1.8"]

[project.scripts]
logscope = "logscope.cli:main"      # pip creates a `logscope` command that calls main()
```

`pip install -e ".[dev]"` installs it in **editable** mode (your edits take effect immediately) plus the dev tools. `python -m build` (after `pip install build`) makes a **wheel** (`.whl`, a ready-to-install zip) that you could upload to PyPI with `twine`, or `uv build` and `uv publish` do the same.

## 15. How AI is changing Python work

Python is the language AI tools know best, because there is so much of it in their training data, and the language most AI work is done in. In 2026:

- **Coding agents write a lot of Python** (Lesson 22). Type hints and tests matter more than ever, because they let you and the agent check generated code quickly: `mypy --strict` and `pytest` catch many AI mistakes in seconds.
- **The ecosystem is speeding up.** Rust-based tools such as uv and the Ruff linter are replacing slower Python tools, and the free-threaded build and JIT work aim at making Python itself faster.
- **Python is the control layer of AI.** Training, fine-tuning, RAG and agent frameworks (Lessons 18 to 20) are Python on top of C++ and CUDA kernels.

What still needs you: knowing why a data pipeline is slow (section 12), choosing processes, threads or asyncio correctly (section 11), and catching data-model bugs like shared mutable defaults (section 3) that look fine in a quick review.

---

## Build along

All code is in [code/languages/G02-python/](../../../code/languages/G02-python/README.md). Run `01_bytecode.py` to `09_call_c.py` in order; each matches a section above.

Then build `logscope/`, a log analyser that pulls the whole lesson together:

- `parser.py`: an `IntEnum` for levels, a regex, a **frozen dataclass** `LogRecord`, and a **generator** `parse_lines` that never loads the whole file
- `stats.py`: a `Summary` dataclass of `Counter`s, one-pass `summarize`, `filter_records` as a generator expression, and `merge` for combining files
- `aio.py`: reads many files at once with `asyncio.gather`, `asyncio.to_thread` for the blocking reads, and a `Semaphore` that caps open files
- `cli.py`: `argparse` subcommands with table or JSON output and proper exit codes
- Full **type hints** (passes `mypy --strict`) and **16 pytest tests** using fixtures, `parametrize`, `capsys` and `tmp_path`

```bash
cd code/languages/G02-python/logscope
python3 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
pytest
mypy
logscope summary samples/app.log samples/worker.log
logscope errors samples/app.log --level WARN
```

```
16 passed in 0.05s
Success: no issues found in 6 source files

== samples/app.log: 8 records, error rate 37.5%
   from 2026-12-27 09:00:01 to 2026-12-27 09:05:00
   DEBUG      1
   INFO       3
   WARN       1
   ERROR      3
   components: db=4, web=2, auth=2
   top error x2: connection refused
...
== ALL FILES: 13 records, error rate 38.5%
   top error x3: connection refused
```

## Key terms

- **CPython**, **bytecode**, **`dis`**, **`.pyc`**, **specialising interpreter**
- **Object identity**, **name binding**, **mutable vs immutable**, **reference counting**
- **Closure**, **`nonlocal`**, **decorator**, **`functools.wraps`**, **`lru_cache`**
- **Iterator protocol**, **generator**, **`yield`**, **lazy evaluation**, **comprehension**
- **Context manager**, **dunder method**, **property**, **MRO**, **dataclass**, **Protocol**
- **Type hint**, **mypy**, **virtual environment**, **site-packages**, **PyPI**, **pip**, **uv**
- **GIL**, **threading**, **multiprocessing**, **asyncio**, **coroutine**, **event loop**, **free-threaded build**
- **cProfile**, **vectorisation**, **ctypes**, **pytest**, **fixture**, **`pyproject.toml`**, **wheel**

## Check yourself

1. After `a = [1, 2]; b = a; b.append(3)`, what is `a`, and why? What would be different if `a` were a tuple?
2. What does `@timed` above `def slow_sum` actually do, written without the `@`?
3. Why does a generator expression use almost no memory compared with a list comprehension over a million items?
4. You need to download 500 web pages, and separately resize 500 images in pure Python. Which of threads, processes or asyncio fits each job on a normal (GIL) build, and why?

## Try this next

1. **Add a `top` command to logscope**: `logscope top samples/*.log -n 5` prints the 5 most common messages at any level. Add a test with `capsys`, keep `mypy --strict` clean.
2. **Make it stream live.** Write an async generator `follow(path)` that yields new lines as they are appended to a file (check every 0.2 s with `await asyncio.sleep`), and print ERROR lines as they appear while you append to the file from another terminal.
3. **Race the GIL.** Run `07_concurrency.py` on a free-threaded build (`python3.13t` or `python3.14t`, if you can install one) and compare the "4 threads" CPU timing with the normal build. Explain the difference.

## Go deeper (MTech / PhD level)

- **Fluent Python, 2nd edition** by Luciano Ramalho: the definitive deep dive into the data model, iterators, decorators, concurrency and typing.
- **CPython Internals** by Anthony Shaw: a guided tour of the C source of the interpreter, from the parser to the evaluation loop and memory management.
- **PEP 703, "Making the Global Interpreter Lock Optional in CPython"** by Sam Gross: the design that made the free-threaded build possible, including biased reference counting.
- **High Performance Python, 2nd edition** by Micha Gorelick and Ian Ozsvald: profiling, NumPy, Cython, multiprocessing and clusters, with measurements.
- **Structure and Interpretation of Computer Programs** by Harold Abelson and Gerald Jay Sussman: the classic on closures, higher-order functions and interpreters, the ideas behind sections 2 and 4.

**Back to:** [README](../../reference/contents.md)
