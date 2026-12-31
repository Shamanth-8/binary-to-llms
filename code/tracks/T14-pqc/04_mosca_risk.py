"""Track T14, step 4: quantum risk as a number (Mosca's inequality).

  x = years your data must stay secret
  y = years your organisation needs to migrate to post-quantum crypto
  z = years until a quantum computer can break today's public-key crypto

If x + y > z you are already at risk: data recorded today ("harvest now,
decrypt later") will be readable while it still matters.

Nobody knows z, so we treat it as a random variable and estimate the
probability of exposure by Monte Carlo, the same way a risk team would.
The z distribution below is an ASSUMPTION for teaching, not a forecast.

Run: python3 04_mosca_risk.py
"""
import random

rng = random.Random(2026)


def sample_z():
    """Years from now until a cryptographically relevant quantum computer.
    Teaching assumption: triangular between 5 and 30 years, most likely 12."""
    return rng.triangular(5, 30, 12)


def exposure_probability(x, y, trials=100_000):
    return sum(x + y > sample_z() for _ in range(trials)) / trials


if __name__ == "__main__":
    systems = [
        # name, shelf life of the data (x), migration time (y), cost if exposed (rupees, crore)
        ("UPI payment messages", 1, 4, 5),
        ("Bank customer KYC records", 10, 6, 200),
        ("Health records", 25, 7, 150),
        ("Defence design files", 40, 8, 1000),
    ]
    print(f"{'system':28} {'x':>3} {'y':>3}  {'P(x+y>z)':>9}  {'expected loss (cr)':>18}")
    for name, x, y, cost in systems:
        p = exposure_probability(x, y)
        print(f"{name:28} {x:>3} {y:>3}  {p:>9.2%}  {p * cost:>18.1f}")
    print("\nSort the list by expected loss: that is your migration order.")
