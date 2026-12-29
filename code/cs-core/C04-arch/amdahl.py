"""amdahl.py: Amdahl's law as a table.

speedup(p, n) = 1 / ((1 - p) + p / n)
  p = fraction of the program that can run in parallel (0 to 1)
  n = number of cores
Run: python3 amdahl.py
"""

def speedup(p: float, n: int) -> float:
    return 1.0 / ((1.0 - p) + p / n)

cores = [1, 2, 4, 8, 16, 64, 1024]
print(f"{'parallel part':>14} | " + " ".join(f"{n:>6}" for n in cores) + " | limit")
for p in [0.50, 0.75, 0.90, 0.95, 0.99]:
    row = " ".join(f"{speedup(p, n):6.2f}" for n in cores)
    print(f"{p:>13.0%} | {row} | {1 / (1 - p):5.0f}x")
