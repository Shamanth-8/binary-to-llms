"""CS Core 1, section 3: proofs. Code cannot prove, but it can check
cases quickly and hunt for counterexamples."""


def sum_formula_holds(n):
    """Claim: 1 + 2 + ... + n == n(n+1)/2. Proved by induction in the lesson."""
    return sum(range(1, n + 1)) == n * (n + 1) // 2


def odd_sum_holds(n):
    """Claim: the sum of the first n odd numbers is n**2."""
    return sum(2 * k - 1 for k in range(1, n + 1)) == n * n


def euler_polynomial_counterexample():
    """n*n + n + 41 is prime for n = 0..39, which looks like a pattern.
    Find the first n where it fails. Checking cases is not a proof!"""
    def is_prime(x):
        if x < 2:
            return False
        d = 2
        while d * d <= x:
            if x % d == 0:
                return False
            d += 1
        return True

    n = 0
    while is_prime(n * n + n + 41):
        n += 1
    return n


def pigeonhole_duplicate(values, holes):
    """If you put more than `holes` items into `holes` boxes, two share a box.
    Returns a pair of items that share a box (value % holes)."""
    seen = {}
    for v in values:
        box = v % holes
        if box in seen:
            return seen[box], v
        seen[box] = v
    return None


if __name__ == "__main__":
    print("sum formula holds for n = 1..1000:",
          all(sum_formula_holds(n) for n in range(1, 1001)))
    print("odd sum formula holds for n = 1..1000:",
          all(odd_sum_holds(n) for n in range(1, 1001)))
    print("n*n + n + 41 first fails at n =", euler_polynomial_counterexample())
    print("pigeonhole: two of 11 numbers share a remainder mod 10:",
          pigeonhole_duplicate([3, 17, 25, 41, 58, 62, 79, 80, 94, 105, 113], 10))
