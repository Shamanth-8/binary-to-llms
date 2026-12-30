---
name: "Learning to program"
floor: foundations
languages: [python, scratch, javascript]
books: [M0, M12]
order: 5
---

Turning an idea into exact steps a computer can follow.

## What it is

All programming uses the same few pieces: names for values, choices, repetition and reusable blocks called functions. Once you know them in one language, the next language is mostly new spelling. The harder skill is breaking a big problem into small ones.

> **Real-life example:** A recipe has ingredients (values), steps, repeats such as stir ten times, and choices such as if too dry, add water.

## The main ideas

- **Variable:** a name for a value
- **Condition:** do this only if that is true
- **Loop:** repeat steps
- **Function:** a named, reusable recipe
- **Debugging:** finding out why it went wrong

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Set up your computer
2. Variables and input
3. Loops and lists
4. Functions
5. A small project of your own

**Build this first:** A number guessing game that says higher or lower.

#### Theory

A **program** is a list of exact instructions that a computer follows one after another. The computer does exactly what you write, never what you meant, so the skill is learning to say precisely what you want. Every language, from Python to C, is built from the same three building blocks.

**Sequence** means steps run in order, top to bottom. **Choice** means the program takes a different path depending on a condition: `if` the balance is low, show a warning, `else` carry on. **Repetition** means doing something many times with a loop: `for` each item in a list, or `while` a condition is still true.

A **variable** is a labelled box that holds a value while the program runs: `price = 40`. Values have **types**: whole numbers (`int`), decimals (`float`), text (`str`) and true or false (`bool`). The type decides what you can do: you can add two numbers, but adding a number to text is an error in Python.

**Input and output** connect the program to the world: `input()` reads what a person types, `print()` shows a result. A **list** holds many values in order (`[40, 35, 60]`), and you can loop over it. With these pieces you can already write useful programs: a bill splitter, a marks calculator, a guessing game.

#### Worked example

> **Real-life example:** A kirana shop owner wants the day's total and to know which item sold most.

1. Store the sales as a list of item and amount pairs (a **variable** holding a **list**).
2. Start a running `total` at 0 (**sequence**).
3. Go through every sale and add its amount to `total` (**repetition**).
4. Keep the biggest sale seen so far, and replace it `if` a bigger one appears (**choice**).
5. Print both answers. Five lines of logic, and the three building blocks all appear.

#### Code

```python
sales = [("rice", 120), ("milk", 56), ("soap", 40), ("oil", 210), ("milk", 56)]

total = 0
biggest_item, biggest_amount = None, 0
for item, amount in sales:               # repetition
    total = total + amount               # sequence: one step after another
    if amount > biggest_amount:          # choice
        biggest_item, biggest_amount = item, amount

print("Today's total: Rs", total)
print("Biggest single sale:", biggest_item, "for Rs", biggest_amount)

secret, guesses = 7, [3, 9, 7]           # a guessing game without typing
for g in guesses:
    if g < secret:
        print(g, "-> higher")
    elif g > secret:
        print(g, "-> lower")
    else:
        print(g, "-> correct!")
        break
```

**What you should see:** The day's total and the biggest sale, then a guessing game that says higher or lower until it reaches 7.

```text
Today's total: Rs 482
Biggest single sale: oil for Rs 210
3 -> higher
9 -> lower
7 -> correct!
```

#### Try it yourself

1. Change the shop code so it also counts how many sales were above Rs 50. *(Answer: add `count = 0` before the loop and `if amount > 50: count += 1` inside it, then print `count`; the answer is 3)*
2. What does `print("5" + "5")` show, and why is it different from `print(5 + 5)`? *(Answer: `55`, because the quotes make them text and `+` joins text; without quotes they are numbers and the answer is 10)*

#### Common mistakes

- Forgetting that `=` stores a value while `==` compares two values: `if total = 100` is an error.
- Indenting wrongly in Python: the lines inside a loop or `if` must be indented the same amount, or they run at the wrong time.
- Mixing text and numbers: `input()` always gives text, so turn it into a number with `int(...)` before doing maths.

#### Diagram

The flow of the guessing game, as a flowchart:

```mermaid
flowchart TD
    A[Pick the next guess] --> B{guess < secret?}
    B -- yes --> C[Say higher] --> A
    B -- no --> D{guess > secret?}
    D -- yes --> E[Say lower] --> A
    D -- no --> F[Say correct and stop]
```

### Level 2: Confident

- Split a program into functions and files
- Read an error message and find the line
- Use Git to save your work

#### Theory

A **function** packs a few steps under a name, so you can use them again without copying. It takes **parameters** (inputs) and gives back a **return value** (output): `def area(width, height): return width * height`. Good functions do one job, have a clear name, and are short enough to read at a glance.

**Dictionaries** store values by name instead of position: `prices = {"tea": 15, "coffee": 20}`. They are perfect for lookups, counting and grouping. Together with lists, they hold almost any data you will meet as a beginner.

Programs grow, so you split them into **files** and **modules**, and you save each working version with **Git**. When something goes wrong, Python shows a **traceback**: read it from the bottom. The last line names the error (`KeyError: 'samosa'`), and the line just above shows where it happened.

**Errors** you expect can be handled with `try` and `except`, so a bad input does not crash the program. Handle only the errors you understand; hiding every error makes bugs harder to find.

#### Worked example

> **Real-life example:** A college canteen wants to total an order, using a menu, and to cope politely when someone orders an item that is not on it.

1. Put the menu in a **dictionary** of item to price.
2. Write a **function** `order_total(order)` that loops over the order and looks up each price.
3. An unknown item raises a `KeyError`; catch it and report which item was missing instead of crashing.
4. Call the same function for three different orders: no copied code.

#### Code

```python
MENU = {"tea": 15, "coffee": 20, "samosa": 18, "vada pav": 25}

def order_total(order):
    """Return the bill for an order like {"tea": 2, "samosa": 3}."""
    total = 0
    for item, qty in order.items():
        total += MENU[item] * qty        # KeyError if the item is not on the menu
    return total

orders = [{"tea": 2, "samosa": 3}, {"coffee": 1, "vada pav": 2}, {"tea": 1, "idli": 2}]
for order in orders:
    try:
        print(order, "-> Rs", order_total(order))
    except KeyError as missing:
        print(order, "-> sorry, not on the menu:", missing)
```

**What you should see:** Two bills are worked out, and the third order gets a polite message naming the missing item instead of a crash.

```text
{'tea': 2, 'samosa': 3} -> Rs 84
{'coffee': 1, 'vada pav': 2} -> Rs 70
{'tea': 1, 'idli': 2} -> sorry, not on the menu: 'idli'
```

#### Try it yourself

1. Add a `discount` parameter to `order_total` with a default of 0 (a percentage), and return the discounted total. *(Answer: `def order_total(order, discount=0):` ... `return total * (100 - discount) / 100`; calling it with `discount=10` on the first order gives 75.6)*
2. A traceback ends with `TypeError: unsupported operand type(s) for +: 'int' and 'str'`. What happened? *(Answer: the program tried to add a number and some text, usually because a value read from `input()` was not converted with `int()`)*

#### Common mistakes

- Writing one giant function that does everything; split it when it no longer fits on one screen.
- Using `except:` with no error name, which also hides typos and real bugs.
- Changing a list while looping over it, which skips items; loop over a copy or build a new list.

### Level 3: Advanced

- Write tests before fixing bugs
- Learn a second, very different language
- Read and change code you did not write

#### Theory

At this level the question changes from "does it work?" to "will it keep working?" **Tests** are small programs that check your code: given this input, I expect that output. Writing a test that fails before you fix a bug proves the fix and stops the bug coming back.

**Decomposition** means splitting a problem into small pieces that each do one job and can be tested alone. Pieces should know as little as possible about each other (**low coupling**), and each piece should hold together around one idea (**high cohesion**).

Learning a **second, very different language** (for example C after Python, or a functional language such as Haskell) shows which ideas are universal and which were just one language's habits. Reading other people's code, in open-source projects or at work, teaches you patterns no tutorial covers.

You also start caring about **cost**: how the running time grows as the input grows (Big-O, see Algorithms), and how readable the code is for the next person. Clear names and small functions usually beat clever one-liners.

#### Worked example

> **Real-life example:** A train booking app has a bug report: a child aged exactly 5 was charged the adult fare.

1. Write a test that captures the report: `fare(age=5)` should be the child fare.
2. Run it and watch it fail: this proves the test can see the bug.
3. Read the code: the rule says `age < 5` where the policy says "5 to 11 pay half".
4. Fix the boundary, run all tests again, and keep the new test forever.

#### Code

```python
import unittest

def fare(age, full=400):
    """Railway-style fare: under 5 free, 5 to 11 half, 12 and over full."""
    if age < 5:
        return 0
    if age <= 11:
        return full // 2
    return full

class FareTests(unittest.TestCase):
    def test_boundaries(self):
        for age, expected in [(4, 0), (5, 200), (11, 200), (12, 400), (60, 400)]:
            with self.subTest(age=age):
                self.assertEqual(fare(age), expected)

    def test_bad_input(self):
        self.assertEqual(fare(0), 0)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(FareTests)
result = unittest.TextTestRunner(verbosity=0).run(suite)
print("tests run:", result.testsRun, "| all passed:", result.wasSuccessful())
```

**What you should see:** Both tests pass, and the boundary ages 4, 5, 11 and 12 are each checked. Change `age <= 11` to `age < 11` and watch the test name the exact age that breaks.

```text
tests run: 2 | all passed: True
```

#### Try it yourself

1. Why are 4, 5, 11 and 12 the most important ages to test? *(Answer: bugs cluster at boundaries, where `<` and `<=` differ; testing both sides of each boundary catches off-by-one errors)*
2. `fare(-3)` returns 0. Is that a bug? How would you handle it? *(Answer: yes, a negative age is invalid input; raise `ValueError("age cannot be negative")` and add a test that expects it)*

#### Common mistakes

- Testing only the happy path and never the edges, empty inputs or invalid values.
- Writing tests that depend on each other or on the current date, so they pass or fail at random.
- Copying code instead of extracting a function, so a fix in one copy leaves the bug in the others.

#### Diagram

The test-first loop used to fix bugs safely:

```mermaid
flowchart LR
    A[Write a failing test for the bug] --> B[Run it: see it fail]
    B --> C[Change the code]
    C --> D{All tests pass?}
    D -- no --> C
    D -- yes --> E[Tidy the code, keep the test]
```

### Level 4: Master's and PhD level

- Study how languages are designed and checked
- Read about how people learn to program
- Teach a beginner and note what confuses them

**A master's-size project:** Watch five beginners solve the same task, write down their mistakes and suggest one better way to teach it.

#### Theory

At master's and PhD level, programming becomes a subject of study in itself. **Programming language theory** asks how languages are defined precisely: their **syntax** (what programs look like) and **semantics** (what they mean), and how **type systems** rule out whole classes of errors before a program runs.

Key ideas include **scope** and **closures** (functions that remember the variables around them), **recursion** and its link to proof by induction, **higher-order functions** that take or return functions, and the difference between **imperative** code (change state step by step) and **functional** code (combine functions without changing state).

A second research area is **computing education**: how people learn to program, which mistakes they make and why, and which teaching methods work. Researchers study novices' misconceptions (for example, believing a variable can hold two values at once) and test interventions with real students.

Both areas meet in tools: better error messages, live programming environments, and now AI assistants. A strong master's project measures something real, for example whether a hint system reduces the time beginners spend stuck, instead of only building a tool.

#### Worked example

> **Real-life example:** A first-year course sees students write `if x = 5` again and again. A researcher wants to know whether a better error message helps.

1. Collect anonymous error logs from two lab groups.
2. Give one group the normal message and the other an improved one that says "use == to compare".
3. Measure how many attempts each student needs to fix the error.
4. Compare the groups with a statistical test before claiming the new message works.

#### Code

```python
# Closures and higher-order functions: functions that build and take other functions.
def make_counter():
    count = 0
    def step():
        nonlocal count            # the inner function remembers 'count' between calls
        count += 1
        return count
    return step

tick = make_counter()
print([tick() for _ in range(3)])

def compose(*fs):
    def run(x):
        for f in reversed(fs):
            x = f(x)
        return x
    return run

slug = compose(lambda s: s.replace(" ", "-"), str.lower, str.strip)
print(slug("  Binary To LLMs  "))

def depth(tree):                  # recursion mirrors proof by induction
    return 0 if not isinstance(tree, list) else 1 + max((depth(t) for t in tree), default=0)
print("nesting depth:", depth([1, [2, [3, [4]]], [5]]))
```

**What you should see:** A counter that remembers its value between calls, a text pipeline built by composing three functions, and a recursive function that measures how deeply a list is nested.

```text
[1, 2, 3]
binary-to-llms
nesting depth: 4
```

#### Try it yourself

1. Why does `make_counter` need `nonlocal`? *(Answer: without it, `count += 1` creates a new local variable inside `step` and Python raises UnboundLocalError; `nonlocal` says to use the variable from the enclosing function)*
2. State the induction step behind `depth`. *(Answer: if `depth` is correct for every sublist, then the depth of a list is 1 plus the largest of those depths, which is exactly what the code returns)*

#### Common mistakes

- Treating a study of five students as proof; education research needs enough participants and a fair comparison.
- Confusing syntax (how code looks) with semantics (what it does); two languages can look alike and behave differently.
- Assuming learners think like experts; observe them instead of guessing.

#### Research questions

- How much do AI coding assistants help or harm beginners' learning, measured months later rather than on the day?
- Which error messages actually shorten the time novices spend stuck, across different languages?
- Can type systems that are easy for beginners still catch the errors that matter in real programs?

## Tools you will meet

- VS Code
- Python
- Scratch
- Python Tutor

## Where it can lead

- The first step to every job on the other floors

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Go To Statement Considered Harmful](https://doi.org/10.1145/362929.362947) (Dijkstra, 1968). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Structure and Interpretation of Computer Programs* (Abelson and Sussman, first published 1985). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
