---
name: "Cloud computing"
floor: cloud
languages: [go, python, terraform, bash]
books: [T9, M13]
order: 45
---

Renting computers by the minute instead of buying them.

## What it is

Cloud companies run huge buildings full of machines, and you use as much as you need through a website or code. You can rent a bare machine, a managed database or just a function that runs when called. Costs grow quietly, so set a budget alert first.

> **Real-life example:** Using a taxi instead of owning a car: you pay per trip and somebody else does the repairs.

## The main ideas

- **Virtual machine:** a rented computer
- **Object storage:** endless space for files
- **Region:** where the building is
- **Serverless:** only pay while code runs
- **Shared responsibility:** what they secure and what you must

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Set a budget alert
2. Host a static page
3. Run one small server
4. Add a database
5. Describe it all in Terraform

**Build this first:** Host a personal site with your own domain name.

### Level 2: Confident

- Set up a private network
- Use managed storage and a database
- Describe it all in code

### Level 3: Advanced

- Design for a failed region
- Control cost
- Lock down access

### Level 4: Master's level

- Datacentre scheduling
- Serverless internals
- Economics of shared machines

**A master's-size project:** Run one workload on servers and on functions, then compare cost and delay at several loads.

## Tools you will meet

- AWS
- Microsoft Azure
- Google Cloud
- Terraform

## Where it can lead

- Cloud engineer
- Solutions architect
- Cloud consultant

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A view of cloud computing](https://doi.org/10.1145/1721654.1721672) (Armbrust and others, 2010). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Large-scale cluster management at Google with Borg](https://doi.org/10.1145/2741948.2741964) (Verma and others, 2015). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [The tail at scale](https://doi.org/10.1145/2408776.2408794) (Dean and others, 2013). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
