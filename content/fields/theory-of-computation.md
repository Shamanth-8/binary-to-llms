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

## Learn it, level by level

**1. Beginner.** This field asks what can be computed at all. The simplest machine is a **finite automaton**: a few states and arrows between them, reading input one symbol at a time. It is what checks that an email address or a PIN has the right shape.

**2. Confident.** **Regular expressions** describe what finite automata accept. Adding a stack gives **context-free grammars**, which describe programming languages. The **Turing machine**, a tape plus a head, captures everything any computer can do.

**3. Advanced.** Some problems cannot be solved by any program: the **halting problem** is the famous one. Others can be solved but seem to take impossibly long: **P vs NP** asks whether every problem whose answer is easy to check is also easy to solve.

**4. Master's level.** Master's level: reductions and NP-completeness proofs, complexity classes beyond NP, randomised and quantum complexity, and how these limits shape cryptography and AI.

## See it in code

```python
# A finite automaton that accepts binary numbers divisible by 3.
# State = remainder so far. Reading bit b turns remainder r into (2r + b) % 3.
def divisible_by_3(bits: str) -> bool:
    state = 0
    for b in bits:
        state = (2 * state + int(b)) % 3
    return state == 0

for n in [6, 7, 9, 10, 21]:
    s = format(n, "b")
    print(f"{n:>2} = {s:>5}: {'accept' if divisible_by_3(s) else 'reject'}")
```

**What you should see:** 6, 9 and 21 are accepted, 7 and 10 rejected. Three states are enough, however long the number: that is the power and the limit of a finite automaton.

```text
 6 =   110: accept
 7 =   111: reject
 9 =  1001: accept
10 =  1010: reject
21 = 10101: accept
```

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
