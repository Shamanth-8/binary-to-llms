---
name: "Finance and trading technology"
floor: frontier
languages: [python, cpp, java, csharp, ocaml, sql]
books: [T5, T2, T15]
order: 72
---

Software that moves, counts and protects money.

## What it is

It ranges from payment apps to systems that trade in millionths of a second. Money must be exact, every step must be recorded and the law is strict. Quantitative analysts build models of markets, and most simple ideas lose money once fees are counted.

> **Real-life example:** When you pay by phone, several companies check, approve and record it in a couple of seconds.

## The main ideas

- **Ledger:** every entry has a match
- **Exact decimals:** never use rounding numbers for money
- **Backtest:** trying a strategy on old data
- **Risk:** how much could be lost
- **Compliance:** following the law

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Build a small ledger
2. Use a payment sandbox
3. Analyse old prices
4. Test a simple strategy with fees
5. Learn about risk

**Build this first:** A ledger where every transfer balances to zero.

### Level 2: Confident

- Store money exactly
- Make payments safe to retry
- Test a strategy with fees

### Level 3: Advanced

- Double-entry systems at scale
- Fraud detection
- Order books

### Level 4: Master's level

- Stochastic calculus and pricing
- Market microstructure
- Backtests that do not fool you

**A master's-size project:** Test one published trading idea on new data with realistic costs. This is study, not advice.

## Learn it, level by level

**1. Beginner.** Fintech is software that moves, counts and protects money: UPI apps, digital banks, lending, insurance and trading platforms. Correctness and security matter more than anywhere else, because mistakes cost real money.

**2. Confident.** Basics: never store money as floating-point numbers (use integer paise or decimals), make every payment **idempotent** so a retry cannot charge twice, keep an audit trail, and **reconcile** your records with the bank's every day.

**3. Advanced.** Advanced work: payment rails and APIs, ledgers with double-entry bookkeeping, fraud detection, KYC and regulation, low-latency trading systems, and high availability.

**4. Master's level.** Master's level: market microstructure, risk models (see T15), and the security of financial infrastructure, including post-quantum migration (see T14).

## See it in code

```python
from decimal import Decimal

print("float:", 0.1 + 0.2, "| Decimal:", Decimal("0.1") + Decimal("0.2"))

processed = {}
def pay(idempotency_key, amount_paise, to):
    """A retry with the same key returns the first result instead of paying again."""
    if idempotency_key in processed:
        return processed[idempotency_key] + " (duplicate ignored)"
    processed[idempotency_key] = f"paid Rs {amount_paise / 100:.2f} to {to}"
    return processed[idempotency_key]

print(pay("order-7781", 49_900, "BookStore"))
print(pay("order-7781", 49_900, "BookStore"))      # the app retried after a timeout
```

**What you should see:** Floats give 0.30000000000000004 while Decimal gives exactly 0.3, and the retried payment is ignored instead of charging twice. Every payment system needs both habits.

```text
float: 0.30000000000000004 | Decimal: 0.3
paid Rs 499.00 to BookStore
paid Rs 499.00 to BookStore (duplicate ignored)
```

## Tools you will meet

- PostgreSQL
- pandas
- Payment sandboxes
- QuantLib

## Where it can lead

- Fintech engineer
- Quantitative developer
- Payments engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The Pricing of Options and Corporate Liabilities](https://doi.org/10.1086/260062) (Black and others, 1973). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Portfolio Selection](https://doi.org/10.1111/j.1540-6261.1952.tb01525.x) (Markowitz, 1952). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Options, Futures, and Other Derivatives* (Hull, first published 1989). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
