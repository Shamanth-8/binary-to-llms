# Lesson M14: Teaching machines to learn: classic AI and machine learning

**Era:** 1950 to about 2011 · **Time to read:** about 35 minutes

## What you'll learn

- The difference between AI, machine learning and deep learning
- Rule-based AI vs learning from data, and why the second won
- The "AI winters" and what caused them
- The main types of machine learning, with plain examples
- The core workflow and vocabulary every ML job uses

---

## 1. Three words that get mixed up

```
Artificial Intelligence (AI)        — any technique that makes machines act "smart"
 └─ Machine Learning (ML)           — systems that learn patterns from data
     └─ Deep Learning (DL)          — ML with many-layered neural networks
         └─ Large Language Models   — deep learning models trained on huge text data
```

Everything in this guide from here on lives inside that nesting.

## 2. The early dream (1950s–1960s)

| Year | Milestone |
|---|---|
| 1950 | Alan Turing's paper "Computing Machinery and Intelligence" asks "Can machines think?" and proposes the imitation game (the **Turing test**) |
| 1956 | The **Dartmouth workshop** (John McCarthy, Marvin Minsky, Claude Shannon, Nathaniel Rochester). The proposal, written in 1955, coined the term "artificial intelligence" |
| 1958 | Frank Rosenblatt's **perceptron**: a simple artificial neuron that could learn from examples |
| 1959 | Arthur Samuel, who built a checkers program that improved by playing, popularises the term **"machine learning"** |
| 1966 | **ELIZA** (Joseph Weizenbaum), a chatbot that mimicked a therapist with simple pattern matching. People got emotionally attached even though it understood nothing |

Early researchers were wildly optimistic, predicting human-level AI within a generation.

## 3. Two approaches: rules vs learning

### Symbolic AI (rules)

Write down knowledge as explicit rules:

```
IF temperature > 38 AND has_cough THEN suggest "possible flu"
```

This led to **expert systems** in the 1970s–80s, which encoded specialists' knowledge into thousands of rules (for example MYCIN for diagnosing blood infections, XCON for configuring computer orders). LISP and Prolog were the favourite languages.

**Problem:** the real world has too many exceptions. You can't write rules for recognising a cat in a photo, or understanding sarcasm. Rule systems were brittle and expensive to maintain.

### Machine learning (data)

Instead of writing rules, show the computer many **examples** and let it **find the pattern** itself.

```
Traditional programming:   rules + data  → answers
Machine learning:          data + answers → rules (a "model")
```

Want spam detection? Don't write rules about spammy words; give the system 100,000 emails labelled "spam" or "not spam" and let it learn which features matter.

## 4. The AI winters

Hype ran ahead of results twice, and funding collapsed:

- **First winter (roughly 1974–1980).** Early systems couldn't handle real-world problems. In 1969 Minsky and Papert's book *Perceptrons* showed a single-layer perceptron can't learn even simple functions like XOR, which cooled interest in neural networks. The UK's 1973 Lighthill Report criticised AI's progress; governments cut funding.
- **Second winter (roughly 1987–1993).** Expert systems proved costly and brittle; the specialised LISP-machine market collapsed.

Lesson for today: real progress was happening underneath, but promises outran what the hardware and data of the time could deliver.

## 5. The quiet comeback: statistical ML (1990s–2000s)

As computers got faster and digital data grew, researchers focused on **statistics**: practical methods with solid maths. Key milestones:

- **1986**: Rumelhart, Hinton and Williams popularise **backpropagation**, an efficient way to train multi-layer neural networks (it solved the XOR problem). More in Lesson 15.
- **1990s**: **Support Vector Machines** (SVMs), decision trees, and Bayesian methods become workhorses.
- **1997**: IBM's **Deep Blue** beats world chess champion Garry Kasparov, mostly through brute-force search and handcrafted evaluation rather than learning.
- **2001**: Leo Breiman's **random forests**.
- **2000s**: ML quietly powers spam filters, search ranking, product recommendations (Amazon), credit scoring and fraud detection.
- **2006–2010**: the Netflix Prize (a $1M competition to improve movie recommendations) popularises ML competitions; **Kaggle** launches in 2010.
- **2011**: IBM **Watson** wins the quiz show *Jeopardy!*.

The Python data stack arrives in this period: **NumPy** (2006), **pandas** (started 2008), **matplotlib** (2003), **scikit-learn** (begun 2007, first public release 2010), IPython notebooks (2011, later **Jupyter**, 2014).

## 6. The three main types of machine learning

### Supervised learning: learn from labelled examples

You have inputs and the correct answers.

- **Classification**: predict a category. *Is this email spam? Will this customer churn? Is this tumour malignant?*
- **Regression**: predict a number. *What price will this flat sell for? How many minutes until delivery?*

### Unsupervised learning: find structure without answers

You have inputs but no labels.

- **Clustering**: group similar things. *Segment customers into types.* (k-means)
- **Dimensionality reduction**: compress many features into a few. (PCA)
- **Anomaly detection**: find unusual items. *Flag strange transactions.*

### Reinforcement learning (RL): learn by trial and reward

An **agent** takes actions in an **environment** and gets **rewards**. Over many tries it learns a strategy. Used for games (AlphaGo, 2016), robotics, and later for tuning LLMs (RLHF, Lesson 18).

(There's also **semi-supervised** and **self-supervised** learning. Self-supervised learning, where the data supplies its own labels, like "predict the next word", is the secret behind LLMs.)

## 7. Classic algorithms in one line each

| Algorithm | Idea |
|---|---|
| **Linear regression** | Fit a straight line (or plane) through the data |
| **Logistic regression** | Like linear regression, but squashes output into a probability for yes/no |
| **k-Nearest Neighbours** | Predict by looking at the most similar past examples |
| **Decision tree** | A flowchart of yes/no questions learned from data |
| **Random forest** | Many decision trees vote; more accurate and robust |
| **Gradient boosting** (XGBoost 2014, LightGBM 2016) | Trees built one after another, each fixing the last one's mistakes. Still often the best choice for tabular (spreadsheet-like) data |
| **SVM** | Find the boundary that separates classes with the widest margin |
| **Naive Bayes** | Probability-based; fast and good for text like spam |
| **k-means** | Group points into k clusters around centres |
| **PCA** | Find the directions with most variation to compress data |

## 8. The ML workflow

Almost every ML project, from a college project to a bank's fraud model, follows this loop:

1. **Define the problem.** What exactly are we predicting, and how will it be used?
2. **Collect data.**
3. **Clean and explore** (EDA): missing values, outliers, plots. Often most of the work.
4. **Feature engineering**: turn raw data into useful inputs (e.g. "days since last purchase").
5. **Split data**: **training set** (to learn), **validation set** (to tune), **test set** (final honest check).
6. **Train** a model.
7. **Evaluate** with suitable metrics.
8. **Tune** and repeat.
9. **Deploy** (an API, a batch job) and **monitor** (data changes over time, called **drift**).

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(n_estimators=200, random_state=42)
model.fit(X_train, y_train)
print(accuracy_score(y_test, model.predict(X_test)))   # typically around 0.95+
```

## 9. Vocabulary you'll use daily

- **Features** (inputs, X) and **label/target** (output, y)
- **Model**: the learned function; **parameters**: numbers it learns; **hyperparameters**: settings you choose (number of trees, learning rate)
- **Loss function**: how wrong the model is; training tries to make it small
- **Overfitting**: memorising training data, failing on new data (like memorising past exam answers). **Underfitting**: too simple to capture the pattern
- **Bias–variance trade-off**: too simple (high bias) vs too sensitive (high variance)
- **Regularisation**: penalising complexity to reduce overfitting
- **Cross-validation**: rotating which part of the data is used for validation for a more reliable score
- **Metrics**:
  - **Accuracy**: share of correct predictions (misleading when classes are imbalanced: if 99% of transactions are normal, predicting "normal" always gives 99% accuracy and catches no fraud)
  - **Precision**: of the items flagged, how many were right
  - **Recall**: of the real positives, how many were caught
  - **F1**: balance of precision and recall
  - **ROC-AUC**: how well the model ranks positives above negatives
  - **RMSE / MAE**: typical error size for regression

## 10. The limit of classic ML

Classic ML works brilliantly on **structured data** (tables). But for images, audio and language, humans had to hand-design features (edges in images, word counts in text), and progress was slow. The breakthrough that removed that bottleneck, by letting models learn their own features, is deep learning.

---

## Check yourself

1. What's the difference between traditional programming and machine learning, in one line each?
2. Give one example each of classification, regression and clustering.
3. Why can 99% accuracy be a terrible score?
4. What caused the AI winters?

**Previous:** [Lesson 13](13-how-modern-software-is-built.md) · **Next:** [Lesson 15: Deep learning: neural networks wake up](15-deep-learning.md)
