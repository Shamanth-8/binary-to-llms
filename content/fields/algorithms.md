---
name: "Algorithms and data structures"
floor: foundations
languages: [python, cpp, java]
books: [C2, C3]
order: 2
---

Good ways to store things, and good ways to find them again.

## What it is

An algorithm is a recipe with exact steps. A data structure is a way of arranging information so the recipe is quick. Together they decide whether an app answers instantly or keeps people waiting as it grows.

> **Real-life example:** Finding a word in a dictionary is quick because the words are sorted. You open the middle and halve the search each time.

## The main ideas

- **Big O:** how the work grows as the data grows
- **Hash table:** jump straight to an item by its name
- **Tree:** sorted data that is quick to search
- **Graph:** places and the links between them
- **Dynamic programming:** remember answers you already worked out

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Write linear and binary search
2. Build a list, a stack and a hash table
3. Learn sorting
4. Solve maze and map problems

**Build this first:** A route finder that prints the shortest path between two cities on a small map.

### Level 2: Confident

- Write sorting, searching and hash tables from memory
- Work out Big O for your own code
- Use recursion comfortably

### Level 3: Advanced

- Dynamic programming, greedy methods and graph algorithms
- Prove that an algorithm is correct
- Amortised analysis

### Level 4: Master's level

- Randomised and approximation algorithms
- NP-completeness proofs
- Lower bounds, streaming and online algorithms

**A master's-size project:** Take one hard problem, such as delivery routes, and compare an exact, an approximate and a quick-guess solution on the same data.

## Learn it, level by level

**1. Beginner.** An **algorithm** is a recipe that always finishes with the right answer. A **data structure** is a way of arranging data so that some jobs are fast: a list keeps order, a dictionary (hash table) finds things by name almost instantly.

**2. Confident.** **Big-O** describes how the work grows with the input. Looking through every item is O(n). Binary search on sorted data halves the search each step, O(log n): a million items take about 20 looks. Sorting well takes O(n log n).

**3. Advanced.** Families of techniques solve most problems: divide and conquer, greedy choices, dynamic programming (remember answers to sub-problems), and graph searches (BFS, DFS, Dijkstra). Picking the right structure, such as a heap or a trie, often matters more than clever code.

**4. Master's level.** Master's level means proofs of correctness and running time, amortised and randomised analysis, approximation algorithms for hard problems, and reading research on algorithms for massive data.

## See it in code

```python
import bisect

def linear_steps(items, target):
    for steps, x in enumerate(items, 1):
        if x == target:
            return steps
    return len(items)

def binary_steps(items, target):
    lo, hi, steps = 0, len(items) - 1, 0
    while lo <= hi:
        steps += 1
        mid = (lo + hi) // 2
        if items[mid] == target:
            return steps
        lo, hi = (mid + 1, hi) if items[mid] < target else (lo, mid - 1)
    return steps

phone_book = list(range(0, 2_000_000, 2))      # one million sorted numbers
target = 1_999_998
print("linear search looks:", linear_steps(phone_book, target))
print("binary search looks:", binary_steps(phone_book, target))
print("Python's bisect finds index", bisect.bisect_left(phone_book, target))
```

**What you should see:** Linear search needs a million looks; binary search needs about 20. That gap is what Big-O measures.

```text
linear search looks: 1000000
binary search looks: 20
Python's bisect finds index 999999
```

## Tools you will meet

- Python
- VisuAlgo
- LeetCode
- Exercism

## Where it can lead

- Software engineer
- Search engineer
- Competitive programmer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A note on two problems in connexion with graphs](https://doi.org/10.1007/bf01386390) (Dijkstra, 1959). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Reducibility among Combinatorial Problems](https://doi.org/10.1007/978-1-4684-2001-2_9) (Karp, 1972). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Quicksort](https://doi.org/10.1093/comjnl/5.1.10) (Hoare, 1962). Paper. Read it with a question in mind: what has changed since it was published?
4. *Introduction to Algorithms* (Cormen, Leiserson, Rivest and Stein, first published 1990). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
