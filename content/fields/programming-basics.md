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

### Level 2: Confident

- Split a program into functions and files
- Read an error message and find the line
- Use Git to save your work

### Level 3: Advanced

- Write tests before fixing bugs
- Learn a second, very different language
- Read and change code you did not write

### Level 4: Master's level

- Study how languages are designed and checked
- Read about how people learn to program
- Teach a beginner and note what confuses them

**A master's-size project:** Watch five beginners solve the same task, write down their mistakes and suggest one better way to teach it.

## Learn it, level by level

**1. Beginner.** A program is a list of exact steps. Three building blocks cover almost everything: **sequence** (do this, then that), **choice** (`if` something is true, do this) and **repetition** (a loop). **Variables** are labelled boxes that hold values while the program runs.

**2. Confident.** **Functions** give a name to a group of steps so you can reuse them, and they take inputs and return outputs. **Data structures** such as lists and dictionaries hold many values. Reading error messages calmly is a skill of its own: the last line usually names the problem and the line number shows where.

**3. Advanced.** Good programs are split into small pieces that each do one job, are tested automatically, and handle bad input without crashing. You start thinking about how long code takes (see Algorithms) and how others will read it.

**4. Master's level.** At this level you study why languages are designed as they are: types, scope, recursion, closures, and how code becomes machine instructions. Reading the source of a well-known open-source project teaches as much as any course.

## See it in code

```python
def split_bill(total, people, tip_percent=10):
    """Share a restaurant bill, with tip, between friends."""
    if people <= 0:
        raise ValueError("need at least one person")
    with_tip = total * (1 + tip_percent / 100)
    return round(with_tip / people, 2)

bills = [(1200, 4), (850, 3), (2000, 5)]
for total, people in bills:                 # repetition
    share = split_bill(total, people)       # a function call
    label = "costly" if share > 350 else "fine"   # a choice
    print(f"Rs {total} for {people}: Rs {share} each ({label})")
```

**What you should see:** Three lines, one per bill, each showing the share with a 10% tip and whether it is costly. Try `split_bill(500, 0)` to see a clear error instead of a crash later.

```text
Rs 1200 for 4: Rs 330.0 each (fine)
Rs 850 for 3: Rs 311.67 each (fine)
Rs 2000 for 5: Rs 440.0 each (costly)
```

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
