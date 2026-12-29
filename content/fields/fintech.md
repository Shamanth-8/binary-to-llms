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
