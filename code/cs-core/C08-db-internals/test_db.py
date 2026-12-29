"""Tests for CS Core 8 code. Run:  python3 -m unittest -v test_db.py"""
import os
import random
import tempfile
import unittest

from btree import BTree
from explain_demo import build, plan
from kvstore import KVStore
from lsm import LSM
from mvcc import MVCCStore, Conflict


class TestKV(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.path = os.path.join(self.dir.name, "kv.log")

    def tearDown(self):
        self.dir.cleanup()

    def test_matches_a_dict_and_survives_restart(self):
        random.seed(3)
        db, ref = KVStore(self.path), {}
        for _ in range(2000):
            k = f"k{random.randint(0, 50)}"
            if random.random() < 0.2:
                db.delete(k); ref.pop(k, None)
            else:
                v = "v" * random.randint(0, 20) + str(random.random())
                db.put(k, v); ref[k] = v
        for k in ref:
            self.assertEqual(db.get(k), ref[k])
        before = db.size_on_disk()
        db.compact()
        self.assertLess(db.size_on_disk(), before)
        db.close()
        db2 = KVStore(self.path)
        self.assertEqual({k: db2.get(k) for k in db2.index}, ref)
        db2.close()

    def test_torn_write_is_ignored(self):
        db = KVStore(self.path)
        db.put("a", "1"); db.put("b", "2")
        db.close()
        good = os.path.getsize(self.path)
        with open(self.path, "ab") as f:
            f.write(b"\x00\x01garbage-half-record")      # simulate a crash mid-write
        db2 = KVStore(self.path)
        self.assertEqual((db2.get("a"), db2.get("b")), ("1", "2"))
        self.assertEqual(os.path.getsize(self.path), good)
        db2.put("c", "3")
        db2.close()
        self.assertEqual(KVStore(self.path).get("c"), "3")


class TestBTree(unittest.TestCase):
    def test_random_inserts(self):
        for t in (2, 3, 8):
            random.seed(t)
            tree, ref = BTree(t), {}
            for _ in range(3000):
                k = random.randint(0, 5000)
                tree.insert(k, k * 2); ref[k] = k * 2
            tree.check()
            for k in range(0, 5001, 7):
                self.assertEqual(tree.search(k), ref.get(k))
            want = sorted((k, v) for k, v in ref.items() if 1000 <= k <= 2500)
            self.assertEqual(tree.range(1000, 2500), want)
            self.assertEqual(tree.range(-10, 10**9), sorted(ref.items()))

    def test_height_is_logarithmic(self):
        tree = BTree(50)
        for k in range(100_000):
            tree.insert(k, None)                   # sorted inserts, the worst case for a plain BST
        tree.check()
        self.assertLessEqual(tree.height(), 4)


class TestLSM(unittest.TestCase):
    def test_matches_a_dict(self):
        random.seed(5)
        db, ref = LSM(memtable_limit=8), {}
        for step in range(3000):
            k = random.randint(0, 100)
            if random.random() < 0.25:
                db.delete(k); ref.pop(k, None)
            else:
                db.put(k, step); ref[k] = step
            if step % 500 == 0:
                db.compact()
        for k in range(101):
            self.assertEqual(db.get(k), ref.get(k))
        db.flush(); db.compact()
        self.assertLessEqual(len(db.runs), 1)
        for k in range(101):
            self.assertEqual(db.get(k), ref.get(k))


class TestMVCC(unittest.TestCase):
    def test_snapshot_and_conflict(self):
        db = MVCCStore()
        t = db.begin(); t.write("x", 1); t.commit()
        r = db.begin()
        w = db.begin(); w.write("x", 2); w.commit()
        self.assertEqual(r.read("x"), 1)
        self.assertEqual(db.begin().read("x"), 2)
        a, b = db.begin(), db.begin()
        a.write("x", 10); b.write("x", 20)
        a.commit()
        with self.assertRaises(Conflict):
            b.commit()
        self.assertEqual(db.begin().read("x"), 10)

    def test_different_keys_do_not_conflict(self):
        db = MVCCStore()
        a, b = db.begin(), db.begin()
        a.write("x", 1); b.write("y", 2)
        a.commit(); b.commit()
        c = db.begin()
        self.assertEqual((c.read("x"), c.read("y")), (1, 2))


class TestExplain(unittest.TestCase):
    def test_index_changes_plan(self):
        con = build(n=5000)
        q = "SELECT * FROM orders WHERE customer_id = ?"
        self.assertTrue(any("SCAN" in p for p in plan(con, q, (1,))))
        con.execute("CREATE INDEX i ON orders(customer_id)")
        self.assertTrue(any("USING INDEX" in p for p in plan(con, q, (1,))))


if __name__ == "__main__":
    unittest.main()
