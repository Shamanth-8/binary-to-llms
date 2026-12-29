---
name: "Prolog"
year: 1972
by: "Alain Colmerauer and Philippe Roussel"
shelf: "Functional and logic"
typing: "dynamic"
runs: "interpreted"
files: ".pl"
books: [C1]
order: 43
---

State the facts and the rules, then ask questions.

## What it is

In Prolog you do not say how to find an answer. You list what is true, such as who is whose parent, and the system searches for values that fit. It came from research into understanding human language.

> **Real-life example:** Part of IBM Watson, which won the quiz show Jeopardy! in 2011, was written in Prolog.

## A first taste

```prolog
parent(ada, ben).
parent(ben, cara).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

:- initialization((grandparent(ada, Who), write(Who), nl)).
```

To run it:

```bash
swipl hello.pl
```

## Good at

- Puzzles and rules
- Family-tree style questions
- Language research

## Watch out for

- Hard to predict its speed
- Very different from other languages

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Write a few facts
2. Ask questions about them
3. Add a rule
4. Trace how an answer is found

**Build this first:** A family tree that can answer who someone's cousins are.

### Level 2: Confident

- Lists and recursion
- Backtracking
- Parse simple sentences

### Level 3: Advanced

- Constraint solving
- Control the search
- Large knowledge bases

### Level 4: Master's level

- Logic programming theory
- Program verification
- Logic with probabilities

**A master's-size project:** Solve a timetable problem with constraints and compare it with a general solver.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The birth of Prolog](https://doi.org/10.1145/154766.155362) (Colmerauer and others, 1993). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *The Art of Prolog* (Sterling and Shapiro, first published 1986). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [SWI-Prolog manual](https://www.swi-prolog.org/pldoc/doc_for?object=manual) (SWI-Prolog). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
