---
name: "Site reliability engineering"
floor: cloud
languages: [go, python, bash]
books: [T9, C9]
order: 47
---

Keeping large services running, using engineering rather than heroics.

## What it is

Site reliability engineering began at Google. Teams choose how reliable a service should be, measure it and spend the remaining room for failure on new features. When things break, they write down what happened without blaming anyone.

> **Real-life example:** Aviation studies every near miss so that the same thing does not happen twice.

## The main ideas

- **SLO:** the reliability you promise
- **Error budget:** how much failure is allowed
- **On call:** whose phone rings
- **Runbook:** steps for a known problem
- **Blameless review:** fix the system, not the person

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Add a health check
2. Measure errors and speed
3. Set a target
4. Write a runbook
5. Practise a failure

**Build this first:** Put a dashboard and one useful alert on your own web app.

### Level 2: Confident

- Choose good measures of health
- Write a runbook
- Review a small outage

### Level 3: Advanced

- Error budgets
- Overload and retries
- Failure practice on purpose

### Level 4: Master's level

- Reliability modelling
- Studies of real outages
- Human factors on call

**A master's-size project:** Collect fifty public outage reports, sort their causes and test one common belief against them.

## Tools you will meet

- Prometheus
- Grafana
- PagerDuty
- Load testing tools

## Where it can lead

- Site reliability engineer
- Production engineer
- Operations lead

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. *Why Do Computers Stop and What Can Be Done About It?* (Gray, first published 1985). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
2. [Metastable failures in distributed systems](https://doi.org/10.1145/3458336.3465286) (Bronson and others, 2021). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
3. *Site Reliability Engineering* (Beyer, Jones, Petoff and Murphy, first published 2016). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
