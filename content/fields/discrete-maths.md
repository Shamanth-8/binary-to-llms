---
name: "Maths for computing"
floor: foundations
languages: [python, haskell, prolog]
books: [C1, C11]
order: 3
---

The parts of maths that programmers really use.

## What it is

Computing leans on logic, sets, counting, graphs and a little number theory. AI adds vectors, chance and rates of change. You can learn each piece when you need it, with code beside you to check your work.

> **Real-life example:** Working out how many four-digit PINs exist is a counting problem: ten choices, four times, so 10,000.

## The main ideas

- **Logic:** joining true and false statements
- **Sets:** groups of distinct things
- **Counting:** how many possibilities there are
- **Probability:** how likely something is
- **Vectors:** lists of numbers that describe a thing

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Logic and truth tables
2. Sets and counting
3. Probability with dice in code
4. Vectors and matrices

**Build this first:** Simulate a thousand dice rolls and compare the result with the formula.

#### Theory

Discrete maths is the maths of separate, countable things: true or false, whole numbers, sets, steps in a program. It is the maths computers actually run on, which is why it appears in every computer science degree.

**Logic** works with statements that are true or false. AND is true only if both parts are, OR if at least one is, NOT flips a value, and **implication** "if p then q" is false only when p is true and q is false. A **truth table** lists every combination, and it is exactly how a programmer checks a tricky `if` condition.

A **set** is a collection with no repeats and no order. Union (in either), intersection (in both) and difference (in one but not the other) answer everyday questions such as which customers bought both products.

**Probability** measures how likely an outcome is, from 0 to 1. With fair dice you count: two dice have 36 equally likely results, 6 of which add to 7, so the probability is 6/36 = 1/6. A simulation that rolls many times should come close to the counted answer, and the gap shrinks as you roll more.

#### Worked example

> **Real-life example:** A board-game designer wants to know how often a player rolls a 7 with two dice before deciding the rules for a robber card.

1. Count: list all 36 pairs and the ones that add to 7.
2. Simulate 100,000 rolls and count the sevens.
3. Compare the simulated share with the exact 1/6.
4. Use sets to check which players own both of two cards.

#### Code

```python
import random
from fractions import Fraction
from itertools import product

pairs = list(product(range(1, 7), repeat=2))
sevens = [p for p in pairs if sum(p) == 7]
exact = Fraction(len(sevens), len(pairs))
rng = random.Random(42)
rolls = 100_000
hits = sum(1 for _ in range(rolls) if rng.randint(1, 6) + rng.randint(1, 6) == 7)
print(f"exact: {exact} = {float(exact):.4f}, simulated: {hits / rolls:.4f}")

print("p q | p and q | p or q | if p then q")
for p, q in product([True, False], repeat=2):
    print(f"{p:d} {q:d} |    {p and q:d}    |   {p or q:d}    |      {(not p) or q:d}")

forest, harbour = {"Asha", "Ravi", "Meera"}, {"Ravi", "Kiran", "Meera"}
print("both cards:", sorted(forest & harbour), "| either:", sorted(forest | harbour))
```

**What you should see:** The exact chance of a 7 (1/6, about 0.1667) next to a simulated share very close to it, a truth table for AND, OR and implication, and the players who hold both cards.

```text
exact: 1/6 = 0.1667, simulated: 0.1646
p q | p and q | p or q | if p then q
1 1 |    1    |   1    |      1
1 0 |    0    |   1    |      0
0 1 |    0    |   1    |      1
0 0 |    0    |   0    |      1
both cards: ['Meera', 'Ravi'] | either: ['Asha', 'Kiran', 'Meera', 'Ravi']
```

#### Try it yourself

1. What is the probability of rolling a total of 2 with two dice? *(Answer: 1/36, since only the pair (1, 1) works)*
2. When is "if it rains, the match is cancelled" false? *(Answer: only when it rains and the match is not cancelled)*

#### Common mistakes

- Treating "if p then q" as true only when p is true; it is also true whenever p is false.
- Expecting a short simulation to match the exact probability closely; the error shrinks only like one over the square root of the number of trials.
- Counting outcomes that are not equally likely, such as treating totals 2 to 12 as equally probable.

### Level 2: Confident

- Prove a statement by induction
- Count without listing every case
- Use matrices to describe a change of position

#### Theory

**Proof by induction** shows a statement holds for every whole number: prove it for the first case, then prove that if it holds for n it also holds for n + 1. Like dominoes, the first falls and each knocks the next. It is how you prove that a loop or a recursive function is correct for every input size.

**Counting** without listing: if one choice has a options and another b, together they have a times b (the product rule). Arranging n different items gives n factorial orders. Choosing k items from n when order does not matter gives "n choose k" = n! / (k! (n - k)!). The **pigeonhole principle** says that if more than n items go into n boxes, some box holds two.

**Vectors and matrices** describe positions and changes. Multiplying a point by a rotation matrix turns it around the origin, and multiplying two matrices combines two changes into one. This is what every game engine and graphics card does millions of times a second.

These tools explain everyday security: a 4-digit PIN has 10,000 possibilities, while an 8-character password from 62 letters and digits has about 218 trillion.

#### Worked example

> **Real-life example:** A bank compares how long an attacker would need to guess a 4-digit PIN versus an 8-character password, and a game rotates a character's sword by 90 degrees.

1. Use the product rule to count PINs and passwords.
2. Check the formula 1 + 2 + ... + n = n(n + 1)/2, proved by induction, for many n.
3. Count lottery tickets with n choose k.
4. Rotate a point by 90 degrees with a matrix.

#### Code

```python
import math

pins, passwords = 10 ** 4, 62 ** 8
print(f"4-digit PINs: {pins:,}   8-char passwords: {passwords:,}")
print(f"at 1,000 guesses a second: PIN {pins / 1000:.0f} s, password {passwords / 1000 / 3.15e7:,.0f} years")

ok = all(sum(range(1, n + 1)) == n * (n + 1) // 2 for n in range(1, 2001))
print("1 + 2 + ... + n = n(n+1)/2 holds for n = 1..2000:", ok)

print("ways to pick 6 numbers from 49:", f"{math.comb(49, 6):,}")

def rotate(point, degrees):
    r = math.radians(degrees)
    m = [[math.cos(r), -math.sin(r)], [math.sin(r), math.cos(r)]]
    x, y = point
    return tuple(round(m[i][0] * x + m[i][1] * y, 6) + 0.0 for i in range(2))
print("sword tip (2, 0) rotated 90 degrees:", rotate((2, 0), 90))
```

**What you should see:** Ten thousand PINs against about 218 trillion passwords (seconds against thousands of years at the same guessing speed), the induction formula checked for 2,000 values, nearly 14 million lottery tickets, and the point (2, 0) turned to (0, 2).

```text
4-digit PINs: 10,000   8-char passwords: 218,340,105,584,896
at 1,000 guesses a second: PIN 10 s, password 6,931 years
1 + 2 + ... + n = n(n+1)/2 holds for n = 1..2000: True
ways to pick 6 numbers from 49: 13,983,816
sword tip (2, 0) rotated 90 degrees: (0.0, 2.0)
```

#### Try it yourself

1. Prove by induction that 1 + 3 + 5 + ... + (2n - 1) = n². *(Answer: base case n = 1 gives 1 = 1; if it holds for n, adding the next odd number 2n + 1 gives n² + 2n + 1 = (n + 1)²)*
2. In a class of 13 students, why must two share a birth month? *(Answer: pigeonhole principle: 13 students into 12 months means some month has at least two)*

#### Common mistakes

- Checking a formula for a few values and calling it proved; induction or another proof is needed for every n.
- Using n factorial when order does not matter; that needs n choose k.
- Multiplying matrices in the wrong order; rotating then moving differs from moving then rotating.

#### Diagram

How an induction proof covers every number:

```mermaid
flowchart LR
    B[Base case: true for 1] --> S[Step: if true for n then true for n+1]
    S --> T2[true for 2] --> T3[true for 3] --> T4[true for 4] --> A[...true for all n]
```

### Level 3: Advanced

- Graph theory, number theory and recurrences
- Linear algebra with eigenvalues
- Conditional probability and Bayes' rule

#### Theory

**Graph theory** studies nodes joined by edges. Degree, paths, cycles, trees, connected components and colourings model networks, schedules and dependencies. A tree with n nodes always has n - 1 edges, and a graph can be drawn with every edge once (an Euler path) only if it has zero or two nodes of odd degree.

**Number theory** studies whole numbers: primes, divisibility and **modular arithmetic**, where numbers wrap around like a clock. It is the basis of RSA and of the hash functions used everywhere. **Recurrences** such as F(n) = F(n - 1) + F(n - 2) describe algorithms' running times and grow according to their characteristic roots.

In linear algebra, an **eigenvector** of a matrix is a direction that the matrix only stretches, and its **eigenvalue** is the stretch factor. Google's original PageRank, principal component analysis and the long-run behaviour of Markov chains are all eigenvector problems.

**Conditional probability** P(A | B) is the chance of A given that B happened. **Bayes' rule** turns it around: P(A | B) = P(B | A) P(A) / P(B). It explains why a rare event stays fairly unlikely even after a fairly accurate test says yes, and it is the core of spam filters.

#### Worked example

> **Real-life example:** An email service flags messages containing the word "lottery". Only a small share of mail is spam, so how likely is a flagged message to really be spam?

1. Start with how common spam is (the prior).
2. Use how often "lottery" appears in spam and in normal mail.
3. Apply Bayes' rule to get the chance a flagged message is spam.
4. Then use modular arithmetic for a check digit, and eigenvectors for a tiny PageRank.

#### Code

```python
p_spam = 0.10                      # 10% of mail is spam
p_word_spam, p_word_ham = 0.30, 0.01
p_word = p_word_spam * p_spam + p_word_ham * (1 - p_spam)
print(f"P(spam | 'lottery') = {p_word_spam * p_spam / p_word:.3f}")

def luhn_ok(number):               # the check digit on payment card numbers
    digits = [int(d) for d in str(number)][::-1]
    total = sum(d if i % 2 == 0 else (d * 2 - 9 if d * 2 > 9 else d * 2) for i, d in enumerate(digits))
    return total % 10 == 0
print("Luhn check on a standard test number:", luhn_ok(4111111111111111), luhn_ok(4111111111111112))

links = {"A": ["B", "C"], "B": ["C"], "C": ["A"], "D": ["C"]}
pages = sorted(links)
rank = {p: 1 / len(pages) for p in pages}
for _ in range(50):                # power iteration converges to the top eigenvector
    rank = {p: 0.15 / len(pages) + 0.85 * sum(rank[q] / len(links[q]) for q in pages if p in links[q]) for p in pages}
print("PageRank:", {p: round(r, 3) for p, r in rank.items()})
```

**What you should see:** A flagged message is spam only about 77% of the time despite the strong clue, the Luhn check accepting the standard test card number and rejecting a one-digit change, and page C ranked highest because most links point to it.

```text
P(spam | 'lottery') = 0.769
Luhn check on a standard test number: True False
PageRank: {'A': 0.373, 'B': 0.196, 'C': 0.394, 'D': 0.037}
```

#### Try it yourself

1. If spam were only 1% of mail, what would P(spam | 'lottery') be? *(Answer: about 0.23, because 0.3 x 0.01 / (0.3 x 0.01 + 0.01 x 0.99); rarer spam means more false alarms)*
2. What is 7^222 mod 10? *(Answer: 9: powers of 7 end in 7, 9, 3, 1 repeating every 4, and 222 leaves remainder 2)*

#### Common mistakes

- Ignoring the base rate and reading P(word | spam) as if it were P(spam | word).
- Assuming every graph that looks connected is; check with a search from one node.
- Using floating-point numbers for exact number theory instead of integers.

#### Diagram

Bayes' rule as a tree of 1,000 emails:

```mermaid
flowchart TD
    E[1,000 emails] --> S[100 spam]
    E --> H[900 normal]
    S --> SW[30 contain lottery]
    S --> SN[70 do not]
    H --> HW[9 contain lottery]
    H --> HN[891 do not]
    SW & HW --> R[39 flagged: 30 of them spam, about 77%]
```

### Level 4: Master's and PhD level

- Probabilistic method and random graphs
- Convex optimisation
- Information theory

**A master's-size project:** Reproduce one classic random-graph result in code and explain where the theory and your numbers part ways.

#### Theory

At master's and PhD level, discrete maths becomes a research toolkit. The **probabilistic method**, pioneered by Paul Erdős, proves that an object with some property exists by showing a random object has it with probability above zero, without ever building one.

**Random graphs** G(n, p) connect each pair of n nodes independently with probability p. Erdős and Rényi showed sharp **phase transitions**: when the average degree passes 1, a giant connected component suddenly appears, holding a constant fraction of all nodes. The same mathematics models epidemics and the spread of information.

**Convex optimisation** studies minimising a convex function over a convex set, where any local minimum is the global one. Linear programming, support vector machines and much of modern machine learning theory rest on it, with duality giving certificates that an answer is optimal.

**Information theory**, founded by Claude Shannon in 1948, measures information in bits. **Entropy** H = -Σ p log₂ p is the average number of bits needed to encode outcomes, and it sets hard limits on compression and on communication over noisy channels. It also appears inside machine learning as cross-entropy loss.

#### Worked example

> **Real-life example:** A public health team studies how a contact network turns from scattered small groups into one huge connected cluster as people meet more, which decides whether an outbreak can spread widely.

1. Build random graphs of 2,000 people with average degree c = 0.5, 1 and 2.
2. Find the largest connected group in each with a breadth-first search.
3. Watch the giant component appear once c passes 1.
4. Compute the entropy of a fair coin, a biased coin and an 8-sided die.

#### Code

```python
import math, random
from collections import deque

def largest_component(n, c, seed=1):
    rng, p = random.Random(seed), c / (n - 1)
    adj = [[] for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            if rng.random() < p:
                adj[i].append(j); adj[j].append(i)
    seen, best = [False] * n, 0
    for s in range(n):
        if seen[s]:
            continue
        seen[s], size, q = True, 0, deque([s])
        while q:
            u = q.popleft(); size += 1
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True; q.append(v)
        best = max(best, size)
    return best

for c in (0.5, 1.0, 2.0):
    print(f"average degree {c}: largest group {largest_component(2000, c)} of 2000")

entropy = lambda ps: -sum(p * math.log2(p) for p in ps if p > 0)
print(f"entropy: fair coin {entropy([0.5, 0.5]):.3f} bits, 90/10 coin {entropy([0.9, 0.1]):.3f}, 8-sided die {entropy([1/8] * 8):.3f}")
```

**What you should see:** Below average degree 1 the largest group is tiny, near 1 it is a little larger, and at 2 a giant group holds most people (the theory predicts about 80%). Then the entropy of a fair coin (1 bit), a biased coin (under half a bit) and an 8-sided die (3 bits).

```text
average degree 0.5: largest group 17 of 2000
average degree 1.0: largest group 108 of 2000
average degree 2.0: largest group 1613 of 2000
entropy: fair coin 1.000 bits, 90/10 coin 0.469, 8-sided die 3.000
```

#### Try it yourself

1. Why does a biased coin have lower entropy than a fair one? *(Answer: its outcome is more predictable, so on average fewer bits are needed to record it)*
2. What fraction of nodes does theory predict in the giant component at average degree 2? *(Answer: the solution of s = 1 - e^(-2s), about 0.797)*

#### Common mistakes

- Reading one random graph as the typical case; average over several seeds before drawing conclusions.
- Using natural logarithms and calling the result bits; bits need log base 2.
- Applying convex-optimisation guarantees to a problem that is not convex.

#### Research questions

- How sharp are phase transitions in random graph models closer to real social networks, with communities and uneven degrees?
- Where do probabilistic-method existence proofs lead to efficient algorithms that actually build the object?
- How can information-theoretic bounds explain how much data a machine learning model needs to generalise?

## Tools you will meet

- Python
- SymPy
- NumPy
- GeoGebra

## Where it can lead

- Useful in every technical job
- Data scientist
- Cryptographer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A Mathematical Theory of Communication](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x) (Shannon, 1948). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Concrete Mathematics* (Graham, Knuth and Patashnik, first published 1989). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *Convex Optimization* (Boyd and Vandenberghe, first published 2004). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
