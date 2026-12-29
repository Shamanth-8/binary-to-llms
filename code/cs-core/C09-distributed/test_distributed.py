"""Tests for CS Core 9 code. Run:  python3 -m unittest -v test_distributed.py"""
import random
import unittest
from collections import Counter

from consistent_hash import Ring, moved_fraction
from clocks import LamportProcess, VectorProcess, compare
from raft_election import Cluster
from idempotency import simulate
from mapreduce import word_count, map_fn


class TestRing(unittest.TestCase):
    def test_few_keys_move_and_only_to_new_node(self):
        keys = [f"k{i}" for i in range(20_000)]
        ring = Ring(["A", "B", "C", "D"])
        before = {k: ring.lookup(k) for k in keys}
        ring.add("E")
        after = {k: ring.lookup(k) for k in keys}
        self.assertLess(moved_fraction(before, after), 0.30)     # ideal is 1/5 = 20%
        for k in keys:
            if before[k] != after[k]:
                self.assertEqual(after[k], "E")                  # keys only move TO the new node
        ring.remove("E")
        self.assertEqual({k: ring.lookup(k) for k in keys}, before)

    def test_replicas_distinct(self):
        ring = Ring(["A", "B", "C"])
        for i in range(500):
            reps = ring.lookup_n(f"x{i}", 3)
            self.assertEqual(len(set(reps)), 3)
            self.assertEqual(reps[0], ring.lookup(f"x{i}"))


class TestClocks(unittest.TestCase):
    def test_lamport_respects_causality(self):
        p, q = LamportProcess("P"), LamportProcess("Q")
        for _ in range(5):
            q.local("noise")
        m = p.send("hello")
        q.receive(m)
        self.assertGreater(q.clock, m[0])

    def test_vector_compare(self):
        P, Q = VectorProcess(0, 2), VectorProcess(1, 2)
        a = P.send()
        b = Q.tick()
        c = Q.receive(a)
        self.assertEqual(compare(a, c), "before")
        self.assertEqual(compare(c, a), "after")
        self.assertEqual(compare(a, b), "concurrent")


class TestRaft(unittest.TestCase):
    def test_election_safety_many_seeds(self):
        for seed in range(60):
            for loss in (0.0, 0.1, 0.3):
                c = Cluster(n=5, seed=seed, loss=loss)
                c.run_until(1500)
                lead = c.leader()
                if lead is not None:
                    c.crash(lead)
                c.run_until(4000)
                for term, leaders in c.leaders.items():
                    self.assertEqual(len(leaders), 1, (seed, loss, term, leaders))

    def test_new_leader_after_crash(self):
        for seed in range(30):
            c = Cluster(n=5, seed=seed)
            c.run_until(1000)
            first = c.leader()
            self.assertIsNotNone(first)
            c.crash(first)
            c.run_until(3000)
            second = c.leader()
            self.assertIsNotNone(second)
            self.assertNotEqual(first, second)

    def test_no_leader_without_majority(self):
        c = Cluster(n=5, seed=2)
        c.run_until(1000)
        terms_before = set(c.leaders)
        survivors = 0
        for nid in list(c.nodes):
            if survivors < 2 and nid != c.leader():
                survivors += 1
                continue
            c.crash(nid)                                  # leave only 2 of 5 alive
        c.run_until(5000)
        self.assertEqual(set(c.leaders), terms_before)    # nobody new can win
        self.assertIsNone(c.leader())


class TestIdempotency(unittest.TestCase):
    def test_keys_prevent_double_charge(self):
        self.assertEqual(simulate(True), 100_000)
        self.assertGreater(simulate(False), 100_000)


class TestMapReduce(unittest.TestCase):
    def test_word_count(self):
        random.seed(0)
        words = ["alpha", "beta", "gamma", "delta"]
        lines = [" ".join(random.choice(words) for _ in range(20)) for _ in range(50)]
        want = Counter(w for line in lines for w in line.split())
        self.assertEqual(word_count(lines, workers=2), dict(want))
        self.assertEqual(map_fn("Hi, hi!"), [("hi", 1), ("hi", 1)])


if __name__ == "__main__":
    unittest.main()
