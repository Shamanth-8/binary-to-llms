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

#### Theory

Python is a language that reads almost like English, which is why so many people learn it first and why scientists, data analysts and AI engineers use it every day. You write instructions in a file ending in `.py` and run it with `python3 file.py`; Python reads your code one line at a time and carries it out, so you see results immediately.

The building blocks are **variables** (`name = "Asha"`), **types** (`int` for whole numbers, `float` for decimals, `str` for text, `bool` for True or False), **choices** with `if`, `elif` and `else`, and **loops** with `for` and `while`. Python uses **indentation** (four spaces) to show which lines belong inside a loop or an `if`; there are no curly brackets.

A **function** groups steps under a name: `def greet(name): return "Hello " + name`. A **list** holds values in order (`[3, 1, 2]`), and has useful tools built in: `len()`, `sorted()`, `sum()`, `max()`. **f-strings** put values inside text: `f"Total: {total}"`.

When something goes wrong Python prints a **traceback**. Read it from the bottom up: the last line is the error type and message, and the lines above show the file and line number. Most beginner errors are typos, wrong indentation, or mixing text and numbers.

#### Worked example

> **Real-life example:** Your Downloads folder is a mess of PDFs, photos and zip files. A short Python script can sort the names by file type.

1. Make a list of file names (here a sample list, so it is safe to run).
2. For each name, take the part after the last dot: the extension.
3. Use a dictionary to group names by extension.
4. Print each group with how many files it has. The real version would use `pathlib` to move files into folders.

#### Code

```python
files = ["notes.pdf", "trip.jpg", "resume.pdf", "song.mp3", "setup.zip", "selfie.jpg", "README"]

groups = {}
for name in files:
    ext = name.rsplit(".", 1)[-1].lower() if "." in name else "no-extension"
    groups.setdefault(ext, []).append(name)

for ext, names in sorted(groups.items()):
    print(f"{ext:13} {len(names)} file(s): {', '.join(names)}")

marks = [78, 91, 64, 85]
print(f"average {sum(marks) / len(marks):.1f}, best {max(marks)}, sorted {sorted(marks)}")
```

**What you should see:** Files grouped by type with a count for each, then an average, best mark and sorted list using Python's built-in functions.

```text
jpg           2 file(s): trip.jpg, selfie.jpg
mp3           1 file(s): song.mp3
no-extension  1 file(s): README
pdf           2 file(s): notes.pdf, resume.pdf
zip           1 file(s): setup.zip
average 79.5, best 91, sorted [64, 78, 85, 91]
```

#### Try it yourself

1. Change the code so it prints only the groups with more than one file. *(Answer: add `if len(names) > 1:` before the `print` inside the second loop; it shows jpg and pdf)*
2. What does `"report.final.PDF".rsplit(".", 1)[-1].lower()` give? *(Answer: `pdf`: `rsplit` with 1 splits only at the last dot, and `lower()` makes the case match)*

#### Common mistakes

- Mixing tabs and spaces for indentation, which causes `IndentationError`; set your editor to insert four spaces.
- Naming a file after a module you import, such as `random.py`, so Python imports your file instead of the real module.
- Forgetting that `input()` returns text: `int(input())` is needed before doing maths.

#### More worked examples

##### Counting words in a review

> **Real-life example:** A shop owner pastes customer reviews into a script to see which words come up most.

Lower-case the text, strip punctuation, split it into words, skip common filler words, and count with a dictionary. `sorted` with `key=` puts the most frequent first.

```python
review = """Great dosa, great chutney! The dosa was crisp and the service was quick.
Chutney was fresh. Will come back for the dosa."""

skip = {"the", "was", "and", "for", "will", "a"}
counts = {}
for word in review.lower().replace(",", " ").replace(".", " ").replace("!", " ").split():
    if word not in skip:
        counts[word] = counts.get(word, 0) + 1

top = sorted(counts.items(), key=lambda kv: kv[1], reverse=True)[:4]
for word, n in top:
    print(f"{word:8} {'*' * n} {n}")
print("different words:", len(counts))
```

**What you should see:** A small bar chart of the four most common words, with dosa first, and the number of different words.

```text
dosa     *** 3
great    ** 2
chutney  ** 2
crisp    * 1
different words: 9
```

**Try it yourself.** Make the count ignore words shorter than 4 letters. *(Answer: add `and len(word) >= 4` to the `if`)*

##### A budget check with functions and validation

> **Real-life example:** A student tracks daily spending and wants a warning before the month's money runs out.

Keep each idea in its own function, validate input instead of crashing, and return values rather than printing inside the function so the code is easy to test.

```python
def parse_amount(text):
    """Return a positive float, or None if the text is not a valid amount."""
    try:
        value = float(text)
    except ValueError:
        return None
    return value if value > 0 else None

def days_left(budget, spent, per_day):
    return int((budget - spent) // per_day) if per_day else 0

entries = ["120", "85.5", "abc", "-40", "210"]      # as if typed by the user
spent = 0.0
for raw in entries:
    amount = parse_amount(raw)
    if amount is None:
        print(f"skipped {raw!r}: not a positive number")
        continue
    spent += amount
budget, average = 6000, spent / 3
print(f"spent Rs {spent:.2f} over 3 days, about Rs {average:.0f} a day")
print(f"at this rate the budget lasts {days_left(budget, spent, average)} more days")
```

**What you should see:** Two bad entries skipped with a reason, the total and daily average, and how many more days the budget lasts.

```text
skipped 'abc': not a positive number
skipped '-40': not a positive number
spent Rs 415.50 over 3 days, about Rs 138 a day
at this rate the budget lasts 40 more days
```

**Try it yourself.** What does `parse_amount("0")` return, and why? *(Answer: `None`, because the function accepts only amounts above zero)*

#### Project for this level: a Downloads folder sorter

This is the "Build this first" project above, made safe and real.

1. Use `pathlib.Path.home() / "Downloads"` and list the files with `iterdir()`.
2. Map extensions to folder names in a dictionary, such as pdf to Documents and jpg to Pictures.
3. Add a dry-run mode that only prints what would move, and run it first.
4. Move files with `Path.rename`, skipping any file whose name already exists in the target folder.

**Done when:** running it twice in a row moves nothing the second time.

**Stretch goal:** add a log file that records every move so it can be undone.

### Level 2: Confident

- Lists, dictionaries and functions
- Read files and handle errors
- Use packages in a virtual environment

#### Theory

**Dictionaries** map keys to values (`{"tea": 15}`) and give near-instant lookup by key. **Sets** hold unique values and answer "is this in it?" quickly. **Tuples** are fixed lists, good for pairs such as `(latitude, longitude)`. Choosing the right structure often makes code both simpler and faster.

**Comprehensions** build lists and dictionaries in one readable line: `[x * x for x in nums if x > 0]`. Files are read and written with `open()` inside a `with` block, which closes the file even if an error happens. The `csv` and `json` modules read the two most common data formats.

**Exceptions** are handled with `try` and `except`. Catch only specific errors (`ValueError`, `FileNotFoundError`) so real bugs still show up. You can raise your own with `raise ValueError("amount must be positive")`.

Real projects use **packages**. Make a **virtual environment** per project (`python3 -m venv .venv`, then activate it) and install packages with `pip`, writing them in `requirements.txt` so others can repeat your setup. The standard library already covers a lot: `pathlib`, `datetime`, `collections`, `statistics`, `json`.

#### Worked example

> **Real-life example:** A small coaching centre keeps student marks in a CSV file and wants each student's average and a JSON report for its website.

1. Read the CSV rows with `csv.DictReader` (here from a string, so the example is self-contained).
2. Convert marks to numbers, skipping any row that is not a number with `try` and `except ValueError`.
3. Group marks by student in a dictionary and average them with a comprehension.
4. Write the result as JSON.

#### Code

```python
import csv, io, json
from statistics import mean

raw = """student,subject,mark
Asha,Maths,88
Asha,Physics,92
Ravi,Maths,71
Ravi,Physics,absent
Meera,Maths,95
Meera,Physics,89"""

marks, skipped = {}, []
for row in csv.DictReader(io.StringIO(raw)):
    try:
        marks.setdefault(row["student"], []).append(int(row["mark"]))
    except ValueError:
        skipped.append(f"{row['student']} {row['subject']}")

report = {name: round(mean(m), 1) for name, m in marks.items()}      # dict comprehension
toppers = sorted(report, key=report.get, reverse=True)[:2]
print(json.dumps({"averages": report, "top_two": toppers, "skipped": skipped}, indent=2))
```

**What you should see:** A JSON report with each student's average, the top two, and the one row that was skipped because it said "absent" instead of a number.

```text
{
  "averages": {
    "Asha": 90,
    "Ravi": 71,
    "Meera": 92
  },
  "top_two": [
    "Meera",
    "Asha"
  ],
  "skipped": [
    "Ravi Physics"
  ]
}
```

#### Try it yourself

1. Rewrite the averages without a comprehension, using a normal `for` loop. *(Answer: `report = {}` then `for name, m in marks.items(): report[name] = round(mean(m), 1)`)*
2. Why is `except ValueError` better here than a bare `except`? *(Answer: it catches only the expected problem (text that is not a number); a typo such as a wrong column name would still raise KeyError and be noticed)*

#### Common mistakes

- Installing packages globally instead of in a virtual environment, so projects clash.
- Opening files without `with`, then forgetting to close them.
- Using a list to check membership in a loop (`if x in big_list`) when a set would be thousands of times faster.

#### Diagram

How the marks report flows from raw file to output:

```mermaid
flowchart LR
    A[CSV text] --> B[csv.DictReader: one dict per row]
    B --> C{mark is a number?}
    C -- yes --> D[Add to that student's list]
    C -- no --> E[Record as skipped]
    D --> F[Average per student]
    F --> G[JSON report]
```

#### More worked examples

##### Classes for a bank account

> **Real-life example:** A fintech app models accounts as objects so every balance change goes through one checked method.

A class bundles data with the methods that change it. A subclass reuses and extends a parent class, and a `dataclass` writes the boring methods for you.

```python
from dataclasses import dataclass, field

class Account:
    def __init__(self, owner, balance=0):
        self.owner, self.balance = owner, balance
    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError(f"{self.owner} has only Rs {self.balance}")
        self.balance -= amount
    def __repr__(self):
        return f"{type(self).__name__}({self.owner!r}, Rs {self.balance})"

class Savings(Account):
    rate = 0.04
    def add_interest(self):
        self.balance = round(self.balance * (1 + self.rate))

@dataclass
class Transfer:
    source: str
    target: str
    amount: int
    tags: list = field(default_factory=list)

a, s = Account("Asha", 5000), Savings("Ravi", 10000)
a.withdraw(1200); s.add_interest()
print(a, s)
try:
    a.withdraw(9000)
except ValueError as e:
    print("refused:", e)
print(Transfer("Asha", "Ravi", 500, ["rent"]))
```

**What you should see:** Both accounts after a withdrawal and interest, a refused withdrawal with the reason, and a dataclass printed with all its fields without writing `__repr__`.

```text
Account('Asha', Rs 3800) Savings('Ravi', Rs 10400)
refused: Asha has only Rs 3800
Transfer(source='Asha', target='Ravi', amount=500, tags=['rent'])
```

**Try it yourself.** Why use `field(default_factory=list)` instead of `tags: list = []`? *(Answer: a plain `[]` default would be shared by every Transfer; `default_factory` makes a new list for each one)*

##### Saving and loading a to-do list as JSON

> **Real-life example:** A to-do app must remember tasks after it closes, so it saves them to a file.

`pathlib` builds file paths that work on every system, `json` turns lists and dictionaries into text and back, and a temporary folder keeps this example from touching your real files.

```python
import json, tempfile
from pathlib import Path

folder = Path(tempfile.mkdtemp())
store = folder / "todo.json"

def load():
    return json.loads(store.read_text()) if store.exists() else []

def save(tasks):
    store.write_text(json.dumps(tasks, indent=2))

tasks = load()
tasks += [{"task": "Submit lab record", "done": False}, {"task": "Pay hostel fee", "done": True}]
save(tasks)

reloaded = load()
pending = [t["task"] for t in reloaded if not t["done"]]
print("saved", len(reloaded), "tasks; file is", store.stat().st_size, "bytes")
print("still to do:", pending)
```

**What you should see:** Two tasks saved and read back from a JSON file, its size in bytes, and the one task still to do.

```text
saved 2 tasks; file is 118 bytes
still to do: ['Submit lab record']
```

**Try it yourself.** What happens if the JSON file is half-written and broken? *(Answer: `json.loads` raises `json.JSONDecodeError`; catch it and fall back to an empty list or a backup copy)*

#### Project for this level: an expense tracker for the command line

It combines files, classes, error handling and a little data analysis.

1. Use `argparse` for commands such as `add 250 food` and `report`.
2. Store each expense as a row in a CSV file with date, amount and category.
3. Write a `report` command that totals spending by category for the current month.
4. Put the logic in functions and test them with `pytest`, using a temporary file.

**Done when:** `report` prints correct totals for a file you check by hand.

**Stretch goal:** draw a bar chart of the month with matplotlib.

### Level 3: Advanced

- Generators, decorators and type hints
- Profile and speed up code
- Test and package a library

#### Theory

**Generators** produce values one at a time with `yield`, so you can process huge files or endless streams without loading everything into memory. **Iterators** are the protocol behind every `for` loop, and the `itertools` module combines them.

**Decorators** wrap a function to add behaviour (timing, caching, logging, permission checks) without changing its code: `@functools.lru_cache` remembers results. **Context managers** (`with`) guarantee clean-up. **Classes** and **dataclasses** bundle data with behaviour; prefer simple dataclasses when you mostly hold data.

**Type hints** (`def total(prices: list[float]) -> float:`) document intent and let tools such as mypy catch mistakes before running. **Testing** with pytest and **profiling** with `cProfile` or `time.perf_counter` tell you whether code is correct and where it is slow. Measure before optimising.

For speed, the usual order is: a better algorithm, then built-ins and the right data structure, then NumPy (array operations in C), then compiled code. **asyncio** lets one program wait on many network calls at once.

#### Worked example

> **Real-life example:** A logistics company has a log of millions of delivery events and needs the average delivery time per city without running out of memory.

1. Read events with a **generator**, one at a time, instead of loading the whole file.
2. Keep running totals per city, not a list of every value.
3. Time the work with a **decorator**, so the measuring code stays separate from the logic.
4. Compare a slow approach and a fast one on the same data.

#### Code

```python
import random, time
from collections import defaultdict
from functools import wraps

def timed(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(f"{fn.__name__} took {(time.perf_counter() - start) * 1000:.0f} ms")
        return result
    return wrapper

def delivery_events(n, seed=1):              # a generator: one event at a time
    rng = random.Random(seed)
    for _ in range(n):
        city = rng.choice(["Bengaluru", "Pune", "Delhi"])
        typical = {"Bengaluru": 48, "Pune": 35, "Delhi": 41}[city]
        yield city, max(5.0, rng.gauss(typical, 12))

@timed
def averages(events):
    total, count = defaultdict(float), defaultdict(int)
    for city, minutes in events:
        total[city] += minutes
        count[city] += 1
    return {c: round(total[c] / count[c], 1) for c in sorted(total)}

print(averages(delivery_events(300_000)))

@timed
def slow_unique(n):
    seen = []
    for i in range(n):
        if i % 500 not in seen: seen.append(i % 500)     # list lookups: slow
    return len(seen)

@timed
def fast_unique(n):
    return len({i % 500 for i in range(n)})              # a set: fast
print(slow_unique(200_000), fast_unique(200_000))
```

**What you should see:** Averages for 300,000 events computed in one pass with almost no memory, then the same unique count done with a list and with a set. The set version is many times faster (exact times depend on your machine).

```text
averages took 280 ms
{'Bengaluru': 48.0, 'Delhi': 41.0, 'Pune': 35.0}
slow_unique took 264 ms
fast_unique took 7 ms
500 500
```

#### Try it yourself

1. Why does `delivery_events` use almost no memory even for 300,000 events? *(Answer: it yields one event at a time and the caller keeps only running totals, so no list of all events ever exists)*
2. Add type hints to `averages`. *(Answer: `def averages(events: Iterable[tuple[str, float]]) -> dict[str, float]:` with `from collections.abc import Iterable`)*

#### Common mistakes

- Optimising before measuring; profile first, because the slow part is rarely where you guess.
- Using mutable default arguments (`def f(items=[])`), which share one list across calls; use `None` and create it inside.
- Catching exceptions inside generators and silently dropping bad records, so data loss goes unnoticed.

#### More worked examples

##### Waiting on many network calls at once with asyncio

> **Real-life example:** A price-comparison site asks five shops for a price. Asking one after another is slow; asking all at once is fast.

Each request here is simulated with `asyncio.sleep`, which stands for waiting on the network. `asyncio.gather` starts all of them together, so the total time is close to the slowest single request.

```python
import asyncio, time

shops = {"ShopA": 0.30, "ShopB": 0.20, "ShopC": 0.25, "ShopD": 0.10, "ShopE": 0.15}
prices = {"ShopA": 1299, "ShopB": 1249, "ShopC": 1310, "ShopD": 1275, "ShopE": 1260}

async def get_price(shop):
    await asyncio.sleep(shops[shop])        # stands for waiting on the network
    return shop, prices[shop]

async def one_by_one():
    return [await get_price(s) for s in shops]

async def all_at_once():
    return await asyncio.gather(*(get_price(s) for s in shops))

for label, fn in (("one by one", one_by_one), ("all at once", all_at_once)):
    start = time.perf_counter()
    results = asyncio.run(fn())
    print(f"{label:12} {time.perf_counter() - start:.2f} s, cheapest {min(results, key=lambda r: r[1])}")
```

**What you should see:** The same cheapest shop found both ways, but about 1.0 second one by one against about 0.3 seconds all at once.

```text
one by one   1.00 s, cheapest ('ShopB', 1249)
all at once  0.30 s, cheapest ('ShopB', 1249)
```

**Try it yourself.** Would `asyncio` speed up a loop that does heavy maths with no waiting? *(Answer: no: async helps only while waiting on input or output; CPU-heavy work needs processes or vectorised code)*

##### Tests and caching

> **Real-life example:** A logistics team's fare calculator must never give a wrong price, and it is called thousands of times with the same inputs.

`unittest` (or the more popular `pytest`) checks behaviour automatically. `functools.lru_cache` remembers results, so repeated calls with the same arguments are instant.

```python
import io, time, unittest
from functools import lru_cache

@lru_cache(maxsize=None)
def ways_to_climb(steps):
    """Number of ways to climb stairs taking 1 or 2 steps at a time."""
    return 1 if steps <= 1 else ways_to_climb(steps - 1) + ways_to_climb(steps - 2)

class TestClimb(unittest.TestCase):
    def test_small(self):
        self.assertEqual([ways_to_climb(n) for n in range(6)], [1, 1, 2, 3, 5, 8])
    def test_large_is_fast(self):
        start = time.perf_counter()
        self.assertEqual(ways_to_climb(90), 4660046610375530309)
        self.assertLess(time.perf_counter() - start, 0.1)

result = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestClimb))
print("tests run:", result.testsRun, "failures:", len(result.failures), "errors:", len(result.errors))
print("cache:", ways_to_climb.cache_info())
```

**What you should see:** Two tests run with no failures, and the cache statistics showing how many calls were answered from memory.

```text
tests run: 2 failures: 0 errors: 0
cache: CacheInfo(hits=94, misses=91, maxsize=None, currsize=91)
```

**Try it yourself.** What would happen to `ways_to_climb(90)` without `lru_cache`? *(Answer: it would make billions of repeated calls and effectively never finish, because the plain recursion is exponential)*

#### Project for this level: a small library you can install

Packaging and testing are what turn scripts into tools other people use.

1. Make a folder with `pyproject.toml`, a `src/` package and a `tests/` folder.
2. Add type hints and check them with mypy.
3. Write pytest tests that cover normal input, edge cases and errors.
4. Install it in a fresh virtual environment with `pip install -e .` and run it from another folder.

**Done when:** a friend can install it from your repository and the tests pass on their computer.

**Stretch goal:** add GitHub Actions so the tests run on every push.

### Level 4: Master's and PhD level

- How interpreters and just-in-time compilers work
- Array computing
- Reproducible research code

**A master's-size project:** Speed up one real script in three ways, such as better algorithms, NumPy and compiled code, and explain each gain.

#### Theory

At master's and PhD level you study how Python itself works. **CPython** compiles your code to **bytecode**, a list of simple instructions for a virtual machine, and runs it in a loop. The `dis` module shows that bytecode. Every value is an object with a type and a **reference count**; memory is freed when the count reaches zero, plus a cycle collector for loops of references.

The **GIL** (global interpreter lock) has long let only one thread run Python bytecode at a time, which is why CPU-heavy threads did not speed up. Python 3.13 added an optional free-threaded build without the GIL, and later versions continue that work; research and engineering now focus on making it fast and safe.

For scientific computing, **array programming** (NumPy, then JAX and PyTorch) moves loops into compiled code and onto GPUs. **Just-in-time compilers** (PyPy, Numba, and CPython's own experimental JIT) turn hot code into machine code while the program runs.

**Reproducible research code** is a discipline: pinned environments, fixed random seeds, data and code under version control, and tests for numerical results, so that someone else can rerun your paper's numbers.

#### Worked example

> **Real-life example:** A research student's simulation takes four hours. Before buying a bigger computer, they look at what Python actually does for one line of it.

1. Use `dis` to see the bytecode for the inner loop.
2. Count how many instructions run per element: each one costs time in the interpreter loop.
3. Move the loop into a vectorised operation or a JIT-compiled function, so the work happens in machine code.
4. Check results match to the expected precision, then measure again.

#### Code

```python
import dis, sys

def dot(a, b):
    total = 0
    for x, y in zip(a, b):
        total += x * y
    return total

print("bytecode for dot():")
ops = [ins.opname for ins in dis.get_instructions(dot)]
print(" ", " ".join(ops[:14]), "...")
print("instructions in the function body:", len(ops))

x = [1.0, 2.0, 3.0]
print("reference count of a fresh list (as seen by getrefcount):", sys.getrefcount(x))
y = x
print("after y = x:", sys.getrefcount(x))
print("GIL enabled in this interpreter:", getattr(sys, "_is_gil_enabled", lambda: True)())
```

**What you should see:** The bytecode instructions the interpreter runs for every element of the loop, how a reference count rises when a second name points at the same list, and whether this Python build has the GIL (the exact opcodes depend on your Python version).

```text
bytecode for dot():
  RESUME LOAD_CONST STORE_FAST LOAD_GLOBAL LOAD_FAST_LOAD_FAST CALL GET_ITER FOR_ITER UNPACK_SEQUENCE STORE_FAST_STORE_FAST LOAD_FAST_LOAD_FAST LOAD_FAST BINARY_OP BINARY_OP ...
instructions in the function body: 20
reference count of a fresh list (as seen by getrefcount): 2
after y = x: 3
GIL enabled in this interpreter: True
```

#### Try it yourself

1. Why does `sys.getrefcount(x)` show one more than you might expect? *(Answer: passing `x` to the function creates a temporary reference for the duration of the call)*
2. Why does vectorising `dot` with NumPy make it much faster? *(Answer: the loop runs inside compiled C code over contiguous memory, so the interpreter's per-element bytecode overhead disappears)*

#### Common mistakes

- Assuming threads speed up CPU-bound Python on a standard build; use processes, vectorisation or the free-threaded build and measure.
- Comparing benchmark results across Python versions without noting the version, since bytecode and speed change between releases.
- Publishing research numbers without pinned package versions and seeds, so nobody can reproduce them.

#### Diagram

What happens between your source file and the CPU in CPython:

```mermaid
flowchart LR
    S[source .py] --> P[parser: syntax tree]
    P --> C[compiler: bytecode]
    C --> V[virtual machine loop]
    V --> O[objects with reference counts]
    V --> J[optional JIT: machine code for hot paths]
```

#### Research questions

- How fast can free-threaded CPython become, and what breaks in existing C extensions without the GIL?
- When do just-in-time compilers for dynamic languages beat ahead-of-time compilation, and why?
- What practices actually make research code reproducible years later, measured on published papers?

#### More worked examples

##### Vectorising a loop with NumPy

> **Real-life example:** A climate researcher averages millions of temperature readings. A plain Python loop takes seconds; the same maths on a NumPy array takes milliseconds.

NumPy stores numbers in one contiguous block and runs the loop in compiled C. The results match to floating-point precision, and `tracemalloc` shows how much memory each approach used. Exact times depend on your machine.

```python
import time, tracemalloc
import numpy as np

n = 2_000_000
rng = np.random.default_rng(0)
temps = rng.normal(26.0, 4.0, n)          # NumPy array of readings
as_list = temps.tolist()                  # the same numbers as a Python list

start = time.perf_counter()
total = 0.0
for x in as_list:
    total += (x - 26.0) ** 2
loop_var = total / n
loop_time = time.perf_counter() - start

start = time.perf_counter()
np_var = float(((temps - 26.0) ** 2).mean())
np_time = time.perf_counter() - start

tracemalloc.start()
_ = [x * 2 for x in as_list[:200_000]]
list_peak = tracemalloc.get_traced_memory()[1]
tracemalloc.stop(); tracemalloc.start()
_ = temps[:200_000] * 2
array_peak = tracemalloc.get_traced_memory()[1]
tracemalloc.stop()

print(f"same answer: {abs(loop_var - np_var) < 1e-6}, variance about {np_var:.2f}")
print(f"NumPy was {loop_time / np_time:.0f}x faster on this machine")
print(f"memory for 200,000 doubled values: list {list_peak // 1024} KB, array {array_peak // 1024} KB")
```

**What you should see:** The same variance (about 16) both ways, NumPy many times faster (the exact factor varies by machine), and the list using several times more memory than the array for the same numbers.

```text
same answer: True, variance about 15.99
NumPy was 10x faster on this machine
memory for 200,000 doubled values: list 7836 KB, array 1562 KB
```

**Try it yourself.** Why does a Python list of floats use more memory than a NumPy array? *(Answer: each list item is a full Python object with its own header plus a pointer to it, while the array stores raw 8-byte numbers side by side)*

##### A tiny stack machine, like CPython's inside

> **Real-life example:** Before trusting a faster Python, a compiler researcher writes a toy interpreter to see exactly where time goes.

CPython compiles code to bytecode for a stack machine. This toy version has a handful of instructions, a stack and a loop, which is the same shape as the real interpreter's main loop.

```python
def run(program, env):
    stack, pc, steps = [], 0, 0
    while pc < len(program):
        op, *arg = program[pc]
        steps += 1
        if op == "LOAD":   stack.append(env[arg[0]])
        elif op == "CONST": stack.append(arg[0])
        elif op == "ADD":  b, a = stack.pop(), stack.pop(); stack.append(a + b)
        elif op == "MUL":  b, a = stack.pop(), stack.pop(); stack.append(a * b)
        elif op == "STORE": env[arg[0]] = stack.pop()
        elif op == "JUMP_IF_LESS":                      # loop while counter < limit
            if env[arg[0]] < env[arg[1]]: pc = arg[2]; continue
        pc += 1
    return env, steps

# total = 0; i = 0; while i < 5: total = total + i * i; i = i + 1
program = [("CONST", 0), ("STORE", "total"), ("CONST", 0), ("STORE", "i"),
           ("LOAD", "total"), ("LOAD", "i"), ("LOAD", "i"), ("MUL",), ("ADD",), ("STORE", "total"),
           ("LOAD", "i"), ("CONST", 1), ("ADD",), ("STORE", "i"),
           ("JUMP_IF_LESS", "i", "limit", 4)]
env, steps = run(program, {"limit": 5})
print("total =", env["total"], "after", steps, "instructions")
print("instructions per loop pass:", (steps - 4) // 5)
```

**What you should see:** The sum of squares 0 to 4 (30) computed by the toy machine, the number of instructions it ran, and 11 instructions for every pass of the loop, which is why interpreter overhead matters.

```text
total = 30 after 59 instructions
instructions per loop pass: 11
```

**Try it yourself.** How would a JIT compiler speed up this loop? *(Answer: it would turn the 11 bytecode steps into a few machine instructions, removing the dispatch loop and the stack pushes and pops)*

#### Project for this level: reproduce one paper's numbers

Reproducible research code is a master's and PhD-level skill in its own right.

1. Pick a short paper with a public dataset and a reported table of results.
2. Pin every package version in `requirements.txt` and fix all random seeds.
3. Write the experiment as a script that rebuilds the table from raw data in one command.
4. Report where your numbers differ from the paper's and why you think they do.

**Done when:** someone else can run one command and get your table.

**Stretch goal:** speed up the slowest step three ways (better algorithm, NumPy, compiled code) and explain each gain.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Tracing the meta-level: PyPy's tracing JIT compiler](https://doi.org/10.1145/1565824.1565827) (Bolz and others, 2009). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2) (Harris and others, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Fluent Python* (Ramalho, first published 2015). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
4. [Python tutorial](https://docs.python.org/3/tutorial/) (Python project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
