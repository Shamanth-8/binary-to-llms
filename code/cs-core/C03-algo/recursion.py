"""CS Core 3, section 2: recursion."""
import sys


def factorial(n):
    if n <= 1:              # base case: stops the recursion
        return 1
    return n * factorial(n - 1)   # recursive case: a smaller problem


def hanoi(n, src="A", via="B", dst="C", moves=None):
    """Move n discs from src to dst. Takes 2**n - 1 moves."""
    if moves is None:
        moves = []
    if n == 0:
        return moves
    hanoi(n - 1, src, dst, via, moves)   # park n-1 discs on the spare peg
    moves.append((src, dst))             # move the biggest disc
    hanoi(n - 1, via, src, dst, moves)   # bring the n-1 discs back on top
    return moves


def depth_limit_demo():
    """Python stops runaway recursion with RecursionError (default limit ~1000)."""
    try:
        factorial(sys.getrecursionlimit() + 100)
    except RecursionError:
        return "RecursionError"
    return "no error"


if __name__ == "__main__":
    print("10! =", factorial(10))
    print("hanoi(3):", hanoi(3), "moves:", len(hanoi(3)))
    print("deep recursion:", depth_limit_demo())
