# CS Core 4 code: computer architecture experiments

Code for [CS Core 4: Computer architecture](../../../content/books/cs-core/C04-computer-architecture.md).
Everything runs on your own machine and touches nothing else. You need `gcc`, `make` and Python 3.
The C files use Linux or macOS APIs (`clock_gettime`, pthreads); `simd_sum.c` needs an x86-64 CPU
(on an ARM Mac or Raspberry Pi, skip it or rewrite it with NEON).

## Files

| File | What it shows | Build and run |
|---|---|---|
| `cache_traversal.c` | Row-major vs column-major sum of a big matrix: same answer, very different speed | `make cache_traversal && ./cache_traversal` (try `./cache_traversal 2048`) |
| `cache_levels.c` | Time per memory access as the working set grows from 16 KB to 256 MB: the cache levels as steps | `make cache_levels && ./cache_levels` (takes about 20 seconds) |
| `branch_prediction.c` | Summing values >= 128 in unsorted vs sorted data: the branch predictor at work | `make branch_prediction && ./branch_prediction` |
| `false_sharing.c` | Two threads, two counters, one cache line: the cost of cache coherence | `make false_sharing && ./false_sharing` |
| `simd_sum.c` | Adding float arrays one at a time vs four at a time with SSE | `make simd_sum && ./simd_sum` |
| `amdahl.py` | Amdahl's law table: speedup vs number of cores | `python3 amdahl.py` |
| `Makefile` | `make` builds all, `make run` runs all, `make clean` removes binaries | |

Look at your own machine's caches with `lscpu` and `getconf -a | grep CACHE` (Linux).

## What was tested (27 Dec 2026, 4-vCPU Intel Xeon cloud VM, gcc 13.3, Python 3.13)

All five C programs built with no warnings under `-Wall -Wextra`, and `make run` ran to the end.
Results on that machine (yours will differ, the pattern should not):

| Program | Result |
|---|---|
| `cache_traversal` (N=4096) | row-major 0.016 s, column-major 0.183 s, about 12x slower |
| `cache_levels` | about 1.3 ns per access up to 32 KB, 3 to 5 ns up to 1 MB, 10 to 35 ns at 2 to 8 MB, 90 to 160 ns from 16 MB up |
| `branch_prediction` | unsorted 0.29 s, sorted 0.05 s, about 6x faster |
| `false_sharing` | packed runs ranged from 0.029 s to 0.44 s, padded about 0.03 s every time (see note) |
| `simd_sum` | scalar 0.12 s, SSE 0.04 s, about 3x faster |
| `amdahl.py` | prints the table in the lesson |

Notes:

- **branch_prediction** must be built with `-fno-if-conversion -fno-if-conversion2` (the Makefile does).
  Without them gcc replaces the `if` with a branch-free `cmov` instruction and both runs take the same
  time. That is a lesson in itself: check with `gcc -O1 -S branch_prediction.c` and search for `cmovs`.
- **false_sharing** was noisy on the cloud VM. Some runs showed a 15x slowdown, others none. A cloud
  "vCPU" can be one hyperthread of a physical core, and two hyperthreads of the same core share an L1
  cache, so no coherence traffic is needed. On a laptop with separate physical cores the slowdown
  should show on every run.
- **simd_sum** at `-O3` lets gcc vectorize the scalar loop by itself and even remove repeated work,
  so the timings drop to near zero. That is why the Makefile uses `-O2 -fno-tree-vectorize`.
