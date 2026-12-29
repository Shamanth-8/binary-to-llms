"""CS Core 1, section 7: graph basics."""

# Undirected graph as an adjacency list: each vertex maps to its neighbours.
# The seven bridges of Koenigsberg: land areas A, B, C, D.
BRIDGES = [("A", "B"), ("A", "B"), ("A", "C"), ("A", "C"),
           ("A", "D"), ("B", "D"), ("C", "D")]


def build(edges):
    g = {}
    for u, v in edges:
        g.setdefault(u, []).append(v)
        g.setdefault(v, []).append(u)
    return g


def degrees(g):
    return {v: len(nbrs) for v, nbrs in g.items()}


def is_connected(g):
    if not g:
        return True
    start = next(iter(g))
    seen, stack = {start}, [start]
    while stack:
        for w in g[stack.pop()]:
            if w not in seen:
                seen.add(w)
                stack.append(w)
    return len(seen) == len(g)


def euler_walk_possible(g):
    """A walk using every edge exactly once exists iff the graph is connected
    and has 0 or 2 vertices of odd degree (Euler, 1736)."""
    odd = sum(1 for d in degrees(g).values() if d % 2)
    return is_connected(g) and odd in (0, 2)


if __name__ == "__main__":
    g = build(BRIDGES)
    print("degrees:", degrees(g))
    print("sum of degrees =", sum(degrees(g).values()),
          "= 2 x edges =", 2 * len(BRIDGES), "(handshake lemma)")
    print("Euler walk over all 7 bridges possible?", euler_walk_possible(g))
    square = build([(1, 2), (2, 3), (3, 4), (4, 1)])
    print("Euler walk around a square possible?", euler_walk_possible(square))
