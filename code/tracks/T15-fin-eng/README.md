# Track 15 code: financial engineering

Code for [Track 15: Financial engineering](../../../content/books/tracks/T15-financial-engineering.md).

Standard-library Python 3.10 or newer only: no NumPy needed, so every formula is visible. All prices are made up (a
random-walk model in `fe.py`), so the scripts run offline. To use real data, load closing prices from a CSV into a list and
pass them in place of `gbm_prices()`.

| File | What it shows | Book section |
|---|---|---|
| `fe.py` | Helpers: normal distribution, mean, standard deviation, simulated prices | |
| `01_time_value.py` | Future and present value, compounding, NPV, IRR, a home-loan EMI | 2 |
| `02_returns_volatility.py` | Simple vs log returns, annual volatility, skew and fat tails, the Gordon growth model | 3 |
| `03_portfolio.py` | Portfolio return and risk with correlation, Sharpe ratio, minimum variance, a stress test | 5 |
| `04_options.py` | Black-Scholes with Greeks, put-call parity, the binomial tree, American early exercise, leverage | 6 and 7 |
| `05_monte_carlo.py` | Monte Carlo option pricing with confidence intervals, an Asian option | 8 |
| `06_risk_var.py` | Value at risk and expected shortfall three ways, plus a backtest | 9 |
| `07_credit_and_bonds.py` | Expected credit loss, a loan-book simulation, bond price, duration, convexity, leverage | 4 and 10 |

## Run

```bash
cd code/tracks/T15-fin-eng
for f in 0*.py; do echo "== $f"; python3 "$f"; done
```

## What you should see

- Step 4: the binomial price gets closer to Black-Scholes as the steps grow, and put-call parity holds to the paisa.
- Step 5: the Monte Carlo price lands inside its confidence interval around the Black-Scholes price.
- Step 6: the normal model gives a smaller expected shortfall than the historical and Monte Carlo methods, because the
  simulated returns have fat tails.
- Step 7: duration plus convexity predicts the bond's price change within a few paise of the exact answer.

These scripts teach the ideas. They are not investment advice, and real pricing and risk systems need real data, tests and
model validation.
