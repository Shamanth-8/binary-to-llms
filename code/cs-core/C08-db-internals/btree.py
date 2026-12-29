"""A mini B-tree (insert, search, range scan), in the style of the classic textbook version.

Every node holds between t-1 and 2t-1 keys (the root may hold fewer).
A node with k keys has k+1 children. All leaves are at the same depth.

Run:  python3 btree.py
"""
import bisect


class Node:
    def __init__(self, leaf=True):
        self.leaf = leaf
        self.keys = []
        self.values = []
        self.children = []


class BTree:
    def __init__(self, t=3):
        if t < 2:
            raise ValueError("minimum degree t must be at least 2")
        self.t = t
        self.root = Node()
        self.node_reads = 0            # counts nodes touched, like disk page reads

    # ---- search --------------------------------------------------------
    def search(self, key):
        node = self.root
        while True:
            self.node_reads += 1
            i = bisect.bisect_left(node.keys, key)
            if i < len(node.keys) and node.keys[i] == key:
                return node.values[i]
            if node.leaf:
                return None
            node = node.children[i]

    # ---- insert --------------------------------------------------------
    def insert(self, key, value):
        root = self.root
        if len(root.keys) == 2 * self.t - 1:   # full root: split it, tree grows taller
            new_root = Node(leaf=False)
            new_root.children.append(root)
            self._split_child(new_root, 0)
            self.root = new_root
        self._insert_nonfull(self.root, key, value)

    def _split_child(self, parent, i):
        t = self.t
        full = parent.children[i]
        right = Node(leaf=full.leaf)
        mid_key, mid_val = full.keys[t - 1], full.values[t - 1]
        right.keys, full.keys = full.keys[t:], full.keys[:t - 1]
        right.values, full.values = full.values[t:], full.values[:t - 1]
        if not full.leaf:
            right.children, full.children = full.children[t:], full.children[:t]
        parent.keys.insert(i, mid_key)
        parent.values.insert(i, mid_val)
        parent.children.insert(i + 1, right)

    def _insert_nonfull(self, node, key, value):
        while True:
            i = bisect.bisect_left(node.keys, key)
            if i < len(node.keys) and node.keys[i] == key:
                node.values[i] = value         # key exists: overwrite
                return
            if node.leaf:
                node.keys.insert(i, key)
                node.values.insert(i, value)
                return
            if len(node.children[i].keys) == 2 * self.t - 1:
                self._split_child(node, i)
                if key == node.keys[i]:
                    node.values[i] = value
                    return
                if key > node.keys[i]:
                    i += 1
            node = node.children[i]

    # ---- range scan: in-order walk between lo and hi -------------------
    def range(self, lo, hi):
        out = []

        def walk(node):
            for i, k in enumerate(node.keys):
                if not node.leaf and k > lo:
                    walk(node.children[i])
                if lo <= k <= hi:
                    out.append((k, node.values[i]))
                if k > hi:
                    return
            if not node.leaf:
                walk(node.children[-1])
        walk(self.root)
        return out

    def height(self):
        h, node = 1, self.root
        while not node.leaf:
            node, h = node.children[0], h + 1
        return h

    def check(self):
        """Verify the B-tree rules hold. Raises AssertionError if not."""
        leaf_depths = set()

        def visit(node, depth, lo, hi):
            assert node.keys == sorted(node.keys)
            if node is not self.root:
                assert self.t - 1 <= len(node.keys) <= 2 * self.t - 1
            for k in node.keys:
                assert (lo is None or k > lo) and (hi is None or k < hi)
            if node.leaf:
                leaf_depths.add(depth)
            else:
                assert len(node.children) == len(node.keys) + 1
                bounds = [lo] + node.keys + [hi]
                for i, c in enumerate(node.children):
                    visit(c, depth + 1, bounds[i], bounds[i + 1])
        visit(self.root, 0, None, None)
        assert len(leaf_depths) == 1, "all leaves must be at the same depth"


if __name__ == "__main__":
    import random
    random.seed(7)
    tree = BTree(t=50)                         # up to 99 keys per node, like a page
    keys = random.sample(range(10_000_000), 100_000)
    for k in keys:
        tree.insert(k, f"row-{k}")
    tree.check()
    print("keys:", len(keys), "| height:", tree.height())
    tree.node_reads = 0
    tree.search(keys[123])
    print("nodes read to find one key:", tree.node_reads)
    print("range 1000..60000:", tree.range(1000, 60000)[:3], "...")
