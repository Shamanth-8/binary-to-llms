---
name: "Julia"
year: 2012
by: "Jeff Bezanson, Stefan Karpinski, Viral Shah and Alan Edelman"
shelf: "Data and maths"
typing: "dynamic, optional types"
runs: "compiled just before running"
files: ".jl"
books: [C11]
order: 48
---

As easy as Python for maths, with speed closer to C.

## What it is

Scientists often write a first version in an easy language, then rewrite it in a fast one. Julia was made to remove that second step. Code looks like the maths in a textbook and is compiled the first time it runs.

> **Real-life example:** Researchers use Julia for climate models, drug studies and engineering simulation.

## A first taste

```julia
pages = [40, 55, 30]
average(x) = sum(x) / length(x)
println("Average: ", average(pages))
println("Doubled: ", 2 .* pages)
```

To run it:

```bash
julia hello.jl
```

## Good at

- Heavy numerical work
- Maths-like notation
- No rewrite in C

## Watch out for

- A pause the first time code runs
- Smaller community than Python

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Simulate a bouncing ball and plot its height.

### Level 2: Confident

- Arrays and functions
- Multiple dispatch
- Plot results

### Level 3: Advanced

- Type stability
- Many threads and GPUs
- Write a package

### Level 4: Master's level

- Compiler design for numbers
- Automatic differentiation
- Differential equations

**A master's-size project:** Write one simulation in Julia, Python and C, and compare speed, length and time to write.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Julia: A Fresh Approach to Numerical Computing](https://doi.org/10.1137/141000671) (Bezanson and others, 2017). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Julia manual](https://docs.julialang.org/en/v1/) (Julia project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
