---
name: "CUDA"
year: 2007
by: "NVIDIA"
shelf: "Chips, graphics and special jobs"
typing: "static, C++ based"
runs: "compiled for NVIDIA graphics chips"
files: ".cu"
books: [T12]
order: 63
---

Use a graphics card as a giant calculator.

## What it is

A graphics chip has thousands of small cores. CUDA extends C++ so that you can write one function and run it on all of them, each on a different piece of the data. This is what made modern deep learning practical.

> **Real-life example:** Training a large AI model means running CUDA code on many graphics cards at once.

## A first taste

```cpp
__global__ void add(const float* a, const float* b, float* out, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) {
        out[i] = a[i] + b[i];
    }
}
```

To run it:

```bash
nvcc add.cu -o add && ./add
```

## Good at

- Huge speed-ups for the right problem
- AI and simulation
- Mature tools

## Watch out for

- Only NVIDIA hardware
- Moving data to the card can cancel the gain

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Add two lists of a million numbers and time it against the CPU.

### Level 2: Confident

- Copy data only when needed
- Choose block sizes
- Time your kernel

### Level 3: Advanced

- Shared memory and reductions
- Several GPUs
- Use a profiler

### Level 4: Master's level

- Performance models
- GPU compilers
- Irregular problems

**A master's-size project:** Move one real program to the GPU, predict the gain first and explain the difference.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Scalable parallel programming with CUDA](https://doi.org/10.1145/1365490.1365500) (Nickolls and others, 2008). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Roofline: an insightful visual performance model for multicore architectures](https://doi.org/10.1145/1498765.1498785) (Williams and others, 2009). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [CUDA documentation](https://docs.nvidia.com/cuda/) (NVIDIA). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
