"""CS Core 2, section 11: union-find (disjoint set union)."""


class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))    # everyone starts as their own leader
        self.rank = [0] * n             # rough tree height, for balancing
        self.groups = n

    def find(self, x):
        """Follow parents to the leader, flattening the path on the way."""
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:   # path compression
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False                # already in the same group
        if self.rank[ra] < self.rank[rb]:   # union by rank:
            ra, rb = rb, ra                  # hang the shorter tree
        self.parent[rb] = ra                 # under the taller one
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        self.groups -= 1
        return True

    def connected(self, a, b):
        return self.find(a) == self.find(b)


if __name__ == "__main__":
    uf = UnionFind(6)
    for a, b in [(0, 1), (1, 2), (3, 4)]:
        uf.union(a, b)
    print("0~2:", uf.connected(0, 2), " 0~3:", uf.connected(0, 3), " groups:", uf.groups)
