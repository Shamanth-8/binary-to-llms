"""CS Core 3, section 6: graph algorithms on adjacency lists."""
import heapq
from collections import deque


def bfs(adj, start):
    """Breadth-first: visit by distance. Gives fewest-edge distances."""
    dist = {start: 0}
    q = deque([start])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist


def dfs(adj, start):
    """Depth-first: go as deep as possible, then back up. Returns visit order."""
    order, seen = [], set()

    def visit(u):
        seen.add(u)
        order.append(u)
        for v in adj[u]:
            if v not in seen:
                visit(v)
    visit(start)
    return order


def dijkstra(wadj, src):
    """Shortest paths with non-negative weights. wadj[u] = [(v, w), ...]."""
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float("inf")):
            continue                     # stale entry, skip
        for v, w in wadj[u]:
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist


def topo_sort(n, edges):
    """Kahn's algorithm: repeatedly take a node with no incoming edges.
    Returns None if there is a cycle."""
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else None


def kruskal(n, edges):
    """MST: sort edges by weight, add each unless it makes a cycle.
    edges = [(w, u, v)]. Uses a tiny union-find."""
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total, chosen = 0, []
    for w, u, v in sorted(edges):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
            chosen.append((u, v, w))
    return total, chosen


def prim(n, edges):
    """MST: grow one tree, always adding the cheapest edge leaving it."""
    wadj = [[] for _ in range(n)]
    for w, u, v in edges:
        wadj[u].append((w, v))
        wadj[v].append((w, u))
    seen, total = {0}, 0
    pq = list(wadj[0])
    heapq.heapify(pq)
    while pq and len(seen) < n:
        w, v = heapq.heappop(pq)
        if v in seen:
            continue
        seen.add(v)
        total += w
        for e in wadj[v]:
            if e[1] not in seen:
                heapq.heappush(pq, e)
    return total


if __name__ == "__main__":
    adj = {0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2, 4], 4: [3]}
    print("BFS distances from 0:", bfs(adj, 0))
    print("DFS order from 0:", dfs(adj, 0))
    roads = {"Home": [("Metro", 4), ("Bus", 1)], "Bus": [("Metro", 2), ("Office", 7)],
             "Metro": [("Office", 3)], "Office": []}
    print("Dijkstra from Home:", dijkstra(roads, "Home"))
    # 0 maths, 1 data structures, 2 algorithms, 3 system design, 4 interviews
    print("course order:", topo_sort(5, [(0, 1), (1, 2), (0, 2), (2, 4), (3, 4)]))
    e = [(1, 0, 1), (4, 0, 2), (3, 1, 2), (2, 1, 3), (5, 2, 3)]
    print("Kruskal MST:", kruskal(4, e), " Prim total:", prim(4, e))
