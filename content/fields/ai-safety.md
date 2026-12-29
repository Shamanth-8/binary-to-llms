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
