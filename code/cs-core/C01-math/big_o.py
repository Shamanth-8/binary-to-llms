"""CS Core 1, section 8: Big-O, by counting steps instead of timing."""


def linear_steps(n):
    steps = 0
    for _ in range(n):
        steps += 1
    return steps                      # n  -> O(n)


def quadratic_steps(n):
    steps = 0
    for i in range(n):
        for j in range(n):
            steps += 1
    return steps                      # n*n -> O(n^2)


def halving_steps(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps                      # about log2(n) -> O(log n)


if __name__ == "__main__":
    print(f"{'n':>8} {'log n':>6} {'n':>8} {'n^2':>12}")
    for n in [10, 100, 1000, 10000]:
        print(f"{n:>8} {halving_steps(n):>6} {linear_steps(n):>8} "
              f"{quadratic_steps(n) if n <= 1000 else n * n:>12}")
