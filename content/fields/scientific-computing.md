---
name: "Scientific computing and simulation"
floor: frontier
languages: [julia, fortran, python, matlab, cpp]
books: [C11, C4]
order: 71
---

Running experiments inside a computer.

## What it is

Some things are too big, small, slow or dangerous to test. Scientists write the rules as equations and let the computer step through time. Computers round their numbers, so part of the skill is knowing how far to trust the answer.

> **Real-life example:** Engineers crash a car thousands of times in software before they crash a real one.

## The main ideas

- **Numerical method:** a good approximation
- **Time step:** how far to jump
- **Floating point:** numbers that are nearly right
- **Validation:** does it match reality
- **Monte Carlo:** learning from many random tries

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Simulate a falling ball
2. Add air resistance
3. Compare with the exact answer
4. Simulate planets
5. Plot the results

**Build this first:** Simulate the Earth going around the Sun for ten years.

### Level 2: Confident

- Compare a simulation with an exact answer
- Control rounding error
- Plot results honestly

### Level 3: Advanced

- Solve differential equations
- Sparse linear systems
- Test scientific code

### Level 4: Master's level

- Finite elements
- Uncertainty in simulations
- Learned models of physics

**A master's-size project:** Solve one equation with three methods and show how error shrinks as the step gets smaller.

## Learn it, level by level

**1. Beginner.** Scientific computing runs experiments inside a computer: weather, epidemics, bridges, molecules. It turns equations from science into numbers a computer can step through.

**2. Confident.** Learn NumPy and plotting, how to turn a rate of change into small time steps (**numerical integration**), and why step size matters for accuracy and stability. Always check results against a case you can solve by hand.

**3. Advanced.** Advanced work: solving differential equations, linear algebra at scale, Monte Carlo methods, uncertainty, and making simulations fast with vectorisation, compiled code or GPUs.

**4. Master's level.** Master's level: numerical analysis, finite elements, high-performance simulation and machine learning surrogates for expensive models.

## See it in code

```python
# An epidemic model (SIR) stepped through time: Susceptible, Infected, Recovered.
N, I, R = 1_000_000, 10, 0
S = N - I
beta, gamma, dt = 0.3, 0.1, 1.0                    # infection and recovery rates per day
peak = (0, 0)
for day in range(1, 161):
    new_inf = beta * S * I / N * dt
    new_rec = gamma * I * dt
    S, I, R = S - new_inf, I + new_inf - new_rec, R + new_rec
    peak = max(peak, (I, day))
    if day % 40 == 0:
        print(f"day {day:3}: infected {I:9,.0f}  recovered {R:9,.0f}")
print(f"peak of {peak[0]:,.0f} infected on day {peak[1]}; R0 = beta / gamma = {beta / gamma:.1f}")
```

**What you should see:** Infections rise, peak around day 66 and fall as people recover. Change `beta` (for example with masks or distancing) and watch the peak move and shrink.

```text
day  40: infected    14,303  recovered     7,253
day  80: infected   169,079  recovered   726,840
day 120: infected     5,987  recovered   939,529
day 160: infected       180  recovered   946,457
peak of 312,358 infected on day 66; R0 = beta / gamma = 3.0
```

## Tools you will meet

- NumPy and SciPy
- Julia
- MATLAB or Octave
- ParaView

## Where it can lead

- Simulation engineer
- Research software engineer
- Computational scientist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [What every computer scientist should know about floating-point arithmetic](https://doi.org/10.1145/103162.103163) (Goldberg, 1991). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Equation of State Calculations by Fast Computing Machines](https://doi.org/10.1063/1.1699114) (Metropolis and others, 1953). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2) (Harris and others, 2020). Paper. Read it with a question in mind: what has changed since it was published?
4. *Numerical Recipes* (Press, Teukolsky, Vetterling and Flannery, first published 1986). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
