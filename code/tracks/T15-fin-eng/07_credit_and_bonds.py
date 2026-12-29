"""Track T15, step 7: credit risk, bonds and interest-rate risk.

Run: python3 07_credit_and_bonds.py
"""
import random

# --- Credit risk: expected loss = PD x LGD x EAD -------------------------
loans = [  # name, probability of default (1 yr), loss given default, exposure (Rs)
    ("Salaried home loan", 0.01, 0.25, 50_00_000),
    ("Small business loan", 0.05, 0.60, 20_00_000),
    ("Unsecured personal loan", 0.08, 0.85, 5_00_000),
]
total_el = 0
for name, pd, lgd, ead in loans:
    el = pd * lgd * ead
    total_el += el
    print(f"{name:25} EL = {pd:.0%} x {lgd:.0%} x Rs {ead:>9,} = Rs {el:>9,.0f}")
print(f"Total expected loss Rs {total_el:,.0f}. Banks price this into interest and hold capital for the unexpected part.")

# Simulate defaults to see the unexpected part (independent defaults: an optimistic assumption).
rng = random.Random(3)
sims = sorted(sum(lgd * ead for _, pd, lgd, ead in loans * 100 if rng.random() < pd) for _ in range(20_000))
print(f"Book of 300 loans: mean loss Rs {sum(sims)/len(sims):,.0f}, 99th percentile Rs {sims[int(0.99*len(sims))]:,.0f}")
print(f"Loan-to-value of a Rs 50 lakh loan on a Rs 70 lakh flat: {50/70:.0%}; debt-to-income for EMI 43k on 1.5 lakh pay: {43/150:.0%}")

# --- Bonds -----------------------------------------------------------------
def bond_price(face, coupon_rate, ytm, years):
    c = face * coupon_rate
    return sum(c / (1 + ytm) ** t for t in range(1, years + 1)) + face / (1 + ytm) ** years


def duration_convexity(face, coupon_rate, ytm, years):
    p = bond_price(face, coupon_rate, ytm, years)
    cfs = [(t, face * coupon_rate + (face if t == years else 0)) for t in range(1, years + 1)]
    mac = sum(t * cf / (1 + ytm) ** t for t, cf in cfs) / p
    conv = sum(t * (t + 1) * cf / (1 + ytm) ** (t + 2) for t, cf in cfs) / p
    return p, mac, mac / (1 + ytm), conv


p, mac, mod, conv = duration_convexity(1000, 0.07, 0.072, 10)
print(f"\n10-year 7% bond at 7.2% yield: price {p:.2f}, Macaulay duration {mac:.2f} yrs, modified {mod:.2f}, convexity {conv:.1f}")
dy = 0.01
approx = p * (-mod * dy + 0.5 * conv * dy**2)
exact = bond_price(1000, 0.07, 0.072 + dy, 10) - p
print(f"Yield +1%: duration+convexity estimate {approx:.2f}, exact {exact:.2f}")

# --- Leverage on a balance sheet ----------------------------------------------
assets, equity = 1000, 80
print(f"\nEquity multiplier = assets / equity = {assets / equity:.1f}x: a fall of {equity / assets:.0%} in asset value wipes out the equity")
