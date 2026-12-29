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

### Level 2: Confident

- Follow one instruction through fetch, decode and execute
- Read simple assembly and predict what it does
- Explain why a loop over rows can beat a loop over columns

### Level 3: Advanced

- Pipelines, hazards and branch prediction
- Cache design and cache coherence between cores
- Out-of-order execution

### Level 4: Master's level

- Design and simulate a pipelined RISC-V core
- Compare designs with a simulator such as gem5
- Study memory consistency models and speculative execution attacks

**A master's-size project:** Build a small cache simulator, replay real program traces and test one replacement policy of your own.

## Learn it, level by level

**1. Beginner.** A computer is a **CPU** that follows instructions, **memory** that holds instructions and data, and **input and output**. The CPU repeats one loop forever: **fetch** an instruction, **decode** it, **execute** it.

**2. Confident.** Instructions are tiny: load a number, add two registers, jump if zero. **Registers** are the CPU's own fast boxes. Memory is far slower, so CPUs keep recently used data in **caches**. A **clock** ticks billions of times a second to keep every part in step.

**3. Advanced.** Modern CPUs overlap work with **pipelining**, guess the path of `if` statements (**branch prediction**) and run instructions out of order. Many cores, plus GPUs with thousands of small cores, do work in parallel. Speed now depends mostly on moving data, not on doing maths.

**4. Master's level.** Master's-level topics: memory consistency models, cache coherence, speculative execution and its security bugs (Spectre), and designing processors in hardware languages for FPGAs.

## See it in code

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
```

**What you should see:** `A = 15 after 18 instructions`: the fetch, decode, execute loop that every real CPU runs, billions of times a second.

```text
A = 15 after 18 instructions
```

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
