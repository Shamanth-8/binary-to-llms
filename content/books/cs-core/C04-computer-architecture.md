# CS Core C4: Computer architecture

**For:** anyone who can write a loop in C and wants to know why the same loop can run ten times faster or slower depending on how it touches memory · **Before this:** [Lesson 2](../main-path/02-logic-gates-and-the-cpu.md), [Lesson 4](../main-path/04-hands-on-assembly.md), [Lesson 5](../main-path/05-c-from-scratch.md) · **Time to read:** about 60 minutes, plus an hour of experiments

## What you'll learn

- What an **instruction set architecture** (ISA) is, and how x86, ARM and RISC-V differ
- The **datapath**, **pipelining**, **hazards** and **branch prediction**
- **Superscalar** and **out-of-order** execution
- The **memory hierarchy** and **caches**: lines, associativity, hits and misses, and a C program that is 12x slower for one swapped loop
- **Virtual memory** and the **TLB**, **multicore** and **cache coherence**
- **SIMD**, **Amdahl's law**, why **Moore's law** slowed, and why GPUs, TPUs and NPUs exist
- Build along: five experiments that let you *see* each idea on your own machine

---

## 1. How this field got here

In 1945 John von Neumann described a computer whose memory holds both program and data, with a processor fetching instructions one by one (Lesson 2). In 1964 IBM's **System/360** created the word *architecture*: every 360 model, cheap or fast, would run the same programs. The **instruction set** became a contract, separate from the circuits behind it.

| Year | Milestone |
|---|---|
| 1964 | IBM System/360: one ISA, many implementations |
| 1967 | Tomasulo's out-of-order algorithm (IBM 360/91); Gene Amdahl's law |
| 1971 | Intel 4004, the first single-chip microprocessor |
| 1978 | Intel 8086, the start of **x86** |
| early 1980s | **RISC** research: Berkeley RISC (David Patterson), Stanford MIPS (John Hennessy) |
| 1985 | First **ARM** chip (Acorn RISC Machine), Cambridge, England |
| 2003 | AMD's 64-bit x86 ships (x86-64, what most laptops run) |
| around 2005 | Clock speeds stop rising; multicore chips arrive |
| 2010 | **RISC-V** starts at UC Berkeley as a free, open ISA |
| 2016 | Google announces the **TPU**, a chip just for neural networks |
| 2020 | Apple moves the Mac from x86 to its own ARM chips |

## 2. The ISA: the contract

An **ISA** is everything software can see: the instructions, registers, memory addressing and the bit encoding. The `mov`, `add` and `syscall` from Lesson 4 are x86-64 instructions. The **microarchitecture** is how one chip carries out that contract: pipeline depth, cache sizes, predictor design. A Core i3 and a Xeon share an ISA, so your program runs on both.

**CISC vs RISC.** Early ISAs were **CISC** (complex instruction set): many instructions, some doing a lot of work, which kept programs small when memory was expensive. In the early 1980s researchers found compilers mostly used the simple ones. **RISC** (reduced instruction set) keeps instructions few, simple and fixed-size, and only *load* and *store* touch memory. Simple instructions pipeline well (section 4). Today the line is blurred: x86 chips translate their instructions into simple internal **micro-operations** and run those on a RISC-like core.

| | **x86-64** | **ARM (AArch64)** | **RISC-V** |
|---|---|---|---|
| Style | CISC outside | RISC | RISC |
| Instruction length | 1 to 15 bytes | fixed 4 bytes | 4 bytes (2-byte compressed option) |
| Arithmetic on memory | yes: `add eax, [c]` | no: load, then add | no: load, then add |
| General registers | 16 | 31 | 31 plus a zero register |
| Who controls it | Intel and AMD | Arm licenses it to chip makers | open standard, no licence fee |
| Where you find it | most PCs and servers | phones, Macs, many cloud servers, Raspberry Pi | microcontrollers, research, a growing number of products |

`a = b + c;` with all three in memory:

```
x86-64                 ARM64                  RISC-V
mov  eax, [b]          ldr  w8, [x0]          lw   t0, 0(a1)
add  eax, [c]          ldr  w9, [x1]          lw   t1, 0(a2)
mov  [a], eax          add  w8, w8, w9        add  t0, t0, t1
                       str  w8, [x2]          sw   t0, 0(a0)
```

RISC-V is built in layers: a tiny base (RV32I or RV64I, under 50 instructions) plus lettered extensions: M (multiply), A (atomics), F and D (floating point), C (compressed), V (vectors). A sensor chip can implement only the base.

## 3. The datapath and pipelining

The **datapath** is the hardware an instruction flows through. A simple RISC CPU uses five stages:

| Stage | For `add x5, x6, x7` | For `lw x5, 8(x6)` |
|---|---|---|
| **IF** fetch | read the instruction at the program counter, PC += 4 | same |
| **ID** decode | recognise "add", read x6 and x7 from the register file | read x6 |
| **EX** execute | the ALU (Lesson 2's adder) computes x6 + x7 | compute the address x6 + 8 |
| **MEM** memory | nothing | read memory |
| **WB** write back | write the sum into x5 | write the loaded value into x5 |

Doing one instruction at a time leaves four stages idle. **Pipelining** starts the next instruction as soon as a stage frees up, like an assembly line:

```
cycle:     1    2    3    4    5    6    7    8
instr 1    IF   ID   EX   MEM  WB
instr 2         IF   ID   EX   MEM  WB
instr 3              IF   ID   EX   MEM  WB
instr 4                   IF   ID   EX   MEM  WB
```

Each instruction still takes 5 cycles (**latency**), but one finishes every cycle (**throughput**). Modern chips have pipelines of roughly 15 to 20 stages.

### Hazards

| Hazard | Cause | Fix |
|---|---|---|
| **Structural** | two instructions need the same hardware at once | duplicate it (separate instruction and data caches) |
| **Data** | `add x5,x6,x7` then `sub x8,x5,x1`: x5 isn't written back yet | **forwarding**: pass the ALU result straight to the next instruction; **stall** if still too late |
| **Control** | after a branch, which instruction comes next? | **branch prediction** |

The classic leftover is the **load-use** hazard: `lw x5, 0(x6)` then `add x7, x5, x5`. The loaded value only exists after MEM, so the add waits one cycle (a **bubble**). Compilers reorder code to fill that gap.

### Branch prediction

Branches are common (very roughly one instruction in five or six), so the CPU **guesses** the direction, keeps fetching, and discards the work if wrong. A **misprediction** costs about the pipeline depth, around 15 to 20 cycles on a modern desktop chip.

The simplest useful predictor is a **2-bit saturating counter** per branch:

```
  strongly not   weakly not    weakly       strongly
  taken [00] <-> taken [01] <-> taken [10] <-> taken [11]
  "taken" moves right, "not taken" moves left; predict taken in 10 and 11
```

One odd result does not flip it, so a loop branch taken 99 times then not taken once stays well predicted. Real predictors also track recent branch history and are right well over 90 percent of the time on most code. A **branch target buffer** remembers where taken branches go.

`branch_prediction.c` sums only values of at least 128 from a random array. Unsorted, the `if` is a coin toss; sorted, it is "no, no, ..., yes, yes":

```
unsorted: sum = 8034272760  time = 0.292 s
sorted:   sum = 8034272760  time = 0.051 s
sorted is 5.7x faster
```

Same data, same answer. One catch, explained in the code: at normal optimisation gcc removes the branch with a `cmov` (conditional move) and the effect vanishes. Branch-free code is how experts dodge mispredictions.

## 4. Superscalar and out-of-order execution

A **superscalar** CPU has several ALUs and issues several instructions per cycle when they don't depend on each other. **Out-of-order (OoO)** execution looks ahead through hundreds of upcoming instructions and runs whichever have their inputs ready:

1. **Register renaming**: the ISA has 16 or 31 registers but the chip has hundreds of physical ones, so unrelated uses of `rax` don't wait for each other.
2. **Reservation stations** (Tomasulo's idea): instructions wait there until their inputs arrive.
3. **Reorder buffer**: results **retire** in program order, so a fault can cancel everything after it cleanly.

The dark side: in 2018 **Spectre** and **Meltdown** showed that work done on a wrongly guessed path, though discarded, leaves traces in the cache that an attacker can measure.

## 5. The memory hierarchy

An add takes well under a nanosecond; a trip to main memory (DRAM) takes on the order of 100 ns. The fix is a **hierarchy** of small fast memories near the core:

| Level | Typical size | Typical latency |
|---|---|---|
| Registers | a few hundred bytes | part of the instruction |
| **L1 cache** | 32 to 64 KB per core for data | about 1 ns (around 4 cycles) |
| **L2 cache** | 256 KB to a few MB per core | a few ns |
| **L3 cache** | several MB to hundreds of MB, shared | roughly 10 to 40 ns |
| **Main memory** | GBs | roughly 80 to 120 ns |
| SSD / hard disk | TBs | tens of microseconds / milliseconds |

Caches work because of **locality**: **temporal** (used now, used again soon: a loop counter) and **spatial** (neighbours of what you used: the next array element).

`cache_levels.c` chases pointers in random order through a growing block, so the CPU can't prefetch. On the test machine (L1 48 KB, L2 2 MB per core):

```
 working set   ns / access
       16 KB          1.31      <- fits in L1
      128 KB          3.21      <- L2
        1 MB          5.30
        4 MB         24.09      <- L3, plus TLB misses (section 7)
       16 MB         89.86
      256 MB        161.78      <- mostly main memory
```

The same instruction got over 100 times slower.

## 6. Caches up close

**Cache lines.** Caches move fixed 64-byte blocks (on almost all current x86 and ARM chips). Read one `double` and its 7 neighbours come along free. A **hit** finds the line in the cache; a **miss** fetches it from the next level:

```
average access time = hit time + miss rate x miss penalty
                    = 1 ns + 0.05 x 20 ns = 2 ns    (halve the miss rate: 1.5 ns)
```

**Associativity: where can a line go?**

| Organisation | Rule | Trade-off |
|---|---|---|
| **Direct-mapped** | one possible slot | fast, but two hot lines mapping to the same slot keep evicting each other |
| **N-way set-associative** | one *set* of N slots | the usual choice, 8 to 16 ways |
| **Fully associative** | any slot | no conflicts but slow to search; used for small things like TLBs |

Worked example: a 32 KB, 8-way cache with 64-byte lines has 32768 / 64 = 512 lines and 512 / 8 = **64 sets**. An address splits into the **offset** (byte in the line, log2 64 = **6 bits**), the **index** (which set, log2 64 = **6 bits**) and the **tag** (all higher bits, stored to identify the line):

```
 address:  | ............ tag ............ | index (6) | offset (6) |
```

A load picks the set by index, compares the tag with all 8 slots at once, and on a full set evicts a victim (roughly least recently used). Misses are **compulsory** (first touch), **capacity** (data bigger than the cache) or **conflict** (too many hot lines in one set). Most data caches are **write-back**: a write marks the line dirty and memory is updated on eviction.

### The experiment: row-major vs column-major

C stores 2D arrays **row by row** (**row-major**). `cache_traversal.c` sums a 4096 x 4096 matrix of doubles (128 MB) two ways:

```c
for (size_t i = 0; i < n; i++)          /* row-major: next element 8 bytes away */
    for (size_t j = 0; j < n; j++)
        sum_row += a[i * n + j];

for (size_t j = 0; j < n; j++)          /* column-major: next element 32 KB away */
    for (size_t i = 0; i < n; i++)
        sum_col += a[i * n + j];
```

```
N = 4096 (134 MB)
row-major    sum = 50331645  time = 0.016 s
column-major sum = 50331645  time = 0.183 s
column-major is 11.7x slower
```

Row-major uses all 8 doubles of each line, and the hardware **prefetcher** spots the steady stride and fetches ahead. Column-major uses one double per line, then jumps; by the next column those lines are long evicted, and nearly every access lands on a new 4 KB page, which hurts the TLB too. NumPy arrays are row-major by default ("C order"); Fortran and MATLAB are column-major. Matrix libraries go further with **blocking** (tiling): finish all the work on small tiles that fit in cache. The same thinking explains why arrays beat linked lists for scanning, and why a "struct of arrays" beats an "array of structs" when a loop reads one field.

## 7. Virtual memory and the TLB

Every program believes it has the whole address space to itself. That is **virtual memory**, run by the OS (Lesson 8) and the CPU together. Memory is split into **pages** (usually 4 KB); each process has a **page table** mapping virtual pages to physical frames; the CPU's **MMU** translates every address; a missing page raises a **page fault** that the OS handles (or turns into a segmentation fault). This gives isolation between processes, shared libraries, and the ability to push cold pages to disk.

x86-64 page tables are four-level trees, so a translation could cost four extra memory reads. The **TLB** (translation lookaside buffer) caches recent translations, perhaps a few dozen to a couple of thousand entries. With 4 KB pages, 1500 entries cover only about 6 MB, so programs that roam over big data suffer TLB misses. **Huge pages** (2 MB or 1 GB) make one entry cover far more.

## 8. Multicore and cache coherence

Since around 2005 chips add **cores** rather than speed. Each core has its own L1 (and usually L2) and they share L3. If two cores cache the same line and one writes, the other's copy is stale. **Cache coherence** protocols fix this in hardware. The classic **MESI** tags each line:

| State | Meaning |
|---|---|
| **M**odified | only this cache has it, and it has changed |
| **E**xclusive | only this cache has it, unchanged |
| **S**hared | several caches may hold clean copies |
| **I**nvalid | unusable |

Before writing, a core must own the line in M or E, which means **invalidating** every other copy.

The surprise is **false sharing**. In `false_sharing.c` two threads increment their *own* counters, sharing no data. But if both counters sit in one 64-byte line, every write invalidates the other core's copy and the line bounces between cores:

```c
struct packed { volatile long a; volatile long b; };               /* same line */
struct padded { volatile long a; char pad[56]; volatile long b; };  /* separate lines */
```

On a laptop with separate physical cores the packed version is typically many times slower. On the cloud machine used here some runs showed 15x and others nothing, because a cloud "core" can be a hyperthread sharing an L1 with its neighbour; the program prints every run so you can see it. The fix is to pad or align per-thread data to 64 bytes (C11 `alignas(64)`).

Coherence covers one address. The order in which writes to *different* addresses become visible is the **memory consistency model**: fairly strict on x86, looser on ARM and RISC-V. That is why lock-free code needs atomics and memory barriers, and why "works on my x86 laptop" can break on an ARM server.

## 9. SIMD

**SIMD** (single instruction, multiple data) works on short vectors: SSE adds four 32-bit floats per instruction, AVX eight, AVX-512 sixteen. ARM has NEON and SVE; RISC-V has V.

```c
__m128 va = _mm_load_ps(a + i);              /* load 4 floats */
__m128 vb = _mm_load_ps(b + i);
_mm_store_ps(c + i, _mm_add_ps(va, vb));     /* 4 adds, one instruction */
```

```
scalar: 0.121 s  (c[last] = 2048.5)
sse:    0.038 s  (c[last] = 2048.5)
sse is 3.2x faster
```

Two lessons hide here. The arrays are kept small (16 KB) so they stay in cache; with big arrays both versions wait on RAM equally. A loop limited by memory is **memory-bound**, one limited by arithmetic **compute-bound**, and SIMD only helps the second. And at `-O3` gcc **auto-vectorizes** the plain loop itself. Usually you get SIMD by writing simple array loops, or by calling NumPy, whose inner loops are vectorized C.

## 10. Amdahl's law

More cores only speed up the parallel part (Gene Amdahl, 1967):

```
speedup = 1 / ((1 - p) + p / n)       p = parallel fraction, n = cores
```

Output of `amdahl.py`:

```
 parallel part |      1      2      4      8     16     64   1024 | limit
          50% |   1.00   1.33   1.60   1.78   1.88   1.97   2.00 |     2x
          90% |   1.00   1.82   3.08   4.71   6.40   8.77   9.91 |    10x
          99% |   1.00   1.98   3.88   7.48  13.91  39.26  91.18 |   100x
```

With 10 percent serial work, no number of cores beats 10x. **Gustafson's law** (1988) is the hopeful twist: with more cores people solve *bigger* problems, and the parallel part grows. Training bigger models on more GPUs is exactly that.

## 11. Why Moore's law slowed

In 1965 Gordon Moore observed transistor counts doubling every year, revised in 1975 to every two years. Alongside it, **Dennard scaling** meant smaller transistors used proportionally less power, so clocks rose for free. Around 2005 Dennard scaling broke: tiny transistors leak current, voltage stopped falling, and faster clocks meant more heat than a chip could shed (the **power wall**). Clocks stalled at a few GHz. Transistor counts kept growing, more slowly and expensively, and went into more cores, bigger caches, and **specialized hardware**.

## 12. Specialized chips: GPU, TPU, NPU

A CPU core spends most of its transistors on *guessing*: predictors, out-of-order machinery, big caches. Great for unpredictable code, wasted on doing the same maths to millions of numbers.

| Chip | Built for | Key idea |
|---|---|---|
| **GPU** | graphics, then data-parallel maths, now AI | thousands of simple cores; NVIDIA runs threads in **warps** of 32 executing the same instruction (SIMT) and hides memory latency by switching warps instead of relying on big caches; very high memory bandwidth |
| **TPU** (Google) | neural network matrix maths | a **systolic array**: a grid of multiply-add units passing data to neighbours, so each value fetched is reused many times |
| **NPU** | AI on phones and laptops at low power | small matrix engines with low-precision (often 8-bit) arithmetic for face unlock, speech, photos and small on-device models |

GPUs add **tensor cores** (a small matrix multiply in one step) and low-precision formats like FP16, BF16 and FP8, since neural networks tolerate rounding. Even CPUs join in: the Intel chip that tested this lesson lists `amx` and `avx512_bf16` in its flags. For large language models the limit is often *moving data*, not maths: every token streams billions of weights from memory, which is why AI chips use **HBM** (high bandwidth memory stacked beside the processor). Everything about locality applies at data-centre scale.

## 13. How AI is changing it

- **AI is the main customer.** New chip features are often justified by neural networks: matrix units, low precision, huge bandwidth, fast chip-to-chip links for training on thousands of accelerators.
- **AI in chip design.** Companies and researchers apply machine learning to design steps such as block placement and tuning tool settings; how far it beats expert humans is still debated.
- **Verify suggestions.** An assistant can suggest a blocked loop or explain a profile, but cannot feel your cache. Experiments like these are how you check a suggested optimisation on real hardware.
- **Open ISAs.** RISC-V lets anyone build a custom chip without licence fees, so many AI accelerator startups use RISC-V cores to drive their matrix engines.

---

## Build along

All code is in [code/cs-core/C04-arch/](../../../code/cs-core/C04-arch/README.md); its README lists each file and the numbers measured when this lesson was written.

```bash
cd code/cs-core/C04-arch
make && make run      # builds and runs everything, about 30 seconds
lscpu                 # your own cache sizes (Linux)
make clean
```

Order: `cache_traversal` (section 6), `cache_levels` (5), `branch_prediction` (3), `false_sharing` (8), `simd_sum` (9), `amdahl.py` (10). Before each run, write down your guess. After, explain the result in one sentence using this lesson's words.

## Key terms

- **ISA / microarchitecture / CISC / RISC / micro-operations**
- **Datapath / ALU / pipelining / latency / throughput / hazard / forwarding / bubble**
- **Branch prediction / misprediction / branch target buffer / cmov**
- **Superscalar / out-of-order / register renaming / reorder buffer / speculative execution**
- **Memory hierarchy / locality / cache line / hit / miss / prefetcher**
- **Direct-mapped / set-associative / tag, index, offset / write-back / blocking**
- **Virtual memory / page table / page fault / MMU / TLB / huge pages**
- **Cache coherence / MESI / false sharing / memory consistency model**
- **SIMD / auto-vectorization / memory-bound / compute-bound**
- **Amdahl's law / Gustafson's law / Moore's law / Dennard scaling / power wall**
- **GPU / warp / TPU / systolic array / NPU / tensor core / HBM**

## Check yourself

1. Explain the difference between an ISA and a microarchitecture, using x86-64 and two Intel chips.
2. Why does `lw x5, 0(x6)` followed by `add x7, x5, x1` cost a bubble even with forwarding?
3. A cache is 64 KB, 4-way set-associative, with 64-byte lines. How many sets, and how many offset and index bits?
4. Two threads each update their own counter, yet two threads are slower than one. What is happening and how do you fix it?

## Try this next

1. **Find your cache sizes.** Plot `cache_levels` output (log scale on the x axis), mark the jumps and compare with `lscpu`. Then make the cycle sequential (`next[i] = i + 1`) and explain why the steps almost vanish.
2. **Blocked transpose.** Write a simple `transpose(dst, src, n)` and a 32 x 32 tiled one. Time both for n = 4096 and explain the gap using sections 6 and 7.
3. **Amdahl in practice.** Sum a big array with 1, 2 and 4 pthreads plus a deliberately serial setup step. Measure the speedup and estimate p.

## Go deeper (MTech / PhD level)

- **Computer Architecture: A Quantitative Approach** by John Hennessy and David Patterson: the standard graduate text on pipelines, out-of-order cores, memory systems and domain-specific chips.
- **Computer Organization and Design, RISC-V Edition** by David Patterson and John Hennessy: the undergraduate companion that builds a RISC-V datapath and pipeline step by step.
- **Computer Systems: A Programmer's Perspective** by Randal Bryant and David O'Hallaron: architecture from the programmer's side, with outstanding chapters on caches and virtual memory.
- **What Every Programmer Should Know About Memory** by Ulrich Drepper (2007): DRAM, caches, TLBs and NUMA in measured detail.
- **A Primer on Memory Consistency and Cache Coherence** by Vijay Nagarajan, Daniel Sorin, Mark Hill and David Wood: the precise treatment of what section 8 introduces.

**Back to:** [README](../../reference/contents.md)
