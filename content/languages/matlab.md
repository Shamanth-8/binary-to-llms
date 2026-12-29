---
name: "MATLAB"
year: 1984
by: "Cleve Moler"
shelf: "Data and maths"
typing: "dynamic"
runs: "interpreted, commercial software"
files: ".m"
books: [C11]
order: 49
---

A maths workbench for engineers, where everything is a matrix.

## What it is

Moler wrote MATLAB so his students could use matrix software without learning Fortran. It comes with polished toolboxes for signals, control and images. It costs money; GNU Octave is a free program that runs much of the same code.

> **Real-life example:** Car and aircraft engineers design and test control systems in MATLAB and Simulink.

## A first taste

```matlab
pages = [40 55 30];
fprintf('Average: %.1f\n', mean(pages));
A = [2 1; 1 3];
b = [3; 5];
x = A \ b   % solve two equations at once
```

To run it:

```bash
octave hello.m
```

## Good at

- Engineering and signal processing
- Excellent documentation
- Quick plots

## Watch out for

- Paid licence
- Poor fit for general software

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Remove the noise from a recorded sound.

### Level 2: Confident

- Vectors and matrices
- Plots
- Functions in files

### Level 3: Advanced

- Replace loops with array code
- Simulink models
- Test numerical code

### Level 4: Master's level

- Numerical linear algebra
- Control design
- Simulation accuracy

**A master's-size project:** Design a controller, simulate it and compare the simulation with a real or published experiment.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A history of MATLAB](https://doi.org/10.1145/3386331) (Moler and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Numerical Linear Algebra* (Trefethen and Bau, first published 1997). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [MATLAB documentation](https://www.mathworks.com/help/matlab/) (MathWorks). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
