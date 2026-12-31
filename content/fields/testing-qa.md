---
name: "Testing and quality assurance"
floor: craft
languages: [python, java, typescript, javascript]
books: [M13]
order: 62
---

Finding problems before your users do.

## What it is

Automatic tests check that code still does what it should after every change. Testers also explore by hand, asking what happens if someone does something odd. Good tests let a team change things without fear.

> **Real-life example:** Tasting the soup while cooking instead of waiting for guests to complain.

## The main ideas

- **Unit test:** one small piece
- **Integration test:** pieces together
- **End-to-end test:** the whole thing, like a user
- **Edge case:** the odd input
- **Regression:** an old bug that returns

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Test one function
2. Test the odd cases
3. Test a web page
4. Run tests on every push
5. Learn to write a clear bug report

**Build this first:** Write tests for a function that decides whether a year is a leap year.

### Level 2: Confident

- Cover the edge cases
- Test a web page automatically
- Write reports others can follow

### Level 3: Advanced

- Property-based testing
- Fix unreliable tests
- Test speed and security

### Level 4: Master's level

- Mutation testing
- Automatic test generation
- The problem of knowing the right answer

**A master's-size project:** Compare the bugs found by hand-written, property-based and generated tests on the same code.

## Learn it, level by level

**1. Beginner.** Testing finds problems before users do. Quality assurance (QA) is the wider job of making sure the product does what it should, for real users, in real conditions.

**2. Confident.** Learn the test pyramid: many fast **unit** tests, fewer **integration** tests, and a few **end-to-end** tests that drive the real app. Write tests for edge cases: empty input, huge input, wrong types, boundaries.

**3. Advanced.** Advanced work: test automation frameworks (pytest, Playwright), property-based testing, mocking, performance and load testing, test data management, and measuring what tests actually cover.

**4. Master's level.** Master's level: mutation testing, fuzzing, formal verification and research on flaky tests.

## See it in code

```python
import random

def apply_discount(price, percent):
    """Return the price after a discount. Bug hunt: what goes wrong?"""
    return price - price * percent / 100

# Property-based testing: try many random inputs and check rules that must always hold.
random.seed(0)
problems = []
for _ in range(1000):
    price, pct = random.uniform(0, 5000), random.uniform(-20, 120)
    result = apply_discount(price, pct)
    if not (0 <= result <= price):
        problems.append((round(price, 2), round(pct, 1), round(result, 2)))
print(f"{len(problems)} of 1000 random cases broke the rules, e.g. {problems[:2]}")
print("fix: reject percentages below 0 or above 100")
```

**What you should see:** Random inputs quickly find discounts below 0% (price goes up) and above 100% (price goes negative): bugs a few hand-written tests might miss.

```text
301 of 1000 random cases broke the rules, e.g. [(4548.73, 117.6, -800.12), (4051.09, 106.3, -255.35)]
fix: reject percentages below 0 or above 100
```

## Tools you will meet

- pytest
- JUnit
- Playwright
- Postman

## Where it can lead

- QA engineer
- Test automation engineer
- Software developer in test

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [QuickCheck: a lightweight tool for random testing of Haskell programs](https://doi.org/10.1145/351240.351266) (Claessen and others, 2000). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [An Empirical Analysis of Flaky Tests](https://doi.org/10.1145/2635868.2635920) (Luo and others, 2014). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [The Oracle Problem in Software Testing: A Survey](https://doi.org/10.1109/tse.2014.2372785) (Barr and others, 2015). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
