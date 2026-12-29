---
name: "Theory of computation"
floor: foundations
languages: [haskell, regex, python]
books: [C7]
order: 4
---

What computers can do, what they never can, and what would take too long.

## What it is

In 1936 Alan Turing described an imaginary machine with a paper tape and showed that some questions can never be answered by any program. The theory sorts problems into possible, impossible and possible but far too slow.

> **Real-life example:** Checking a finished jigsaw takes a moment; solving it takes hours. Many real problems, such as timetables, have that same gap.

## The main ideas

- **Finite automaton:** a machine with a few fixed states
- **Turing machine:** a simple model of any computer
- **Halting problem:** no program can always tell if another will stop
- **P and NP:** quick to solve versus quick to check

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Draw a state machine for a door lock
2. Match text with regular expressions
3. Simulate a Turing machine
4. Meet P versus NP

**Build this first:** Write a Turing machine simulator in fifty lines.

### Level 2: Confident

- Turn a regular expression into a state machine
- Show that a language is not regular
- Explain the halting problem to a friend

### Level 3: Advanced

- Context-free grammars and pushdown machines
- Reductions between problems
- The classes P, NP and PSPACE

### Level 4: Master's level

- The polynomial hierarchy and circuit complexity
- Interactive proofs
- Parameterised complexity

**A master's-size project:** Write a clear survey of one attempt to separate P from NP and why it was not enough.

## Tools you will meet

- JFLAP
- Python
- Pen and paper

## Where it can lead

- Researcher
- Compiler engineer
- Lecturer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [On Computable Numbers, with an Application to the Entscheidungsproblem](https://doi.org/10.1112/plms/s2-42.1.230) (Turing, 1937). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [The complexity of theorem-proving procedures](https://doi.org/10.1145/800157.805047) (Cook, 1971). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Introduction to the Theory of Computation* (Sipser, first published 1996). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
