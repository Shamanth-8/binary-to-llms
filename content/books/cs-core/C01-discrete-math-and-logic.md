# CS Core C1: Discrete maths and logic for programmers

**For:** anyone who can write a Python loop and wants the maths that sits under every data structure, algorithm, database query and crypto library · **Before this:** [Lesson 1: Binary](../main-path/01-binary-the-language-of-on-and-off.md), [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md), [Lesson 12: Choosing a language](../main-path/12-choosing-a-language.md) · **Time to read:** about 50 minutes, plus an evening of running the code

## What you'll learn

- Why "discrete" maths (whole things you can count) is the maths of computers
- Sets, and how Python's `set` type is the same idea
- Logic: AND, OR, NOT, implication, truth tables and De Morgan's laws
- How to read and write a proof, including proof by induction and by contradiction
- Functions and relations, and why "one-to-one" matters for hashing and databases
- Counting: the product rule, permutations, combinations and Pascal's triangle
- Modular arithmetic, GCD, fast powers and a toy version of RSA encryption
- Graph basics: vertices, edges, degrees and Euler's bridges puzzle
- Big-O notation: a first, gentle look (CS Core 3 goes further)

All code is in [code/cs-core/C01-math/](../../../code/cs-core/C01-math/README.md).

---

## 1. How this field got here

School maths is mostly **continuous**: smooth curves, real numbers, calculus. Computers are **discrete**: a bit is 0 or 1, memory has address 4096 or 4097 and nothing in between, a loop runs 10 times or 11 times. Discrete maths is the study of things you can count one by one.

| When | Who | What it gave programmers |
|---|---|---|
| About 300 BCE | Euclid | The GCD algorithm, still used in every crypto library |
| Ancient India | Pingala and later commentators | Counting patterns of poetry meters, including the triangle we now call Pascal's |
| 1736 | Leonhard Euler | The Koenigsberg bridges puzzle, the start of graph theory |
| 1854 | George Boole | Algebra of True and False (Boolean algebra) |
| 1870s | Georg Cantor | Set theory |
| 1894 | Paul Bachmann, then Edmund Landau | The big O notation, first used in number theory |
| 1937 | Claude Shannon | Showed that Boolean algebra describes switching circuits (Lesson 2) |
| 1976 | Donald Knuth | Fixed the meaning of O, Omega and Theta for computer science |
| 1977 | Rivest, Shamir, Adleman | RSA, public-key crypto built on modular arithmetic |

The short version: logic became circuits, counting became complexity analysis, number theory became encryption, and graphs became networks, maps and social feeds.

## 2. Sets

A **set** is a collection of distinct things with no order. `{1, 2, 3}` and `{3, 1, 2}` are the same set, and `{1, 1, 2}` is just `{1, 2}`.

| Symbol | Name | Meaning | Python |
|---|---|---|---|
| x ∈ A | member | x is in A | `x in A` |
| A ∪ B | union | in A or B or both | `A \| B` |
| A ∩ B | intersection | in both | `A & B` |
| A − B | difference | in A, not in B | `A - B` |
| A ⊆ B | subset | every item of A is in B | `A <= B` |
| ∅ | empty set | nothing | `set()` |
| \|A\| | size (cardinality) | how many items | `len(A)` |

```python
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A | B, A & B, A - B, A ^ B)   # {1,2,3,4,5} {3,4} {1,2} {1,2,5}
```

The **power set** of A is the set of all its subsets. A set with n items has 2ⁿ subsets, because for each item you make a yes/no choice. That is exactly a binary number with n bits (Lesson 1), and the code uses this trick:

```python
def power_set(s):
    items = list(s)
    result = []
    for mask in range(2 ** len(items)):          # each bit says "take it or not"
        result.append({items[i] for i in range(len(items)) if mask >> i & 1})
    return result
```

Where you meet sets at work: SQL's `UNION`, `INTERSECT` and `EXCEPT` (Lesson 11) are set operations; removing duplicates with `set(list)`; checking permissions ("is this user's role set a subset of the allowed roles?").

## 3. Logic and truth tables

A **proposition** is a statement that is either True or False: "7 is prime", "the list is empty". We combine them with **connectives**:

| Connective | Written | Python | True when |
|---|---|---|---|
| NOT | ¬p | `not p` | p is False |
| AND | p ∧ q | `p and q` | both are True |
| OR | p ∨ q | `p or q` | at least one is True |
| XOR | p ⊕ q | `p != q` | exactly one is True |
| IMPLIES | p → q | `(not p) or q` | p is False, or q is True |
| IFF | p ↔ q | `p == q` | both have the same value |

A **truth table** lists every combination of inputs. With n variables there are 2ⁿ rows, so a computer can check any small formula by brute force:

```python
from itertools import product

def implies(p, q):
    return (not p) or q

def truth_table(expr, names):
    return [(*v, expr(*v)) for v in product([False, True], repeat=len(names))]

def equivalent(f, g, n):
    return all(f(*v) == g(*v) for v in product([False, True], repeat=n))
```

Running `sets_logic.py` prints:

```
    p     q | result
False False | True
False  True | True
 True False | False
 True  True | True
```

**Implication confuses everyone at first.** "If it rains, the road is wet" is only broken when it rains and the road is dry. If it does not rain, the promise was not tested, so we count it as True. Think of it as a promise that can only be broken one way.

Three facts you will use constantly when reading or fixing `if` conditions:

- **De Morgan's laws:** `not (p and q)` equals `(not p) or (not q)`, and `not (p or q)` equals `(not p) and (not q)`. To negate a condition, flip each part and swap AND with OR.
- **Contrapositive:** `p → q` equals `¬q → ¬p`. "If prime and greater than 2, then odd" means "if even, then not (prime and greater than 2)".
- **Converse is different:** `p → q` does NOT mean `q → p`. "All toppers study daily" does not mean "everyone who studies daily is a topper".

The code checks all three by brute force: De Morgan and contrapositive come out `True`, the converse comes out `False`.

**Quantifiers** add "for all" (∀) and "there exists" (∃). In Python these are `all(...)` and `any(...)`. Negating them swaps one for the other: "not every test passed" is "some test failed", or `not all(x)` equals `any(not v for v in x)`.

A formula that is True on every row is a **tautology** (`p or not p`). One that is never True is a **contradiction**. Deciding whether a big formula can be True at all is the famous **SAT** problem; SAT solvers do this for formulas with millions of variables and are used to verify chips and plan schedules.

## 4. Proofs: how you know, not just believe

Testing a claim on 1000 cases is evidence. A **proof** is certainty for all cases. Here is why that matters:

```python
# n*n + n + 41 is prime for n = 0, 1, 2, ... 39.  Pattern?  No:
def euler_polynomial_counterexample():
    n = 0
    while is_prime(n * n + n + 41):
        n += 1
    return n          # 40, because 40*40 + 40 + 41 = 41 * 41
```

Forty passing cases, then failure. Code can hunt for counterexamples quickly, but only a proof covers every n.

### Direct proof

Assume the "if" part, then reason step by step to the "then" part.

> **Claim:** the sum of two odd numbers is even.
> **Proof:** an odd number has the form 2a + 1. So two odd numbers are 2a + 1 and 2b + 1. Their sum is 2a + 2b + 2 = 2(a + b + 1), which is 2 times a whole number, so it is even. ∎

### Proof by contradiction

Assume the opposite, and show it leads to nonsense.

> **Claim:** there are infinitely many primes (Euclid).
> **Proof:** suppose there are only finitely many: p₁, p₂, ..., pₖ. Let N = p₁ × p₂ × ... × pₖ + 1. Dividing N by any pᵢ leaves remainder 1, so no pᵢ divides N. But every number above 1 has some prime factor, so N has a prime factor not on our list. Contradiction, so the list cannot be complete. ∎

### Proof by induction

Induction proves a statement for every n = 1, 2, 3, ... in two steps, like dominoes:

1. **Base case:** show it is true for n = 1 (the first domino falls).
2. **Inductive step:** assume it is true for some n = k, and show it must then be true for n = k + 1 (each domino knocks over the next).

> **Claim:** 1 + 2 + ... + n = n(n + 1)/2.
> **Base case:** n = 1. Left side is 1. Right side is 1 × 2 / 2 = 1. ✓
> **Inductive step:** assume 1 + ... + k = k(k + 1)/2. Then
> 1 + ... + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2,
> which is the formula with n = k + 1. ∎

Why programmers care: **induction is how recursion is proved correct.** If `factorial(1)` is right (base case) and `factorial(k + 1)` is right whenever `factorial(k)` is right (inductive step), the function is right for every input. The same idea gives **loop invariants**: a fact that is true before the loop, stays true after each pass, and therefore holds at the end. Binary search, for example, keeps the invariant "if the target exists, it is between `lo` and `hi`".

### Pigeonhole principle

If you put more than n items into n boxes, some box holds at least two. It sounds obvious, yet it proves real things: among any 11 numbers, two leave the same remainder when divided by 10. In hashing (CS Core 2) it proves that **collisions are unavoidable** whenever there are more possible keys than buckets.

## 5. Functions and relations

A **function** f from set A to set B gives every input in A exactly one output in B. A Python `dict` is a function written out in full.

| Property | Meaning | Example |
|---|---|---|
| **Injective** (one-to-one) | no two inputs share an output | roll number -> student name |
| **Surjective** (onto) | every possible output is used | student -> grade, if every grade was given at least once |
| **Bijective** | both: a perfect pairing, so it can be reversed | encryption key: plaintext <-> ciphertext |

```python
def is_injective(f):
    return len(set(f.values())) == len(f)

def is_surjective(f, codomain):
    return set(f.values()) == set(codomain)
```

Why it matters: a database **primary key** must identify rows one-to-one. A **hash function** maps a huge set of keys into a small set of buckets, so by pigeonhole it can never be injective. Encryption must be bijective or you could not decrypt.

A **relation** on a set S is just a set of pairs (a, b), meaning "a is related to b". `<=` on numbers, "follows" on Instagram, and "is a prerequisite of" on courses are all relations. Three properties matter:

| Property | Rule | `<=` | "same remainder mod 3" | "follows" |
|---|---|---|---|---|
| Reflexive | every a relates to itself | yes | yes | no |
| Symmetric | a~b means b~a | no | yes | no |
| Transitive | a~b and b~c means a~c | yes | yes | no |

A relation that has all three is an **equivalence relation**, and it splits the set into groups called **equivalence classes**. "Same remainder mod 3" splits 0..9 into `[0,3,6,9]`, `[1,4,7]`, `[2,5,8]`. This is exactly what `GROUP BY` does in SQL, and what union-find tracks in CS Core 2.

## 6. Counting and combinatorics

Counting tells you how big a search space is, which tells you whether brute force is even possible.

- **Product rule:** if one choice has m options and a second has n, together there are m × n. A 4-digit PIN has 10 × 10 × 10 × 10 = 10,000 options.
- **Sum rule:** if you pick from one group OR another (no overlap), add them.
- **Permutations** (order matters): arranging r items from n is n!/(n − r)!. Gold, silver and bronze among 8 runners: 8 × 7 × 6 = 336.
- **Combinations** (order does not matter): choosing r from n is C(n, r) = n!/(r!(n − r)!). A team of 3 from 8: 336 / 3! = 56.

```python
def factorial(n):
    result = 1
    for k in range(2, n + 1):
        result *= k
    return result

def n_combinations(n, r):
    return factorial(n) // (factorial(r) * factorial(n - r))
```

The code checks each formula against `itertools.permutations` and `itertools.combinations`, which actually list every arrangement.

**Pascal's triangle** holds every C(n, r): each number is the sum of the two above it, because choosing r items from n either includes the last item (C(n − 1, r − 1) ways) or does not (C(n − 1, r) ways). Row n adds up to 2ⁿ, matching the power set count from section 2.

```
        1
       1 1
      1 2 1
     1 3 3 1
    1 4 6 4 1
```

**Inclusion-exclusion** fixes double counting: |A ∪ B| = |A| + |B| − |A ∩ B|. How many of 1..100 are divisible by 3 or 5? 33 + 20 − 6 = 47.

Growth speeds worth remembering, because they decide what is feasible:

| n | 2ⁿ (subsets) | n! (orderings) |
|---|---|---|
| 10 | 1,024 | 3,628,800 |
| 20 | 1,048,576 | about 2.4 × 10¹⁸ |
| 60 | about 1.2 × 10¹⁸ | far beyond anything |

Trying all orderings of 20 cities is already hopeless. That is why the travelling salesman problem needs cleverer methods.

## 7. Modular arithmetic

`a mod m` is the remainder after dividing a by m. Clock arithmetic is mod 12: 9 o'clock plus 5 hours is (9 + 5) mod 12 = 2. In Python, for a positive m, `%` always gives a result between 0 and m − 1, even for negative a: `-17 % 5` is 3. (C's `%` can return a negative number, a classic porting bug.)

Rules that make it useful: you can take the remainder at any step. (a + b) mod m = ((a mod m) + (b mod m)) mod m, and the same for multiplication. That is why competitive programming problems say "print the answer modulo 1,000,000,007": numbers stay small at every step.

**GCD** (greatest common divisor) by Euclid's algorithm: gcd(a, b) = gcd(b, a mod b), and gcd(a, 0) = a.

```python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a                      # gcd(252, 105) = 21
```

The **extended** version also finds x and y with a·x + b·y = gcd(a, b). From that you get the **modular inverse**: the number x with (a × x) mod m = 1, which exists only when gcd(a, m) = 1. The inverse of 3 mod 11 is 4, because 3 × 4 = 12 = 11 + 1.

**Fast power** (square and multiply) computes aᵉ mod m in about log₂(e) steps by reading e in binary:

```python
def fast_pow(base, exp, mod):
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:                 # lowest bit is 1: multiply it in
            result = result * base % mod
        base = base * base % mod    # square for the next bit
        exp >>= 1
    return result
```

Python's built-in `pow(a, e, m)` does the same thing.

**Toy RSA** puts it all together. Pick primes p = 61 and q = 53. Then n = 3233 is public, φ = 60 × 52 = 3120 is secret, e = 17 is public, and d = inverse of 17 mod 3120 = 2753 is private. Encrypt 65: 65¹⁷ mod 3233 = 2790. Decrypt: 2790²⁷⁵³ mod 3233 = 65. It works because of a theorem by Euler, and it is secure (with huge primes) because nobody knows a fast way to factor n back into p and q. Real RSA uses primes hundreds of digits long plus padding schemes; never write your own crypto for real use.

Modular arithmetic also powers hash tables (`hash(key) % buckets`), circular buffers (`(i + 1) % size`), checksums and random number generators.

## 8. Graph basics

A **graph** is a set of **vertices** (nodes) and **edges** (links between pairs). It models road maps, computer networks, friendships, web links, course prerequisites and the steps of a build.

| Term | Meaning |
|---|---|
| Undirected / directed | edges go both ways / have an arrow (Instagram "follows") |
| Weighted | each edge has a number: distance, cost, time |
| Degree | number of edges touching a vertex |
| Path | a sequence of vertices joined by edges |
| Cycle | a path that returns to its start |
| Connected | every vertex can reach every other |
| Tree | connected with no cycles; n vertices always have n − 1 edges |
| DAG | directed acyclic graph, like a task schedule |

The puzzle that started it all: the city of Koenigsberg had four land areas joined by seven bridges. Can you walk across each bridge exactly once? Euler proved in 1736 that it is impossible, and his reasoning works for any graph: such a walk exists only if the graph is connected and has 0 or 2 vertices with an odd degree. In Koenigsberg all four were odd.

```python
def euler_walk_possible(g):
    odd = sum(1 for d in degrees(g).values() if d % 2)
    return is_connected(g) and odd in (0, 2)
```

The **handshake lemma**: the degrees add up to exactly twice the number of edges, since every edge has two ends. The code checks it: degrees 5 + 3 + 3 + 3 = 14 = 2 × 7. CS Core 2 shows how to store graphs and CS Core 3 shows how to search them.

## 9. Big-O notation, a first look

When we ask "how fast is this code?", the answer in seconds depends on the laptop. Instead we count **how the number of steps grows** as the input size n grows, and keep only the biggest term.

```python
def quadratic_steps(n):
    steps = 0
    for i in range(n):
        for j in range(n):
            steps += 1
    return steps            # n * n

def halving_steps(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps            # about log2(n)
```

| n | O(log n) | O(n) | O(n²) |
|---|---|---|---|
| 10 | 3 | 10 | 100 |
| 1,000 | 9 | 1,000 | 1,000,000 |
| 10,000 | 13 | 10,000 | 100,000,000 |

We drop constants and smaller terms: 3n² + 5n + 2 is O(n²), because for big n the n² part dominates. Formally, f(n) is O(g(n)) if f(n) ≤ c · g(n) for some constant c once n is large enough. Big-O is an **upper bound**. CS Core 3 adds Omega (lower bound) and Theta (tight bound) and analyses real algorithms.

Notice the link to the rest of this lesson: logarithms come from halving (binary search), 2ⁿ comes from subsets, n! comes from orderings. Counting is complexity.

## 10. How AI is changing it

- **AI can draft proofs, but it can be confidently wrong.** Large language models (Lesson 17) can write a proof that reads well and hides a broken step. Knowing what a valid induction step looks like is how you catch it.
- **Machine-checked proofs.** Proof assistants such as Lean check every step mechanically. In 2024 DeepMind's AlphaProof and AlphaGeometry 2 reached silver-medal standard on International Mathematical Olympiad problems, with AlphaProof's proofs written and checked in Lean. Pairing a model that guesses with a checker that verifies is a pattern you will see more of.
- **The maths of AI is discrete maths plus more.** Tokens are a finite set, attention masks are logic, embeddings live in vector spaces, and counting arguments explain why model search spaces are huge.
- **Your edge:** an AI tool will happily write `if not (a and b)` in a confusing way, or claim an O(n) solution that is secretly O(n²). The ideas in this lesson are how you review its work.

---

## Build along

Everything is in `code/cs-core/C01-math/`. Run each file with `python3 <file>.py`, and run all tests with `python3 test_math.py` or `pytest -q`.

| File | Sections | What it shows |
|---|---|---|
| `sets_logic.py` | 2, 3 | set operations, power set, truth tables, De Morgan, contrapositive vs converse |
| `proofs.py` | 4 | checking the sum formula, finding the n² + n + 41 counterexample, pigeonhole |
| `functions_relations.py` | 5 | injective/surjective checks, relation properties, equivalence classes |
| `counting.py` | 6 | factorial, permutations, combinations, Pascal's triangle, inclusion-exclusion |
| `modular.py` | 7 | GCD, extended GCD, modular inverse, fast power, toy RSA |
| `graphs_basics.py` | 8 | degrees, handshake lemma, Euler's bridges |
| `big_o.py` | 9 | counting steps for O(log n), O(n), O(n²) |
| `test_math.py` | all | 8 test functions with plain asserts |

Mini project: extend `sets_logic.py` into a tiny **truth-table calculator** that reads a formula as text, such as `not (p and q) == (not p or not q)`, finds the variable names, and prints the table. Hint: collect the single-letter names, then call Python's `eval` with a dictionary of values for each row (safe here only because you type the formula yourself).

## Key terms

- **Set / subset / power set / cardinality**: a collection of distinct items / all items inside another set / the set of all subsets / the number of items
- **Proposition / connective / truth table**: a True-or-False statement / AND, OR, NOT, IMPLIES / every input combination listed with its result
- **De Morgan's laws**: negate each part and swap AND with OR
- **Contrapositive / converse**: ¬q → ¬p (same meaning) / q → p (different meaning)
- **Induction**: base case plus inductive step proves a claim for every n
- **Pigeonhole principle**: more items than boxes forces a shared box
- **Injective / surjective / bijective**: one-to-one / onto / both
- **Equivalence relation**: reflexive, symmetric and transitive; splits a set into classes
- **Permutation / combination**: ordered / unordered selection
- **Modular inverse**: x with a·x mod m = 1
- **Degree / Euler walk**: edges at a vertex / a walk using each edge once
- **Big-O**: an upper bound on how steps grow with input size

## Check yourself

1. Use De Morgan's laws to rewrite `not (age >= 18 or has_permission)` without the outer `not`.
2. In an induction proof, what exactly do you assume and what do you have to show in the inductive step?
3. Why can a hash function from all strings into 1,000 buckets never be injective?
4. How many ways can you choose 2 project partners from a class of 30, and why do you divide by 2?

## Try this next

1. Prove by induction that 1 + 3 + 5 + ... + (2n − 1) = n², then run `odd_sum_holds` in `proofs.py` to check it for n up to 1000.
2. Write `is_antisymmetric(rel)` (if a~b and b~a then a = b) and use it to show that `<=` is a **partial order**: reflexive, antisymmetric and transitive.
3. Change `toy_rsa()` to use primes 101 and 113 and a public exponent of your choice. Check that gcd(e, φ) = 1 first, or `mod_inverse` will raise an error.

## Go deeper (MTech / PhD level)

- **Mathematics for Computer Science** by Eric Lehman, F. Thomson Leighton and Albert R. Meyer: the MIT course text; rigorous proofs, induction, graphs, counting and probability, free online.
- **Discrete Mathematics and Its Applications** by Kenneth H. Rosen: the standard undergraduate textbook, with thousands of exercises.
- **Concrete Mathematics** by Ronald Graham, Donald Knuth and Oren Patashnik: sums, recurrences, binomial coefficients and generating functions at the depth needed to analyse algorithms.
- **Introduction to the Theory of Computation** by Michael Sipser: automata, computability and NP-completeness, the formal side of "what can computers do at all".
- **How to Prove It** by Daniel J. Velleman: a whole book on reading and writing proofs, ideal if section 4 felt shaky.

**Back to:** [README](../../reference/contents.md)
