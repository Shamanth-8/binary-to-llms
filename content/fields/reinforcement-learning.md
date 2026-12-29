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

## Learn it, level by level

**1. Beginner.** Reinforcement learning (RL) learns by trying: an **agent** takes **actions** in an **environment**, gets **rewards**, and slowly learns which actions pay off. It is how game-playing programs and some robots learn.

**2. Confident.** Key ideas: **states**, **actions**, **rewards**, a **policy** (what to do in each state) and **value** (how good a state is in the long run). **Q-learning** keeps a table of how good each action is in each state. Agents must balance **exploring** new actions and **exploiting** what works.

**3. Advanced.** Advanced work: deep RL (replacing the table with a neural network), policy-gradient methods, reward design, simulation for robots, and RL from human feedback, which is used to tune LLMs.

**4. Master's level.** Master's level: convergence theory, offline RL, multi-agent settings, safe exploration and sample efficiency.

## See it in code

```python
import random
random.seed(1)

# A corridor of 6 cells. Start at 0; the reward is at cell 5. Actions: 0 = left, 1 = right.
Q = [[0.0, 0.0] for _ in range(6)]
alpha, gamma, eps = 0.5, 0.9, 0.2
for episode in range(200):
    s = 0
    while s != 5:
        a = random.randrange(2) if random.random() < eps else max((0, 1), key=lambda x: Q[s][x])
        s2 = max(0, s - 1) if a == 0 else s + 1
        r = 10 if s2 == 5 else -1                      # each step costs a little
        Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])
        s = s2
print("learned policy:", ["right" if q[1] > q[0] else "left" for q in Q[:5]])
print("value of going right from the start:", round(Q[0][1], 2))
```

**What you should see:** After 200 tries the agent has learned to go right in every cell. Nobody told it the rule: it found it from rewards.

```text
learned policy: ['right', 'right', 'right', 'right', 'right']
value of going right from the start: 3.12
```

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
