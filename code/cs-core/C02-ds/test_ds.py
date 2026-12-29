"""Tests for CS Core 2. Run: python3 test_ds.py   or   pytest -q"""
import random

from bst import BST
from dynamic_array import DynamicArray
from graph import GraphList, GraphMatrix
from hash_table import ChainedHashMap, OpenAddressingHashMap
from heap import MinHeap
from linked_list import LinkedList
from stack_queue import Deque, Queue, Stack, balanced
from trie import Trie
from union_find import UnionFind


def test_dynamic_array():
    a = DynamicArray()
    n = 1000
    for i in range(n):
        a.append(i)
    assert len(a) == n and a[999] == 999
    assert a.copies < 2 * n          # doubling: total copies stay below 2n
    a.insert(0, -1)
    assert a[0] == -1 and a[1] == 0
    assert a.pop() == 999
    try:
        a[5000]
        assert False
    except IndexError:
        pass


def test_linked_list():
    ll = LinkedList()
    for x in [3, 2, 1]:
        ll.push_front(x)
    assert list(ll) == [1, 2, 3]
    assert ll.find(2).value == 2 and ll.find(9) is None
    assert ll.remove(1) and not ll.remove(9)
    ll.reverse()
    assert list(ll) == [3, 2] and ll.size == 2


def test_stack_queue_deque():
    s = Stack()
    s.push(1); s.push(2)
    assert s.pop() == 2 and s.peek() == 1
    assert balanced("{[()()]}") and not balanced("(]") and not balanced("((")
    q = Queue(capacity=2)
    out = []
    for i in range(10):
        q.enqueue(i)
        if i % 3 == 0:
            out.append(q.dequeue())
    while len(q):
        out.append(q.dequeue())
    assert out == list(range(10))
    d = Deque()
    d.push_back(2); d.push_back(3); d.push_front(1)
    assert [d.pop_front(), d.pop_back(), d.pop_front()] == [1, 3, 2] and d.size == 0


def check_map(cls):
    m, ref = cls(), {}
    rng = random.Random(42)
    for _ in range(5000):
        k = rng.randrange(300)
        op = rng.random()
        if op < 0.6:
            m.put(k, k * 2); ref[k] = k * 2
        elif op < 0.8:
            assert m.remove(k) == (k in ref); ref.pop(k, None)
        else:
            assert m.get(k) == ref.get(k)
    assert len(m) == len(ref)
    for k in range(300):
        assert m.get(k) == ref.get(k)


def test_hash_maps():
    check_map(ChainedHashMap)
    check_map(OpenAddressingHashMap)


def test_bst():
    t, keys = BST(), random.Random(1).sample(range(1000), 200)
    for k in keys:
        t.insert(k)
    assert t.inorder() == sorted(keys)
    for k in keys[:100]:
        t.delete(k)
    assert t.inorder() == sorted(keys[100:])
    assert t.contains(keys[150]) and not t.contains(keys[0])
    s = BST()
    for k in range(1, 11):
        s.insert(k)
    assert s.height() == 10


def test_heap():
    h, data = MinHeap(), random.Random(7).sample(range(10000), 500)
    for x in data:
        h.push(x)
    assert [h.pop() for _ in range(500)] == sorted(data)


def test_trie():
    t = Trie()
    for w in ["car", "card", "care", "cart", "cat", "dog"]:
        t.insert(w)
    assert t.starts_with("car") == ["car", "card", "care", "cart"]
    assert t.contains("cat") and not t.contains("ca")
    assert t.starts_with("z") == []


def test_graphs():
    gl, gm = GraphList(4), GraphMatrix(4)
    for u, v in [(0, 1), (1, 2)]:
        gl.add_edge(u, v); gm.add_edge(u, v)
    for u in range(4):
        assert sorted(gl.neighbours(u)) == gm.neighbours(u)
        for v in range(4):
            assert gl.has_edge(u, v) == gm.has_edge(u, v)
    d = GraphList(3, directed=True)
    d.add_edge(0, 1)
    assert d.has_edge(0, 1) and not d.has_edge(1, 0)


def test_union_find():
    uf = UnionFind(10)
    assert uf.union(0, 1) and uf.union(1, 2) and not uf.union(0, 2)
    uf.union(5, 6)
    assert uf.connected(0, 2) and not uf.connected(2, 5) and uf.groups == 7


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print("ok", name)
    print("all CS Core 2 tests passed")
