---
name: "AI safety and evaluation"
floor: ai
languages: [python]
books: [M18, M24]
order: 44
---

Making sure AI does what people really want, safely.

## What it is

Powerful systems can be wrong with confidence, unfair to some groups or used to cause harm. Safety work tests for these problems before release, studies what happens inside models and designs training that keeps them honest and helpful.

> **Real-life example:** Crash tests for cars: you try to break it on purpose, in a safe place, before anyone drives it.

## The main ideas

- **Alignment:** doing what was meant
- **Red teaming:** attacking your own system
- **Benchmark:** a shared exam
- **Interpretability:** looking inside the model
- **Bias:** treating groups unfairly

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Learn how models are trained
2. Write fifty tricky test questions
3. Score two models
4. Read published safety reports

**Build this first:** A test set that checks whether a chatbot admits when it does not know.

### Level 2: Confident

- Write a careful test set
- Red-team a model with a plan
- Report failures clearly

### Level 3: Advanced

- Evaluation statistics
- Reward hacking
- Robustness to attack

### Level 4: Master's level

- Interpretability of networks
- Oversight of systems stronger than the judge
- Governance and risk

**A master's-size project:** Pick one failure, build a measurement for it that others can repeat, and test two models.

## Learn it, level by level

**1. Beginner.** AI safety is about making AI systems do what people actually want, without causing harm. Even simple models can fail in surprising ways when the data or the goal is slightly wrong.

**2. Confident.** Learn to **evaluate**: test models on hard cases, not only averages; check for bias across groups; look for **shortcut learning** where a model uses the wrong clue. For LLMs, test for wrong facts, unsafe advice and **prompt injection**.

**3. Advanced.** Advanced work: red-teaming, robustness to adversarial inputs, interpretability (what features a model uses), monitoring in production, and policies for human oversight.

**4. Master's level.** Master's level: alignment research (learning from human feedback, scalable oversight), mechanistic interpretability, and the governance of frontier AI.

## See it in code

```python
# A loan model looks accurate overall. Is it equally good for everyone?
results = [  # (group, approved_by_model, should_be_approved)
    *[("city", 1, 1)] * 45, *[("city", 0, 0)] * 40, *[("city", 1, 0)] * 5, *[("city", 0, 1)] * 10,
    *[("rural", 1, 1)] * 10, *[("rural", 0, 0)] * 15, *[("rural", 0, 1)] * 25,
]
def rates(rows):
    acc = sum(p == y for _, p, y in rows) / len(rows)
    missed = sum(1 for _, p, y in rows if y == 1 and p == 0) / max(1, sum(1 for *_, y in rows if y == 1))
    return acc, missed

print(f"overall: accuracy {rates(results)[0]:.0%}")
for g in ("city", "rural"):
    acc, missed = rates([r for r in results if r[0] == g])
    print(f"{g:5}: accuracy {acc:.0%}, good applicants wrongly refused {missed:.0%}")
```

**What you should see:** Overall accuracy looks fine, but good rural applicants are refused far more often than city ones. Safety work starts by splitting results like this.

```text
overall: accuracy 73%
city : accuracy 85%, good applicants wrongly refused 18%
rural: accuracy 50%, good applicants wrongly refused 71%
```

## Tools you will meet

- Evaluation libraries
- TransformerLens
- Public benchmarks

## Where it can lead

- AI safety researcher
- Evaluation engineer
- Policy analyst

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Concrete Problems in AI Safety](https://arxiv.org/abs/1606.06565) (Amodei and others, 2016). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Constitutional AI: Harmlessness from AI Feedback](https://arxiv.org/abs/2212.08073) (Bai and others, 2022). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Deep reinforcement learning from human preferences](https://arxiv.org/abs/1706.03741) (Christiano and others, 2017). Paper. Read it with a question in mind: what has changed since it was published?
4. [Explaining and Harnessing Adversarial Examples](https://arxiv.org/abs/1412.6572) (Goodfellow and others, 2014). Paper. Compare it with the one before. What does it do better, and what does it give up?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
