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

## Learn it, level by level

**1. Beginner.** A CPU has a few strong cores; a GPU has thousands of small ones. GPUs win when the same small job must be done on millions of items at once: pixels, matrix cells, neural-network weights.

**2. Confident.** In CUDA you write a **kernel** that one thread runs, and launch it on a **grid** of thousands of threads, each picking its own item by index. Moving data between CPU and GPU memory is slow, so copy once and compute a lot.

**3. Advanced.** Advanced topics: shared memory and tiling, memory coalescing, reductions, streams, profiling with Nsight, and writing kernels in Triton from Python.

**4. Master's level.** Master's level: roofline analysis, kernel fusion and compilers, FlashAttention-style IO-aware algorithms, and multi-GPU training (see T12).

## See it in code

```python
# What a GPU kernel looks like, simulated on the CPU: every "thread" runs the same tiny function.
def vector_add_kernel(thread_id, a, b, out):
    if thread_id < len(out):          # the same bounds check a real CUDA kernel needs
        out[thread_id] = a[thread_id] + b[thread_id]

n = 10
a, b, out = list(range(n)), [10 * x for x in range(n)], [0] * n
threads_per_block, blocks = 4, (n + 3) // 4
for block in range(blocks):           # on a GPU these all run at the same time
    for t in range(threads_per_block):
        vector_add_kernel(block * threads_per_block + t, a, b, out)
print(f"{blocks} blocks x {threads_per_block} threads -> {out}")
```

**What you should see:** Three blocks of four threads add ten pairs; two spare threads do nothing thanks to the bounds check. On a real GPU the loops disappear and all threads run at once (T12 has the CUDA version).

```text
3 blocks x 4 threads -> [0, 11, 22, 33, 44, 55, 66, 77, 88, 99]
```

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
