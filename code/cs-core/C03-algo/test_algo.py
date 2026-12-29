"""Tests for CS Core 3. Run: python3 test_algo.py   or   pytest -q"""
import bisect
import itertools
import random

from amortized import append_costs, append_costs_plus_one
from backtracking import n_queens, permutations, subsets
from dp import edit_distance, fib_memo, fib_naive, fib_table, knapsack, lcs, min_coins
from graph_algos import bfs, dfs, dijkstra, kruskal, prim, topo_sort
from greedy import greedy_coins, max_meetings
from recursion import depth_limit_demo, factorial, hanoi
from searching import (binary_search, longest_unique_substring, lower_bound,
                       max_sum_window, min_speed_to_finish, pair_with_sum)
from sorting import ALL, counting_sort

rng = random.Random(2026)


def test_recursion():
    assert factorial(10) == 3628800
    assert len(hanoi(10)) == 2 ** 10 - 1
    assert depth_limit_demo() == "RecursionError"


def test_sorting():
    cases = [[], [1], [2, 1], [3, 3, 3], list(range(50)), list(range(50, 0, -1))]
    cases += [[rng.randrange(-100, 100) for _ in range(rng.randrange(200))] for _ in range(30)]
    for data in cases:
        for f in ALL:
            assert f(data) == sorted(data), f.__name__
    small = [rng.randrange(20) for _ in range(500)]
    assert counting_sort(small, 19) == sorted(small)


def test_searching():
    a = sorted(rng.sample(range(10000), 1000))
    for t in rng.sample(range(10000), 300):
        i = binary_search(a, t)
        assert (i == -1) == (t not in a) and (i == -1 or a[i] == t)
        assert lower_bound(a, t) == bisect.bisect_left(a, t)
    assert min_speed_to_finish([3, 6, 7, 11], 8) == 4
    assert min_speed_to_finish([30, 11, 23, 4, 20], 5) == 30
    assert pair_with_sum([1, 2, 4, 7, 11, 15], 15) == (4, 11)
    assert pair_with_sum([1, 2, 3], 100) is None
    for _ in range(50):
        arr = [rng.randrange(-50, 50) for _ in range(30)]
        k = rng.randrange(1, 30)
        assert max_sum_window(arr, k) == max(sum(arr[i:i + k]) for i in range(len(arr) - k + 1))
    assert longest_unique_substring("abcabcbb") == 3
    assert longest_unique_substring("pwwkew") == 3
    assert longest_unique_substring("") == 0


def test_graphs():
    adj = {0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2, 4], 4: [3]}
    assert bfs(adj, 0) == {0: 0, 1: 1, 2: 1, 3: 2, 4: 3}
    assert dfs(adj, 0) == [0, 1, 3, 2, 4]
    roads = {"Home": [("Metro", 4), ("Bus", 1)], "Bus": [("Metro", 2), ("Office", 7)],
             "Metro": [("Office", 3)], "Office": []}
    assert dijkstra(roads, "Home") == {"Home": 0, "Metro": 3, "Bus": 1, "Office": 6}
    order = topo_sort(5, [(0, 1), (1, 2), (0, 2), (2, 4), (3, 4)])
    pos = {v: i for i, v in enumerate(order)}
    assert all(pos[u] < pos[v] for u, v in [(0, 1), (1, 2), (0, 2), (2, 4), (3, 4)])
    assert topo_sort(3, [(0, 1), (1, 2), (2, 0)]) is None
    e = [(1, 0, 1), (4, 0, 2), (3, 1, 2), (2, 1, 3), (5, 2, 3)]
    assert kruskal(4, e)[0] == 6 and prim(4, e) == 6
    for _ in range(20):                       # random graphs: both MSTs agree
        n = 8
        edges = [(rng.randrange(1, 20), u, v) for u in range(n) for v in range(u + 1, n)
                 if rng.random() < 0.6 or v == u + 1]
        assert kruskal(n, edges)[0] == prim(n, edges)


def test_greedy():
    m = max_meetings([(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9),
                      (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)])
    assert m == [(1, 4), (5, 7), (8, 11), (12, 16)]
    assert sum(greedy_coins(289, [1, 2, 5, 10, 20, 50, 100, 200, 500])) == 289
    assert greedy_coins(6, [1, 3, 4]) == [4, 1, 1]


def test_dp():
    assert [fib_naive(n) for n in range(15)] == [fib_table(n) for n in range(15)]
    assert fib_memo(90) == fib_table(90) == 2880067194370816120
    assert min_coins(6, [1, 3, 4]) == 2 and min_coins(7, [2, 4]) == -1
    assert knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7) == (9, [1, 2])
    for _ in range(30):                       # compare with brute force
        n = rng.randrange(1, 9)
        w = [rng.randrange(1, 10) for _ in range(n)]
        v = [rng.randrange(1, 20) for _ in range(n)]
        cap = rng.randrange(0, 25)
        brute = max(sum(v[i] for i in s) for r in range(n + 1)
                    for s in itertools.combinations(range(n), r) if sum(w[i] for i in s) <= cap)
        assert knapsack(w, v, cap)[0] == brute
    length, seq = lcs("ABCBDAB", "BDCABA")
    assert length == 4 and len(seq) == 4
    assert edit_distance("kitten", "sitting") == 3
    assert edit_distance("", "abc") == 3 and edit_distance("same", "same") == 0


def test_backtracking():
    assert len(subsets([1, 2, 3, 4])) == 16
    assert sorted(map(tuple, permutations([1, 2, 3]))) == sorted(itertools.permutations([1, 2, 3]))
    assert [n_queens(n) for n in range(1, 9)] == [1, 0, 0, 2, 10, 4, 40, 92]


def test_amortized():
    n = 100_000
    assert append_costs(n) < 3 * n            # O(1) amortized per append
    assert append_costs_plus_one(n) == n * (n + 1) // 2


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)
    print("all CS Core 3 tests passed")
