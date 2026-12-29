"""CS Core 3, section 7: greedy algorithms, and when greedy fails."""


def max_meetings(meetings):
    """Activity selection: pick the most non-overlapping (start, end) meetings.
    Greedy rule that is provably optimal: always take the one that ends first."""
    chosen, last_end = [], float("-inf")
    for s, e in sorted(meetings, key=lambda m: m[1]):
        if s >= last_end:
            chosen.append((s, e))
            last_end = e
    return chosen


def greedy_coins(amount, coins):
    """Take the biggest coin that fits, again and again."""
    used = []
    for c in sorted(coins, reverse=True):
        while amount >= c:
            amount -= c
            used.append(c)
    return used if amount == 0 else None


if __name__ == "__main__":
    print("meetings:", max_meetings([(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9),
                                      (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]))
    print("Rs 289 in Indian notes/coins:", greedy_coins(289, [1, 2, 5, 10, 20, 50, 100, 200, 500]))
    print("6 with coins {1, 3, 4}, greedy:", greedy_coins(6, [1, 3, 4]), "(but 3 + 3 uses only 2)")
