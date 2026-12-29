---
name: "MLOps"
floor: ai
languages: [python, bash, terraform, go]
books: [T6, T9]
order: 42
---

Keeping AI models healthy after launch.

## What it is

A model that worked in a notebook must run every day for real users, and the world keeps changing around it. MLOps teams automate training, testing and release, record which data made which model, and watch for quality slipping.

> **Real-life example:** A fraud detector trained last year misses this year's tricks unless somebody notices and retrains it.

## The main ideas

- **Model registry:** a library of versions
- **Drift:** the world has changed
- **Reproducibility:** getting the same result again
- **Monitoring:** watching quality, speed and cost
- **Rollback:** returning to the last good version

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Save a model to a file
2. Serve it as an API
3. Put it in Docker
4. Track experiments
5. Watch it in use

**Build this first:** Serve your house price model as a web API with a health check.

### Level 2: Confident

- Track experiments
- Serve a model behind an API
- Version data and code together

### Level 3: Advanced

- Detect drift
- Release to a few users first
- Feature stores and pipelines

### Level 4: Master's level

- Efficient serving systems
- Reproducibility at scale
- Hidden costs of ML systems

**A master's-size project:** Follow one live model for a month, inject a realistic change and measure how fast you notice.

## Tools you will meet

- MLflow
- Docker
- Kubernetes
- Weights and Biases

## Where it can lead

- MLOps engineer
- ML platform engineer
- Machine learning engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Clipper: A Low-Latency Online Prediction Serving System](https://arxiv.org/abs/1612.03079) (Crankshaw and others, 2016). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180) (Kwon and others, 2023). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Designing Machine Learning Systems* (Huyen, first published 2022). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
