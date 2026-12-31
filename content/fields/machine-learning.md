---
name: "Machine learning"
floor: ai
languages: [python, r, julia, cpp]
books: [M14, T6, C11]
order: 35
---

Programs that learn rules from examples instead of being told.

## What it is

You show the computer many examples with the right answers and it adjusts itself until its guesses are good. The real test is new examples it has never seen. Good data and honest testing matter more than a clever model.

> **Real-life example:** Your email learned what spam looks like from messages people marked as spam.

## The main ideas

- **Feature:** a fact the model may use
- **Label:** the right answer
- **Training and test sets:** practice and exam
- **Overfitting:** memorising instead of learning
- **Baseline:** the simple guess you must beat

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Python basics
2. Predict a number
3. Sort things into groups
4. Measure fairly
5. Tune and explain

**Build this first:** Predict which passengers survived the Titanic, then explain your model.

### Level 2: Confident

- Split data honestly
- Compare several models
- Explain a wrong prediction

### Level 3: Advanced

- Bias and variance
- Trees, boosting and kernels
- Leakage, imbalance and calibration

### Level 4: Master's level

- Learning theory
- Probabilistic models
- Optimisation and generalisation

**A master's-size project:** Reproduce the main table of one paper and report every place your numbers differ.

## Learn it, level by level

**1. Beginner.** Machine learning means learning a rule from examples instead of writing it by hand. In **supervised** learning every example has an answer (spam or not, a price); in **unsupervised** learning the program finds groups by itself.

**2. Confident.** Split data into **training** and **test** sets and judge only on the test set. Know the basic models: linear and logistic regression, decision trees, k-nearest neighbours, k-means. **Overfitting** is memorising the training data instead of learning the pattern.

**3. Advanced.** Advanced practice: feature engineering, cross-validation, regularisation, ensembles (random forests, gradient boosting), metrics that fit the problem (precision, recall, AUC), and handling data that drifts over time.

**4. Master's level.** Master's level: learning theory (bias and variance, generalisation bounds), probabilistic models, optimisation, and fairness and robustness.

## See it in code

```python
import random
random.seed(3)

# Made-up fruit: (weight in grams, sweetness 1-10) -> label
def fruit(kind):
    return ((random.gauss(150, 20), random.gauss(7, 1)), "apple") if kind == 0 else \
           ((random.gauss(120, 15), random.gauss(4, 1)), "lemon")
data = [fruit(i % 2) for i in range(200)]
train, test = data[:150], data[150:]

def knn(point, k=5):
    near = sorted(train, key=lambda ex: (ex[0][0] - point[0]) ** 2 / 400 + (ex[0][1] - point[1]) ** 2)[:k]
    labels = [label for _, label in near]
    return max(set(labels), key=labels.count)

correct = sum(knn(x) == y for x, y in test)
print(f"k-nearest neighbours: {correct}/{len(test)} test fruits labelled correctly")
print("a 140 g fruit with sweetness 6.5 looks like an", knn((140, 6.5)))
```

**What you should see:** Most test fruits labelled correctly by looking at the five most similar training fruits, and a sensible guess for a new one. That is supervised learning in twelve lines.

```text
k-nearest neighbours: 47/50 test fruits labelled correctly
a 140 g fruit with sweetness 6.5 looks like an apple
```

## Tools you will meet

- scikit-learn
- pandas
- XGBoost
- Jupyter

## Where it can lead

- Machine learning engineer
- Data scientist
- Applied scientist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Random Forests](https://doi.org/10.1023/a:1010933404324) (Breiman, 2001). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Support-vector networks](https://doi.org/10.1007/bf00994018) (Cortes and others, 1995). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [XGBoost: A Scalable Tree Boosting System](https://arxiv.org/abs/1603.02754) (Chen and others, 2016). Paper. Read it with a question in mind: what has changed since it was published?
4. *Pattern Recognition and Machine Learning* (Bishop, first published 2006). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
