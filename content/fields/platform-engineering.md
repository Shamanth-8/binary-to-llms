---
name: "Platform engineering"
floor: cloud
languages: [go, python, terraform, json-yaml]
books: [T9]
order: 49
---

Building the inner tools that help other developers move faster.

## What it is

In a large company every team needs servers, databases, logins and dashboards. A platform team turns those into self-service: press a button and get a safe, standard setup. Their users are fellow developers.

> **Real-life example:** A shared, well-equipped kitchen, so that each cook does not have to buy an oven.

## The main ideas

- **Golden path:** the easy, supported way
- **Self-service:** no ticket needed
- **Developer portal:** one front door
- **Templates:** a good start every time

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Learn DevOps first
2. Ask developers what slows them down
3. Automate one of those things
4. Measure whether it helped

**Build this first:** A template that creates a new project with tests and deployment ready.

### Level 2: Confident

- Interview your users, the developers
- Offer one self-service template
- Write its documentation

### Level 3: Advanced

- Internal APIs and guard rails
- Many teams on one cluster
- Measure adoption

### Level 4: Master's level

- Developer productivity research
- Organisation design
- Platform economics

**A master's-size project:** Study how one platform change affects a team, using both numbers and interviews.

## Tools you will meet

- Backstage
- Kubernetes
- Argo CD
- Terraform

## Where it can lead

- Platform engineer
- Developer experience engineer
- Infrastructure engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The SPACE of Developer Productivity](https://doi.org/10.1145/3454122.3454124) (Forsgren and others, 2021). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Team Topologies* (Skelton and Pais, first published 2019). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
