"""CS Core 3, section 8: dynamic programming, step by step."""
from functools import lru_cache


def fib_naive(n):                 # O(2^n): recomputes the same values again and again
    return n if n < 2 else fib_naive(n - 1) + fib_naive(n - 2)


@lru_cache(maxsize=None)
def fib_memo(n):                  # top-down: recursion + a cache, O(n)
    return n if n < 2 else fib_memo(n - 1) + fib_memo(n - 2)


def fib_table(n):                 # bottom-up: fill a table from small to big, O(n)
    if n < 2:
        return n
    prev, cur = 0, 1              # only the last two values are needed: O(1) memory
    for _ in range(n - 1):
        prev, cur = cur, prev + cur
    return cur


def min_coins(amount, coins):
    """Fewest coins for amount (the case where greedy failed). -1 if impossible."""
    INF = float("inf")
    best = [0] + [INF] * amount
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x and best[x - c] + 1 < best[x]:
                best[x] = best[x - c] + 1
    return best[amount] if best[amount] != INF else -1


def knapsack(weights, values, capacity):
    """0/1 knapsack. dp[i][w] = best value using the first i items with room w."""
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        wt, val = weights[i - 1], values[i - 1]
        for w in range(capacity + 1):
            dp[i][w] = dp[i - 1][w]                      # skip item i
            if wt <= w:
                dp[i][w] = max(dp[i][w], dp[i - 1][w - wt] + val)   # take it
    chosen, w = [], capacity                             # walk back to see which
    for i in range(n, 0, -1):
        if dp[i][w] != dp[i - 1][w]:
            chosen.append(i - 1)
            w -= weights[i - 1]
    return dp[n][capacity], sorted(chosen)


def lcs(a, b):
    """Longest common subsequence (in order, not necessarily touching)."""
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    out, i, j = [], m, n                                 # rebuild the answer
    while i and j:
        if a[i - 1] == b[j - 1]:
            out.append(a[i - 1]); i -= 1; j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    return dp[m][n], "".join(reversed(out))


def edit_distance(a, b):
    """Fewest inserts, deletes and replaces to turn a into b (Levenshtein)."""
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i                  # delete everything
    for j in range(n + 1):
        dp[0][j] = j                  # insert everything
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j],      # delete
                                   dp[i][j - 1],      # insert
                                   dp[i - 1][j - 1])  # replace
    return dp[m][n]


if __name__ == "__main__":
    import time
    t = time.perf_counter(); fib_naive(30); naive_ms = (time.perf_counter() - t) * 1000
    print(f"fib_naive(30) took {naive_ms:.0f} ms; fib_memo(90) = {fib_memo(90)}; fib_table(90) = {fib_table(90)}")
    print("min coins for 6 with {1, 3, 4}:", min_coins(6, [1, 3, 4]))
    print("knapsack:", knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7))
    print("LCS of ABCBDAB and BDCABA:", lcs("ABCBDAB", "BDCABA"))
    print("edit distance kitten -> sitting:", edit_distance("kitten", "sitting"))
