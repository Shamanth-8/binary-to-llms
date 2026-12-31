"""Track T15, step 6: value at risk (VaR) and expected shortfall (ES).

VaR(99%) answers: "on 99 days out of 100, we lose less than this".
ES(99%) answers: "on the worst 1 day in 100, we lose this much on average".

Run: python3 06_risk_var.py
"""
import math
import random
from fe import mean, stdev

rng = random.Random(5)
PORTFOLIO = 10_00_00_000   # Rs 10 crore


def fat_tailed_return():
    """Mostly calm days, sometimes a jump: a mix of two normals."""
    return rng.gauss(0.0004, 0.010) if rng.random() < 0.95 else rng.gauss(-0.002, 0.035)


history = [fat_tailed_return() for _ in range(1000)]
LEVEL = 0.99


def historical(returns, level):
    losses = sorted(-x for x in returns)
    k = int(math.ceil(level * len(losses))) - 1
    var = losses[k]
    es = mean(losses[k:])
    return var, es


def parametric(returns, level):
    z = 2.3263478740408408   # 99% quantile of the standard normal
    m, s = mean(returns), stdev(returns)
    var = -(m - z * s)
    es = -(m - s * math.exp(-z * z / 2) / (math.sqrt(2 * math.pi) * (1 - level)))
    return var, es


def monte_carlo(level, n=200_000):
    return historical([fat_tailed_return() for _ in range(n)], level)


print(f"1-day 99% risk on a Rs 10 crore portfolio")
for name, (var, es) in [("historical", historical(history, LEVEL)),
                        ("normal (parametric)", parametric(history, LEVEL)),
                        ("Monte Carlo", monte_carlo(LEVEL))]:
    print(f"  {name:20} VaR Rs {var * PORTFOLIO:>12,.0f}   ES Rs {es * PORTFOLIO:>12,.0f}")
print("The normal model usually understates ES when tails are fat. That gap is model risk.")

# Backtest: how often did the loss exceed the VaR we would have used?
window, breaches, days = 250, 0, 0
for t in range(window, len(history)):
    var, _ = historical(history[t - window:t], LEVEL)
    breaches += -history[t] > var
    days += 1
print(f"Backtest: {breaches} breaches in {days} days; expected about {days * (1 - LEVEL):.1f}")
