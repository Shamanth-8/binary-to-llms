"""CS Core 3, sections 4 and 5: binary search, two pointers, sliding window."""


def binary_search(a, target):
    """Index of target in sorted list a, or -1. O(log n)."""
    lo, hi = 0, len(a) - 1
    while lo <= hi:              # invariant: if target exists, it is in a[lo..hi]
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1          # target is in the right half
        else:
            hi = mid - 1          # target is in the left half
    return -1


def lower_bound(a, target):
    """First index whose value is >= target (same idea as bisect_left)."""
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo


def min_speed_to_finish(piles, hours):
    """Binary search on the answer: smallest speed k so that eating
    ceil(p / k) per pile fits in `hours`. The check is monotonic."""
    lo, hi = 1, max(piles)
    while lo < hi:
        k = (lo + hi) // 2
        if sum((p + k - 1) // k for p in piles) <= hours:
            hi = k                # k works, try slower
        else:
            lo = k + 1            # too slow
    return lo


def pair_with_sum(a, target):
    """Two pointers on a sorted list: O(n) instead of O(n^2)."""
    i, j = 0, len(a) - 1
    while i < j:
        s = a[i] + a[j]
        if s == target:
            return a[i], a[j]
        if s < target:
            i += 1                # need a bigger sum
        else:
            j -= 1                # need a smaller sum
    return None


def max_sum_window(a, k):
    """Fixed-size sliding window: best sum of k consecutive items, O(n)."""
    window = sum(a[:k])
    best = window
    for i in range(k, len(a)):
        window += a[i] - a[i - k]     # add the new item, drop the old one
        best = max(best, window)
    return best


def longest_unique_substring(s):
    """Variable-size window: longest stretch with no repeated character."""
    last_seen, start, best = {}, 0, 0
    for i, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= start:
            start = last_seen[ch] + 1     # shrink from the left
        last_seen[ch] = i
        best = max(best, i - start + 1)
    return best


if __name__ == "__main__":
    a = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
    print("binary_search(a, 23):", binary_search(a, 23), " (a, 7):", binary_search(a, 7))
    print("lower_bound(a, 20):", lower_bound(a, 20))
    print("min speed for piles [3,6,7,11] in 8 hours:", min_speed_to_finish([3, 6, 7, 11], 8))
    print("pair summing to 28:", pair_with_sum(a, 28))
    print("best 3-day sales window:", max_sum_window([4, 2, 12, 1, 7, 8, 3], 3))
    print("longest unique substring of 'abcabcbb':", longest_unique_substring("abcabcbb"))
