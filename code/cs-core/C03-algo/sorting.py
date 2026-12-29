"""CS Core 3, section 3: six sorting algorithms. Each returns a new sorted list."""


def bubble_sort(a):
    a = list(a)
    n = len(a)
    for i in range(n):
        swapped = False
        for j in range(n - 1 - i):          # biggest item "bubbles" to the end
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:                      # already sorted: stop early
            break
    return a


def insertion_sort(a):
    a = list(a)
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0 and a[j] > key:         # shift bigger items right
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key                       # drop the card into its gap
    return a


def merge_sort(a):
    if len(a) <= 1:
        return list(a)
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):  # merge two sorted halves
        if left[i] <= right[j]:              # <= keeps it stable
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]


def quick_sort(a):
    a = list(a)

    def partition(lo, hi):                   # Lomuto scheme, middle pivot
        mid = (lo + hi) // 2
        a[mid], a[hi] = a[hi], a[mid]
        pivot, store = a[hi], lo
        for i in range(lo, hi):
            if a[i] < pivot:
                a[i], a[store] = a[store], a[i]
                store += 1
        a[store], a[hi] = a[hi], a[store]
        return store

    def qs(lo, hi):
        while lo < hi:
            p = partition(lo, hi)
            if p - lo < hi - p:              # recurse on the smaller side,
                qs(lo, p - 1); lo = p + 1    # loop on the bigger one
            else:
                qs(p + 1, hi); hi = p - 1
    qs(0, len(a) - 1)
    return a


def heap_sort(a):
    a = list(a)
    n = len(a)

    def sift_down(i, size):                  # max-heap version
        while True:
            big, l, r = i, 2 * i + 1, 2 * i + 2
            if l < size and a[l] > a[big]:
                big = l
            if r < size and a[r] > a[big]:
                big = r
            if big == i:
                return
            a[i], a[big] = a[big], a[i]
            i = big

    for i in range(n // 2 - 1, -1, -1):      # build the heap in O(n)
        sift_down(i, n)
    for end in range(n - 1, 0, -1):          # move the max to the end, repeat
        a[0], a[end] = a[end], a[0]
        sift_down(0, end)
    return a


def counting_sort(a, max_value):
    """For small non-negative integers: O(n + k), no comparisons at all."""
    counts = [0] * (max_value + 1)
    for x in a:
        counts[x] += 1
    out = []
    for value, c in enumerate(counts):
        out.extend([value] * c)
    return out


ALL = [bubble_sort, insertion_sort, merge_sort, quick_sort, heap_sort]

if __name__ == "__main__":
    import random
    import time
    data = [5, 2, 9, 1, 5, 6]
    for f in ALL:
        print(f"{f.__name__:>15}: {f(data)}")
    print(f"{'counting_sort':>15}: {counting_sort(data, 9)}")
    print("\ntime to sort 3000 random numbers:")
    big = [random.randrange(10**6) for _ in range(3000)]
    for f in ALL + [sorted]:
        t = time.perf_counter()
        f(big)
        print(f"{f.__name__:>15}: {(time.perf_counter() - t) * 1000:8.1f} ms")
