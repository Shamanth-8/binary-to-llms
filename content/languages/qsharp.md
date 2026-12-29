---
name: "Quantum languages (Q# and OpenQASM)"
year: 2017
by: "Microsoft (Q#) and IBM (OpenQASM)"
shelf: "Chips, graphics and special jobs"
typing: "static"
runs: "run on a simulator or a quantum computer"
files: ".qs, .qasm"
books: [C11]
order: 66
---

Write circuits for computers made of qubits.

## What it is

A quantum program is a list of gates applied to qubits, followed by a measurement. You can run small ones on a simulator on your own laptop. Many people start with Qiskit, a Python library that produces these circuits.

> **Real-life example:** Chemists hope to use programs like these to study molecules that ordinary computers find too hard.

## A first taste

```text
OPENQASM 3.0;
include "stdgates.inc";

qubit[2] q;
bit[2] c;
h q[0];          // an equal mix of 0 and 1
cx q[0], q[1];   // link the second qubit to the first
c = measure q;   // both bits always match
```

To try it: open it in a quantum simulator.

## Good at

- Learning quantum ideas
- Free simulators
- Real machines available online

## Watch out for

- Today's machines make many errors
- Few everyday uses yet

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Make one qubit
2. Put it in superposition
3. Measure it many times
4. Link two qubits

**Build this first:** Make two entangled qubits that always agree.

### Level 2: Confident

- Gates as matrices
- Teleportation
- Small search

### Level 3: Advanced

- Shor's algorithm
- Noise
- Count the resources needed

### Level 4: Master's level

- Compilers for quantum machines
- Error correction
- Quantum complexity

**A master's-size project:** Estimate the machine size needed for one useful algorithm and state every assumption.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Q#: Enabling Scalable Quantum Computing and Development with a High-level DSL](https://doi.org/10.1145/3183895.3183901) (Svore and others, 2018). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Quantum Computing in the NISQ era and beyond](https://arxiv.org/abs/1801.00862) (Preskill, 2018). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Quantum Computation and Quantum Information* (Nielsen and Chuang, first published 2000). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
