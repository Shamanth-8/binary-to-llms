---
name: "Verilog and SystemVerilog"
year: 1984
by: "Phil Moorby and Prabhu Goel"
shelf: "Chips, graphics and special jobs"
typing: "static"
runs: "simulated, then turned into circuits"
files: ".v, .sv"
books: [C4, M2]
order: 60
---

Describe a chip in text and let tools draw the circuit.

## What it is

This looks like a programming language, but it describes hardware: everything happens at the same time, as electricity does. Tools turn the description into logic gates for a real chip, or load it onto a reprogrammable chip called an FPGA.

> **Real-life example:** The processor in your phone was described in a language like this before it was manufactured.

## A first taste

```verilog
module counter(input clk, input reset, output reg [3:0] count);
  always @(posedge clk) begin
    if (reset) count <= 0;
    else       count <= count + 1;
  end
endmodule
```

To run it:

```bash
iverilog -o counter counter.v && vvp counter
```

## Good at

- Designing chips
- Testing hardware before it exists
- Playing with FPGAs at home

## Watch out for

- Thinking in parallel is hard at first
- Real chips cost a fortune to make

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Describe an AND gate
2. Add a clock
3. Build a counter
4. Look at the waves in a simulator

**Build this first:** Make an LED blink on a cheap FPGA board.

### Level 2: Confident

- State machines
- Test benches
- Run on an FPGA board

### Level 3: Advanced

- SystemVerilog assertions
- Pipelines
- Cross clock domains safely

### Level 4: Master's level

- Formal checking
- Generated hardware
- Physical design

**A master's-size project:** Build a small RISC-V core and pass a public test suite.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Verilog HDL and its ancestors and descendants](https://doi.org/10.1145/3386337) (Flake and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Digital Design and Computer Architecture* (Harris and Harris, first published 2007). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
