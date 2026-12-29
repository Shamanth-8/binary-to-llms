---
name: "VHDL"
year: 1987
by: "The US Department of Defense's VHSIC programme"
shelf: "Chips, graphics and special jobs"
typing: "static, strong"
runs: "simulated, then turned into circuits"
files: ".vhd"
books: [C4]
order: 61
---

The stricter, wordier way to describe hardware.

## What it is

VHDL was created to document military chips and soon became a way to design them. Its style comes from Ada, with strong checking. It is common in Europe and in aerospace, while Verilog is more common elsewhere.

> **Real-life example:** Satellites and aircraft often carry FPGAs programmed in VHDL.

## A first taste

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity and_gate is
  port (a, b : in std_logic; y : out std_logic);
end entity;

architecture simple of and_gate is
begin
  y <= a and b;
end architecture;
```

To run it:

```bash
ghdl -a gate.vhd
```

## Good at

- Strict checking
- Aerospace and defence
- Clear descriptions

## Watch out for

- Very wordy
- Slower to write than Verilog

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Describe a gate
2. Add a clocked register
3. Build a counter
4. Simulate it

**Build this first:** An AND gate, then an adder made from gates.

### Level 2: Confident

- State machines
- Test benches with checks
- Run on an FPGA board

### Level 3: Advanced

- Generics and packages
- Timing
- Random testing

### Level 4: Master's level

- Formal checking
- High-level synthesis
- Safety-critical hardware

**A master's-size project:** Write one filter in VHDL and with high-level synthesis, and compare area, speed and effort.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [GHDL documentation](https://ghdl.github.io/ghdl/) (GHDL project). Official or free guide. Read its contents page first, then keep it open while you work.
2. *The Designer's Guide to VHDL* (Ashenden, first published 1995). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
