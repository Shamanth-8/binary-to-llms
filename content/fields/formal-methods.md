---
name: "Formal methods"
floor: craft
languages: [haskell, ocaml, ada, prolog]
books: [C7, C1]
order: 67
---

Proving that software is correct, rather than hoping.

## What it is

Tests show that some cases work. A proof covers every case. You describe exactly what must be true, and a tool checks that the design or the code always obeys. It takes effort, so it is used where failure is unacceptable.

> **Real-life example:** Measuring ten triangles does not prove a rule about all triangles; a proof does.

## The main ideas

- **Specification:** exactly what must hold
- **Invariant:** something that is always true
- **Model checking:** exploring every state
- **Proof assistant:** a computer that checks your proof

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Write rules as assertions
2. Model a traffic light in TLA+
3. Verify a small function in Dafny
4. Try the Natural Number Game in Lean

**Build this first:** Model two traffic lights and prove they are never green together.

### Level 2: Confident

- Write preconditions and invariants
- Model a simple protocol
- Prove a small function

### Level 3: Advanced

- Temporal logic
- Separation logic
- Use a proof assistant daily

### Level 4: Master's level

- Semantics of languages
- Building verifiers
- Scaling proofs to real systems

**A master's-size project:** Specify and check a real open-source protocol, and tell its authors what you learn.

## Learn it, level by level

**1. Beginner.** Formal methods use maths to prove that software or hardware is correct, instead of only testing some cases. They are used where failure is very costly: chips, aircraft, cryptography, operating system kernels.

**2. Confident.** Start with writing **specifications**: precise statements of what code must do (pre-conditions, post-conditions, invariants). **Model checkers** explore every possible state of a small model to find bugs tests miss.

**3. Advanced.** Advanced work: tools such as TLA+, Alloy, Dafny and Lean; proving loop invariants; checking concurrent protocols; and SMT solvers that answer logic questions automatically.

**4. Master's level.** Master's level: interactive theorem proving, verified compilers and kernels, and automated reasoning research.

## See it in code

```python
from itertools import product

# Model checking: explore every interleaving of two threads doing "count = count + 1"
# without a lock (read, then write). Is the final count always 2?
def run(order):
    count, local = 0, {}
    for thread, step in order:
        if step == "read":
            local[thread] = count
        else:
            count = local[thread] + 1
    return count

steps = [("A", "read"), ("A", "write"), ("B", "read"), ("B", "write")]
results = {}
for picks in product("AB", repeat=4):
    if picks.count("A") == 2:
        queue = {"A": [s for s in steps if s[0] == "A"], "B": [s for s in steps if s[0] == "B"]}
        order = [queue[p].pop(0) for p in picks]
        results.setdefault(run(order), []).append("".join(picks))
print({k: len(v) for k, v in results.items()}, "e.g. bad order:", results.get(1, ["none"])[0])
```

**What you should see:** Of the six possible orders, four end with count 1: a lost update. Exhaustively checking every state found the race that a quick test run might never show.

```text
{2: 2, 1: 4} e.g. bad order: ABAB
```

## Tools you will meet

- TLA+
- Lean
- Coq (now called Rocq)
- Dafny
- Alloy

## Where it can lead

- Verification engineer
- Safety engineer
- Researcher

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [An axiomatic basis for computer programming](https://doi.org/10.1145/363235.363259) (Hoare, 1969). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [The temporal logic of programs](https://doi.org/10.1109/sfcs.1977.32) (Pnueli, 1977). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Z3: An Efficient SMT Solver](https://doi.org/10.1007/978-3-540-78800-3_24) (de Moura and others, 2008). Paper. Read it with a question in mind: what has changed since it was published?
4. [How Amazon web services uses formal methods](https://doi.org/10.1145/2699417) (Newcombe and others, 2015). Paper. Compare it with the one before. What does it do better, and what does it give up?
5. *Software Foundations* (Pierce and others, first published 2007). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
