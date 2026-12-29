"""Track T15, step 3: correlation, diversification and the Sharpe ratio.

Run: python3 03_portfolio.py
"""
import math
import random

# Yearly expected return and volatility for three made-up assets.
assets = {"Equity fund": (0.12, 0.20), "Gold": (0.08, 0.15), "Govt bond": (0.07, 0.05)}
corr = {("Equity fund", "Gold"): -0.10, ("Equity fund", "Govt bond"): 0.20, ("Gold", "Govt bond"): 0.10}
RF = 0.065  # risk-free rate
names = list(assets)


def rho(a, b):
    return 1.0 if a == b else corr.get((a, b), corr.get((b, a)))


def portfolio(weights):
    ret = sum(w * assets[n][0] for w, n in zip(weights, names))
    var = sum(wi * wj * assets[a][1] * assets[b][1] * rho(a, b)
              for wi, a in zip(weights, names) for wj, b in zip(weights, names))
    return ret, math.sqrt(var)


for w in ([1, 0, 0], [0.6, 0.2, 0.2], [1 / 3] * 3):
    r, v = portfolio(w)
    print(f"weights {[round(x, 2) for x in w]}: return {r:.2%}, volatility {v:.2%}, Sharpe {(r - RF) / v:.2f}")

# Two assets: the minimum-variance weight has a closed form.
s1, s2, p = assets["Equity fund"][1], assets["Gold"][1], rho("Equity fund", "Gold")
w1 = (s2**2 - p * s1 * s2) / (s1**2 + s2**2 - 2 * p * s1 * s2)
print(f"Equity+Gold minimum-variance mix: {w1:.1%} equity; its volatility "
      f"{math.sqrt(w1**2*s1**2 + (1-w1)**2*s2**2 + 2*w1*(1-w1)*p*s1*s2):.2%} is below both assets alone")

# Search many random portfolios for the best Sharpe ratio (a crude efficient frontier).
rng = random.Random(0)
best = max(((lambda w: (w, *portfolio(w)))([x / sum(raw) for x in raw])
            for raw in ([rng.random() for _ in names] for _ in range(20_000))),
           key=lambda t: (t[1] - RF) / t[2])
print(f"best of 20,000 random mixes: {[f'{x:.0%}' for x in best[0]]}, Sharpe {(best[1] - RF) / best[2]:.2f}")

# Stress: in a crisis correlations jump towards 1 and diversification shrinks.
corr = {k: 0.9 for k in corr}
r, v = portfolio([1 / 3] * 3)
print(f"equal mix if all correlations become 0.9: volatility {v:.2%} (it was lower above)")
