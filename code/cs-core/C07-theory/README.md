# CS Core 7 code: theory of computation

Code for [CS Core 7: Theory of computation](../../../content/books/cs-core/C07-theory-of-computation.md).
Python 3.10 or newer, standard library only. Run every command from this folder.

| File | What it does | Run |
|---|---|---|
| `automata.py` | DFA and NFA classes, epsilon-closure, subset construction (NFA to DFA). Examples: binary numbers divisible by 3, strings ending in 01 | `python3 automata.py` |
| `regex_engine.py` | Tiny regex engine: recursive descent parser, Thompson's construction, NFA simulation. Supports literals, concatenation, `\|`, `*`, `+`, `?`, parentheses | `python3 regex_engine.py` |
| `pda.py` | Non-deterministic pushdown automaton simulator: a^n b^n, balanced brackets, even-length palindromes | `python3 pda.py` |
| `turing.py` | Turing machine simulator with a step budget: binary increment (with a step-by-step trace), a^n b^n c^n, a machine that never halts | `python3 turing.py` |
| `halting.py` | The halting-problem "troublemaker", built against three candidate deciders, all of which fail | `python3 halting.py` |
| `np_demo.py` | Subset sum brute force (with timings) vs linear-time verification, SAT brute force and verification, maximum independent set via minimum vertex cover | `python3 np_demo.py` |
| `test_theory.py` | All tests | `python3 -m unittest -v test_theory.py` |

## What was tested

15 unit tests, all passing (Python 3.13 on Linux):

- The divisible-by-3 DFA agrees with `int(w, 2) % 3` on every binary string up to length 10.
- The ends-in-01 NFA and the DFA made from it by the subset construction both agree with `str.endswith("01")` on every binary string up to length 10.
- The regex engine agrees with Python's `re.fullmatch` on six patterns over every a/b string up to length 8; the multiples-of-3 regex is checked on 0 to 199; a malformed pattern raises `ValueError`.
- The PDAs agree with reference Python checks on every string up to length 10 (a^n b^n), 6 (brackets) and 8 (palindromes).
- The increment machine adds 1 correctly for 0 to 299; the a^n b^n c^n machine is checked on every a/b/c string up to length 7; the never-halting machine hits its step budget.
- Every candidate halting decider is shown wrong or non-answering.
- Subset sum, SAT and the independent set reduction give verified answers, and unsatisfiable cases return `None`.

Timings printed by `np_demo.py` depend on your machine.
