---
name: "Algorithms and data structures"
floor: foundations
languages: [python, cpp, java]
books: [C2, C3]
order: 2
---

Good ways to store things, and good ways to find them again.

## What it is

An algorithm is a recipe with exact steps. A data structure is a way of arranging information so the recipe is quick. Together they decide whether an app answers instantly or keeps people waiting as it grows.

> **Real-life example:** Finding a word in a dictionary is quick because the words are sorted. You open the middle and halve the search each time.

## The main ideas

- **Big O:** how the work grows as the data grows
- **Hash table:** jump straight to an item by its name
- **Tree:** sorted data that is quick to search
- **Graph:** places and the links between them
- **Dynamic programming:** remember answers you already worked out

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Write linear and binary search
2. Build a list, a stack and a hash table
3. Learn sorting
4. Solve maze and map problems

**Build this first:** A route finder that prints the shortest path between two cities on a small map.

#### Theory

An **algorithm** is a precise list of steps that solves a problem, like a recipe that a computer can follow without guessing. The same problem can have fast and slow algorithms, and the difference grows enormous as the data grows.

**Linear search** checks items one by one until it finds the target, so a list of a million items can take a million checks. **Binary search** works only on sorted data: look at the middle, throw away the half that cannot hold the target, and repeat. A million items need at most about 20 checks, because 2 to the power 20 is just over a million.

Algorithms work on **data structures**, ways of arranging data. A **list** keeps items in order, a **stack** adds and removes from one end (like a pile of plates), and a **hash table** (a Python `dict`) finds an item by its key almost instantly.

**Sorting** puts data in order, and it matters because so many fast algorithms, binary search included, need sorted input. Python's `sorted()` uses Timsort, a carefully tuned algorithm, so in real code you rarely write your own sort; you learn sorting to understand the ideas.

#### Worked example

> **Real-life example:** A phone contacts app holds a million names in alphabetical order. When you type a name, it should jump to it at once rather than read every contact.

1. Make a sorted list of a million contact names.
2. Search for one name with linear search and count the checks.
3. Search for the same name with binary search and count the checks.
4. Compare: the gap is what makes the app feel instant.

#### Code

```python
def linear_search(items, target):
    checks = 0
    for i, item in enumerate(items):
        checks += 1
        if item == target:
            return i, checks
    return -1, checks

def binary_search(items, target):
    lo, hi, checks = 0, len(items) - 1, 0
    while lo <= hi:
        checks += 1
        mid = (lo + hi) // 2
        if items[mid] == target:
            return mid, checks
        if items[mid] < target:
            lo = mid + 1          # target is in the right half
        else:
            hi = mid - 1          # target is in the left half
    return -1, checks

contacts = [f"contact{n:07d}" for n in range(1_000_000)]   # already sorted
target = "contact0876543"
print("linear search:", linear_search(contacts, target))
print("binary search:", binary_search(contacts, target))
```

**What you should see:** Both find the same position, but linear search needs 876,544 checks and binary search about 20.

```text
linear search: (876543, 876544)
binary search: (876543, 20)
```

#### Try it yourself

1. How many checks does binary search need at most for 1,000,000,000 sorted items? *(Answer: about 30, because 2 to the power 30 is just over a billion)*
2. Why can't you binary search an unsorted list? *(Answer: throwing away half the list is only safe when every item on that side is known to be too small or too large, which needs sorted order)*

#### Common mistakes

- Using binary search on data that is not sorted, which silently returns wrong answers.
- Getting the loop bounds wrong (`lo < hi` instead of `lo <= hi`), which misses the last item.
- Writing your own sort for real work instead of using the language's tested built-in.

### Level 2: Confident

- Write sorting, searching and hash tables from memory
- Work out Big O for your own code
- Use recursion comfortably

#### Theory

**Big O notation** describes how the work an algorithm does grows with the input size n, ignoring constant factors. O(1) is constant, O(log n) grows very slowly (binary search), O(n) grows in step with the data (linear search), O(n log n) is typical of good sorting, and O(n²) means doubling the data quadruples the work.

To find the Big O of your own code, count the loops: one loop over n items is O(n), a loop inside a loop over the same items is O(n²), and halving the problem each step gives O(log n). Keep only the biggest term: O(n² + n) is O(n²).

**Recursion** means a function that calls itself on a smaller version of the problem, with a **base case** that stops it. Many elegant algorithms are recursive: **merge sort** splits a list in half, sorts each half recursively, and merges the two sorted halves in one pass, giving O(n log n).

Big O is about growth, not speed on small inputs. An O(n²) algorithm can beat an O(n log n) one on ten items, which is why real sort routines switch to insertion sort for tiny pieces.

#### Worked example

> **Real-life example:** An online shop sorts its products by price every time someone changes a filter. With 50 products any method works; with 50,000 a slow sort makes the page hang.

1. Write insertion sort, which is O(n²), and merge sort, which is O(n log n).
2. Count the comparisons each makes on the same random prices.
3. Repeat with 4 times more products and see how each count grows.

#### Code

```python
import random

def insertion_sort(a):
    a, comps = a[:], 0
    for i in range(1, len(a)):
        j = i
        while j > 0:
            comps += 1
            if a[j - 1] <= a[j]:
                break
            a[j - 1], a[j] = a[j], a[j - 1]
            j -= 1
    return a, comps

def merge_sort(a):
    if len(a) <= 1:                     # base case
        return a, 0
    mid = len(a) // 2
    left, cl = merge_sort(a[:mid])
    right, cr = merge_sort(a[mid:])
    merged, comps, i, j = [], cl + cr, 0, 0
    while i < len(left) and j < len(right):
        comps += 1
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:], comps

rng = random.Random(7)
for n in (1000, 4000):
    prices = [rng.randint(100, 99999) for _ in range(n)]
    s1, c1 = insertion_sort(prices)
    s2, c2 = merge_sort(prices)
    assert s1 == s2 == sorted(prices)
    print(f"n={n:5}: insertion sort {c1:>9,} comparisons, merge sort {c2:>7,}")
```

**What you should see:** With 4 times more products, insertion sort's comparisons grow about 16 times (n squared), while merge sort's grow only about 5 times (n log n).

```text
n= 1000: insertion sort   249,821 comparisons, merge sort   8,709
n= 4000: insertion sort 3,949,030 comparisons, merge sort  42,893
```

#### Try it yourself

1. What is the Big O of a function with two separate loops over n items, one after the other? *(Answer: O(n): 2n steps, and constants are dropped)*
2. What happens to merge sort without its base case? *(Answer: it calls itself forever on lists of length 1 and 0, until Python stops it with a RecursionError)*

#### Common mistakes

- Forgetting the base case in a recursive function.
- Hiding an O(n) operation inside a loop, such as `if x in some_list`, which turns O(n) code into O(n²).
- Judging an algorithm by its speed on ten items instead of how it grows.

#### Diagram

How merge sort splits a list, then merges sorted halves back together:

```mermaid
flowchart TD
    A[8 3 5 1] --> B[8 3]
    A --> C[5 1]
    B --> D[8] & E[3]
    C --> F[5] & G[1]
    D & E --> H[3 8]
    F & G --> I[1 5]
    H & I --> J[1 3 5 8]
```

### Level 3: Advanced

- Dynamic programming, greedy methods and graph algorithms
- Prove that an algorithm is correct
- Amortised analysis

#### Theory

**Greedy algorithms** make the best-looking choice at each step and never look back. They are fast and sometimes provably optimal, as in Dijkstra's shortest paths or Huffman coding, but for many problems they give a wrong answer.

**Dynamic programming** solves a problem by breaking it into overlapping smaller problems, solving each once, and storing the answers in a table. Shortest routes, the knapsack problem and DNA sequence alignment are classic examples. The trick is finding the right sub-problem.

**Graph algorithms** work on networks of nodes and edges: roads, social networks, web links. Breadth-first search finds the fewest hops, **Dijkstra's algorithm** finds the cheapest path when edges have non-negative weights by always expanding the closest unfinished node, and topological sort orders tasks that depend on each other.

At this level you **prove** algorithms correct, usually with a **loop invariant** (something true before and after every pass) and termination, and use **amortised analysis** to show that an occasionally slow step, like a Python list doubling its storage, still averages out to O(1).

#### Worked example

> **Real-life example:** A delivery company in Bengaluru needs the fastest route from its warehouse to a customer, with travel times on each road in minutes.

1. Store the road map as a graph: each place maps to its neighbours and travel times.
2. Run Dijkstra's algorithm with a priority queue, always taking the closest unvisited place next.
3. Record which place each best route came from, then walk back from the customer to rebuild the path.

#### Code

```python
import heapq

roads = {
    "Warehouse": {"Hebbal": 12, "Yeshwanthpur": 8},
    "Hebbal": {"Indiranagar": 25, "MG Road": 18},
    "Yeshwanthpur": {"Malleshwaram": 6, "Hebbal": 10},
    "Malleshwaram": {"MG Road": 14},
    "MG Road": {"Indiranagar": 9, "Koramangala": 15},
    "Indiranagar": {"Koramangala": 11},
    "Koramangala": {},
}

def dijkstra(graph, start):
    best, came_from, queue = {start: 0}, {}, [(0, start)]
    while queue:
        time, place = heapq.heappop(queue)
        if time > best[place]:
            continue                                   # a stale, slower entry
        for nxt, minutes in graph[place].items():
            new = time + minutes
            if new < best.get(nxt, float("inf")):
                best[nxt], came_from[nxt] = new, place
                heapq.heappush(queue, (new, nxt))
    return best, came_from

best, came_from = dijkstra(roads, "Warehouse")
path, node = [], "Koramangala"
while node != "Warehouse":
    path.append(node); node = came_from[node]
print(" -> ".join(["Warehouse"] + path[::-1]), f"({best['Koramangala']} minutes)")
print({k: best[k] for k in sorted(best, key=best.get)})
```

**What you should see:** The fastest route goes through Yeshwanthpur, Malleshwaram and MG Road in 43 minutes, followed by the best time to every place, closest first.

```text
Warehouse -> Yeshwanthpur -> Malleshwaram -> MG Road -> Koramangala (43 minutes)
{'Warehouse': 0, 'Yeshwanthpur': 8, 'Hebbal': 12, 'Malleshwaram': 14, 'MG Road': 28, 'Indiranagar': 37, 'Koramangala': 43}
```

#### Try it yourself

1. Why does Dijkstra's algorithm fail if a road has a negative time? *(Answer: it assumes a place is finished once popped; a negative edge found later could make that place cheaper, which needs Bellman-Ford instead)*
2. What is a loop invariant for Dijkstra's algorithm? *(Answer: every place already popped with a current time has its true shortest time)*

#### Common mistakes

- Using a greedy algorithm without checking it is actually optimal for your problem.
- In dynamic programming, recomputing the same sub-problem instead of storing it, which can turn polynomial time into exponential.
- Running Dijkstra's algorithm on graphs with negative weights.

### Level 4: Master's and PhD level

- Randomised and approximation algorithms
- NP-completeness proofs
- Lower bounds, streaming and online algorithms

**A master's-size project:** Take one hard problem, such as delivery routes, and compare an exact, an approximate and a quick-guess solution on the same data.

#### Theory

At master's and PhD level you meet problems with no known fast exact algorithm. **NP-complete** problems, such as the travelling salesman decision problem or Boolean satisfiability, can have answers checked quickly but, as far as anyone knows, not found quickly. Proving a new problem NP-complete means showing a known NP-complete problem **reduces** to it. Whether P equals NP is one of the great open questions in mathematics.

When exact answers are too slow, **approximation algorithms** give answers with a proven worst-case ratio to the best, and **heuristics** give good answers with no guarantee. For metric travelling salesman, Christofides' algorithm stays within 1.5 times the optimum. **Randomised algorithms** use coin flips to be simpler or faster on average, like quicksort with a random pivot.

**Lower bounds** prove that no algorithm can do better: any comparison sort needs about n log n comparisons in the worst case. **Streaming** algorithms process data too big to store, keeping only a small summary, and **online** algorithms must decide without seeing the future; they are judged by their competitive ratio.

Active research covers fine-grained complexity (why some polynomial problems resist speed-ups), algorithms with predictions from machine learning, and parameterised algorithms that are fast when some feature of the input is small.

#### Worked example

> **Real-life example:** A courier must visit 8 shops and return to base. Trying every order is exact but explodes as shops are added, so companies use quick heuristics and measure how far off they are.

1. Place 8 shops at random points.
2. Solve exactly by trying every order (7! = 5,040 routes).
3. Run the nearest-neighbour heuristic: always go to the closest unvisited shop.
4. Compare the two lengths and the number of routes each examined.

#### Code

```python
import itertools, math, random

rng = random.Random(3)
pts = [(rng.uniform(0, 10), rng.uniform(0, 10)) for _ in range(8)]
dist = lambda a, b: math.dist(pts[a], pts[b])
tour_len = lambda t: sum(dist(t[i], t[(i + 1) % len(t)]) for i in range(len(t)))

# exact: every order of the 7 shops after the base (shop 0)
orders = list(itertools.permutations(range(1, 8)))
best = min(orders, key=lambda o: tour_len((0,) + o))
exact = tour_len((0,) + best)

# heuristic: nearest neighbour
tour, left = [0], set(range(1, 8))
while left:
    nxt = min(left, key=lambda j: dist(tour[-1], j))
    tour.append(nxt); left.remove(nxt)
greedy = tour_len(tour)

print(f"exact: {exact:.2f} after checking {len(orders):,} routes")
print(f"nearest neighbour: {greedy:.2f} after building 1 route")
print(f"heuristic is {100 * (greedy / exact - 1):.1f}% longer than optimal")
print("routes to check with 20 shops:", f"{math.factorial(19):,}")
```

**What you should see:** The exact answer after 5,040 routes, the nearest-neighbour route built in one pass and how much longer it is, then the number of routes exact search would need for 20 shops: over 121 quadrillion.

```text
exact: 27.18 after checking 5,040 routes
nearest neighbour: 30.45 after building 1 route
heuristic is 12.0% longer than optimal
routes to check with 20 shops: 121,645,100,408,832,000
```

#### Try it yourself

1. Why is checking a proposed route easy but finding the best one hard? *(Answer: checking means adding n distances; finding means, with no better method known, comparing a number of routes that grows like n factorial)*
2. What does a 1.5-approximation guarantee? *(Answer: the route found is never more than 1.5 times the length of the best possible route, on every input)*

#### Common mistakes

- Calling a problem impossible because it is NP-hard; small or structured cases are often solved exactly in practice.
- Reporting a heuristic's result as optimal.
- Confusing NP (answers checkable quickly) with 'not polynomial'.

#### Diagram

How a reduction shows a new problem is hard:

```mermaid
flowchart LR
    K[Known NP-complete problem, e.g. SAT] -- translate in polynomial time --> N[New problem]
    N -- a fast solver here --> S[would solve SAT fast]
    S --> C[so the new problem is at least as hard]
```

#### Research questions

- Can fine-grained complexity explain why problems like edit distance resist faster-than-quadratic algorithms?
- How much do machine-learned predictions improve online and approximation algorithms, and how do they fail gracefully when predictions are wrong?
- Which real-world routing instances are easy, and what structure makes them so?

## Tools you will meet

- Python
- VisuAlgo
- LeetCode
- Exercism

## Where it can lead

- Software engineer
- Search engineer
- Competitive programmer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A note on two problems in connexion with graphs](https://doi.org/10.1007/bf01386390) (Dijkstra, 1959). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Reducibility among Combinatorial Problems](https://doi.org/10.1007/978-1-4684-2001-2_9) (Karp, 1972). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Quicksort](https://doi.org/10.1093/comjnl/5.1.10) (Hoare, 1962). Paper. Read it with a question in mind: what has changed since it was published?
4. *Introduction to Algorithms* (Cormen, Leiserson, Rivest and Stein, first published 1990). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
