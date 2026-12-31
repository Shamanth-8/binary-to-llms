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

## Learn it, level by level

**1. Beginner.** Hardware designers build chips from logic gates. Everything digital is made of AND, OR and NOT gates plus **flip-flops** that remember a bit between clock ticks.

**2. Confident.** You describe hardware in a **hardware description language** (Verilog, VHDL) and **simulate** it before building. Combinational logic computes from inputs; sequential logic adds memory and a clock. FPGAs let you try designs on real, reprogrammable chips.

**3. Advanced.** Advanced topics: pipelined datapaths, timing closure, finite-state machines, testbenches and verification, RISC-V cores and buses.

**4. Master's level.** Master's level: chip architecture, physical design, formal verification, and accelerators for AI and cryptography.

## See it in code

```python
# A 4-bit adder built only from logic gates, the way a chip does it.
AND = lambda a, b: a & b
OR = lambda a, b: a | b
XOR = lambda a, b: a ^ b

def full_adder(a, b, carry_in):
    s = XOR(XOR(a, b), carry_in)
    carry_out = OR(AND(a, b), AND(carry_in, XOR(a, b)))
    return s, carry_out

def add4(x, y):
    carry, bits = 0, []
    for i in range(4):                               # ripple the carry from bit 0 upwards
        s, carry = full_adder((x >> i) & 1, (y >> i) & 1, carry)
        bits.append(s)
    return sum(b << i for i, b in enumerate(bits)), carry

for x, y in [(5, 6), (9, 9), (15, 1)]:
    total, overflow = add4(x, y)
    print(f"{x:2} + {y:2} = {total:2} (overflow {overflow})")
```

**What you should see:** 5 + 6 = 11 works; 9 + 9 and 15 + 1 overflow because 4 bits can only hold 0 to 15. Every CPU's adder is this circuit, just wider and faster.

```text
 5 +  6 = 11 (overflow 0)
 9 +  9 =  2 (overflow 1)
15 +  1 =  0 (overflow 1)
```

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
