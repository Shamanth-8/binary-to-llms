---
name: "Product and project management"
floor: craft
languages: [sql, markdown]
books: [M13]
order: 66
---

Deciding what to build, why and in what order.

## What it is

A product manager studies what people need and chooses what will help most. A project manager makes sure the work gets finished. Neither has to write code, but both must understand the people who do.

> **Real-life example:** Planning a family trip: agree where to go, what it costs and who books what.

## The main ideas

- **User story:** who wants what, and why
- **Priority:** what comes first
- **MVP:** the smallest useful version
- **Feedback:** learning from real use
- **Roadmap:** the plan for the coming months

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Interview five people
2. Write the problem in one sentence
3. Choose the smallest solution
4. Launch
5. Measure and adjust

**Build this first:** Write a one-page plan for an app that solves one problem you have.

### Level 2: Confident

- Interview users without selling
- Write a one-page brief
- Choose what not to do

### Level 3: Advanced

- Metrics and experiments
- Pricing and strategy
- Lead without authority

### Level 4: Master's level

- Innovation research
- Trustworthy experiments
- Product ethics

**A master's-size project:** Take one decision your team made, find the evidence behind it and test it properly.

## Learn it, level by level

**1. Beginner.** A product manager decides what to build and why, so a team's work solves a real problem for real people. They do not manage people; they manage the product's direction.

**2. Confident.** Learn to talk to users, define the problem before the solution, write clear requirements, and **prioritise** ruthlessly. Measure outcomes (did users succeed?), not just output (did we ship?).

**3. Advanced.** Advanced work: product strategy, roadmaps, experiments and metrics, pricing, working with design and engineering, and saying no well.

**4. Master's level.** Master's level: product-led growth, marketplace dynamics, and the economics and ethics of platforms.

## See it in code

```python
# RICE prioritisation: Reach x Impact x Confidence / Effort.
ideas = [
    # name, users reached per month, impact (0.25-3), confidence (0-1), effort (person-months)
    ("UPI autopay for subscriptions", 40_000, 2.0, 0.8, 3),
    ("Dark mode", 90_000, 0.5, 0.9, 1),
    ("Kannada and Hindi app text", 25_000, 3.0, 0.7, 2),
    ("AI chat support", 60_000, 1.0, 0.5, 6),
]
scored = sorted(((r * i * c / e, name) for name, r, i, c, e in ideas), reverse=True)
for score, name in scored:
    print(f"{score:9,.0f}  {name}")
```

**What you should see:** A ranked list where local-language support and autopay come first and the costly, uncertain AI chat comes last. The formula forces honest guesses about reach, impact and effort.

```text
   40,500  Dark mode
   26,250  Kannada and Hindi app text
   21,333  UPI autopay for subscriptions
    5,000  AI chat support
```

## Tools you will meet

- An issue tracker
- Spreadsheets
- User interviews

## Where it can lead

- Product manager
- Project manager
- Product owner

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Online controlled experiments at large scale](https://doi.org/10.1145/2487575.2488217) (Kohavi and others, 2013). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Inspired* (Cagan, first published 2008). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *The Lean Startup* (Ries, first published 2011). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
