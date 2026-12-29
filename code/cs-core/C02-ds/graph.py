"""CS Core 2, section 10: two ways to store a graph."""


class GraphList:
    """Adjacency list: each vertex keeps a list of neighbours.
    Memory O(V + E). Best for sparse graphs (most real ones)."""
    def __init__(self, n, directed=False):
        self.n, self.directed = n, directed
        self.adj = [[] for _ in range(n)]

    def add_edge(self, u, v):
        self.adj[u].append(v)
        if not self.directed:
            self.adj[v].append(u)

    def has_edge(self, u, v):           # O(degree of u)
        return v in self.adj[u]

    def neighbours(self, u):            # O(degree of u)
        return self.adj[u]


class GraphMatrix:
    """Adjacency matrix: an n x n grid of 0/1. Memory O(V^2).
    Edge check is O(1); good for small or dense graphs."""
    def __init__(self, n, directed=False):
        self.n, self.directed = n, directed
        self.m = [[0] * n for _ in range(n)]

    def add_edge(self, u, v):
        self.m[u][v] = 1
        if not self.directed:
            self.m[v][u] = 1

    def has_edge(self, u, v):           # O(1)
        return self.m[u][v] == 1

    def neighbours(self, u):            # O(V): must scan the whole row
        return [v for v in range(self.n) if self.m[u][v]]


if __name__ == "__main__":
    edges = [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4)]
    gl, gm = GraphList(5), GraphMatrix(5)
    for u, v in edges:
        gl.add_edge(u, v)
        gm.add_edge(u, v)
    print("list:  ", gl.adj)
    print("matrix:")
    for row in gm.m:
        print("   ", row)
