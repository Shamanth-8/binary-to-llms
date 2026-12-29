"""Track T15, step 1: the time value of money.

A rupee today is worth more than a rupee next year, because today's rupee
can earn interest. Everything in finance starts here.

Run: python3 01_time_value.py
"""
import math


def future_value(pv, rate, years, per_year=1):
    return pv * (1 + rate / per_year) ** (years * per_year)


def present_value(fv, rate, years):
    return fv / (1 + rate) ** years


def npv(rate, cash_flows):
    """cash_flows[0] happens today, cash_flows[t] after t years."""
    return sum(cf / (1 + rate) ** t for t, cf in enumerate(cash_flows))


def irr(cash_flows, lo=-0.99, hi=1.0):
    """The rate that makes NPV zero, found by bisection."""
    for _ in range(200):
        mid = (lo + hi) / 2
        if npv(lo, cash_flows) * npv(mid, cash_flows) <= 0:
            hi = mid
        else:
            lo = mid
    return (lo + hi) / 2


def emi(principal, annual_rate, months):
    """Equated monthly instalment, as on an Indian home or car loan."""
    r = annual_rate / 12
    return principal * r * (1 + r) ** months / ((1 + r) ** months - 1)


if __name__ == "__main__":
    print(f"Rs 1,00,000 at 7% for 10 years, yearly:     Rs {future_value(1e5, 0.07, 10):,.0f}")
    print(f"  ...compounded monthly:                    Rs {future_value(1e5, 0.07, 10, 12):,.0f}")
    print(f"  ...compounded continuously (e^rt):        Rs {1e5 * math.exp(0.07 * 10):,.0f}")
    print(f"Rs 2,00,000 promised in 5 years, worth today at 8%: Rs {present_value(2e5, 0.08, 5):,.0f}")

    project = [-500_000, 120_000, 150_000, 180_000, 200_000]
    print(f"Project NPV at 10%: Rs {npv(0.10, project):,.0f}; IRR = {irr(project):.2%}")

    print(f"Home loan Rs 40 lakh, 8.5%, 20 years: EMI Rs {emi(40e5, 0.085, 240):,.0f} a month, "
          f"total interest Rs {emi(40e5, 0.085, 240) * 240 - 40e5:,.0f}")
