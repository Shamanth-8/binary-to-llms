"""Track T15, step 2: returns, volatility and a first look at "normal".

Uses made-up prices (so it runs offline). Swap in real closing prices
from a CSV to analyse a real stock.

Run: python3 02_returns_volatility.py
"""
import math
from fe import gbm_prices, mean, stdev

prices = gbm_prices(s0=1500, mu=0.12, sigma=0.25, seed=42)
simple = [p1 / p0 - 1 for p0, p1 in zip(prices, prices[1:])]
logret = [math.log(p1 / p0) for p0, p1 in zip(prices, prices[1:])]

print(f"{len(prices)} daily prices, from {prices[0]:.0f} to {prices[-1]:.0f}")
print(f"mean daily simple return {mean(simple):.5f}, mean daily log return {mean(logret):.5f}")
print(f"sum of log returns {sum(logret):.4f} = log(last/first) {math.log(prices[-1] / prices[0]):.4f}  (log returns add up)")
vol = stdev(logret) * math.sqrt(252)
print(f"annualised volatility: {vol:.2%}  (daily stdev x sqrt(252))")

# Is it normal? Skewness and excess kurtosis are 0 for a normal distribution.
m, s, n = mean(logret), stdev(logret), len(logret)
skew = sum(((x - m) / s) ** 3 for x in logret) / n
kurt = sum(((x - m) / s) ** 4 for x in logret) / n - 3
print(f"skewness {skew:.3f}, excess kurtosis {kurt:.3f}  (real stocks usually show fat tails: kurtosis well above 0)")

# Gordon growth model: value of a share that pays a growing dividend forever.
D1, r, g = 40.0, 0.11, 0.06
print(f"Gordon growth: next dividend Rs {D1}, required return {r:.0%}, growth {g:.0%} -> fair price Rs {D1 / (r - g):,.0f}")
