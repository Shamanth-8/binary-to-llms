---
name: "Reinforcement learning"
floor: ai
languages: [python, cpp]
books: [M18, C11]
order: 41
---

Learning by trying, with rewards for doing well.

## What it is

An agent acts, sees what happens and receives a reward or a penalty. Over many tries it finds a good strategy. It has mastered games and helps to train chat models, but a badly chosen reward can teach very strange behaviour.

> **Real-life example:** Teaching a dog to sit with treats: nobody explains, the dog works it out.

## The main ideas

- **Agent:** the learner
- **Environment:** the world it acts in
- **Reward:** the score
- **Policy:** its strategy
- **Exploration:** trying something new

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Solve a small grid maze
2. Balance a pole
3. Learn a simple game
4. Change the reward and watch

**Build this first:** An agent that learns noughts and crosses by playing itself.

### Level 2: Confident

- Write Q-learning for a small grid
- Plot rewards over several runs
- Shape a reward carefully

### Level 3: Advanced

- Policy gradients and actor-critic
- Exploration
- Learning from logged data

### Level 4: Master's level

- Theory of Markov decision processes
- Several agents
- Learning from human preference

**A master's-size project:** Reproduce one result with ten random seeds and report how much luck was involved.

## Tools you will meet

- Gymnasium
- Stable-Baselines3
- PyTorch

## Where it can lead

- Reinforcement learning engineer
- Robotics researcher
- Game AI developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Human-level control through deep reinforcement learning](https://doi.org/10.1038/nature14236) (Mnih and others, 2015). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Proximal Policy Optimization Algorithms](https://arxiv.org/abs/1707.06347) (Schulman and others, 2017). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Mastering the game of Go with deep neural networks and tree search](https://doi.org/10.1038/nature16961) (Silver and others, 2016). Paper. Read it with a question in mind: what has changed since it was published?
4. *Reinforcement Learning: An Introduction* (Sutton and Barto, first published 1998). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
