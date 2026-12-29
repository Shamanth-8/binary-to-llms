---
name: "APL"
year: 1966
by: "Kenneth Iverson"
shelf: "Data and maths"
typing: "dynamic"
runs: "interpreted"
files: ".apl"
books: [C11]
order: 50
---

Whole programs in a handful of special symbols.

## What it is

Iverson invented a new notation for teaching maths, and it became a language. One symbol can sort, sum or reshape an entire table. Newer relatives such as J, K and BQN follow the same idea.

> **Real-life example:** Some banks and insurers still run pricing systems written in APL and its relatives.

## A first taste

```text
pages ← 40 55 30
+/pages            ⍝ total: 125
(+/pages)÷≢pages   ⍝ average
⌽pages             ⍝ reversed: 30 55 40
```

To try it: try it in a browser at tryapl.org.

## Good at

- Very short array code
- Changes how you think about loops
- Quick exploration

## Watch out for

- Needs a special keyboard layout
- Hard for others to read

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Work out the average of a list in as few symbols as you can.

### Level 2: Confident

- Array shapes
- Reduce and scan
- Read short programs aloud

### Level 3: Advanced

- Rank and nested arrays
- Write without loops
- Measure speed

### Level 4: Master's level

- Notation as a tool for thinking
- Array compilers
- Array languages on GPUs

**A master's-size project:** Rewrite ten classic algorithms in array style and note which become clearer and which do not.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Notation as a tool of thought](https://doi.org/10.1145/358896.358899) (Iverson, 1980). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Mastering Dyalog APL](https://mastering.dyalog.com/) (Dyalog). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
