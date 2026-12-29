"""CS Core 1, section 5: counting and combinatorics."""
from itertools import combinations, permutations


def factorial(n):
    result = 1
    for k in range(2, n + 1):
        result *= k
    return result


def n_permutations(n, r):
    """Ordered picks of r from n: n!/(n-r)!"""
    return factorial(n) // factorial(n - r)


def n_combinations(n, r):
    """Unordered picks of r from n: n!/(r!(n-r)!), written C(n, r)."""
    return factorial(n) // (factorial(r) * factorial(n - r))


def pascal(rows):
    """Each entry is the sum of the two above it. Row n holds C(n, 0..n)."""
    tri = [[1]]
    for _ in range(rows - 1):
        prev = tri[-1]
        tri.append([1] + [prev[i] + prev[i + 1] for i in range(len(prev) - 1)] + [1])
    return tri


def count_divisible(limit, a, b):
    """How many of 1..limit are divisible by a or b? Inclusion-exclusion:
    |A or B| = |A| + |B| - |A and B|. (Assumes a and b share no factor.)"""
    return limit // a + limit // b - limit // (a * b)


if __name__ == "__main__":
    print("passwords of 4 digits:", 10 ** 4)                  # product rule
    print("ways to arrange 5 books:", factorial(5))
    print("gold/silver/bronze from 8 runners:", n_permutations(8, 3),
          "check:", len(list(permutations(range(8), 3))))
    print("teams of 3 from 8:", n_combinations(8, 3),
          "check:", len(list(combinations(range(8), 3))))
    for row in pascal(6):
        print(" ".join(map(str, row)).center(30))
    print("1..100 divisible by 3 or 5:", count_divisible(100, 3, 5),
          "check:", sum(1 for x in range(1, 101) if x % 3 == 0 or x % 5 == 0))
