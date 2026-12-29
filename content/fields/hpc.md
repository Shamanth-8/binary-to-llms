---
name: "High-performance computing"
floor: systems
languages: [fortran, cpp, c, julia]
books: [T12, C4]
order: 25
---

Joining many computers to solve one enormous problem.

## What it is

Supercomputers are thousands of machines on a very fast network. The work is divided, each machine does its share and they swap results at the edges. Weather, physics and new medicines depend on it.

> **Real-life example:** A weather forecast splits the sky into boxes and gives groups of boxes to different machines.

## The main ideas

- **Parallelism:** many pieces at once
- **MPI:** machines sending each other messages
- **Scaling:** does twice the hardware halve the time
- **Vectorisation:** one instruction, many numbers

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Speed up one program on one core
2. Use all the cores
3. Use two machines with MPI
4. Measure how it scales

**Build this first:** Simulate heat spreading through a metal plate using every core.

### Level 2: Confident

- Use threads safely
- Submit a job to a cluster
- Plot speed against number of cores

### Level 3: Advanced

- MPI patterns and load balancing
- Vectorised code
- Parallel input and output

### Level 4: Master's level

- Communication-avoiding algorithms
- Resilience on very large machines
- Reproducible performance studies

**A master's-size project:** Scale one solver from 1 to as many cores as you can use and explain exactly where it stops improving.

## Tools you will meet

- MPI
- OpenMP
- Slurm
- Performance profilers

## Where it can lead

- HPC engineer
- Computational scientist
- Simulation engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Validity of the single processor approach to achieving large scale computing capabilities](https://doi.org/10.1145/1465482.1465560) (Amdahl, 1967). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Reevaluating Amdahl's law](https://doi.org/10.1145/42411.42415) (Gustafson, 1988). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Introduction to High Performance Computing for Scientists and Engineers* (Hager and Wellein, first published 2010). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
