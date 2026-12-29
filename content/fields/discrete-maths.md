---
name: "Maths for computing"
floor: foundations
languages: [python, haskell, prolog]
books: [C1, C11]
order: 3
---

The parts of maths that programmers really use.

## What it is

Computing leans on logic, sets, counting, graphs and a little number theory. AI adds vectors, chance and rates of change. You can learn each piece when you need it, with code beside you to check your work.

> **Real-life example:** Working out how many four-digit PINs exist is a counting problem: ten choices, four times, so 10,000.

## The main ideas

- **Logic:** joining true and false statements
- **Sets:** groups of distinct things
- **Counting:** how many possibilities there are
- **Probability:** how likely something is
- **Vectors:** lists of numbers that describe a thing

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Logic and truth tables
2. Sets and counting
3. Probability with dice in code
4. Vectors and matrices

**Build this first:** Simulate a thousand dice rolls and compare the result with the formula.

### Level 2: Confident

- Prove a statement by induction
- Count without listing every case
- Use matrices to describe a change of position

### Level 3: Advanced

- Graph theory, number theory and recurrences
- Linear algebra with eigenvalues
- Conditional probability and Bayes' rule

### Level 4: Master's level

- Probabilistic method and random graphs
- Convex optimisation
- Information theory

**A master's-size project:** Reproduce one classic random-graph result in code and explain where the theory and your numbers part ways.

## Learn it, level by level

**1. Beginner.** Discrete maths is the maths of separate things: true and false, whole numbers, sets and connections. **Logic** gives you AND, OR, NOT and "if ... then", the same rules inside every `if` statement and every chip.

**2. Confident.** **Sets** and **functions** describe collections and mappings. **Counting** (permutations and combinations) tells you how many passwords or test cases exist. **Modular arithmetic**, clock arithmetic, runs hashing and cryptography.

**3. Advanced.** **Proof** turns a hunch into a certainty: by induction, by contradiction, or by construction. **Graphs** (dots and lines) model maps, networks and dependencies. **Probability** on discrete outcomes underpins randomised algorithms.

**4. Master's level.** At master's level you meet generating functions, recurrences, combinatorial designs, and the number theory behind modern cryptography, with every claim proved.

## See it in code

```python
from itertools import product
from math import comb

print("p     q     p -> q")
for p, q in product([True, False], repeat=2):
    print(f"{p!s:5} {q!s:5} {(not p) or q}")     # 'if p then q' is false only when p is true and q is false

print("Ways to pick 3 test cases from 10:", comb(10, 3))
print("4-digit PINs:", 10 ** 4, "| 8-letter lowercase passwords:", 26 ** 8)
print("Clock arithmetic: 9 o'clock + 5 hours =", (9 + 5) % 12, "o'clock")
```

**What you should see:** A truth table where `p -> q` is false in only one row, then counts of test cases and passwords, then clock arithmetic giving 2.

```text
p     q     p -> q
True  True  True
True  False False
False True  True
False False True
Ways to pick 3 test cases from 10: 120
4-digit PINs: 10000 | 8-letter lowercase passwords: 208827064576
Clock arithmetic: 9 o'clock + 5 hours = 2 o'clock
```

## Tools you will meet

- Python
- SymPy
- NumPy
- GeoGebra

## Where it can lead

- Useful in every technical job
- Data scientist
- Cryptographer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A Mathematical Theory of Communication](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x) (Shannon, 1948). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Concrete Mathematics* (Graham, Knuth and Patashnik, first published 1989). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *Convex Optimization* (Boyd and Vandenberghe, first published 2004). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
