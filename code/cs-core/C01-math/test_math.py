"""Tests for CS Core 1. Run: python3 test_math.py   or   pytest -q"""
from big_o import halving_steps, linear_steps, quadratic_steps
from counting import count_divisible, factorial, n_combinations, n_permutations, pascal
from functions_relations import (equivalence_classes, is_bijective, is_injective,
                                 is_reflexive, is_surjective, is_symmetric, is_transitive)
from graphs_basics import BRIDGES, build, degrees, euler_walk_possible, is_connected
from modular import extended_gcd, fast_pow, gcd, mod_inverse, toy_rsa
from proofs import euler_polynomial_counterexample, odd_sum_holds, pigeonhole_duplicate, sum_formula_holds
from sets_logic import equivalent, implies, is_tautology, power_set, set_demo, truth_table


def test_sets():
    d = set_demo()
    assert d["union"] == {1, 2, 3, 4, 5}
    assert d["intersection"] == {3, 4}
    assert d["difference"] == {1, 2}
    assert d["symmetric"] == {1, 2, 5}
    assert len(power_set(range(5))) == 32


def test_logic():
    assert [r[-1] for r in truth_table(implies, "pq")] == [True, True, False, True]
    assert is_tautology(lambda p: p or not p, 1)
    assert not is_tautology(lambda p, q: p or q, 2)
    assert equivalent(lambda p, q: not (p or q), lambda p, q: (not p) and (not q), 2)
    assert not equivalent(implies, lambda p, q: implies(q, p), 2)


def test_proofs():
    assert all(sum_formula_holds(n) for n in range(1, 500))
    assert all(odd_sum_holds(n) for n in range(1, 500))
    assert euler_polynomial_counterexample() == 40
    a, b = pigeonhole_duplicate(list(range(0, 110, 10)) , 10)
    assert a % 10 == b % 10


def test_functions_relations():
    assert is_injective({1: "a", 2: "b"})
    assert not is_injective({1: "a", 2: "a"})
    assert is_surjective({1: "a", 2: "b"}, "ab")
    assert is_bijective({1: "b", 2: "a"}, "ab")
    s = range(1, 6)
    eq = {(a, b) for a in s for b in s if a % 2 == b % 2}
    assert is_reflexive(eq, s) and is_symmetric(eq) and is_transitive(eq)
    lt = {(a, b) for a in s for b in s if a < b}
    assert not is_reflexive(lt, s) and not is_symmetric(lt) and is_transitive(lt)
    assert equivalence_classes(range(6), lambda a, b: a % 2 == b % 2) == [[0, 2, 4], [1, 3, 5]]


def test_counting():
    assert factorial(0) == 1 and factorial(5) == 120
    assert n_permutations(8, 3) == 336
    assert n_combinations(8, 3) == 56
    assert pascal(5)[4] == [1, 4, 6, 4, 1]
    assert sum(pascal(11)[10]) == 2 ** 10
    assert count_divisible(100, 3, 5) == 47


def test_modular():
    assert gcd(252, 105) == 21
    g, x, y = extended_gcd(240, 46)
    assert g == 2 and 240 * x + 46 * y == 2
    assert (3 * mod_inverse(3, 11)) % 11 == 1
    for b, e, m in [(3, 200, 1000), (7, 12345, 97), (2, 0, 5)]:
        assert fast_pow(b, e, m) == pow(b, e, m)
    n, e, d, m, c, back = toy_rsa()
    assert d == 2753 and c == 2790 and back == m
    try:
        mod_inverse(4, 8)
        assert False, "should have raised"
    except ValueError:
        pass


def test_graphs():
    g = build(BRIDGES)
    assert degrees(g) == {"A": 5, "B": 3, "C": 3, "D": 3}
    assert sum(degrees(g).values()) == 2 * len(BRIDGES)
    assert is_connected(g)
    assert not euler_walk_possible(g)
    assert euler_walk_possible(build([(1, 2), (2, 3), (3, 4), (4, 1)]))
    assert not is_connected(build([(1, 2), (3, 4)]))


def test_big_o():
    assert linear_steps(1000) == 1000
    assert quadratic_steps(100) == 10000
    assert halving_steps(1024) == 10


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)
    print("all CS Core 1 tests passed")
