# CS Core C2: Data structures, built from scratch

**For:** anyone who uses Python lists and dicts every day and wants to know what is inside them, and anyone preparing for DSA interview rounds · **Before this:** [Lesson 1: Binary](../main-path/01-binary-the-language-of-on-and-off.md), [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md), [Lesson 12: Choosing a language](../main-path/12-choosing-a-language.md), [CS Core 1: Discrete maths](C01-discrete-math-and-logic.md) · **Time to read:** about 60 minutes, plus a weekend of building

## What you'll learn

- Why the way data sits in memory decides how fast your code runs
- Arrays and dynamic arrays (what Python's `list` really is)
- Linked lists, stacks, queues and deques
- Hash tables, and the two classic ways to handle collisions
- Trees, binary search trees, heaps and priority queues
- Tries for prefix search and autocomplete
- Graphs as adjacency lists and adjacency matrices
- Union-find for "are these two in the same group?"
- A complexity table to keep next to your desk

Every structure is built from scratch in Python, with a short note on how it looks in C memory. All code is in [code/cs-core/C02-ds/](../../../code/cs-core/C02-ds/README.md).

---

## 1. How this field got here

A **data structure** is a way of arranging data in memory so that the operations you need are fast. An algorithm is only as fast as the structure it runs on.

| Year | Milestone |
|---|---|
| 1940s | Arrays: the first stored-program computers kept data in numbered memory cells (Lesson 2) |
| 1953 | Hans Peter Luhn at IBM describes hashing with chaining |
| 1955 to 1956 | Allen Newell, Cliff Shaw and Herbert Simon use linked lists in their IPL language for early AI programs |
| 1959 to 1960 | René de la Briandais describes the trie; Edward Fredkin names it, from "retrieval" |
| 1962 | Georgy Adelson-Velsky and Evgenii Landis invent the AVL tree, the first self-balancing BST |
| 1964 | J. W. J. Williams invents the binary heap (for heapsort); Galler and Fischer describe union-find |
| 1970 | Rudolf Bayer and Edward McCreight invent the B-tree, still inside nearly every database (Lesson 11) |
| 1975 | Robert Tarjan proves union-find with both tricks is almost constant time per operation |

Today you rarely write these by hand at work, because every language ships them. But you need to know their costs to choose well, and product companies test exactly this in interviews (CS Core 3, section 12).

## 2. Memory first: why layout matters

Memory is one long row of numbered bytes (Lesson 5). The CPU does not fetch one byte at a time; it pulls a **cache line** (usually 64 bytes) into a small, very fast cache. So reading things that sit **next to each other** is much faster than jumping around. Keep that picture in mind: contiguous is fast, scattered is slow.

## 3. Arrays and dynamic arrays

An **array** is one block of same-sized slots. To find item i, the machine computes `start + i × item_size`, one multiplication and one addition, so **indexing is O(1)** no matter how big the array is.

The catch: the block has a fixed size. A **dynamic array** grows by allocating a bigger block (usually double) and copying everything across.

```python
class DynamicArray:
    def __init__(self):
        self._capacity = 1
        self._size = 0
        self._data = [None] * self._capacity   # pretend this is one raw block

    def append(self, value):
        if self._size == self._capacity:       # full: double the block
            self._resize(2 * self._capacity)
        self._data[self._size] = value
        self._size += 1

    def _resize(self, new_cap):
        new_data = [None] * new_cap
        for i in range(self._size):            # O(n) copy, but rare
            new_data[i] = self._data[i]
        self._data, self._capacity = new_data, new_cap
```

One append that triggers a resize costs O(n), but resizes happen at sizes 1, 2, 4, 8, ..., so the total copying for n appends is less than 2n. That makes append **O(1) amortized** (CS Core 3, section 10 proves it). Inserting at the front is O(n), because everything shifts right.

**In C:** `int a[4]` is 16 contiguous bytes; a dynamic array is a struct holding a pointer from `malloc`, a size and a capacity, grown with `realloc`. Python's `list` is a dynamic array of **pointers** to Python objects, and CPython grows it by a bit more than 1.125 times rather than doubling; the idea is the same.

## 4. Linked lists

A **linked list** stores each item in its own **node** with a pointer to the next node. Nodes can be anywhere in memory.

```python
class Node:
    __slots__ = ("value", "next")
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

class LinkedList:
    def __init__(self):
        self.head = None

    def push_front(self, value):          # O(1)
        self.head = Node(value, self.head)

    def reverse(self):                    # a favourite interview question
        prev, node = None, self.head
        while node:
            node.next, prev, node = prev, node, node.next
        self.head = prev
```

Adding or removing at the head is O(1), and once you hold a node you can unlink its neighbour in O(1). But finding item i means walking i steps: O(n). A **doubly linked list** adds a `prev` pointer so you can walk backwards and delete a node in O(1) given only that node.

**In C:** `struct Node { int value; struct Node *next; };` is 16 bytes on a 64-bit machine: 4 for the int, 4 of padding so the pointer starts on an 8-byte boundary, and 8 for the pointer. The `layout.c` demo prints real addresses:

```
array: each int is 4 bytes
  arr[0] at 0x...e50
  arr[1] at 0x...e54      <- 4 bytes apart, one cache line holds 16 of them
linked list: each node is 16 bytes (value + pointer + padding)
  node 10 at 0x...370
  node 20 at 0x...330     <- wherever malloc found room
```

This is why, in practice, arrays usually beat linked lists even when the Big-O says otherwise: walking a linked list misses the cache on almost every node. Linked lists still shine inside other structures: hash table chains, LRU caches, the Linux kernel's lists, and free lists in memory allocators.

## 5. Stacks, queues and deques

These are defined by **what you are allowed to do**, not by how they are stored.

| Structure | Rule | Operations (all O(1)) | Real uses |
|---|---|---|---|
| **Stack** | last in, first out (LIFO) | push, pop, peek | function call stack, undo, bracket matching, DFS |
| **Queue** | first in, first out (FIFO) | enqueue, dequeue | print jobs, task queues, BFS, message brokers |
| **Deque** | add/remove at both ends | push/pop front and back | sliding window maximum, browser history, work stealing |

A Python list's end is a perfect stack. A classic use is checking brackets:

```python
def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    st = []
    for ch in text:
        if ch in "([{":
            st.append(ch)
        elif ch in pairs:
            if not st or st.pop() != pairs[ch]:
                return False
    return not st
```

For a queue, `list.pop(0)` is a trap: it shifts every item, so it is O(n). The fix is a **circular buffer**: a fixed array with a `head` index that wraps around using `%` (CS Core 1, section 7).

```python
def enqueue(self, x):
    if self._size == len(self._buf):
        self._grow()
    tail = (self._head + self._size) % len(self._buf)   # wrap around
    self._buf[tail] = x
    self._size += 1

def dequeue(self):
    x = self._buf[self._head]
    self._head = (self._head + 1) % len(self._buf)
    self._size -= 1
    return x
```

The full file also builds a **deque** on a doubly linked list. In real Python code, use `collections.deque`, which is O(1) at both ends.

**In C:** a stack is an array plus a `top` index; the call stack itself is a region of memory where each function call pushes a frame (Lesson 4). Circular buffers are everywhere in C: keyboard input, network cards and audio drivers use them because they never allocate.

## 6. Hash tables

A **hash table** gives you average O(1) insert, lookup and delete by key. Python's `dict` and `set`, Java's `HashMap` and Redis are all hash tables.

The idea: a **hash function** turns a key into a big number, and `hash(key) % number_of_buckets` picks a slot. Two keys can land in the same slot, a **collision**, and by the pigeonhole principle (CS Core 1) collisions are unavoidable. There are two classic fixes.

**Separate chaining:** each bucket holds a small list of (key, value) pairs.

```python
def put(self, key, value):
    bucket = self._buckets[hash(key) % len(self._buckets)]
    for i, (k, _) in enumerate(bucket):
        if k == key:
            bucket[i] = (key, value)      # update existing key
            return
    bucket.append((key, value))
    self._size += 1
    if self._size / len(self._buckets) > 0.75:   # load factor too high
        self._rehash()                            # double the buckets
```

**Open addressing (linear probing):** everything lives in one array; on a collision, try the next slot, then the next. Deleting needs care: you leave a **tombstone** marker instead of emptying the slot, or later searches would stop too early and miss keys further along the chain.

```python
def get(self, key, default=None):
    i = hash(key) % len(self._keys)
    while self._keys[i] is not None:          # stop at a truly empty slot
        if self._keys[i] is not _DELETED and self._keys[i] == key:
            return self._vals[i]
        i = (i + 1) % len(self._keys)         # probe the next slot
    return default
```

The **load factor** (items divided by slots) controls speed. When it gets too high, both versions allocate a bigger table and re-insert every item, which is O(n) but rare, so the average stays O(1). In the worst case (every key collides) operations become O(n), which attackers have exploited with crafted keys. That is why Python randomises string hashes on each run.

| Approach | Used by | Strength |
|---|---|---|
| Chaining | Java's `HashMap` (which turns long chains into small trees) | simple, tolerates high load |
| Open addressing | CPython's `dict`, many C and C++ fast hash maps | cache friendly, no extra nodes |

Keys must be **immutable** (or at least never change their hash): that is why a Python list cannot be a dict key but a tuple can.

**In C:** there is no built-in hash table. You write a struct with an array of slots and a hash function such as FNV-1a for strings, which is a great exercise after Lesson 5.

## 7. Trees and binary search trees

A **tree** is a hierarchy: one **root**, each node has **children**, nodes with no children are **leaves**. Folders on your laptop, the HTML page (DOM), JSON documents and company org charts are trees. The **height** is the number of levels.

A **binary tree** gives each node at most two children: left and right. Walking through every node is a **traversal**:

| Traversal | Order | Typical use |
|---|---|---|
| Preorder | node, left, right | copying a tree, printing folder structure |
| Inorder | left, node, right | a BST in sorted order |
| Postorder | left, right, node | deleting a tree, computing folder sizes |
| Level order | level by level (uses a queue) | shortest path in a tree, printing by depth |

A **binary search tree (BST)** adds one rule: everything in the left subtree is smaller than the node, everything in the right is larger. Searching becomes a game of higher or lower:

```python
def contains(self, key):
    node = self.root
    while node:
        if key == node.key:
            return True
        node = node.left if key < node.key else node.right
    return False
```

Deleting has three cases: a leaf (just remove it), one child (lift the child up), or two children (copy in the smallest key from the right subtree, then delete that one). The full code handles all three.

Every operation costs O(height). If the tree is balanced, height is about log₂ n, so a million keys need about 20 steps. But insert keys in sorted order and the tree becomes a long chain: `bst.py` shows that inserting 1..10 gives height 10. **Self-balancing trees** (AVL, red-black) fix this by rotating nodes after inserts so height stays O(log n). C++'s `std::map` and Java's `TreeMap` are red-black trees. Use a balanced tree instead of a hash table when you need keys **in order**: range queries, "next bigger key", leaderboards.

**In C:** a node is `struct TreeNode { int key; struct TreeNode *left, *right; };`, each allocated with `malloc`. Databases use **B-trees** instead: each node holds hundreds of keys in one disk page, so the tree is only 3 or 4 levels deep even for billions of rows.

## 8. Heaps and priority queues

A **priority queue** always hands you the most urgent item next: the shortest job, the closest city, the highest bid. The standard way to build one is a **binary heap**: a tree where every parent is smaller than its children (a min-heap), so the smallest item sits at the root.

The trick is that a heap is a **complete** tree (filled level by level), so it fits in a plain array with no pointers. For the item at index i, the parent is at `(i - 1) // 2` and the children at `2i + 1` and `2i + 2`.

```python
def push(self, x):                       # O(log n)
    a = self._a
    a.append(x)
    i = len(a) - 1
    while i > 0 and a[(i - 1) // 2] > a[i]:      # sift up
        p = (i - 1) // 2
        a[i], a[p] = a[p], a[i]
        i = p

def pop(self):                           # O(log n)
    top = self._a[0]
    last = self._a.pop()
    if self._a:
        self._a[0] = last                # move the last item to the root
        self._sift_down(0)               # and let it sink to its place
    return top
```

Push `(priority, item)` tuples and you have a priority queue: `(1, "fix prod bug")` comes out before `(3, "reply to mail")`. In real Python use the `heapq` module. Heaps power Dijkstra's shortest paths and heapsort (CS Core 3), event schedulers, and "top k" problems: to keep the 10 largest of a million numbers, keep a min-heap of size 10.

**In C:** exactly the same array layout, which is why heaps are fast: parent and children are found by arithmetic, and the array is contiguous.

## 9. Tries

A **trie** (prefix tree) stores strings one character per level. Words that share a prefix share a path, so "car", "card", "care" and "cart" all go through c, a, r.

```python
class TrieNode:
    __slots__ = ("children", "end")
    def __init__(self):
        self.children = {}      # char -> TrieNode
        self.end = False        # does a word end here?

def insert(self, word):         # O(length of word)
    node = self.root
    for ch in word:
        node = node.children.setdefault(ch, TrieNode())
    node.end = True
```

Lookup costs O(length of the word), whatever the number of stored words. And `starts_with("car")` walks to the "r" node and collects everything below it: `['car', 'card', 'care', 'cart']`. That is **autocomplete**, and tries also appear in spell checkers, IP routing tables (longest matching prefix) and word games.

**In C:** each node often holds a fixed array `struct TrieNode *child[26]` for lowercase letters, which is very fast to index but wastes memory when most slots are empty. Compressed tries (radix trees) merge single-child chains to save space; the Linux kernel uses radix-tree style structures internally.

## 10. Graphs: adjacency list vs adjacency matrix

CS Core 1 introduced graphs. To store one with V vertices and E edges, you have two main choices:

```python
class GraphList:                          # adjacency list
    def __init__(self, n):
        self.adj = [[] for _ in range(n)]
    def add_edge(self, u, v):
        self.adj[u].append(v)
        self.adj[v].append(u)

class GraphMatrix:                        # adjacency matrix
    def __init__(self, n):
        self.m = [[0] * n for _ in range(n)]
    def add_edge(self, u, v):
        self.m[u][v] = self.m[v][u] = 1
```

For edges 0-1, 0-2, 1-3, 2-3, 3-4 the list is `[[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]]` and the matrix is a 5 × 5 grid of 0s and 1s.

| | Adjacency list | Adjacency matrix |
|---|---|---|
| Memory | O(V + E) | O(V²) |
| Is there an edge u-v? | O(degree of u) | O(1) |
| List neighbours of u | O(degree of u) | O(V) |
| Best for | sparse graphs: roads, social networks, the web | small or dense graphs, quick edge checks |

Most real graphs are sparse (a person has hundreds of friends, not billions), so the adjacency list is the default. For weighted graphs, store `(neighbour, weight)` pairs. The matrix form matters for maths: graph neural networks and PageRank are built on matrix operations over it.

## 11. Union-find (disjoint set union)

Union-find tracks which items are in the same group, with two operations: `union(a, b)` merges their groups, and `find(a)` names a's group leader. Two items are connected if they have the same leader.

```python
def find(self, x):
    root = x
    while self.parent[root] != root:
        root = self.parent[root]
    while self.parent[x] != root:          # path compression
        self.parent[x], x = root, self.parent[x]
    return root

def union(self, a, b):
    ra, rb = self.find(a), self.find(b)
    if ra == rb:
        return False                       # already together
    if self.rank[ra] < self.rank[rb]:      # union by rank:
        ra, rb = rb, ra                    # hang the shorter tree
    self.parent[rb] = ra                   # under the taller one
    if self.rank[ra] == self.rank[rb]:
        self.rank[ra] += 1
    return True
```

Each group is a tree of parent pointers. **Path compression** makes every node on a search path point straight to the root, and **union by rank** keeps trees shallow. With both, each operation takes O(α(n)) amortized, where α is the inverse Ackermann function, which is at most 4 for any input that fits in our universe. Treat it as constant.

Uses: Kruskal's minimum spanning tree (CS Core 3), counting connected groups, detecting cycles while adding edges, image segmentation and merging duplicate customer records.

## 12. The complexity table

Average case unless marked. n is the number of items, h the tree height, L the key length.

| Structure | Access by index | Search | Insert | Delete | Notes |
|---|---|---|---|---|---|
| Array (fixed) | O(1) | O(n), O(log n) if sorted | n/a | n/a | contiguous, cache friendly |
| Dynamic array | O(1) | O(n) | O(1) amortized at end, O(n) in middle | O(1) at end, O(n) in middle | Python `list` |
| Linked list | O(n) | O(n) | O(1) at head or given node | O(1) given node (doubly) | scattered nodes |
| Stack / queue / deque | n/a | n/a | O(1) | O(1) | rule-based access |
| Hash table | n/a | O(1), O(n) worst | O(1), O(n) worst | O(1), O(n) worst | no order |
| BST | n/a | O(h) | O(h) | O(h) | h = log n if balanced, n if skewed |
| Balanced BST (AVL, red-black) | n/a | O(log n) | O(log n) | O(log n) | keys kept in order |
| Binary heap | n/a | O(n) | O(log n) | O(log n) pop min | min in O(1) |
| Trie | n/a | O(L) | O(L) | O(L) | prefix queries |
| Graph (adjacency list) | n/a | edge check O(degree) | add edge O(1) | O(degree) | memory O(V + E) |
| Union-find | n/a | find O(α(n)) | union O(α(n)) | n/a | amortized, nearly constant |

How to choose, in one breath: need lookup by key, use a hash table; need order or ranges, a balanced tree; need the smallest or largest repeatedly, a heap; need prefixes, a trie; need "same group?", union-find; otherwise, start with a dynamic array.

## 13. How AI is changing it

- **The structures are inside the models.** A transformer's **KV cache** is a growing array per layer; tokenizers look up pieces of text in hash tables and prefix structures; vector databases (Lesson 19) use graph indexes such as HNSW to find nearest neighbours fast.
- **Coding assistants write the boilerplate.** Ask an AI tool for a trie and you get one in seconds. What it cannot know is that your keys arrive sorted (so a plain BST would degrade to a list) or that your data is too big for memory (so you need a B-tree on disk). Choosing the structure is still your job.
- **Interviews still test this.** Because AI can write code, interviewers lean even harder on whether you can explain the trade-offs and the complexity out loud.
- **Learned data structures** are an active research area: models that predict where a key sits in a sorted array, as a replacement for parts of an index.

---

## Build along

Everything is in `code/cs-core/C02-ds/`. Run any file with `python3 <file>.py`. Run all tests with `python3 test_ds.py` or `pytest -q`.

| File | Section | Built from scratch |
|---|---|---|
| `dynamic_array.py` | 3 | doubling array with an element-copy counter |
| `linked_list.py` | 4 | singly linked list with find, remove, reverse |
| `stack_queue.py` | 5 | stack, bracket checker, circular-buffer queue, doubly linked deque |
| `hash_table.py` | 6 | chaining map and linear-probing map with tombstones |
| `bst.py` | 7 | BST with insert, search, three-case delete, traversals, height |
| `heap.py` | 8 | array-based min-heap used as a priority queue |
| `trie.py` | 9 | trie with prefix search |
| `graph.py` | 10 | adjacency list and adjacency matrix |
| `union_find.py` | 11 | union by rank plus path compression |
| `layout.c` | 2, 4 | prints real addresses of array items vs linked list nodes |
| `test_ds.py` | all | tests, including 5,000 random operations on each hash map checked against Python's `dict` |

Mini project: build an **LRU cache** (least recently used) with `get` and `put` in O(1): a hash map from key to node, plus a doubly linked list ordered by last use. On `get`, move the node to the front; on `put` when full, drop the node at the back. This is a very common interview question and a real component in web servers and databases.

## Key terms

- **Contiguous / cache line**: stored side by side / the 64-byte chunk the CPU loads at once
- **Dynamic array / amortized O(1)**: an array that doubles when full / cheap on average even if one operation is expensive
- **Node / pointer**: a small record / the address of another record
- **LIFO / FIFO / circular buffer**: stack order / queue order / an array whose index wraps with `%`
- **Hash function / collision / load factor**: key to number / two keys in one slot / items divided by slots
- **Chaining / open addressing / tombstone**: lists per bucket / probe for the next free slot / marker for a deleted slot
- **BST / balanced tree / traversal**: left smaller, right larger / height kept O(log n) / visiting every node in a set order
- **Heap / priority queue**: parent smaller than children, stored in an array / "give me the most urgent item"
- **Trie**: a tree keyed by characters, for prefix search
- **Adjacency list / matrix**: neighbour lists / V × V grid
- **Union-find / path compression / union by rank**: group tracking / point nodes at the root / attach short trees under tall ones

## Check yourself

1. Why is indexing an array O(1) but indexing a linked list O(n)? Answer in terms of memory addresses.
2. Why does open addressing need tombstones when you delete, and what would go wrong without them?
3. You insert the keys 10, 20, 30, 40, 50 into a plain BST in that order. What is its height, and what does that do to search time?
4. For a social network with 100 million users and about 200 friends each, would you store the graph as a list or a matrix? Estimate the memory of each.

## Try this next

1. Add a `_shrink` step to `DynamicArray.pop` that halves the capacity when the array is only a quarter full. Why a quarter and not a half? (Hint: think about alternating push and pop right at the boundary.)
2. Write `level_order()` for the BST using the `Queue` class from `stack_queue.py`, returning a list of levels such as `[[50], [30, 70], [20, 40, 60, 80]]`.
3. Port `ChainedHashMap` to C with string keys, the FNV-1a hash and `malloc`ed chain nodes. Run it under `-fsanitize=address` (Lesson 5) to catch leaks.

## Go deeper (MTech / PhD level)

- **Introduction to Algorithms** by Thomas Cormen, Charles Leiserson, Ronald Rivest and Clifford Stein ("CLRS"): full proofs for hashing, red-black trees, B-trees and disjoint sets.
- **Algorithms** (4th edition) by Robert Sedgewick and Kevin Wayne: clear implementations and experiments, with a companion Princeton course.
- **The Art of Computer Programming, Volumes 1 and 3** by Donald Knuth: the deepest treatment of lists, trees, sorting and searching ever written.
- **Purely Functional Data Structures** by Chris Okasaki: how to build fast structures that never change in place, the basis of persistent data structures.
- **Advanced Data Structures** (MIT 6.851) by Erik Demaine: lectures on cache-oblivious structures, succinct data structures and dynamic optimality.

**Back to:** [README](../../reference/contents.md)
