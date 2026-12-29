"""Track T15, step 5: Monte Carlo pricing, and checking it against the formula.

Run: python3 05_monte_carlo.py
"""
import math
import random
from fe import mean, stdev
import importlib
bs = importlib.import_module("04_options").black_scholes

S, K, T, r, sig = 100, 105, 1.0, 0.06, 0.25
rng = random.Random(11)


def mc_european(n):
    pay = []
    for _ in range(n):
        ST = S * math.exp((r - 0.5 * sig**2) * T + sig * math.sqrt(T) * rng.gauss(0, 1))
        pay.append(math.exp(-r * T) * max(ST - K, 0))
    return mean(pay), 1.96 * stdev(pay) / math.sqrt(n)


exact = bs(S, K, T, r, sig)[0]
print(f"Black-Scholes: {exact:.4f}")
for n in (1_000, 10_000, 100_000):
    est, half = mc_european(n)
    print(f"Monte Carlo n={n:>7,}: {est:.4f} +/- {half:.4f}   (error shrinks like 1/sqrt(n))")

# An Asian option (pays on the AVERAGE price) has no simple formula: Monte Carlo shines here.
steps, n, pay = 12, 50_000, []
dt = T / steps
for _ in range(n):
    s, total = S, 0.0
    for _ in range(steps):
        s *= math.exp((r - 0.5 * sig**2) * dt + sig * math.sqrt(dt) * rng.gauss(0, 1))
        total += s
    pay.append(math.exp(-r * T) * max(total / steps - K, 0))
print(f"Asian call (monthly average): {mean(pay):.4f} +/- {1.96 * stdev(pay) / math.sqrt(n):.4f}, cheaper than the European")
