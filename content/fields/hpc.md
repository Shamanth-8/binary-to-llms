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

## Learn it, level by level

**1. Beginner.** High-performance computing (HPC) solves problems too big for one machine: weather forecasts, drug design, training giant AI models. Supercomputers join thousands of nodes with very fast networks.

**2. Confident.** Two ideas matter first: **parallelism** (split the work) and **Amdahl's law** (the part you cannot split limits your speed-up). Learn processes and threads, then MPI for many machines and OpenMP for many cores.

**3. Advanced.** Advanced topics: domain decomposition, load balancing, communication costs, GPU clusters, job schedulers (Slurm), and profiling at scale.

**4. Master's level.** Master's level: exascale algorithms, fault tolerance, energy-aware computing and scientific software engineering.

## See it in code

```python
from concurrent.futures import ProcessPoolExecutor
import time

def count_primes(span):
    lo, hi = span
    return sum(all(n % d for d in range(2, int(n ** 0.5) + 1)) for n in range(max(lo, 2), hi))

if __name__ == "__main__":
    N, parts = 200_000, 4
    spans = [(i * N // parts, (i + 1) * N // parts) for i in range(parts)]
    t = time.perf_counter(); serial = sum(map(count_primes, spans)); t1 = time.perf_counter() - t
    t = time.perf_counter()
    with ProcessPoolExecutor(parts) as ex:
        parallel = sum(ex.map(count_primes, spans))
    t2 = time.perf_counter() - t
    print(f"primes below {N:,}: {serial} (serial {t1:.2f}s) = {parallel} (4 processes {t2:.2f}s)")
    for p in (0.5, 0.9, 0.99):
        print(f"Amdahl: if {p:.0%} of a job is parallel, 1,000 cores give at most {1 / ((1 - p) + p / 1000):.0f}x")
```

**What you should see:** The same count, done faster with four processes (the exact times depend on your machine), then Amdahl's law: even with 1,000 cores, a job that is 90% parallel speeds up only about 10 times.

```text
primes below 200,000: 17984 (serial 0.26s) = 17984 (4 processes 0.10s)
Amdahl: if 50% of a job is parallel, 1,000 cores give at most 2x
Amdahl: if 90% of a job is parallel, 1,000 cores give at most 10x
Amdahl: if 99% of a job is parallel, 1,000 cores give at most 91x
```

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
