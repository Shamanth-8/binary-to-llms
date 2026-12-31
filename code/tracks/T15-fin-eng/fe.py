"""Small helpers shared by the Track T15 scripts. Standard library only."""
import math
import random


def norm_cdf(x):
    """Standard normal cumulative distribution, from the error function."""
    return 0.5 * (1 + math.erf(x / math.sqrt(2)))


def norm_pdf(x):
    return math.exp(-0.5 * x * x) / math.sqrt(2 * math.pi)


def mean(xs):
    return sum(xs) / len(xs)


def stdev(xs):
    m = mean(xs)
    return math.sqrt(sum((x - m) ** 2 for x in xs) / (len(xs) - 1))


def gbm_prices(s0=100.0, mu=0.10, sigma=0.20, days=252 * 3, seed=1):
    """Fake daily prices from geometric Brownian motion (the Black-Scholes world)."""
    rng = random.Random(seed)
    dt, prices = 1 / 252, [s0]
    for _ in range(days):
        z = rng.gauss(0, 1)
        prices.append(prices[-1] * math.exp((mu - 0.5 * sigma**2) * dt + sigma * math.sqrt(dt) * z))
    return prices
