---
name: "GPU programming"
floor: systems
languages: [cuda, cpp, glsl, python]
books: [T12]
order: 24
---

Using thousands of small cores at the same time.

## What it is

A CPU is a few clever workers; a GPU is a stadium of simple ones. If a job can be split into many equal pieces, such as pixels or matrix sums, the GPU can finish far sooner. The skill lies in splitting the work and moving little data.

> **Real-life example:** To paint a very long fence, a thousand people with small brushes beat four expert painters.

## The main ideas

- **Kernel:** the function every core runs
- **Thread block:** a team of cores
- **Memory transfer:** the slow trip to the card
- **Memory bandwidth:** how fast data can be read

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Add two arrays
2. Blur an image
3. Multiply matrices
4. Profile it and remove slow transfers

**Build this first:** Blur a large photo on the GPU and time it against the CPU.

### Level 2: Confident

- Choose sizes that fit the hardware
- Avoid slow copies
- Read a profiler

### Level 3: Advanced

- Memory layout, shared memory and reductions
- Several GPUs together
- Mixed precision

### Level 4: Master's level

- Performance models
- Scheduling and compilers for GPUs
- Sparse and irregular problems

**A master's-size project:** Speed up one real program, predict the gain with a performance model first and explain the gap.

## Tools you will meet

- CUDA
- OpenCL
- WebGPU
- Nsight
- PyTorch

## Where it can lead

- GPU engineer
- Graphics programmer
- Performance engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Roofline: an insightful visual performance model for multicore architectures](https://doi.org/10.1145/1498765.1498785) (Williams and others, 2009). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Scalable parallel programming with CUDA](https://doi.org/10.1145/1365490.1365500) (Nickolls and others, 2008). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Programming Massively Parallel Processors* (Kirk and Hwu, first published 2010). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
