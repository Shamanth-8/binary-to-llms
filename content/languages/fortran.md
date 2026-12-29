---
name: "Fortran"
year: 1957
by: "John Backus's team at IBM"
shelf: "Close to the machine"
typing: "static"
runs: "compiled to machine code"
files: ".f90"
books: [C11]
order: 9
---

The first widely used high-level language, still doing the world's heavy sums.

## What it is

Before Fortran, programmers wrote machine instructions by hand. Fortran, short for Formula Translation, let scientists write something close to ordinary maths and proved that a compiler could produce fast code. Modern Fortran has modules and whole-array operations.

> **Real-life example:** Many weather forecasts come from very large Fortran programs running on supercomputers.

## A first taste

```fortran
program hello
  implicit none
  real :: temps(4) = [21.5, 23.0, 19.8, 22.1]
  print *, "Hello, library!"
  print *, "Average:", sum(temps) / size(temps)
end program hello
```

To run it:

```bash
gfortran hello.f90 -o hello && ./hello
```

## Good at

- Very fast work on arrays of numbers
- Huge, trusted scientific libraries
- Good on supercomputers

## Watch out for

- Rare outside science and engineering
- Older code can be hard to read

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Work out compound interest for 30 years and print a table.

### Level 2: Confident

- Arrays and modules
- Read and write data files
- Call a maths library

### Level 3: Advanced

- Coarrays and OpenMP
- Numerical error
- Modernise old code

### Level 4: Master's level

- Compiler optimisation for arrays
- Large simulations
- Performance models

**A master's-size project:** Modernise an old numerical routine, prove the results still match and measure the speed.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The history of FORTRAN I, II, and III](https://doi.org/10.1145/960118.808380) (Backus, 1978). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Fortran learning site](https://fortran-lang.org/learn/) (Fortran community). Official or free guide. Read its contents page first, then keep it open while you work.
3. [What every computer scientist should know about floating-point arithmetic](https://doi.org/10.1145/103162.103163) (Goldberg, 1991). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
