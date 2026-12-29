---
name: "Data science"
floor: data
languages: [python, r, sql, julia]
books: [T5, M14]
order: 31
---

Using statistics and code to find patterns and test ideas.

## What it is

Data science goes a step past analysis: it predicts, and it checks whether a pattern is real or just luck. The method is scientific: form an idea, test it fairly and be honest about doubt.

> **Real-life example:** A shop shows a new page to half its visitors and the old page to the rest, then compares the sales fairly.

## The main ideas

- **Sample:** a part that stands for the whole
- **Correlation is not cause:** two things can move together by chance
- **A/B test:** a fair comparison
- **Model:** a simplified copy of reality
- **Uncertainty:** how sure you are

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Python and pandas
2. Statistics
3. Charts
4. A simple prediction
5. Explain it to a non-expert

**Build this first:** Predict house prices from size and location, and say how wrong you usually are.

### Level 2: Confident

- Clean messy data
- Fit and check a simple model
- Run a fair A/B test

### Level 3: Advanced

- Regression in depth
- Resampling and Bayesian methods
- Communicate uncertainty

### Level 4: Master's level

- Causal inference
- Hierarchical models
- Reproducible research practice

**A master's-size project:** Estimate a cause from observational data in two ways, state every assumption and test how fragile the answer is.

## Learn it, level by level

**1. Beginner.** Data science uses statistics and code to find patterns and test ideas. The first tools are **descriptive statistics** (mean, spread), **probability**, and plots that let you look before you model.

**2. Confident.** A **model** learns a rule from examples. Always keep a **test set** the model never sees while learning, and judge it only there; otherwise you measure memory, not skill. Start with simple models such as linear regression, and compare against a baseline.

**3. Advanced.** Advanced work means feature engineering, cross-validation, handling imbalanced data, explaining models (feature importance, SHAP), and running experiments whose results hold up when repeated.

**4. Master's level.** Master's level: statistical learning theory, Bayesian methods, causal inference, and reproducing research results from papers.

## See it in code

```python
import random
random.seed(1)

# Made-up data: flat size (sq ft) -> rent (Rs), with noise.
sizes = [random.randint(400, 1600) for _ in range(60)]
rents = [8000 + 18 * s + random.gauss(0, 2500) for s in sizes]
train, test = list(zip(sizes, rents))[:45], list(zip(sizes, rents))[45:]

# Least-squares line, fitted on the training set only.
xs, ys = zip(*train)
mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
slope = sum((x - mx) * (y - my) for x, y in train) / sum((x - mx) ** 2 for x in xs)
intercept = my - slope * mx

def r2(data):
    m = sum(y for _, y in data) / len(data)
    ss_res = sum((y - (intercept + slope * x)) ** 2 for x, y in data)
    ss_tot = sum((y - m) ** 2 for _, y in data)
    return 1 - ss_res / ss_tot

print(f"rent = {intercept:,.0f} + {slope:.1f} x size")
print(f"R^2 on training data {r2(train):.2f}, on unseen test data {r2(test):.2f}")
print(f"predicted rent for 1,000 sq ft: Rs {intercept + slope * 1000:,.0f}")
```

**What you should see:** A fitted line close to the true rule (about 8,000 + 18 x size), and an R-squared on the test set. The test number is the honest one.

```text
rent = 8,095 + 17.3 x size
R^2 on training data 0.86, on unseen test data 0.89
predicted rent for 1,000 sq ft: Rs 25,394
```

## Tools you will meet

- Jupyter
- pandas
- scikit-learn
- matplotlib

## Where it can lead

- Data scientist
- Statistician
- Experimentation analyst

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Statistical Modeling: The Two Cultures](https://doi.org/10.1214/ss/1009213726) (Breiman, 2001). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Why Most Published Research Findings Are False](https://doi.org/10.1371/journal.pmed.0020124) (Ioannidis, 2005). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *An Introduction to Statistical Learning* (James, Witten, Hastie and Tibshirani, first published 2013). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
