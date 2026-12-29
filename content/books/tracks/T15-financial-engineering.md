# Track T15: Financial engineering

**For:** anyone who wants to understand how money is priced, protected and put at risk, from a complete beginner to a student preparing for a master's in financial engineering or a quant, risk or data role in finance · **Before this:** nothing for Level 1; [CS Core C11: Mathematics for machine learning](../cs-core/C11-mathematics-for-machine-learning.md) helps from Level 2 · **Era:** 1900 to today · **Time:** about 70 minutes to read, 10 to 12 weeks for the roadmap

## What you'll be able to build

- A loan and investment calculator: compounding, present value, NPV, IRR and a home-loan EMI
- A returns and volatility report for any price series, with a test of how "normal" it really is
- A portfolio tool: risk with correlation, the Sharpe ratio, the minimum-risk mix and a crisis stress test
- An option pricer three ways (Black-Scholes, binomial tree, Monte Carlo) that agree with each other
- A risk report: value at risk and expected shortfall three ways, with a backtest
- A credit and bond desk: expected loss on a loan book, bond duration and convexity

All code is in [code/tracks/T15-fin-eng/](../../../code/tracks/T15-fin-eng/README.md). It uses only standard Python and made-up
prices, so it runs anywhere, and every script was run while this book was written.

The book climbs four levels. **Level 1** (sections 2 to 4) needs only school maths. **Level 2** (5 to 7) covers portfolios
and derivatives. **Level 3** (8 to 11) is the risk work that banks and funds do every day. **Level 4** (12 to 15) is
master's level. Nothing here is investment advice.

---

## 1. How this field got here

| Year | Milestone | Why it matters |
|---|---|---|
| 1900 | **Bachelier** models prices as a random walk | The first maths of markets, decades early |
| 1952 | **Markowitz's portfolio selection** | Risk and return measured together; diversification becomes maths |
| 1964 | **Sharpe's CAPM** | A price for risk: only the risk you cannot diversify away earns extra return |
| 1973 | **Black, Scholes and Merton** price options; the Chicago Board Options Exchange opens | A formula traders could use, and a market to use it in |
| 1977 | **Vasicek's interest-rate model** | Randomness applied to rates and bonds |
| 1979 | **Cox, Ross and Rubinstein's binomial tree** | Option pricing with simple arithmetic and early exercise |
| 1987 | **Black Monday** crash | Markets fall far more than a normal distribution allows |
| 1988 | **Basel I** | International rules for how much capital banks must hold |
| 1994 | **Value at risk** spreads; **NSE** starts trading in India | One number for "how much could we lose tomorrow" |
| 1998 | **LTCM collapses** | Brilliant models plus heavy leverage plus a crisis in correlation |
| 1999 | **Coherent risk measures** (Artzner and others) | Rules a good risk measure should follow; VaR breaks one of them |
| 2001 | **Index options** start on India's NSE | Options trading begins its growth in India |
| 2008 | **Global financial crisis** | Mortgage securities, hidden leverage and model failure |
| 2016 | **Basel's market-risk rules** move from VaR to expected shortfall | Regulators ask "how bad is the bad day", not only "how often" |
| 2020s | **Machine learning and AI** in trading, credit and risk | More data, more models, and more model risk to manage |

---

## Level 1: Beginner

## 2. The time value of money

> **Real-life example:** Your bank offers 7% a year on a fixed deposit. Rs 1,00,000 today becomes about Rs 1,96,715 after 10 years. So a promise of Rs 1,96,715 in 10 years is worth only Rs 1,00,000 to you today.

Two formulas run the whole field.

- **Future value:** `FV = PV × (1 + r)ⁿ`. Money grows by the rate `r` each period for `n` periods.
- **Present value:** `PV = FV / (1 + r)ⁿ`. Future money is shrunk back to today. This is **discounting**.

Compounding more often helps a little: monthly gives Rs 2,00,966 above, and the limit, **continuous compounding**,
gives `PV × e^(rt)` = Rs 2,01,375.

A project is a list of cash flows: money out today, money in later. Its **net present value (NPV)** is the sum of every
cash flow discounted to today. If NPV is above zero, the project earns more than your rate. The **internal rate of return
(IRR)** is the rate that makes NPV exactly zero. A loan **EMI** (equated monthly instalment) is the fixed payment whose
present value equals the loan. Run `01_time_value.py`:

```text
Project NPV at 10%: Rs 4,897; IRR = 10.41%
Home loan Rs 40 lakh, 8.5%, 20 years: EMI Rs 34,713 a month, total interest Rs 4,331,103
```

Over 20 years, the interest is more than the loan itself. That one line explains why prepaying early saves so much.

## 3. Returns and volatility

A **return** is how much a price changed, as a fraction. Two ways to measure it:

- **Simple return:** `p₁/p₀ - 1`. Easy to read: "up 2%".
- **Log return:** `ln(p₁/p₀)`. Log returns **add up over time**, so a year's log return is the sum of the daily ones. Models use them for that reason.

**Volatility** is the standard deviation of returns: how much they jump around. Daily volatility times `√252` (trading days
in a year) gives yearly volatility. The square root appears because independent random steps add up their variances, not
their sizes.

> **Picture** two roads to the same town. One is a smooth highway, the other a mountain road with sharp ups and downs. Both arrive, but the mountain road is the volatile one, and some travellers get carsick on the way and get off early. Investors who panic and sell in a crash are those travellers.

Is the distribution of returns **normal** (the bell curve)? Two numbers check: **skewness** (lopsidedness) and **excess
kurtosis** (fat tails: more extreme days than a bell curve predicts). Real stock returns nearly always have fat tails. Our
made-up prices come from a normal model, so `02_returns_volatility.py` finds kurtosis near zero; run it on real data and
watch it jump.

The same script values a share with the **Gordon growth model**: if a company pays a dividend `D₁` next year that grows
at rate `g` forever, and you want return `r`, the fair price is `D₁ / (r - g)`. It only works when `r > g`, and it is very
sensitive to both: small changes in `g` move the price a lot.

## 4. Borrowing, lending and credit risk

Every loan is a bet that the borrower pays back. Lenders judge the **five Cs**: capacity (income to pay), capital (savings),
collateral (what they can take back), conditions (the economy, the purpose) and character (track record, credit score).

Two simple ratios do much of the work:

- **Loan-to-value (LTV):** loan / value of the asset. A Rs 50 lakh loan on a Rs 70 lakh flat is 71%.
- **Debt-to-income (DTI):** monthly debt payments / monthly income.

Lenders measure credit risk with three numbers: **probability of default (PD)**, **loss given default (LGD)**, the share
lost if it happens, and **exposure at default (EAD)**, the amount owed. Then **expected loss = PD × LGD × EAD**. Section 10
goes further.

---

## Level 2: Confident

## 5. Correlation and diversification

**Correlation** (from -1 to +1) measures whether two assets move together. A portfolio's volatility is not the average of
its parts: it depends on how they move together.

`σ²ₚ = Σᵢ Σⱼ wᵢ wⱼ σᵢ σⱼ ρᵢⱼ`

When correlation is below 1, some ups cancel some downs. Run `03_portfolio.py`:

```text
weights [1, 0, 0]: return 12.00%, volatility 20.00%, Sharpe 0.27
weights [0.33, 0.33, 0.33]: return 9.00%, volatility 8.47%, Sharpe 0.30
Equity+Gold minimum-variance mix: 37.2% equity; its volatility 11.40% is below both assets alone
```

The **Sharpe ratio**, `(return - risk-free rate) / volatility`, is return per unit of risk. Mixing assets raised it here.
**Exchange-traded funds (ETFs)** sell diversification cheaply: one unit holds a whole index.

> **Warning:** In a crisis, correlations jump towards 1 and diversification shrinks just when you need it. The last lines of the script show the equal mix's volatility rising from 8.5% to 12.9% when every correlation becomes 0.9. Always stress-test correlations.

## 6. Derivatives: forwards, futures and options

A **derivative** is a contract whose value comes from something else (the **underlying**: a share, an index, a currency,
wheat).

- **Forward:** agree today to buy later at a fixed price. A farmer fixes the price of next season's wheat.
- **Future:** a standard forward traded on an exchange, settled every day so neither side can run up a big unpaid loss.
- **Call option:** the right, not the duty, to buy at the **strike** price `K` by a date. Payoff `max(S - K, 0)`.
- **Put option:** the right to sell at `K`. Payoff `max(K - S, 0)`. Like insurance on a share.

Options are **non-linear**: the payoff bends at the strike. They are also **leveraged**: a small premium controls a large
amount of the underlying, so a 2% move in the index moved our call option's price by about 90% in `04_options.py`. That
cuts both ways, which is why most short-term option buyers lose money.

**Exercise style:** European options can be exercised only at the end; American ones at any time. **Put-call parity**
ties a European call and put with the same strike: `C - P = S - K·e^(-rT)`. If it fails, there is risk-free profit
(**arbitrage**), which traders remove quickly.

## 7. Pricing an option: Black-Scholes and the binomial tree

The **Black-Scholes formula** prices a European option from five inputs: price `S`, strike `K`, time `T`, interest rate `r`
and volatility `σ`. The key idea is **hedging**: you can build a mix of the share and cash that copies the option over the
next instant, so the option must cost what that mix costs. The expected return of the share drops out; only volatility
matters.

The **Greeks** measure sensitivity: **delta** (to the price), **gamma** (how delta changes), **vega** (to volatility),
**theta** (to time), **rho** (to rates). A trader who sold a call buys `delta` shares to stay neutral.

The **binomial tree** gets the same answer with arithmetic: the price goes up by `u` or down by `d` each step, and you work
backwards from the end. It can also value American options, by checking at every node whether exercising now is worth more.

```text
binomial tree,   10 steps: 231.34
binomial tree,  100 steps: 230.94
binomial tree, 1000 steps: 230.18      (Black-Scholes: 230.21)
Put K=110: European 12.81, American 14.50 (early exercise is worth 1.69)
```

---

## Level 3: Advanced

## 8. Monte Carlo

Three ways to price an option, and when to use each:

```mermaid
flowchart LR
    Q{Is there a closed-form formula?} -- "yes: European option" --> BS[Black-Scholes: instant, exact]
    Q -- "no, but early exercise matters" --> BT[Binomial tree: American options]
    Q -- "no: path-dependent or many assets" --> MC[Monte Carlo: simulate many futures]
    BS --> CHECK[Check every method against the others on a case all can price]
    BT --> CHECK
    MC --> CHECK
```

When there is no formula, simulate. Generate thousands of possible futures, compute the payoff in each, discount, and
average. The error shrinks like `1/√n`: 100 times more paths for 10 times more accuracy. Always report a confidence
interval. `05_monte_carlo.py` checks itself against Black-Scholes, then prices an **Asian option** (paid on the average
price), which has no simple formula.

## 9. Market risk: value at risk and expected shortfall

> **Real-life example:** A fund manager is asked every evening: "How much could we lose tomorrow on a bad day?" The answer, in rupees, is the fund's value at risk.

- **Value at risk (VaR) at 99%:** the loss you exceed on only 1 day in 100.
- **Expected shortfall (ES) at 99%:** the average loss on those worst days. It answers "how bad is bad", which VaR ignores.

Three ways to compute them, all in `06_risk_var.py`:

1. **Historical:** sort past daily returns and read off the worst 1%.
2. **Parametric (normal):** assume a bell curve with the past mean and volatility.
3. **Monte Carlo:** simulate from a model of returns.

```text
  historical           VaR Rs    3,011,647   ES Rs    4,498,880
  normal (parametric)  VaR Rs    2,796,720   ES Rs    3,206,912
```

The normal model understates the expected shortfall because the simulated returns have fat tails. That gap is **model
risk**: the risk that the model, not the market, is wrong. A **backtest** counts how often real losses beat yesterday's VaR;
at 99% you expect about 1 breach in 100 days. Too many breaches means the model is too optimistic.

ES is also **coherent**: the risk of two portfolios together is never more than the sum of their risks. VaR can break that
rule, which is one reason regulators moved to ES.

## 10. Credit, bonds and liquidity

**Credit.** On a book of many loans, the expected loss is the sum of `PD × LGD × EAD`, but the bank must also survive bad
years. `07_credit_and_bonds.py` simulates 300 loans: the average loss is about Rs 1.06 crore but the 99th percentile is about
Rs 1.87 crore. Capital covers the gap. If defaults move together (a recession), the gap is far larger.

**Securitisation.** Banks bundle many loans (for example mortgages) into a pool and sell slices (**tranches**) to investors: a
**mortgage-backed security**. The senior slice is paid first and is safer; the junior slice takes the first losses for a
higher return. This spreads risk, but it also creates **moral hazard**: if the lender sells the loan, it cares less whether
the borrower can pay. That is a large part of the 2008 story, and why regulators now make lenders keep a share.

**Credit spreads and CDS.** A risky bond pays more interest than a government bond; the difference is the **credit
spread**. A **credit default swap (CDS)** is insurance on a borrower: you pay a yearly fee and get paid if it defaults.

**Bonds and interest rates.** A bond's price is the present value of its coupons and face value. When rates rise, prices
fall. **Duration** is how much: a modified duration of 7 means about 7% price drop for a 1% rate rise. **Convexity**
corrects for the curve. The script's estimate is within 11 paise of the exact change.

**Liquidity and concentration risk.** An asset you cannot sell quickly at a fair price is illiquid; in a crisis, liquidity
disappears exactly when you need cash. Too much money with one borrower, sector or city is concentration risk.

## 11. Leverage, crises, model failure and ethics

**Balance-sheet leverage.** The **equity multiplier** is assets / equity. At 12.5x, an 8% fall in asset values wipes out the
owners. Banks before 2008, and LTCM in 1998, ran with high leverage and models that assumed calm correlations.

**Rent or buy, REITs.** Buying a home is a leveraged bet on property plus a stream of rent you no longer pay; compare the
EMI, maintenance and lost interest on the down payment with the rent. A **REIT** (real estate investment trust) lets you own
a slice of rent-paying buildings through a traded unit.

**Four ways to value an asset:** **fundamental** (cash flows, as in sections 2 and 3), **technical** (patterns in price and
volume), **behavioural** (how human biases move prices) and **sentiment** (news and social media mood, now often measured with
NLP models).

**Ethics.** Finance runs on trust. Well-known failures include Nick Leeson's hidden trading losses, which brought down
Barings Bank in 1995, and the LIBOR scandal, in which banks were fined for manipulating a benchmark interest rate. The
technical lesson matches the ethical one: controls, independent risk teams and honest models matter as much as clever ones.

---

## Level 4: Master's level

## 12. Stochastic calculus and risk-neutral pricing

Prices are modelled as **stochastic processes**. The workhorse is **geometric Brownian motion**:
`dS = μS dt + σS dW`, where `W` is Brownian motion. **Itô's lemma**, the chain rule for random processes, turns this into
the Black-Scholes equation. **Risk-neutral pricing** says: price any derivative as its expected payoff under a probability
where every asset grows at the risk-free rate, discounted at that rate. Monte Carlo (section 8) does exactly this. From here
you study interest-rate models (Vasicek, Hull-White), stochastic volatility (Heston), jumps, and numerical methods (finite
differences, variance reduction).

## 13. Data, machine learning and their traps

Finance data is noisy and changes over time, so ML here has special traps: **look-ahead bias** (using tomorrow's data
today), **survivorship bias** (only studying companies that still exist), and **backtest overfitting** (trying so many
strategies that one looks great by luck). Use walk-forward testing, keep a final hold-out period untouched, and count how many
ideas you tried. Good projects: credit default prediction with explainable models, volatility forecasting (GARCH against an
LSTM), and NLP sentiment from news.

## 14. Quantum computing and finance

Two links matter. **Defence:** banks hold long-lived data, so they are early movers in post-quantum migration; the risk
model is the same expected-loss thinking as this track ([Track T14](T14-post-quantum-cryptography.md), section 10).
**Attack on hard problems:** quantum amplitude estimation could speed up Monte Carlo for pricing and VaR quadratically, once
error-corrected machines exist (T14, section 14).

## 15. Roadmap

| Weeks | Do |
|---|---|
| 1 | Sections 2 and 3. Build your own EMI and SIP calculator from step 1 |
| 2 | Load 5 years of a real index's closing prices from a CSV into step 2; compare its kurtosis with the simulation |
| 3 | Section 4 and 5. Build a portfolio of three real ETFs; plot risk against return for 1,000 random mixes |
| 4 to 5 | Sections 6 and 7. Price one real index option with Black-Scholes using implied volatility; compare with the market price |
| 6 | Section 8. Add antithetic variates to step 5 and measure the error reduction |
| 7 to 8 | Section 9. Compute VaR and ES for your ETF portfolio; backtest over two years |
| 9 | Section 10. Price a bond ladder and measure its duration |
| 10 to 12 | Pick a master's project from "Try this next" |

## 16. Jobs and next steps

Quantitative analyst, risk analyst (market, credit, model risk), quantitative developer, data scientist in a bank or
fintech, and algorithmic trading developer. The common mix is maths and statistics, Python and SQL, and the ability to explain
a model's limits to people who will rely on it.

## Key terms

- **Present value**, **future value**, **discounting**, **NPV**, **IRR**, **EMI**, **continuous compounding**
- **Simple and log returns**, **volatility**, **skewness**, **kurtosis**, **fat tails**, **Gordon growth model**
- **Correlation**, **diversification**, **Sharpe ratio**, **ETF**, **minimum-variance portfolio**
- **Forward**, **future**, **call**, **put**, **strike**, **leverage**, **put-call parity**, **arbitrage**
- **Black-Scholes**, **binomial tree**, **Greeks** (delta, gamma, vega, theta, rho), **Monte Carlo**
- **VaR**, **expected shortfall**, **backtest**, **model risk**, **coherent risk measure**
- **PD**, **LGD**, **EAD**, **expected loss**, **LTV**, **securitisation**, **tranche**, **CDS**, **credit spread**, **duration**, **convexity**, **equity multiplier**, **moral hazard**

## Check yourself

1. Why do models prefer log returns to simple returns? *(Answer: log returns over several periods add up, so a long-period return is the sum of short ones, and they suit models built on normal increments.)*
2. Two assets each have 20% volatility. What is the volatility of a 50/50 mix if their correlation is 1, and if it is 0? *(Answer: 20% when correlation is 1; about 14.1% (20% / √2) when it is 0.)*
3. Why does the expected return of the share not appear in the Black-Scholes formula? *(Answer: the option can be hedged with the share, so its price is the cost of the hedge; pricing happens in the risk-neutral world where every asset earns the risk-free rate.)*
4. A risk model at 99% shows 12 breaches in 250 days. Is it good? *(Answer: no. About 2.5 are expected; 12 means it badly understates risk.)*
5. A bond has modified duration 6. Rates rise by 0.5%. Roughly what happens to its price? *(Answer: it falls by about 3%.)*

## Try this next

1. **Real data.** Replace `gbm_prices()` with a CSV of a real index and rerun steps 2, 3 and 6. Write down what changes.
2. **Implied volatility.** Given a market option price, solve Black-Scholes backwards for `σ` with bisection, as `irr()` does in step 1.
3. **Correlated defaults.** In step 7, add a common "economy" factor so defaults cluster, and watch the 99th percentile loss grow.
4. **Master's-size project.** Build a small risk engine: load a multi-asset portfolio, compute daily VaR and ES by three methods, backtest each for two years with a formal test (Kupiec), and write a two-page model-risk report.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../../guides/how-to-read-a-paper.md).

1. [Portfolio Selection](https://doi.org/10.1111/j.1540-6261.1952.tb01525.x) (Markowitz, 1952). Short and readable; rebuild its two-asset example with step 3.
2. [The Pricing of Options and Corporate Liabilities](https://doi.org/10.1086/260062) (Black and Scholes, 1973). Follow the hedging argument, then compare its formula with `black_scholes()` in step 4.
3. [Option pricing: A simplified approach](https://doi.org/10.1016/0304-405X(79)90015-1) (Cox, Ross and Rubinstein, 1979). The binomial tree; check that your tree converges as the paper says.
4. [Coherent Measures of Risk](https://doi.org/10.1111/1467-9965.00068) (Artzner, Delbaen, Eber and Heath, 1999). The four axioms; find the example where VaR fails subadditivity.
5. [Quantum Risk Analysis](https://arxiv.org/abs/1806.06893) (Woerner and Egger, 2018). Where finance meets quantum computing.
6. *Options, Futures, and Other Derivatives* (John Hull). Book. The standard text for sections 6 to 10; work its end-of-chapter problems in Python.

**Back to:** [Contents](../../reference/contents.md)
