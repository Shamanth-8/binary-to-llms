---
name: "Software architecture and system design"
floor: craft
languages: [java, go, csharp, python]
books: [C9, T2]
order: 61
---

The big decisions that are hard to change later.

## What it is

An architect decides which parts a system has, how they talk and what happens when one fails. Every choice trades something away: speed for safety, simplicity for flexibility. The best design is often the simplest one that will do.

> **Real-life example:** Deciding where the stairs and water pipes go before the walls are built.

## The main ideas

- **Trade-off:** every choice costs something
- **Coupling:** how tightly parts are tied
- **Monolith and services:** one program or many
- **Load balancer:** sharing out visitors
- **Scalability:** coping with growth

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Draw a system you use
2. Estimate its traffic
3. Find what breaks first
4. Design a link shortener
5. Compare with others

**Build this first:** Design a link shortener on one page: parts, data and what happens on failure.

### Level 2: Confident

- Draw a system's parts
- Write down a decision and its reasons
- Estimate load

### Level 3: Advanced

- Events, queues and consistency
- Evolve a large system
- Review others' designs

### Level 4: Master's level

- Methods for evaluating architecture
- Formal descriptions
- How architectures decay

**A master's-size project:** Recover the architecture of an open-source system from its code and compare it with its documents.

## Learn it, level by level

**1. Beginner.** Architecture is the set of big decisions that are hard to change later: how a system is split into parts, how the parts talk, and where data lives.

**2. Confident.** Common shapes: a well-structured **monolith**, layered architecture, **microservices**, and event-driven systems. Every choice is a trade-off between simplicity, speed, cost and how teams work. Write decisions down with their reasons.

**3. Advanced.** Advanced work: system design (load balancers, caches, queues, databases), scalability and reliability patterns, API design, and evolving a system without stopping it.

**4. Master's level.** Master's level: formal modelling of architectures, large-scale distributed design and the link between team structure and system structure.

## See it in code

```python
# A back-of-the-envelope system design estimate, the first step of any architecture.
daily_users = 2_000_000
requests_per_user = 30
peak_factor = 4                                      # evening peak vs average
avg_rps = daily_users * requests_per_user / 86_400
peak_rps = avg_rps * peak_factor
per_server_rps = 800
servers = -(-peak_rps // per_server_rps)             # ceiling division
cache_hit = 0.9
db_rps = peak_rps * (1 - cache_hit)
print(f"average {avg_rps:,.0f} req/s, peak {peak_rps:,.0f} req/s")
print(f"app servers needed at peak: {servers:.0f} (+1 spare each zone)")
print(f"with a 90% cache hit rate the database sees {db_rps:,.0f} req/s")
```

**What you should see:** Two million users means a few thousand requests a second at peak, a handful of servers, and a database protected by a cache. Numbers like these decide the architecture before any code is written.

```text
average 694 req/s, peak 2,778 req/s
app servers needed at peak: 4 (+1 spare each zone)
with a 90% cache hit rate the database sees 278 req/s
```

## Tools you will meet

- C4 diagrams
- Decision records
- Load testing tools

## Where it can lead

- Software architect
- Principal engineer
- Solutions architect

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The 4+1 View Model of architecture](https://doi.org/10.1109/52.469759) (Kruchten, 1995). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Harvest, yield, and scalable tolerant systems](https://doi.org/10.1109/hotos.1999.798396) (Fox and others, 1999). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Software Architecture in Practice* (Bass, Clements and Kazman, first published 1998). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
