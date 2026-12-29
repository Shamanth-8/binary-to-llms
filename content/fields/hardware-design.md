---
name: "Chip and FPGA design"
floor: systems
languages: [verilog, vhdl, scala]
books: [C4, M2]
order: 27
---

Designing the circuits themselves.

## What it is

Chip designers describe a circuit in a language such as Verilog, simulate it, and check it again and again, because a finished chip cannot be patched. An FPGA is a chip you can rewire at your desk, which makes learning affordable.

> **Real-life example:** An FPGA is like a box of building bricks: today a game console, tomorrow a radio.

## The main ideas

- **Logic gate:** the smallest decision
- **Clock:** the beat everything follows
- **Register:** remembers a value until the next beat
- **Verification:** proving it works before it is made
- **Synthesis:** turning text into gates

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Gates and adders
2. A counter
3. A traffic light
4. A simple CPU
5. Run it on a board

**Build this first:** A working traffic light on an FPGA board.

### Level 2: Confident

- Write a test bench
- Design a state machine
- Meet timing on a small board

### Level 3: Advanced

- Pipelines and buses
- Constrained random testing
- Crossing clock domains

### Level 4: Master's level

- Accelerators for one task
- Formal verification of hardware
- Physical design and power

**A master's-size project:** Design a small matrix multiplier, put it on an FPGA and compare energy and speed with a CPU.

## Tools you will meet

- Verilator
- Yosys
- GTKWave
- An entry-level FPGA board

## Where it can lead

- Digital design engineer
- Verification engineer
- FPGA engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [In-Datacenter Performance Analysis of a Tensor Processing Unit](https://arxiv.org/abs/1704.04760) (Jouppi and others, 2017). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Chisel: constructing hardware in a Scala embedded language](https://doi.org/10.1145/2228360.2228584) (Bachrach and others, 2012). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Digital Design and Computer Architecture* (Harris and Harris, first published 2007). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
