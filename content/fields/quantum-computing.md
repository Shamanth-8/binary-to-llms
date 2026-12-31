---
name: "Quantum computing"
floor: frontier
languages: [qsharp, python]
books: [C11, C10, T14]
order: 68
---

Using the odd rules of very small things to compute.

## What it is

An ordinary bit is 0 or 1. A qubit can be in a mixture of both until you measure it. Clever programs arrange those mixtures so that wrong answers cancel out. Quantum computers will not replace laptops; they may help with chemistry, some searches and code breaking.

> **Real-life example:** A spinning coin is neither heads nor tails until you stop it. That is only a rough picture, but a useful start.

## The main ideas

- **Qubit:** the quantum bit
- **Superposition:** a mixture of 0 and 1
- **Entanglement:** qubits whose results are linked
- **Interference:** wrong answers cancel
- **Error correction:** many shaky qubits make one good one

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Vectors and probability
2. One qubit
3. Two linked qubits
4. A simple algorithm
5. Run it on a real machine

**Build this first:** Create two linked qubits and check that they always agree.

### Level 2: Confident

- Write qubits as vectors
- Build teleportation
- Explain why measuring changes things

### Level 3: Advanced

- Grover's and Shor's algorithms
- Noise and error correction
- Variational methods

### Level 4: Master's level

- Quantum complexity
- Fault tolerance
- Simulating nature

**A master's-size project:** Run one circuit on a simulator and on a real machine, model the noise and correct for it.

## Learn it, level by level

**1. Beginner.** Quantum computers use **qubits**, which can be in a mix of 0 and 1 (**superposition**) and linked to each other (**entanglement**). Measuring a qubit gives 0 or 1 with set probabilities.

**2. Confident.** Programs are **circuits** of gates. The Hadamard gate makes a superposition; CNOT links two qubits. Try Qiskit or Cirq on a simulator, then on real cloud hardware. Quantum speed-ups only exist for special problems.

**3. Advanced.** Advanced work: Grover's search, the quantum Fourier transform and Shor's algorithm, noise and error correction, and variational algorithms for chemistry and optimisation.

**4. Master's level.** Master's level: quantum complexity, fault-tolerant architectures, quantum algorithms for finance and risk, and the cryptographic impact (see T14).

## See it in code

```python
import math, random
random.seed(1)

# Simulate two qubits: Hadamard on qubit 0, then CNOT -> a Bell state.
h = 1 / math.sqrt(2)
state = {"00": 1.0, "01": 0.0, "10": 0.0, "11": 0.0}        # amplitudes, written as q0 q1
state = {"00": h * state["00"], "10": h * state["00"], "01": 0.0, "11": 0.0}   # H on q0
state = {k if k[0] == "0" else k[0] + str(1 - int(k[1])): v for k, v in state.items()}   # CNOT q0 -> q1
probs = {k: round(v * v, 2) for k, v in sorted(state.items())}
print("probabilities:", probs)
shots = random.choices(list(state), weights=[v * v for v in state.values()], k=1000)
print("1000 measurements:", {k: shots.count(k) for k in sorted(set(shots))})
```

**What you should see:** Only 00 and 11 ever appear, about half each: the two qubits are entangled, so measuring one tells you the other. This Bell state is the "hello world" of quantum computing.

```text
probabilities: {'00': 0.5, '01': 0.0, '10': 0.0, '11': 0.5}
1000 measurements: {'00': 473, '11': 527}
```

## Tools you will meet

- Qiskit
- Cirq
- Q#
- Free online simulators

## Where it can lead

- Quantum software engineer
- Quantum researcher
- Algorithm scientist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Quantum Computing in the NISQ era and beyond](https://arxiv.org/abs/1801.00862) (Preskill, 2018). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Quantum Mechanics Helps in Searching for a Needle in a Haystack](https://arxiv.org/abs/quant-ph/9706033) (Grover, 1997). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer](https://arxiv.org/abs/quant-ph/9508027) (Shor, 1997). Paper. Read it with a question in mind: what has changed since it was published?
4. *Quantum Computation and Quantum Information* (Nielsen and Chuang, first published 2000). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
