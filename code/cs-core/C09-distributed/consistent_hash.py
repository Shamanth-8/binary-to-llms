"""Consistent hashing with virtual nodes, compared with plain hash(key) % N.

Run:  python3 consistent_hash.py
"""
import bisect
import hashlib


def h(s: str) -> int:
    """A stable 64-bit hash (Python's built-in hash() changes between runs)."""
    return int.from_bytes(hashlib.md5(s.encode()).digest()[:8], "big")


class Ring:
    def __init__(self, nodes=(), vnodes=100):
        self.vnodes = vnodes
        self.points = []          # sorted hash positions on the ring
        self.owner = {}           # position -> node name
        for n in nodes:
            self.add(n)

    def add(self, node):
        for i in range(self.vnodes):
            p = h(f"{node}#{i}")
            bisect.insort(self.points, p)
            self.owner[p] = node

    def remove(self, node):
        for i in range(self.vnodes):
            p = h(f"{node}#{i}")
            self.points.remove(p)
            del self.owner[p]

    def lookup(self, key):
        """Walk clockwise from the key's position to the first node point."""
        if not self.points:
            raise LookupError("empty ring")
        i = bisect.bisect_right(self.points, h(key)) % len(self.points)
        return self.owner[self.points[i]]

    def lookup_n(self, key, n):
        """The first n DISTINCT nodes clockwise: where to put n replicas."""
        out, i = [], bisect.bisect_right(self.points, h(key))
        while len(out) < min(n, len(set(self.owner.values()))):
            node = self.owner[self.points[i % len(self.points)]]
            if node not in out:
                out.append(node)
            i += 1
        return out


def moved_fraction(before, after):
    return sum(before[k] != after[k] for k in before) / len(before)


if __name__ == "__main__":
    keys = [f"user:{i}" for i in range(100_000)]
    nodes = ["A", "B", "C", "D"]

    mod_before = {k: nodes[h(k) % 4] for k in keys}
    mod_after = {k: (nodes + ["E"])[h(k) % 5] for k in keys}
    print(f"hash % N, 4 -> 5 servers: {moved_fraction(mod_before, mod_after):.1%} of keys move")

    ring = Ring(nodes)
    before = {k: ring.lookup(k) for k in keys}
    ring.add("E")
    after = {k: ring.lookup(k) for k in keys}
    print(f"consistent hashing, 4 -> 5: {moved_fraction(before, after):.1%} of keys move")

    from collections import Counter
    print("load per node:", dict(sorted(Counter(after.values()).items())))
    print("3 replicas for user:42 ->", ring.lookup_n("user:42", 3))
