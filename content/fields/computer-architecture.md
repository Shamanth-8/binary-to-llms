---
name: "Computer architecture"
floor: foundations
languages: [verilog, vhdl, c, assembly]
books: [C4, M2]
order: 1
---

How a processor is organised, and why some code runs faster than other code.

## What it is

A computer is a small set of parts working in step: a processor that follows instructions, fast little memories called caches, and slower main memory. Architects decide how those parts are arranged. Knowing the layout explains why two programs that do the same sum can differ greatly in speed.

> **Real-life example:** A cook keeps salt on the counter, vegetables in the fridge and spare rice in the storeroom. Caches do the same for data.

## The main ideas

- **Instructions:** the small steps a CPU can do
- **Pipeline:** starting the next step before the last one ends
- **Cache:** a small, fast memory for things used often
- **Cores:** several processors on one chip

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Learn binary and logic gates
2. Build an adder in a simulator
3. Read a little assembly
4. Measure how caches change speed

**Build this first:** Build a 4-bit adder in Logisim, then a tiny CPU that can add two numbers.

#### Theory

Every computer, from a phone to a supercomputer, has the same parts. The **CPU** (processor) follows instructions. **Memory** (RAM) holds the instructions and data that are being used right now. **Storage** (an SSD or hard disk) keeps files when the power is off. **Input and output** devices connect it to the world: screen, keyboard, network, sensors.

Inside, everything is **binary**: on or off, 1 or 0. Eight bits make a **byte**, which can hold a number from 0 to 255 or one letter of English text. Bigger numbers, pictures and sound are just more bytes with an agreed meaning.

The CPU runs one loop forever: **fetch** the next instruction from memory, **decode** what it means, **execute** it, then move on. Instructions are tiny: add two numbers, copy a value, jump to another instruction if a value is zero. A **clock** ticks billions of times a second to keep every step in time; 3 GHz means 3 billion ticks per second.

The CPU keeps a few values in **registers**, its own tiny, very fast storage. Memory is much slower than the CPU, and storage is slower still, which is why the hardware tries hard to keep useful data close.

#### Worked example

> **Real-life example:** When you tap the calculator app on your phone and work out 1 + 2 + 3 + 4 + 5, the CPU does it as a short list of very small steps.

1. Put 0 in a register as the running total, and 5 in another as a counter.
2. Add the counter to the total.
3. Take 1 off the counter.
4. If the counter is not 0, jump back to step 2.
5. Stop: the total is 15. The CPU below runs exactly this program.

#### Code

```python
# A tiny CPU with 2 registers and 5 instructions: it adds 1+2+...+5.
program = [
    ("SET", "A", 0),      # A = running total
    ("SET", "B", 5),      # B = counter
    ("ADD", "A", "B"),    # A = A + B          <- address 2
    ("DEC", "B", None),   # B = B - 1
    ("JNZ", "B", 2),      # if B != 0 jump back to address 2
    ("HALT", None, None),
]
reg, pc, cycles = {"A": 0, "B": 0}, 0, 0
while True:
    op, x, y = program[pc]            # fetch and decode
    cycles += 1
    pc += 1
    if op == "SET": reg[x] = y        # execute
    elif op == "ADD": reg[x] += reg[y]
    elif op == "DEC": reg[x] -= 1
    elif op == "JNZ" and reg[x] != 0: pc = y
    elif op == "HALT": break
print(f"A = {reg['A']} after {cycles} instructions")
print("the number 15 in binary:", format(15, "08b"), "| the letter A as a byte:", format(ord("A"), "08b"))
```

**What you should see:** `A = 15 after 18 instructions`, then 15 and the letter A written as 8-bit bytes. Real CPUs run this same loop billions of times a second.

```text
A = 15 after 18 instructions
the number 15 in binary: 00001111 | the letter A as a byte: 01000001
```

#### Try it yourself

1. How many different values can one byte hold? *(Answer: 256, from 0 to 255, because 8 bits give 2^8 combinations)*
2. Change the program to add 1 to 10. What is A, and how many instructions run? *(Answer: set B to 10; A becomes 55 and 33 instructions run (2 setup, 3 per loop round times 10, plus HALT))*

#### Common mistakes

- Mixing up memory (RAM, fast and temporary) with storage (SSD, slower and permanent).
- Thinking a higher clock speed always means a faster computer; work done per tick and waiting for memory matter as much.
- Believing computers understand numbers or text directly; everything is bits with an agreed meaning.

#### Diagram

The fetch, decode, execute loop at the heart of every CPU:

```mermaid
flowchart LR
    F[Fetch the instruction at the program counter] --> D[Decode: which operation, which registers]
    D --> E[Execute: add, copy, compare or jump]
    E --> U[Move the program counter on]
    U --> F
```

### Level 2: Confident

- Follow one instruction through fetch, decode and execute
- Read simple assembly and predict what it does
- Explain why a loop over rows can beat a loop over columns

#### Theory

Programs are written in high-level languages, but the CPU only understands its **instruction set architecture (ISA)**: x86-64 in most laptops, ARM in phones and new Macs, RISC-V in a growing number of chips. A **compiler** translates your code into these instructions, and **assembly language** is the readable form of them.

Memory is a long row of numbered boxes; each box's number is its **address**. Loading a value from RAM takes around 100 nanoseconds, while an addition takes well under one. To hide that gap, CPUs keep copies of recently used data in **caches**: small, fast memories in levels (L1, L2, L3) between the registers and RAM.

Caches work because programs have **locality**: they reuse the same data soon (temporal locality) and use data stored next to it (spatial locality). Reading an array in order is fast because each memory fetch brings in a whole **cache line** of neighbouring bytes.

The whole set of storage forms a **memory hierarchy**: registers, caches, RAM, SSD, network. Each level is bigger, cheaper and slower than the one above. Good programmers keep the data they need near the top.

#### Worked example

> **Real-life example:** A library desk keeps the ten most-requested books on the counter, a few hundred on a shelf behind, and the rest in the stacks downstairs. A CPU cache works the same way.

1. The first request for a book means a slow trip to the stacks (a **cache miss**).
2. The librarian keeps it on the counter afterwards.
3. The next request for it is instant (a **cache hit**).
4. When the counter is full, the book not asked for longest goes back (**least recently used** replacement).
5. The code below counts hits and misses for two reading patterns.

#### Code

```python
from collections import OrderedDict

def run(addresses, cache_lines=4, line_size=8):
    cache, hits = OrderedDict(), 0
    for addr in addresses:
        line = addr // line_size                 # neighbours share a cache line
        if line in cache:
            hits += 1
            cache.move_to_end(line)              # most recently used
        else:
            cache[line] = True
            if len(cache) > cache_lines:
                cache.popitem(last=False)        # evict least recently used
    return hits / len(addresses)

in_order = list(range(256))                      # read an array start to end
jumping = [(i * 64) % 4096 for i in range(256)]  # jump 64 bytes every time
print(f"reading in order:   {run(in_order):.0%} cache hits")
print(f"jumping around:     {run(jumping):.0%} cache hits")
```

**What you should see:** Reading in order hits the cache about 88% of the time, because each miss brings in 8 neighbours. Jumping 64 bytes each time misses every time. Same data, very different speed.

```text
reading in order:   88% cache hits
jumping around:     0% cache hits
```

#### Try it yourself

1. Why does a bigger `line_size` help the in-order pattern? *(Answer: each miss loads more neighbouring addresses, so more of the following reads are hits; with 8 bytes per line, 7 of every 8 reads hit)*
2. A 2D array is stored row by row. Which loop order is faster: rows outer, columns inner, or the reverse? *(Answer: rows outer and columns inner, because it walks memory in order and uses every byte of each cache line)*

#### Common mistakes

- Assuming every memory access costs the same; a cache miss can cost a hundred times more than a hit.
- Measuring speed on tiny inputs that fit in cache, then being surprised when real data is slow.
- Confusing the ISA (the instructions a CPU accepts) with the microarchitecture (how one chip carries them out).

#### Diagram

The memory hierarchy, from fastest and smallest to slowest and largest:

```mermaid
flowchart TD
    R[Registers: a few hundred bytes, under 1 ns] --> L1[L1 cache: tens of KB, about 1 ns]
    L1 --> L2[L2 cache: about 1 MB, a few ns]
    L2 --> L3[L3 cache: tens of MB, about 10 ns]
    L3 --> RAM[RAM: GBs, about 100 ns]
    RAM --> SSD[SSD: TBs, tens of microseconds]
```

### Level 3: Advanced

- Pipelines, hazards and branch prediction
- Cache design and cache coherence between cores
- Out-of-order execution

#### Theory

Modern CPUs overlap work. A **pipeline** splits each instruction into stages (fetch, decode, execute, memory, write back), so five instructions can be in progress at once, like an assembly line. In the ideal case one instruction finishes every clock tick.

Pipelines stall when an instruction needs a result that is not ready yet (a **data hazard**) or when the CPU does not know which way an `if` will go (a **control hazard**). **Branch prediction** guesses the direction and keeps working; a wrong guess throws that work away and costs around 15 to 20 ticks.

CPUs also run instructions **out of order** when their inputs are ready, and issue several per tick (**superscalar**). They add **SIMD** units that apply one instruction to many numbers at once. Then they put many **cores** on one chip, so programs must be written in parallel to use them.

**Amdahl's law** limits the gain from parallelism: if a fraction p of the work can run in parallel on n cores, the speed-up is at most 1 / ((1 - p) + p / n). The serial part quickly dominates.

#### Worked example

> **Real-life example:** A dosa stall with one cook makes one dosa start to finish. With a line (one spreads batter, one adds filling, one folds and serves), three dosas are in progress at once. That is a pipeline.

1. Each dosa still takes three steps.
2. Once the line is full, one dosa leaves every step instead of every three.
3. If the filling runs out, everyone after that station waits: a **stall**.
4. If the cook guesses the next order is plain and it was masala, the guess is wasted: a **misprediction**.

#### Code

```python
def pipeline_ticks(n_instr, stages=5, stall_every=0, stall_cost=0):
    ticks = stages + (n_instr - 1)                       # fill the pipe, then one per tick
    if stall_every:
        ticks += (n_instr // stall_every) * stall_cost
    return ticks

n = 1000
print("no pipeline:          ", n * 5, "ticks")
print("ideal 5-stage pipeline:", pipeline_ticks(n), "ticks")
print("1 bad branch guess in 20 (15-tick penalty):", pipeline_ticks(n, stall_every=20, stall_cost=15), "ticks")

for p in (0.5, 0.9, 0.99):
    print(f"Amdahl: {p:.0%} parallel on 64 cores -> at most {1 / ((1 - p) + p / 64):.1f}x faster")
```

**What you should see:** Pipelining cuts 5,000 ticks to about 1,000, mispredictions add back about 750, and Amdahl's law shows that even 64 cores give under 9 times the speed when a tenth of the work is serial.

```text
no pipeline:           5000 ticks
ideal 5-stage pipeline: 1004 ticks
1 bad branch guess in 20 (15-tick penalty): 1754 ticks
Amdahl: 50% parallel on 64 cores -> at most 2.0x faster
Amdahl: 90% parallel on 64 cores -> at most 8.8x faster
Amdahl: 99% parallel on 64 cores -> at most 39.3x faster
```

#### Try it yourself

1. Why are branch predictors right more than 90% of the time on typical code? *(Answer: most branches repeat a pattern, such as a loop condition that is true many times and false once, so predicting from recent history works well)*
2. With p = 0.95, what is the most speed-up you can ever get, however many cores you add? *(Answer: 20 times, because the serial 5% still takes its full time: 1 / 0.05 = 20)*

#### Common mistakes

- Expecting n cores to make a program n times faster; serial parts and communication limit the speed-up.
- Writing unpredictable branches in hot loops (for example on random data), which keeps flushing the pipeline.
- Ignoring that out-of-order execution and caches make timing measurements noisy; repeat measurements and use proper benchmarks.

#### Diagram

Five instructions moving through a five-stage pipeline, one stage per tick:

```mermaid
flowchart LR
    subgraph Tick5[At tick 5]
    I5[Instr 5: Fetch] --- I4[Instr 4: Decode] --- I3[Instr 3: Execute] --- I2[Instr 2: Memory] --- I1[Instr 1: Write back]
    end
```

### Level 4: Master's and PhD level

- Design and simulate a pipelined RISC-V core
- Compare designs with a simulator such as gem5
- Study memory consistency models and speculative execution attacks

**A master's-size project:** Build a small cache simulator, replay real program traces and test one replacement policy of your own.

#### Theory

At master's and PhD level you study how the hardware itself is designed and proved correct. **Memory consistency models** define what values a core may see when several cores read and write shared memory; **cache coherence protocols** (such as MESI) keep each core's cached copies in agreement.

**Speculative execution** made CPUs fast, but the 2018 Spectre and Meltdown attacks showed that work thrown away after a misprediction can still leave traces in the cache, which an attacker can measure. Designing hardware that is both fast and leak-free is an active field.

The end of easy clock-speed gains pushed the industry to **domain-specific architectures**: GPUs, tensor processors and other accelerators built for one kind of work, such as matrix multiplication for AI. Open ISAs such as RISC-V let universities and start-ups design their own chips.

Research uses **simulators** (gem5), hardware description languages (Verilog, Chisel) and FPGAs to try ideas, and the **roofline model** to explain whether a program is limited by computation or by memory bandwidth.

#### Worked example

> **Real-life example:** A team designing an AI chip for phones must decide how much space to give to compute units and how much to on-chip memory.

1. Measure the arithmetic intensity of the target models: operations per byte moved from memory.
2. Use the roofline model: performance is the smaller of peak compute and bandwidth times intensity.
3. If models sit under the bandwidth roof, more memory bandwidth helps more than more compute.
4. Simulate both designs before committing silicon.

#### Code

```python
# The roofline model: attainable speed = min(peak compute, bandwidth x arithmetic intensity).
peak_gflops, bandwidth_gb_s = 2000, 100           # a made-up accelerator

kernels = {
    "vector add (1 op per 12 bytes)": 1 / 12,
    "matrix-vector multiply": 0.5,
    "large matrix multiply": 60,
    "attention with tiling": 30,
}
for name, intensity in kernels.items():
    attainable = min(peak_gflops, bandwidth_gb_s * intensity)
    limit = "memory-bound" if attainable < peak_gflops else "compute-bound"
    print(f"{name:32} {attainable:7.1f} GFLOP/s  ({limit})")
print(f"ridge point: {peak_gflops / bandwidth_gb_s:.0f} operations per byte")
```

**What you should see:** Vector add and matrix-vector multiply are limited by memory bandwidth, far below the chip's peak; large matrix multiply reaches the peak. The ridge point says how much reuse a kernel needs to use the hardware fully.

```text
vector add (1 op per 12 bytes)       8.3 GFLOP/s  (memory-bound)
matrix-vector multiply              50.0 GFLOP/s  (memory-bound)
large matrix multiply             2000.0 GFLOP/s  (compute-bound)
attention with tiling             2000.0 GFLOP/s  (compute-bound)
ridge point: 20 operations per byte
```

#### Try it yourself

1. A kernel does 4 operations per byte on this chip. What limits it, and what is its speed? *(Answer: memory bandwidth: 100 GB/s x 4 = 400 GFLOP/s, well below the 2,000 peak)*
2. Why does tiling help attention reach a higher point on the roofline? *(Answer: tiling reuses data from fast on-chip memory many times before going back to RAM, which raises the operations per byte moved)*

#### Common mistakes

- Comparing chips by peak numbers only; real programs rarely reach peak, and bandwidth often decides.
- Treating speculation bugs as software problems only; some need hardware changes.
- Trusting a simulator without checking it against real hardware on known benchmarks.

#### Research questions

- How can processors keep the speed of speculative execution without leaking secrets through caches (see the Spectre line in Go deeper)?
- What should accelerators for future AI models look like when memory bandwidth, not compute, is the main limit?
- Can open RISC-V designs be formally verified end to end, from instruction set to gates?

## Tools you will meet

- Logisim
- Verilator
- perf
- Compiler Explorer

## Where it can lead

- Chip designer
- Performance engineer
- Embedded engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Cramming More Components onto Integrated Circuits](https://doi.org/10.1109/jproc.1998.658762) (Moore, 1998). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Spectre Attacks: Exploiting Speculative Execution](https://arxiv.org/abs/1801.01203) (Kocher and others, 2019). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [A new golden age for computer architecture](https://doi.org/10.1145/3282307) (Hennessy and others, 2019). Paper. Read it with a question in mind: what has changed since it was published?
4. *Computer Architecture: A Quantitative Approach* (Hennessy and Patterson, first published 1990). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
