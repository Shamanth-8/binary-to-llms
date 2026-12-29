"""P vs NP in practice: finding is slow, checking is fast; and a reduction.

Run:  python3 np_demo.py
"""
import itertools
import random
import time


# Subset sum: is there a subset of nums adding exactly to target?
def subset_sum_brute(nums, target):
    """Try all 2^n subsets. Exponential time."""
    for r in range(len(nums) + 1):
        for combo in itertools.combinations(range(len(nums)), r):
            if sum(nums[i] for i in combo) == target:
                return list(combo)
    return None


def subset_sum_verify(nums, target, certificate):
    """Check a proposed answer (a list of indexes). Linear time."""
    return (len(set(certificate)) == len(certificate)
            and all(0 <= i < len(nums) for i in certificate)
            and sum(nums[i] for i in certificate) == target)


# SAT: a formula in CNF is a list of clauses; each clause a list of ints.
# 3 means x3, -3 means NOT x3. Example: (x1 or not x2) and (x2 or x3)
def sat_brute(clauses, n_vars):
    for bits in itertools.product([False, True], repeat=n_vars):
        if sat_verify(clauses, bits):
            return bits
    return None


def sat_verify(clauses, bits):
    return all(any(bits[abs(l) - 1] == (l > 0) for l in clause) for clause in clauses)


# A reduction: Independent Set <-> Vertex Cover.
# S is an independent set (no edge inside S) exactly when V - S is a vertex cover
# (every edge touches V - S). So a graph has an independent set of size k
# iff it has a vertex cover of size n - k. One problem's answer gives the other's.
def is_independent_set(edges, S):
    return all(not (u in S and v in S) for u, v in edges)


def is_vertex_cover(edges, C):
    return all(u in C or v in C for u, v in edges)


def max_independent_set_via_vertex_cover(n, edges):
    best = None
    for size in range(n + 1):           # smallest vertex cover first
        for C in itertools.combinations(range(n), size):
            if is_vertex_cover(edges, set(C)):
                best = set(range(n)) - set(C)
                return best
    return best


if __name__ == "__main__":
    random.seed(1)
    for n in [10, 14, 18, 20]:
        nums = [random.randint(1, 10**6) for _ in range(n)]
        target = -1                         # impossible, forces the full search
        t0 = time.perf_counter(); subset_sum_brute(nums, target); t1 = time.perf_counter()
        print(f"n={n:2}: brute force over 2^{n} = {2**n:>9,} subsets took {t1 - t0:7.3f} s")
    nums = [3, 34, 4, 12, 5, 2]
    cert = subset_sum_brute(nums, 9)
    print("certificate for target 9:", cert, "verified:", subset_sum_verify(nums, 9, cert))
    clauses = [[1, -2], [2, 3], [-1, -3]]
    sol = sat_brute(clauses, 3)
    print("SAT solution:", sol, "verified:", sat_verify(clauses, sol))
    edges = [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2)]
    S = max_independent_set_via_vertex_cover(4, edges)
    print("max independent set via vertex cover:", S, is_independent_set(edges, S))
