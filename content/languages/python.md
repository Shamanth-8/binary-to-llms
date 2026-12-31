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

This page is a complete course. You need no other page and no earlier knowledge. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Get Python running

Python is a program that reads your instructions from a file and carries them out. First you need that program on your computer.

1. Go to python.org, download Python and install it. On Windows, tick **Add python.exe to PATH** in the first window. Linux usually has it already.
2. Open a **terminal**: a window where you type commands. On Windows search for "PowerShell", on a Mac for "Terminal".
3. Type `python3 --version` and press Enter. On Windows type `py --version`. You should see a number such as `Python 3.13`.
4. In any plain text editor, make a file called `hello.py` with this one line and save it:

```python
print("Hello")
```
```text
Hello
```

5. In the terminal, go to the folder that holds the file (`cd Desktop`, for example) and type `python3 hello.py`.

`print` is an instruction that shows something on the screen. The round brackets hold what to show. The quotes say "this is text, use it exactly as written".

> **Warning:** If you see "can't open file", the terminal is looking in a different folder. The file is fine. Use `cd` to move to the right one.

#### Values and names

A **value** is one piece of data: the number `40`, or the text `"Asha"`. A **variable** is a name you give to a value so that you can use it again.

> **Real-life example:** A variable is a label on a jar. The label says "sugar". You can empty the jar and refill it, and the label stays the same.

```python
price = 40
count = 3
total = price * count
print(total)
price = 50
print(total)
```
```text
120
120
```

Read `=` as "becomes", not as "equals". Line 3 multiplies 40 by 3 (`*` means times) and stores the answer, 120. Line 5 changes `price`, but `total` was worked out earlier and stays 120. Python does each line once, from top to bottom, and never goes back.

Every value has a **type**, which decides what you can do with it:

| Type | What it holds | Example |
|---|---|---|
| `int` | a whole number | `40` |
| `float` | a number with a decimal point | `2.5` |
| `str` | text (a "string" of letters) | `"Asha"` |
| `bool` | yes or no | `True`, `False` |

**Predict:** what does `print("3" + "4")` show? *(Answer: `34`. The quotes make them text, and `+` joins text. Without quotes, `3 + 4` gives 7.)*

#### Text and input

`input` asks the person a question and waits. What they type always comes back as text, even if it looks like a number. `int(...)` turns such text into a whole number.

An **f-string** is text with an `f` in front. Anything inside curly brackets is worked out and put in place.

```python
name = "Asha"            # in a real program: name = input("Your name? ")
year = int("2001")       # in a real program: year = int(input("Birth year? "))
print(f"Hi {name}, you turn {2026 - year} in 2026")
print(name.upper(), len(name))
```
```text
Hi Asha, you turn 25 in 2026
ASHA 4
```

Everything after `#` is a **comment**: a note for people, which Python skips. `len` counts the letters. `name.upper()` asks the text for a copy of itself in capitals.

**Predict:** a user types 5 at `n = input("Number? ")`. What does `print(n * 2)` show? *(Answer: `55`. `n` is the text "5", and text times 2 repeats it. Write `int(input(...))` to get 10.)*

#### Choices

`if` runs some lines only when something is true. `elif` ("else if") tries another test, and `else` catches everything left.

```python
marks = 72
if marks >= 90:
    print("Excellent")
elif marks >= 50:
    print("Pass")
else:
    print("Try again")
print("Done")
```
```text
Pass
Done
```

Two details matter. The line ends with a colon, and the lines that belong to it are pushed in by four spaces. That space is called **indentation**, and it is how Python knows what is inside the `if`. "Done" is not pushed in, so it always runs.

To compare, use `==` (equal), `!=` (not equal), `<`, `>`, `<=`, `>=`. Join tests with `and`, `or` and `not`. One `=` stores a value and two compare: mixing them up is the most common beginner mistake.

**Predict:** change `marks` to 95. How many lines are printed? *(Answer: two, "Excellent" and "Done". Python takes the first true branch and skips the rest, although 95 is also more than 50.)*

#### Loops

A loop repeats lines. Use `for` when you have a collection to walk through, and `while` when you repeat until something changes.

```python
for day in range(1, 4):
    print("Day", day)

coins = 10
while coins >= 4:
    coins = coins - 4
print("Left:", coins)
```
```text
Day 1
Day 2
Day 3
Left: 2
```

`range(1, 4)` gives 1, 2, 3. The end number is left out. In the second loop, follow the value by hand: 10, then 6, then 2. Now `2 >= 4` is false, so the loop ends.

**Predict:** what happens if you delete the line `coins = coins - 4`? *(Answer: `coins` stays 10, the test is always true and the program never ends. Press Ctrl+C to stop it.)*

#### Lists and dictionaries

A **list** keeps values in order. A **dictionary** finds a value by a key, the way a phone finds a number by a name.

```python
fruits = ["mango", "apple"]
fruits.append("banana")
print(fruits[0], fruits[-1], len(fruits))

stock = {"mango": 12, "apple": 0}
stock["banana"] = 30
for name, amount in stock.items():
    print(name, "->", amount)
print(stock.get("grape", 0))
```
```text
mango banana 3
mango -> 12
apple -> 0
banana -> 30
0
```

Counting starts at 0, so `fruits[0]` is the first item. `fruits[-1]` is the last. `stock["grape"]` would stop the program with a `KeyError`, because there is no such key. `stock.get("grape", 0)` says "or 0 if it is missing".

**Predict:** the list has 3 items. What does `fruits[3]` give? *(Answer: an `IndexError`. The positions are 0, 1 and 2.)*

#### Functions

A **function** is a named set of instructions that you can run whenever you like. Values go in through the brackets, and `return` hands one back.

> **Real-life example:** A juice machine is a function. Fruit goes in, juice comes out, and you do not need to know what happens inside.

```python
def with_tax(price, rate=0.18):
    return round(price * (1 + rate), 2)

print(with_tax(100))
print(with_tax(100, rate=0.05))
```
```text
118.0
105.0
```

`def` only defines the function. Nothing runs until you call it with brackets. `rate=0.18` is a default, used when you leave that value out.

`print` and `return` are different. `print` shows something to a person. `return` gives a value back to the program so that it can be used further.

**Predict:** a function ends without `return`, and you write `x = f()`. What is `x`? *(Answer: `None`, Python's value for "nothing here".)*

#### Reading an error message

Errors are normal. Read them from the bottom: the last line says what went wrong, and the line above says where.

```
Traceback (most recent call last):
  File "shop.py", line 3, in <module>
    print("Total: " + total)
TypeError: can only concatenate str (not "int") to str
```

In plain words: on line 3 you tried to join text and a number. Fix it with `print(f"Total: {total}")`.

| Message | Usual cause |
|---|---|
| `SyntaxError` | a missing bracket, quote or colon, often on the line before |
| `NameError` | a misspelt name, or one used before it was made |
| `IndentationError` | uneven spaces at the start of a line |
| `TypeError` | the wrong kind of value, often text instead of a number |

**You are ready for level 2 when** you can write, without looking, a program that asks for five numbers and prints the largest.

### Level 2: Confident

#### Files and errors you expect

Files can be missing and people type nonsense. `try` runs risky lines, and `except` says what to do if one kind of error happens. `with` closes the file for you, even if something fails halfway.

```python
from pathlib import Path

Path("marks.txt").write_text("72\n95\nabsent\n")

total = 0
with open("marks.txt") as f:
    for line in f:
        try:
            total += int(line)
        except ValueError:
            print("Skipped:", line.strip())
print("Total:", total)
```
```text
Skipped: absent
Total: 167
```

Name the error you expect. A bare `except:` hides every mistake, including your own typing errors.

**Predict:** if `int(line)` fails, is `total` changed? *(Answer: no. The error happens before the addition, and Python jumps straight to `except`.)*

#### Comprehensions

Building one list from another is so common that Python has a short form. Read it from the middle: for each `n` in `nums`, if it is even, take its square.

```python
nums = [1, 2, 3, 4]
squares = [n * n for n in nums if n % 2 == 0]
lengths = {word: len(word) for word in ["tea", "milk"]}
print(squares, lengths)
```
```text
[4, 16] {'tea': 3, 'milk': 4}
```

`%` gives the remainder of a division, so `n % 2 == 0` means "even". If a comprehension does not fit on one line, write an ordinary loop.

#### Names point at values

This idea explains many strange bugs. A variable does not contain a list. It points at one. Two names can point at the same list.

```python
a = [1, 2]
b = a
c = a.copy()
b.append(3)
print(a, c)
print(a is b, a is c)
```
```text
[1, 2, 3] [1, 2]
True False
```

`b = a` copies the arrow, not the list. Values that can change in place, such as lists, dictionaries and sets, are **mutable**. Numbers, text and tuples cannot change, so sharing them is always safe.

**Predict:** `def add(x, box=[]): box.append(x); return box`. What do `add(1)` and then `add(2)` return? *(Answer: `[1]` and then `[1, 2]`. The default list is made once, when the function is defined, and every call shares it. Use `box=None` and make a new list inside.)*

#### Classes

A **class** describes a kind of thing: what it knows and what it can do. An **object** is one thing of that kind. `self` means "this object".

```python
class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self.balance += amount

asha, ravi = Account("Asha"), Account("Ravi")
asha.deposit(500)
print(asha.balance, ravi.balance)
```
```text
500 0
```

`__init__` runs when an object is made. `raise` causes an error on purpose, so that a wrong deposit cannot slip through. Use a class when data and the rules about it belong together. If you only need a function, write a function.

#### Packages and virtual environments

Other people's code comes in **packages**, from a public store called PyPI. A **virtual environment** is a private box of packages for one project, so that two projects can use different versions.

```bash
python3 -m venv .venv            # make the box, once
source .venv/bin/activate        # step inside (Windows: .venv\Scripts\activate)
pip install requests             # now it goes into this box only
pip freeze > requirements.txt    # write down what you used
```

**You are ready for level 3 when** you have finished the project further down and fixed a bug in it alone.

### Level 3: Advanced

#### Generators

A list holds everything at once. A **generator** makes one value at a time, when asked. `yield` hands out a value and pauses the function right there.

```python
def countdown(n):
    while n:
        print("making", n)
        yield n
        n -= 1

g = countdown(3)
print("nothing made yet")
print(next(g))
print(sum(g))
```
```text
nothing made yet
making 3
3
making 2
making 1
3
```

This lets a program read a file of 50 GB with a few kilobytes of memory. A generator runs once: after `sum(g)` it is empty.

**Predict:** what does a second `sum(g)` give? *(Answer: 0. Nothing is left, and the sum of nothing is 0. There is no error, which makes this bug easy to miss.)*

#### Decorators

Functions are values, so a function can take one and return another. A **decorator** wraps a function to add behaviour without touching its code. `@timed` above a function means `work = timed(work)`.

```python
import functools

def logged(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        result = fn(*args, **kwargs)
        print(f"{fn.__name__}{args} = {result}")
        return result
    return wrapper

@logged
def add(a, b):
    return a + b

add(2, 3)
```
```text
add(2, 3) = 5
```

`*args` and `**kwargs` collect whatever was passed in, so the wrapper fits any function. `wrapper` still remembers `fn` after `logged` has ended. A function that remembers names like this is called a **closure**.

#### Type hints and tests

Python ignores type hints while running, but tools such as mypy and your editor read them and catch mistakes early. A **test** is a function that fails if the code is wrong.

```python
def average(nums: list[float]) -> float | None:
    return sum(nums) / len(nums) if nums else None

def test_average():
    assert average([2, 4]) == 3
    assert average([]) is None

test_average()
print("all passed")
```
```text
all passed
```

With `pip install pytest`, the command `pytest` finds and runs every function whose name starts with `test_`. Test the edges first: empty, one item, negative, very large.

#### Speed and doing several things at once

Measure before you change anything: `python3 -m cProfile -s cumtime app.py` shows where the time goes. Usually a better data structure wins. Asking `x in some_list` checks every item, while `x in some_set` jumps almost straight to the answer.

Standard Python has a **global interpreter lock** (GIL): only one thread runs Python code at a time. So choose by the kind of work:

| The program is mostly | Use | Why |
|---|---|---|
| Waiting for the network or disk | `asyncio` or threads | the lock is released while waiting |
| Calculating in Python | `multiprocessing` | each process has its own lock |
| Calculating on arrays | NumPy | the work happens in compiled C |

**Predict:** four threads add up numbers in pure Python. Are they four times faster than one? *(Answer: no, about the same or slower, because they take turns holding the lock. Four processes would help.)*

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### What happens when a line runs

Python first compiles your file to **bytecode**, small instructions for an imaginary machine. Then a loop written in C reads them one by one. You can look:

```python
import dis
code = dis.Bytecode(lambda a, b: a + b)
print([i.opname for i in code if i.opname.startswith("BINARY")])
```
```text
['BINARY_OP']
```

That one `BINARY_OP` must find out at run time whether `a` and `b` are numbers, text or something else, look up what `+` means for them, and create a new object for the answer. In C the same addition is one machine instruction. That gap is why Python is slow, and it is also why it is flexible.

#### How a dynamic language gets faster

Most code that could handle any type only ever sees one. Fast implementations bet on that:

- **Specialising.** Since version 3.11, the standard interpreter swaps a general instruction for a special one after watching it run, for example "add two ints", with a cheap check in front. If the check fails, it goes back to the general one.
- **Just-in-time compiling.** PyPy records the path a hot loop really takes, across function calls, and turns that **trace** into machine code. Checks called **guards** jump back to the interpreter when reality differs. The first paper on the reading list explains the clever part: PyPy traces the interpreter itself, so any language written with its tools gets a compiler almost for free.
- **Moving the loop out.** NumPy keeps numbers side by side in memory and runs the loop in compiled code. One type check then covers a million additions, and the processor's cache works well too.

#### Memory and the lock

Every object counts how many names point at it, and is freed when the count reaches zero. Counting is simple and frees memory at once, but two objects that point at each other never reach zero, so a second collector looks for such cycles. Counting is also the reason for the GIL: without it, two threads could change a count at the same moment and corrupt it. The free-threaded build described in PEP 703 replaces the plain counts with ones split between the owning thread and the others. The price is a little single-thread speed.

#### Open questions to work on

- How much of a real program's time can specialisation remove, and what is left over?
- Can optional type hints be trusted enough to compile from, when nothing enforces them?
- Which published notebooks still give the same numbers a year later, and why do the others fail?

**A master's-size project:** Speed up one real script in three ways, such as better algorithms, NumPy and compiled code, and explain each gain. Predict every gain before you measure. Run each version at least ten times and report the spread, not only the best run.

## Project: an expense tracker, step by step

You will build a program that remembers what you spend and shows where the money goes. It uses only what is on this page. For each step, read the goal, **try it yourself for ten minutes**, then open the solution and compare.

**Step 1: describe one expense.** Store what it was, its category and its price. Which type fits? You want to look things up by name, so use a dictionary.

<details><summary>Show step 1</summary>

```python
expense = {"what": "bus", "category": "travel", "amount": 30}
print(expense["what"], expense["amount"])
```
```text
bus 30
```

</details>

**Step 2: keep many and add them up.** Many expenses in order means a list. Write `total(expenses)`. What should it return for an empty list?

<details><summary>Show step 2</summary>

```python
def total(expenses):
    return sum(e["amount"] for e in expenses)

print(total([{"amount": 30}, {"amount": 120}]), total([]))
```
```text
150 0
```

`sum` of nothing is 0, so the empty case works by itself.

</details>

**Step 3: total for each category.** You want a dictionary from category to amount. The question to answer: what happens the first time a category appears?

<details><summary>Show step 3</summary>

```python
def by_category(expenses):
    totals = {}
    for e in expenses:
        totals[e["category"]] = totals.get(e["category"], 0) + e["amount"]
    return totals

print(by_category([{"category": "food", "amount": 50}, {"category": "food", "amount": 70}]))
```
```text
{'food': 120}
```

The first time, `get` finds nothing and gives 0.

</details>

**Step 4: remember between runs.** Variables vanish when a program ends, so save the list in a file. JSON is a text format for lists and dictionaries. What should loading do on the very first run, when there is no file?

<details><summary>Show step 4</summary>

```python
import json
from pathlib import Path

FILE = Path("expenses.json")

def load():
    return json.loads(FILE.read_text()) if FILE.exists() else []

def save(expenses):
    FILE.write_text(json.dumps(expenses, indent=2))

print(load())
save([{"what": "tea", "category": "food", "amount": 15}])
print(load())
```
```text
[]
[{'what': 'tea', 'category': 'food', 'amount': 15}]
```

</details>

**Step 5: put it together with commands.** `sys.argv` is the list of words typed after `python3`. Refuse bad amounts with a clear message.

<details><summary>Show the whole program</summary>

```python
import json
import sys
from pathlib import Path

FILE = Path("expenses.json")

def load():
    return json.loads(FILE.read_text()) if FILE.exists() else []

def save(expenses):
    FILE.write_text(json.dumps(expenses, indent=2))

def by_category(expenses):
    totals = {}
    for e in expenses:
        totals[e["category"]] = totals.get(e["category"], 0) + e["amount"]
    return totals

def add(what, category, amount):
    amount = float(amount)
    if amount <= 0:
        raise ValueError("amount must be more than zero")
    save(load() + [{"what": what, "category": category, "amount": amount}])

def report():
    totals = by_category(load())
    biggest = max(totals.values(), default=1)
    for name, amount in sorted(totals.items(), key=lambda pair: -pair[1]):
        print(f"{name:<8}{amount:>8.2f} {'#' * round(20 * amount / biggest)}")

def main(args):
    try:
        if args[:1] == ["add"] and len(args) == 4:
            add(*args[1:])
        elif args == ["report"]:
            report()
        else:
            print("use: add WHAT CATEGORY AMOUNT, or: report")
    except ValueError as error:
        print("Problem:", error)

if len(sys.argv) > 1:
    main(sys.argv[1:])
else:  # no command given: show a small demo
    for command in (["add", "bus", "travel", "30"], ["add", "lunch", "food", "120"],
                    ["add", "gift", "other", "-5"], ["report"]):
        main(command)
```
```text
Problem: amount must be more than zero
food      120.00 ####################
travel     30.00 #####
```

Run it with `python3 spend.py add tea food 15` and `python3 spend.py report`. In the report, `:<8` pads on the right to 8 places, and `:>8.2f` lines numbers up with two decimals.

</details>

**Step 6: make it yours.** Pick at least two. Each one teaches something new.

1. Beginner: add the date to each expense (`from datetime import date`, then `date.today().isoformat()`).
2. Confident: add a `delete` command and write three tests for `by_category`.
3. Advanced: money in `float` picks up tiny errors. Try `0.1 + 0.2`, then switch to whole paise or cents.
4. Master's: store a million expenses. Compare one JSON file with SQLite for adding one item and for reporting. Predict the result first.

## Test yourself

```tutor
# Values and names -> values-and-names
? What does this print?
| x = 5
| y = x
| x = 9
| print(y)
= 5
~ Which line gave `y` its value, and what was `x` at that moment?
! `y = x` copied the value at that moment. Later changes to `x` do not reach back.
? What does `print("2" + "2")` show?
* `22`
- `4`
- An error
~ Look at the quotes. What type are the two values?
! Quotes make text, and `+` joins text.
? Which type is the value `3.0`?
= float || a float
~ It is not a whole number type. What does the decimal point tell Python?
! A decimal point makes a `float`, even when the part after it is zero.
# Text and input -> text-and-input
? The user types 4 at `n = input()`. What does `print(n * 3)` show?
= 444
~ `input` always returns the same type, whatever was typed. Which one?
! `input` returns text, and text times 3 repeats it.
? What does `print(f"{2 + 3} cats")` show?
= 5 cats
~ What happens to anything inside curly brackets in an f-string?
! The part in curly brackets is worked out first, then placed in the text.
? Which function turns the text `"42"` into a whole number?
= int || int() || int("42")
~ It is named after the whole number type.
! `int("42")` gives the number 42.
# Choices -> choices
? What does this print?
| n = 95
| if n > 50:
|     print("A")
| elif n > 90:
|     print("B")
= A
~ Python checks the tests from the top. Does it keep looking after one is true?
! The first true branch wins. To let `B` win, test the larger number first.
? What is wrong with `if x = 3:`?
* One `=` stores a value. Comparing needs `==`
- `if` needs brackets around the test
- Nothing is wrong
~ What does a single `=` do everywhere else in Python?
! Python stops with a `SyntaxError`, because `=` cannot be used as a test.
? What does `print(not (True and False))` show?
= True
~ Work out the inside of the brackets first. Are both sides true?
! `True and False` is `False`, and `not` turns that into `True`.
# Loops -> loops
? How many times does `for i in range(2, 6):` repeat?
= 4 || four
~ Write the numbers down. Is 6 one of them?
! It gives 2, 3, 4, 5. The end is left out.
? What does this print?
| n = 20
| while n > 5:
|     n = n // 2
| print(n)
= 5
~ `//` divides and drops the remainder. Follow `n` step by step and test it each time.
! 20, 10, 5. Then `5 > 5` is false and the loop stops.
? A `while` loop never ends. What is the most likely reason?
* Nothing inside the loop changes the test
- The computer is too slow
- `while` always needs `break`
~ When does Python decide to stop repeating?
! The test is checked before every round. If nothing in it changes, the answer never changes.
# Lists and dictionaries -> lists-and-dictionaries
? `a = [10, 20, 30]`. What is `a[1]`?
= 20
~ What number does the first position have?
! Positions start at 0, so position 1 is the second item.
? Which gives 0 instead of an error when the key is missing?
* `d.get("x", 0)`
- `d["x"]`
- `d["x", 0]`
~ One of these lets you say what to use instead.
! `get` takes a second value to fall back on. `d["x"]` raises `KeyError`.
? What does this print?
| a = [1]
| b = a
| b.append(2)
| print(a)
= [1, 2] || [1,2]
~ How many lists were made? Count the square brackets.
! There is one list with two names. Use `a.copy()` for a second one.
# Functions -> functions
? What does this print?
| def f(x):
|     x + 1
| print(f(3))
= None
~ Does the function hand anything back?
! Without `return`, a function gives back `None`.
? `def greet(name="you"):` is defined. Which call is an error?
* `greet("a", "b")`
- `greet()`
- `greet(name="a")`
~ How many values can this function take?
! It takes at most one value, so two raise a `TypeError`.
? What does the second call return?
| def add(x, box=[]):
|     box.append(x)
|     return box
| add(1); add(2)
= [1, 2] || [1,2]
~ When is the default list made: at every call, or once?
! The default is made once, when `def` runs, and all calls share it.
# Files and errors -> files-and-errors-you-expect
? Why is `with open(...) as f:` better than a plain `f = open(...)`?
* The file is closed even if an error happens
- It reads faster
- It creates the file if it is missing
~ Think about what happens when a line in the middle fails.
! `with` guarantees the clean-up.
? Which error does `int("abc")` raise?
= ValueError
~ The type is fine, text is allowed. What about the text itself is wrong?
! The type is right but its value makes no sense as a number: `ValueError`.
? Why is a bare `except:` a bad habit?
* It hides mistakes you did not expect
- It is slower
- It only works once
~ What would happen to a misspelt variable name inside the `try`?
! It would swallow a `NameError` too, and you would never see your own bug.
# Generators and speed -> generators
? What does this print?
| g = (n for n in [1, 2])
| print(sum(g), sum(g))
= 3 0
~ How often can you walk through a generator?
! The first `sum` uses it up. The second adds nothing.
? A 50 GB log file must be scanned. What keeps memory small?
* Going through the file line by line
- `f.read()`
- `list(f)`
~ Which of these holds only one line at a time?
! A file object hands out one line at a time, like a generator.
? Heavy pure Python calculation, standard build. What uses four processor cores?
* Four processes
- Four threads
- Four generators
~ What must a thread hold to run Python code, and how many are there per process?
! Each process has its own global interpreter lock. Threads in one process share one.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Tracing the meta-level: PyPy's tracing JIT compiler](https://doi.org/10.1145/1565824.1565827) (Bolz and others, 2009). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2) (Harris and others, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Fluent Python* (Ramalho, first published 2015). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
4. [Python tutorial](https://docs.python.org/3/tutorial/) (Python project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
