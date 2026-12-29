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
