# Code for CS Core 1: Discrete maths and logic

Pure Python 3 (tested with Python 3.13), standard library only. `pytest` is optional.

## Run

```bash
python3 sets_logic.py          # or any file below
python3 test_math.py           # runs every test with plain asserts
pytest -q                      # same tests, if pytest is installed
```

## The files

| File | Lesson section | What you should see |
|---|---|---|
| `sets_logic.py` | 2, 3 | union `{1, 2, 3, 4, 5}`, intersection `{3, 4}`, the 8 subsets of `{a, b, c}`, the truth table of p -> q, then `De Morgan holds: True`, `Contrapositive holds: True`, `Converse equivalent? False` |
| `proofs.py` | 4 | the sum and odd-sum formulas hold for n up to 1000, `n*n + n + 41 first fails at n = 40`, a pigeonhole pair such as `(25, 105)` |
| `functions_relations.py` | 5 | roll numbers -> names is injective, names -> grades is not, `<=` is reflexive and transitive but not symmetric, classes mod 3 |
| `counting.py` | 6 | 10000 PINs, 120 arrangements, 336 podiums and 56 teams (each checked with `itertools`), Pascal's triangle, 47 numbers divisible by 3 or 5 |
| `modular.py` | 7 | `gcd(252, 105) = 21`, inverse of 3 mod 11 is 4, `fast_pow` agreeing with `pow`, toy RSA `65 -> 2790 -> 65` |
| `graphs_basics.py` | 8 | Koenigsberg degrees `A 5, B 3, C 3, D 3`, handshake lemma 14 = 14, no Euler walk; a square has one |
| `big_o.py` | 9 | a table of step counts for log n, n and n² |
| `test_math.py` | all | `all CS Core 1 tests passed` |

## What was tested

All 8 test functions in `test_math.py` pass, both with `python3 test_math.py` and with `pytest -q` (8 passed). They check set operations, truth tables, De Morgan, the counterexample at n = 40, injective/surjective and relation properties, counting formulas against brute force, GCD, modular inverse, `fast_pow` against Python's `pow`, the toy RSA round trip, Euler's bridges and the step counters. Every file was also run on its own and its output checked against the lesson.
