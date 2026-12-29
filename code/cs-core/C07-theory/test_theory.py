"""Tests for CS Core 7 code. Run:  python3 -m unittest -v test_theory.py"""
import itertools
import re
import unittest

from automata import div3, ends01, nfa_to_dfa
from regex_engine import fullmatch
from pda import anbn, balanced, even_palindrome
from turing import run_tm, INCREMENT, ABC, FOREVER
from halting import check, always_yes, always_no, try_it_for_a_while
from np_demo import (subset_sum_brute, subset_sum_verify, sat_brute, sat_verify,
                     max_independent_set_via_vertex_cover, is_independent_set)


def all_strings(alphabet, max_len):
    for n in range(max_len + 1):
        for t in itertools.product(alphabet, repeat=n):
            yield "".join(t)


class TestAutomata(unittest.TestCase):
    def test_div3_matches_arithmetic(self):
        for w in all_strings("01", 10):
            if w:
                self.assertEqual(div3.accepts(w), int(w, 2) % 3 == 0, w)

    def test_nfa_and_its_dfa_agree(self):
        d = nfa_to_dfa(ends01)
        for w in all_strings("01", 10):
            self.assertEqual(ends01.accepts(w), w.endswith("01"), w)
            self.assertEqual(d.accepts(w), w.endswith("01"), w)


class TestRegex(unittest.TestCase):
    PATTERNS = ["(a|b)*abb", "a*b*", "(ab|ba)+", "a?b?a?", "(a|b)*a(a|b)(a|b)", "((a|b)(a|b))*"]

    def test_against_python_re(self):
        for p in self.PATTERNS:
            for w in all_strings("ab", 8):
                self.assertEqual(fullmatch(p, w), re.fullmatch(p, w) is not None, (p, w))

    def test_multiples_of_three(self):
        p = "(0|1(01*0)*1)*"
        for n in range(200):
            self.assertEqual(fullmatch(p, format(n, "b")), n % 3 == 0)

    def test_bad_pattern(self):
        with self.assertRaises(ValueError):
            fullmatch("(ab", "ab")


class TestPDA(unittest.TestCase):
    def test_anbn(self):
        for w in all_strings("ab", 10):
            n = len(w) // 2
            self.assertEqual(anbn(w), w == "a" * n + "b" * n and len(w) % 2 == 0, w)

    def test_balanced(self):
        def ref(w):
            st = []
            for c in w:
                if c in "([":
                    st.append(c)
                elif not st or st.pop() != {")": "(", "]": "["}[c]:
                    return False
            return not st
        for w in all_strings("()[]", 6):
            self.assertEqual(balanced(w), ref(w), w)

    def test_even_palindrome(self):
        for w in all_strings("ab", 8):
            self.assertEqual(even_palindrome(w), w == w[::-1] and len(w) % 2 == 0, w)


class TestTuring(unittest.TestCase):
    def test_increment(self):
        for n in range(300):
            state, out, _ = run_tm(INCREMENT, format(n, "b"))
            self.assertEqual(state, "halt")
            self.assertEqual(int(out, 2), n + 1)

    def test_abc(self):
        for w in all_strings("abc", 7):
            n = len(w) // 3
            want = n >= 1 and w == "a" * n + "b" * n + "c" * n
            self.assertEqual(run_tm(ABC, w)[0] == "accept", want, w)

    def test_forever_hits_budget(self):
        self.assertTrue(run_tm(FOREVER, "", max_steps=500)[0].startswith("no answer"))


class TestHalting(unittest.TestCase):
    def test_every_candidate_fails(self):
        self.assertIn("WRONG", check(always_yes))
        self.assertIn("WRONG", check(always_no))
        self.assertIn("never answers", check(try_it_for_a_while))


class TestNP(unittest.TestCase):
    def test_subset_sum(self):
        nums = [3, 34, 4, 12, 5, 2]
        cert = subset_sum_brute(nums, 9)
        self.assertTrue(subset_sum_verify(nums, 9, cert))
        self.assertIsNone(subset_sum_brute(nums, 100))
        self.assertFalse(subset_sum_verify(nums, 9, [0, 0, 0]))

    def test_sat(self):
        clauses = [[1, -2], [2, 3], [-1, -3]]
        self.assertTrue(sat_verify(clauses, sat_brute(clauses, 3)))
        self.assertIsNone(sat_brute([[1], [-1]], 1))   # x1 and not x1

    def test_reduction(self):
        edges = [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2)]
        S = max_independent_set_via_vertex_cover(4, edges)
        self.assertTrue(is_independent_set(edges, S))
        self.assertEqual(len(S), 2)


if __name__ == "__main__":
    unittest.main()
