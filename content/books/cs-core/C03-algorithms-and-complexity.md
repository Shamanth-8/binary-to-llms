# CS Core C3: Algorithms and complexity

**For:** anyone who wants to write code that stays fast as data grows, and anyone facing DSA rounds in placements · **Before this:** [Lesson 1: Binary](../main-path/01-binary-the-language-of-on-and-off.md), [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md), [Lesson 12: Choosing a language](../main-path/12-choosing-a-language.md), [CS Core 1](C01-discrete-math-and-logic.md), [CS Core 2](C02-data-structures.md) · **Time to read:** about 70 minutes, then 8 to 12 weeks of practice

## What you'll learn

- Big-O, Big-Theta and Big-Omega, and how to read the complexity of a loop
- Recursion, and how to trust it
- Six sorting algorithms and when each one wins
- Binary search (also "on the answer"), two pointers and sliding window
- BFS, DFS, Dijkstra, topological sort, and minimum spanning trees
- Greedy algorithms, and how to tell when greedy is wrong
- Dynamic programming, step by step, on four classic problems
- Backtracking, amortized analysis, and a 10-week plan for Indian DSA interview rounds

All code is in [code/cs-core/C03-algo/](../../../code/cs-core/C03-algo/README.md).

---

## 1. How this field got here

An **algorithm** is a precise, finite list of steps that solves a problem. The word comes from the name of **Muhammad ibn Musa al-Khwarizmi**, a 9th-century mathematician in Baghdad whose book taught the decimal place-value system that came from India.

| Year | Milestone |
|---|---|
| About 300 BCE | Euclid's GCD algorithm (CS Core 1) |
| 1945 | John von Neumann describes merge sort |
| 1950s | Richard Bellman develops dynamic programming |
| 1956 to 1959 | Edsger Dijkstra's shortest path algorithm, published 1959; Kruskal (1956) and Prim (1957) publish MST algorithms |
| 1959 to 1961 | Tony Hoare invents quicksort |
| 1964 | J. W. J. Williams publishes heapsort |
| 1971 to 1972 | Stephen Cook and Richard Karp define NP-completeness |

The central question: not "does it work?" but "how does its cost grow with the input?"

## 2. Big-O, Big-Theta, Big-Omega

CS Core 1 introduced Big-O. Here are all three, for a running time f(n):

| Notation | Meaning | Read it as |
|---|---|---|
| f = **O**(g) | f grows no faster than g (up to a constant) | upper bound, "at most" |
| f = **Ω**(g) | f grows at least as fast as g | lower bound, "at least" |
| f = **Θ**(g) | both: f grows exactly like g | tight bound |

Merge sort is Θ(n log n) on every input. Insertion sort is Θ(n) on sorted input and Θ(n²) on reversed input, which is why we speak of **best, average and worst case**: different inputs, each with its own bound. When people casually say "O(n log n)", they usually mean Theta.

Reading complexity from code:

- A loop over n items: O(n). Two nested loops over n: O(n²).
- A loop that halves (or doubles) its variable: O(log n).
- Sequential steps add, and the biggest wins: O(n) + O(n²) = O(n²).
- Recursion: write a **recurrence**. Merge sort does two halves plus a linear merge: T(n) = 2T(n/2) + n, which solves to O(n log n) (log n levels, n work per level).

The ladder, best to worst: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!). A rough rule for judges and interviews: about 10⁸ simple steps per second, so for n = 10⁵ you need O(n log n) or better, and O(n²) is fine only up to about 10⁴.

**NP-complete** problems (travelling salesman, SAT, constrained scheduling) have answers that are easy to check but, as far as anyone knows, hard to find. Whether P equals NP is computer science's most famous open question.

## 3. Recursion

A recursive function solves a problem by calling itself on a smaller version. It needs a **base case** that stops, and a **recursive case** that moves towards it.

```python
def hanoi(n, src="A", via="B", dst="C", moves=None):
    if moves is None:
        moves = []
    if n == 0:
        return moves
    hanoi(n - 1, src, dst, via, moves)   # park n-1 discs on the spare peg
    moves.append((src, dst))             # move the biggest disc
    hanoi(n - 1, via, src, dst, moves)   # bring the n-1 discs back on top
    return moves                          # 2**n - 1 moves
```

To trust recursion, use induction (CS Core 1): check the base case, assume the smaller call works, and check your step builds the right answer from it. Do not trace every call in your head.

Each call takes a **stack frame** (Lesson 4). Python stops at about 1000 levels with `RecursionError`; for deep inputs, use a loop and your own stack.

## 4. Sorting

Sorting is the most studied problem in computing, because binary search, deduplication, merging and ranking all need sorted data.

**Bubble sort:** repeatedly swap neighbours that are out of order; the largest item bubbles to the end each pass. Simple and slow.

**Insertion sort:** build a sorted prefix, shifting bigger items right to drop each new item into its gap, like sorting playing cards in your hand. Excellent for small or nearly sorted arrays.

**Merge sort (divide and conquer):** split in half, sort each half recursively, merge the two sorted halves.

```python
def merge_sort(a):
    if len(a) <= 1:
        return list(a)
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:          # <= keeps equal items in order (stable)
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]
```

**Quicksort:** pick a **pivot**, move smaller items left of it and bigger items right (partition), then sort each side. Usually the fastest in practice because it works in place and is cache friendly. A bad pivot every time (for example, always the first item of sorted input) makes it O(n²); the code picks the middle item, and real libraries use random or median-of-three pivots.

**Heapsort:** build a max-heap (CS Core 2) in O(n), then repeatedly swap the max to the end and sift down. Guaranteed O(n log n), no extra memory.

**Counting sort:** for small non-negative integers, count how many of each value appear, then write them out. No comparisons at all, so it beats the n log n limit.

| Algorithm | Best | Average | Worst | Extra memory | Stable? |
|---|---|---|---|---|---|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | yes |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) stack | no |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | no |
| Counting | O(n + k) | O(n + k) | O(n + k) | O(k) | yes |

**Stable** means equal items keep their original order, which matters when you sort by one column and then another. It is a theorem that any sort that only compares items needs Ω(n log n) comparisons in the worst case.

One run of `sorting.py` on 3000 random numbers: bubble about 270 ms, insertion 135 ms, merge, quick and heap 2 to 5 ms, built-in `sorted` 0.3 ms. The built-in is **Timsort** (Tim Peters, 2002), a merge and insertion hybrid in C. Use it at work; write the others to learn.

## 5. Binary search

On a sorted array, check the middle: if the target is bigger, throw away the left half, otherwise the right. Each step halves the range, so it is O(log n): about 20 steps for a million items.

```python
def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:              # invariant: if target exists, it is in a[lo..hi]
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```

Famously easy to get wrong (off-by-one errors, infinite loops); the loop invariant in the comment keeps it right. In C, `(lo + hi) / 2` can overflow for huge arrays; write `lo + (hi - lo) / 2`. Python's `bisect` module provides `bisect_left` (the `lower_bound` function in the code).

**Binary search on the answer** is a powerful interview pattern. If you can check "does answer k work?" and the check is monotonic (once k works, every bigger k works), binary search over k. Example: piles of bananas `[3, 6, 7, 11]`, 8 hours, find the slowest eating speed that finishes: the code tries speeds between 1 and 11 and returns 4.

## 6. Two pointers and sliding window

**Two pointers:** on a sorted array, find a pair with a given sum by starting one pointer at each end. If the sum is too small, move the left pointer right; too big, move the right pointer left. O(n) instead of checking all O(n²) pairs (`pair_with_sum` in the code).

**Sliding window:** for problems about contiguous stretches (subarrays, substrings), keep a window and update it incrementally instead of recomputing. A fixed window of k days adds the new day and drops the oldest, O(n) total. A variable window grows on the right and shrinks from the left when a rule breaks:

```python
def longest_unique_substring(s):
    last_seen, start, best = {}, 0, 0
    for i, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= start:
            start = last_seen[ch] + 1     # shrink past the repeat
        last_seen[ch] = i
        best = max(best, i - start + 1)
    return best                            # "abcabcbb" -> 3
```

## 7. Graph algorithms

Graphs are stored as adjacency lists (CS Core 2). V is the number of vertices, E the number of edges.

**BFS (breadth-first search)** explores level by level with a queue. On an unweighted graph it gives the **fewest-edges distance** from the start. O(V + E).

```python
from collections import deque

def bfs(adj, start):
    dist = {start: 0}
    q = deque([start])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist
```

**DFS (depth-first search)** goes as deep as possible, then backs up, using recursion or a stack. O(V + E). Used for finding connected components, detecting cycles, solving mazes and topological sorting.

**Dijkstra's algorithm** finds shortest paths when edges have **non-negative** weights. Always settle the closest unsettled vertex next, using a min-heap. O((V + E) log V).

```python
import heapq

def dijkstra(wadj, src):
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float("inf")):
            continue                      # an outdated entry, skip it
        for v, w in wadj[u]:
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist
```

In the example, Home, Metro, Office costs 4 + 3 = 7 and Home, Bus, Office costs 1 + 7 = 8, but Home, Bus, Metro, Office costs 1 + 2 + 3 = 6, and Dijkstra finds it. With negative weights it can give wrong answers; use Bellman-Ford instead.

**Topological sort** orders the vertices of a DAG so every edge points forward: course prerequisites, build steps, spreadsheet cell updates. **Kahn's algorithm** repeatedly takes a vertex with no remaining incoming edges. If some vertices never become free, there is a cycle, and no valid order exists. O(V + E).

**Minimum spanning tree (MST):** connect all vertices of a weighted undirected graph using edges of least total weight, for example laying cable between offices.

- **Kruskal:** sort all edges by weight; add each one unless it would make a cycle, checked with union-find (CS Core 2). O(E log E).
- **Prim:** grow one tree from a start vertex, always adding the cheapest edge that leaves the tree, using a heap. O(E log V).

## 8. Greedy algorithms

A **greedy** algorithm takes the choice that looks best now and never reconsiders. Fast, simple, and sometimes provably optimal.

**Activity selection:** to fit the most non-overlapping meetings in one room, always pick the meeting that **ends first**. An exchange argument proves it: any optimal schedule can swap its first meeting for the earliest-ending one without losing anything.

```python
def max_meetings(meetings):
    chosen, last_end = [], float("-inf")
    for s, e in sorted(meetings, key=lambda m: m[1]):
        if s >= last_end:
            chosen.append((s, e))
            last_end = e
    return chosen
```

**When greedy fails:** making change by always taking the biggest coin works for Indian currency (Rs 289 = 200 + 50 + 20 + 10 + 5 + 2 + 2). But with coins {1, 3, 4} and amount 6, greedy takes 4 + 1 + 1 (three coins) while 3 + 3 uses two. When you think "greedy", look for a counterexample or a proof; if neither appears, try DP.

Dijkstra, Kruskal, Prim and Huffman coding are all greedy algorithms with proofs.

## 9. Dynamic programming, step by step

**Dynamic programming (DP)** solves problems whose subproblems **overlap**, by solving each subproblem once and storing its answer. It applies when the best answer is built from best answers to smaller pieces (**optimal substructure**).

The recipe, used for every example below:

1. **Define the state:** what does `dp[i]` (or `dp[i][j]`) mean, in words?
2. **Write the transition:** how is it computed from smaller states?
3. **Set the base cases.**
4. **Choose the order:** top-down (recursion plus a cache) or bottom-up (fill a table).
5. **Read off the answer**, and if needed walk back through the table to rebuild it.

### Fibonacci: see the overlap

`fib(n) = fib(n-1) + fib(n-2)`. The naive version recomputes the same values exponentially many times, O(2ⁿ); `fib_naive(30)` makes over a million calls. Add a cache and each value is computed once:

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo(n):                  # top-down, O(n)
    return n if n < 2 else fib_memo(n - 1) + fib_memo(n - 2)

def fib_table(n):                 # bottom-up, O(n) time, O(1) memory
    if n < 2:
        return n
    prev, cur = 0, 1
    for _ in range(n - 1):
        prev, cur = cur, prev + cur
    return cur
```

The same idea fixes the coin problem from section 8: `best[x]` is the fewest coins for amount x, and `best[x] = 1 + min(best[x - c])` over coins c. It finds 2 coins for 6.

### 0/1 knapsack

Items have weights and values; the bag holds capacity W; each item is taken or left. State: `dp[i][w]` = best value using the first i items with room w. Transition: either skip item i (`dp[i-1][w]`) or, if it fits, take it (`dp[i-1][w - weight] + value`).

```python
for i in range(1, n + 1):
    wt, val = weights[i - 1], values[i - 1]
    for w in range(capacity + 1):
        dp[i][w] = dp[i - 1][w]                                 # skip
        if wt <= w:
            dp[i][w] = max(dp[i][w], dp[i - 1][w - wt] + val)   # take
```

Weights `[1, 3, 4, 5]`, values `[1, 4, 5, 7]`, capacity 7: the answer is 9, taking the items of weight 3 and 4. The tests compare it with brute force on 30 random cases. Time O(n × W).

### Longest common subsequence (LCS)

A subsequence keeps order but may skip characters. State: `dp[i][j]` = LCS length of the first i characters of a and the first j of b. If the characters match, `dp[i-1][j-1] + 1`; otherwise `max(dp[i-1][j], dp[i][j-1])`. For "ABCBDAB" and "BDCABA" the length is 4 (one answer is "BCBA"). `git diff` and DNA comparison are built on this idea.

### Edit distance

The fewest single-character inserts, deletes or replaces to turn a into b. State: `dp[i][j]` for the first i and j characters. Base cases: `dp[i][0] = i`, `dp[0][j] = j`. If characters match, copy the diagonal; otherwise `1 + min(delete, insert, replace)`.

```
        ""  s  i  t  t  i  n  g
    ""   0  1  2  3  4  5  6  7
    k    1  1  2  3  4  5  6  7
    i    2  2  1  2  3  4  5  6
    t    3  3  2  1  2  3  4  5
    t    4  4  3  2  1  2  3  4
    e    5  5  4  3  2  2  3  4
    n    6  6  5  4  3  3  2  3
```

"kitten" to "sitting" is 3. Spell checkers and fuzzy search use this.

## 10. Backtracking

**Backtracking** builds a solution one choice at a time and undoes a choice when it leads nowhere: **choose, explore, un-choose**. It explores a tree of options and **prunes** branches that cannot work.

```python
def n_queens(n):
    cols, diag1, diag2 = set(), set(), set()
    def place(row):
        if row == n:
            return 1
        count = 0
        for c in range(n):
            if c in cols or row - c in diag1 or row + c in diag2:
                continue                  # prune: square is attacked
            cols.add(c); diag1.add(row - c); diag2.add(row + c)
            count += place(row + 1)
            cols.remove(c); diag1.remove(row - c); diag2.remove(row + c)
        return count
    return place(0)                       # n = 8 gives 92
```

The same template generates subsets (2ⁿ) and permutations (n!) and solves Sudoku. It is exponential in the worst case, so pruning is everything.

## 11. Amortized analysis

**Amortized** cost is the guaranteed average over a whole sequence of operations, for operations that are usually cheap and occasionally expensive.

The doubling array from CS Core 2: a resize at size k copies k items, but resizes happen only at sizes 1, 2, 4, ..., up to n. The copies add up to 1 + 2 + 4 + ... + n < 2n. Add n writes and the total is under 3n, so each append is **O(1) amortized**. `amortized.py` measures about 2 to 3 units of work per append for doubling, against 50,000 per append at n = 100,000 when growing by one slot. Hash table resizing is analysed the same way.

## 12. Coding interviews in India

Most product companies in India (big tech, unicorns, funded startups, and many fintechs and SaaS firms) hire freshers through a similar funnel, whether on campus or off campus:

1. **Online assessment (OA):** 60 to 120 minutes, usually two to four DSA problems on a platform such as HackerRank or HackerEarth, sometimes with MCQs on CS fundamentals.
2. **Technical rounds:** typically two or three, 45 to 60 minutes each, one or two problems. Think aloud, write working code, state the complexity.
3. **Other rounds:** CS fundamentals and your projects, sometimes low-level design, then a hiring manager or HR round.

Service companies usually test aptitude and basic coding instead.

**A method for every problem, out loud:**

1. Restate the problem and ask about input size, ranges, duplicates and edge cases.
2. Work one small example by hand.
3. Say the brute force and its complexity. That already earns credit.
4. Find the bottleneck and match a pattern from the table below.
5. Code it cleanly with good names.
6. Test it yourself on the example and edge cases (empty, one item, all equal, very large).
7. State time and space complexity.

| If the problem says... | Think of |
|---|---|
| sorted array, "find" | binary search, two pointers |
| contiguous subarray or substring | sliding window, prefix sums |
| "have I seen this before?" | hash map or set |
| k largest, k closest, merge k lists | heap |
| brackets, "next greater element" | stack |
| shortest path, fewest steps | BFS (unweighted), Dijkstra (weighted) |
| dependencies, ordering | topological sort |
| "are these connected?", grouping | union-find, DFS |
| all combinations, all arrangements | backtracking |
| "count the ways", "minimum cost", choices that repeat | dynamic programming |
| prefixes of words | trie |

**A 10-week practice plan** (about 2 hours on weekdays, more at weekends):

| Weeks | Focus (about 15 problems a week) |
|---|---|
| 1 to 2 | Complexity, arrays, strings, hashing, two pointers, sliding window, prefix sums |
| 3 to 4 | Binary search (also on the answer), linked lists, stacks, queues |
| 5 to 6 | Trees and BSTs, heaps, greedy, intervals |
| 7 to 8 | Graphs (BFS, DFS, topological sort, union-find, Dijkstra), backtracking |
| 9 to 10 | 1D and 2D DP, then timed mocks (2 or 3 a week) and revising every mistake |

Habits that matter more than the count:

- Follow one curated list on LeetCode or GeeksforGeeks (NeetCode 150, Blind 75 and Striver's SDE Sheet are well known) rather than random problems.
- Try for 25 to 30 minutes before reading a solution, then re-solve it from scratch two days later. Keep a notebook of your mistakes.
- Do mock interviews out loud with a friend. Silence is the most common failure.
- Revise OS (Lesson 8), DBMS (Lesson 11), networks (Lesson 10) and OOP (Lesson 9) in parallel, and be ready to defend every resume project's trade-offs.
- Pick one language and know its library well. Python is accepted at most companies; C++ and Java are also common.

## 13. How AI is changing it

- **AI can solve many textbook problems.** So interviews weigh your reasoning, follow-ups ("now the data does not fit in memory") and live debugging more, and some companies have begun experimenting with rounds where AI help is allowed. Never use AI in an interview unless the interviewer clearly says you may.
- **AI discovers algorithms too.** In 2023 DeepMind's AlphaDev found faster routines for sorting very short sequences, and they were added to the LLVM C++ standard library.
- **Complexity matters more, not less.** AI-written code often passes small tests while hiding an O(n²) loop. Spotting that is a core skill.
- **Use AI to learn, not to skip learning.** Solve first, then ask an assistant to critique your solution or generate tricky tests.

---

## Build along

Everything is in `code/cs-core/C03-algo/`. Run any file with `python3 <file>.py`. Run all tests with `python3 test_algo.py` or `pytest -q`.

| File | Section | What it contains |
|---|---|---|
| `recursion.py` | 3 | factorial, Hanoi, recursion limit |
| `sorting.py` | 4 | six sorts plus a timing table |
| `searching.py` | 5, 6 | binary search, lower bound, search on the answer, two pointers, sliding windows |
| `graph_algos.py` | 7 | BFS, DFS, Dijkstra, Kahn, Kruskal, Prim |
| `greedy.py` | 8 | activity selection, coins and a counterexample |
| `dp.py` | 9 | Fibonacci three ways, min coins, knapsack, LCS, edit distance |
| `backtracking.py` | 10 | subsets, permutations, N-queens |
| `amortized.py` | 11 | doubling versus growing by one |
| `test_algo.py` | all | random inputs checked against `sorted`, `bisect` and brute force; Kruskal vs Prim on 20 random graphs |

Mini project: a **route planner**. Read a city map from a text file (`from to minutes` per line), find the fastest route with Dijkstra (keep a `parent` map to print the path) and the fewest hops with BFS.

## Key terms

- **Big-O / Omega / Theta**: upper / lower / tight bound on growth
- **Recurrence**: running time written in terms of smaller inputs
- **Stable / in place**: equal items keep their order / O(1) extra memory
- **Divide and conquer**: split, solve the parts, combine
- **Loop invariant**: a fact true before and after every pass
- **Two pointers / sliding window**: two moving indices / an incrementally updated range
- **BFS / DFS / Dijkstra / topological sort / MST**: level order / deep first / weighted shortest paths / dependency order / cheapest connecting tree
- **Greedy / DP / backtracking**: best local choice / reuse overlapping subproblems / choose, explore, un-choose
- **Memoization / tabulation**: top-down cache / bottom-up table
- **Amortized cost**: guaranteed average over a sequence of operations
- **NP-complete**: easy to check, no known fast way to solve

## Check yourself

1. Insertion sort is O(n²), yet libraries use it for small arrays. Why, and what are its best-case input and complexity?
2. Why does Dijkstra's algorithm need non-negative edge weights? Sketch a three-vertex graph where a negative edge breaks it.
3. Give the state, transition and base cases for edit distance in your own words.
4. Explain why appending to a doubling array is O(1) amortized even though one append can cost O(n).

## Try this next

1. Change `dijkstra` to also return a `parent` map, and write `path(parent, target)` that rebuilds the actual route.
2. Write the space-saving version of LCS that keeps only two rows of the table, and confirm with `test_algo.py` that the length still matches.
3. Time `quick_sort` on `list(range(3000))` with the pivot changed to the first element instead of the middle. Explain what you see, then fix it with a random pivot.

## Go deeper (MTech / PhD level)

- **Introduction to Algorithms** by Cormen, Leiserson, Rivest and Stein ("CLRS"): rigorous proofs for every algorithm here, the master theorem for recurrences, and NP-completeness.
- **Algorithm Design** by Jon Kleinberg and Éva Tardos: how to design greedy, DP and network flow algorithms and prove them correct.
- **The Algorithm Design Manual** by Steven Skiena: a practical catalogue that maps real problems to known algorithms.
- **Computers and Intractability** by Michael Garey and David Johnson: the classic guide to NP-completeness and recognising hard problems.
- **"A note on two problems in connexion with graphs"** by Edsger W. Dijkstra (1959): the three-page original paper on shortest paths and spanning trees.

**Back to:** [README](../../reference/contents.md)
