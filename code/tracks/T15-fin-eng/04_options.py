"""Track T15, step 4: options, Black-Scholes, the binomial tree and leverage.

Run: python3 04_options.py
"""
import math
from fe import norm_cdf, norm_pdf


def black_scholes(S, K, T, r, sigma, kind="call"):
    d1 = (math.log(S / K) + (r + 0.5 * sigma**2) * T) / (sigma * math.sqrt(T))
    d2 = d1 - sigma * math.sqrt(T)
    if kind == "call":
        price = S * norm_cdf(d1) - K * math.exp(-r * T) * norm_cdf(d2)
        delta = norm_cdf(d1)
    else:
        price = K * math.exp(-r * T) * norm_cdf(-d2) - S * norm_cdf(-d1)
        delta = norm_cdf(d1) - 1
    gamma = norm_pdf(d1) / (S * sigma * math.sqrt(T))
    vega = S * norm_pdf(d1) * math.sqrt(T) / 100          # per 1 volatility point
    return price, delta, gamma, vega


def binomial(S, K, T, r, sigma, steps, kind="call", american=False):
    """Cox-Ross-Rubinstein tree. American options may be exercised early."""
    dt = T / steps
    u = math.exp(sigma * math.sqrt(dt)); d = 1 / u
    p = (math.exp(r * dt) - d) / (u - d)
    pay = (lambda s: max(s - K, 0)) if kind == "call" else (lambda s: max(K - s, 0))
    values = [pay(S * u**j * d**(steps - j)) for j in range(steps + 1)]
    for i in range(steps - 1, -1, -1):
        for j in range(i + 1):
            cont = math.exp(-r * dt) * (p * values[j + 1] + (1 - p) * values[j])
            values[j] = max(cont, pay(S * u**j * d**(i - j))) if american else cont
    return values[0]


if __name__ == "__main__":
    S, K, T, r, sig = 24_000, 24_500, 30 / 365, 0.065, 0.14   # an index call, one month out
    c, delta, gamma, vega = black_scholes(S, K, T, r, sig)
    p = black_scholes(S, K, T, r, sig, "put")[0]
    print(f"Call {c:,.2f} (delta {delta:.2f}, gamma {gamma:.5f}, vega {vega:.2f}); put {p:,.2f}")
    print(f"Put-call parity: C - P = {c - p:,.2f}, S - K e^-rT = {S - K * math.exp(-r * T):,.2f}")

    for n in (10, 100, 1000):
        print(f"binomial tree, {n:>4} steps: {binomial(S, K, T, r, sig, n):,.2f}")
    eu = binomial(100, 110, 1, 0.08, 0.3, 500, "put")
    am = binomial(100, 110, 1, 0.08, 0.3, 500, "put", american=True)
    print(f"Put K=110: European {eu:.2f}, American {am:.2f} (early exercise is worth {am - eu:.2f})")

    # Leverage: a 2% move in the index is a much bigger move in the option.
    c_up = black_scholes(S * 1.02, K, T - 1 / 365, r, sig)[0]
    print(f"Index +2.0% -> call {c_up / c - 1:+.0%}. Options are leveraged and non-linear.")
