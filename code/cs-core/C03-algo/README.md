# Code for CS Core 3: Algorithms and complexity

Python 3 (tested with Python 3.13), standard library only; `pytest` is optional.

## Run

```bash
python3 sorting.py             # or any file below
python3 test_algo.py           # every test, plain asserts
pytest -q                      # same tests with pytest
```

## The files

| File | Lesson section | What you should see |
|---|---|---|
| `recursion.py` | 3 | `10! = 3628800`, the 7 Hanoi moves for 3 discs, `RecursionError` for very deep recursion |
| `sorting.py` | 4 | six sorts giving `[1, 2, 5, 5, 6, 9]`, then a timing table for 3000 numbers (times vary by machine; bubble and insertion are hundreds of times slower than merge, quick and heap) |
| `searching.py` | 5, 6 | index 5 for 23, -1 for 7, lower bound 5, speed 4, pair `(5, 23)`, window sum 20, longest unique substring 3 |
| `graph_algos.py` | 7 | BFS distances, DFS order `[0, 1, 3, 2, 4]`, Dijkstra Home -> Office 6, a valid course order, MST weight 6 from both Kruskal and Prim |
| `greedy.py` | 8 | 4 meetings, Rs 289 as 200 + 50 + 20 + 10 + 5 + 2 + 2, and greedy failing on 6 with coins {1, 3, 4} |
| `dp.py` | 9 | time for naive `fib(30)`, `fib(90) = 2880067194370816120`, 2 coins, knapsack `(9, [1, 2])`, LCS `(4, 'BCBA')`, edit distance 3 |
| `backtracking.py` | 10 | 8 subsets, 6 permutations, 92 solutions for 8 queens |
| `amortized.py` | 11 | about 2 to 3 units per append for doubling versus hundreds to tens of thousands for grow-by-one |
| `test_algo.py` | all | `all CS Core 3 tests passed` |

## What was tested

All 8 test functions in `test_algo.py` pass with `python3 test_algo.py` and with `pytest -q` (8 passed). Highlights: every sort checked against `sorted` on 36 inputs (empty, one item, duplicates, sorted, reversed and 30 random lists); binary search and `lower_bound` checked against membership and `bisect_left` on 300 targets; sliding window checked against brute force on 50 random arrays; Dijkstra, BFS, DFS and topological sort (including cycle detection) on fixed graphs; Kruskal and Prim agreeing on 20 random graphs; knapsack checked against brute force on 30 random cases; LCS, edit distance, N-queens counts for n = 1 to 8; amortized append cost under 3n.

Timings in `sorting.py` and `dp.py` are printed for interest and are not asserted, because they depend on the machine.
