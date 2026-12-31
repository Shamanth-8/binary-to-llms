---
name: "Financial engineering"
floor: frontier
languages: [python, r, cpp, sql, julia]
books: [T15, T5, C11]
order: 77
---

Maths and code that price money, measure risk and keep banks standing.

## What it is

Financial engineering builds models for money: what a future payment is worth today, how risky a portfolio is, what an option should cost, and how much a bank could lose on a bad day. It mixes statistics, programming and economics, and its results run inside trading systems, risk reports and loan decisions.

> **Real-life example:** When your bank quotes a home-loan rate, part of it covers the expected loss from borrowers who will not repay. Someone estimated that with exactly the expected-loss formula you build in T15.

## The main ideas

- **Time value of money:** present value, NPV, IRR, EMI
- **Return and volatility:** log returns, fat tails
- **Portfolios:** correlation, diversification, the Sharpe ratio
- **Derivatives:** forwards, futures, options, leverage
- **Pricing:** Black-Scholes, binomial trees, Monte Carlo
- **Risk:** value at risk, expected shortfall, credit risk, duration

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Compound interest and present value
2. Simple and log returns, volatility
3. Expected loss on a loan
4. Read a stock's price chart and a bond's yield

**Build this first:** A loan calculator that shows the EMI and how much interest you save by prepaying in year 3.

### Level 2: Confident

- Portfolio risk with correlation, and the minimum-variance mix
- Option payoffs, put-call parity and leverage
- Price an option with Black-Scholes and a binomial tree
- Load real prices from a CSV and analyse them

### Level 3: Advanced

- Monte Carlo pricing with confidence intervals
- Value at risk and expected shortfall, three ways, with a backtest
- Bond duration and convexity, credit spreads, securitisation
- Stress tests: crises, correlation jumps, model risk

### Level 4: Master's level

- Stochastic calculus, Itô's lemma and risk-neutral pricing
- Interest-rate and stochastic-volatility models
- Machine learning for credit and volatility, without look-ahead bias
- Quantum algorithms for pricing and risk

**A master's-size project:** A small risk engine for a multi-asset portfolio: daily VaR and ES by three methods, a two-year backtest with a formal test, and a model-risk report.

## Learn it, level by level

**1. Beginner.** Money has a time value: Rs 100 today beats Rs 100 next year, because today's money can earn interest. **Present value** brings future cash back to today, and every price in finance is built from it.

**2. Confident.** Risk is measured as **volatility**, and mixing assets that do not move together lowers it (**diversification**). **Options** give the right, not the duty, to buy or sell later; they are priced with Black-Scholes or a binomial tree.

**3. Advanced.** Risk teams measure how much could be lost on a bad day (**value at risk**, **expected shortfall**), how likely borrowers are to default (**expected credit loss**), and how bond prices move with rates (**duration**). Monte Carlo simulation handles anything without a formula.

**4. Master's level.** Master's level: stochastic calculus and risk-neutral pricing, interest-rate and volatility models, careful machine learning on financial data, and model risk.

## See it in code

```python
from math import log, sqrt, exp, erf

N = lambda x: 0.5 * (1 + erf(x / sqrt(2)))          # normal distribution

def black_scholes_call(S, K, T, r, sigma):
    d1 = (log(S / K) + (r + sigma ** 2 / 2) * T) / (sigma * sqrt(T))
    return S * N(d1) - K * exp(-r * T) * N(d1 - sigma * sqrt(T))

def emi(principal, annual_rate, months):
    m = annual_rate / 12
    return principal * m * (1 + m) ** months / ((1 + m) ** months - 1)

print(f"Rs 10 lakh car loan, 9%, 5 years: EMI Rs {emi(10e5, 0.09, 60):,.0f}")
print(f"One-year call, share Rs 100, strike Rs 110, 25% volatility, 6.5% rate: Rs {black_scholes_call(100, 110, 1, 0.065, 0.25):.2f}")
```

**What you should see:** A monthly EMI and a fair option price in a few lines. Track T15 builds these up step by step, then adds portfolios, Monte Carlo and risk.

```text
Rs 10 lakh car loan, 9%, 5 years: EMI Rs 20,758
One-year call, share Rs 100, strike Rs 110, 25% volatility, 6.5% rate: Rs 8.64
```

## Tools you will meet

- Python with pandas, NumPy and SciPy
- QuantLib
- Jupyter notebooks
- Excel or Google Sheets, still everywhere in finance

## Where it can lead

- Quantitative analyst
- Risk analyst (market, credit, model risk)
- Quantitative developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Portfolio Selection](https://doi.org/10.1111/j.1540-6261.1952.tb01525.x) (Markowitz, 1952). Paper. Rebuild its two-asset example in code.
2. [The Pricing of Options and Corporate Liabilities](https://doi.org/10.1086/260062) (Black and Scholes, 1973). Paper. Follow the hedging argument step by step.
3. [Option pricing: A simplified approach](https://doi.org/10.1016/0304-405X(79)90015-1) (Cox, Ross and Rubinstein, 1979). Paper. Build the tree and check it converges to Black-Scholes.
4. [Coherent Measures of Risk](https://doi.org/10.1111/1467-9965.00068) (Artzner and others, 1999). Paper. Find the example where VaR breaks subadditivity.
5. *Options, Futures, and Other Derivatives* (John Hull). Book. Take one chapter a week and solve its problems in Python.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
