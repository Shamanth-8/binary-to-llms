---
name: "Recommender systems"
floor: ai
languages: [python, scala, java]
books: [M14, M19]
order: 43
---

Choosing what to show you next.

## What it is

Recommenders guess what you will like from what you did before and what similar people enjoyed. They shape what millions watch, buy and read, so showing only more of the same is a real worry.

> **Real-life example:** People who borrowed this book also borrowed those: a good librarian does the same from memory.

## The main ideas

- **Collaborative filtering:** people like you
- **Content based:** things like this
- **Cold start:** nothing known about a new user
- **Feedback loop:** suggestions change behaviour
- **Diversity:** leaving room for surprise

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Suggest the most popular
2. Suggest similar items
3. Suggest from similar people
4. Test on hidden ratings

**Build this first:** Recommend films from the free MovieLens ratings.

### Level 2: Confident

- Build similar-item suggestions
- Split data by time
- Measure hits in the top ten

### Level 3: Advanced

- Matrix factorisation
- Two-stage systems
- Test on real users

### Level 4: Master's level

- Correcting for what people were shown
- Long-term effects
- Diversity and fairness

**A master's-size project:** Compare a simple popularity list with a complex model and check whether the gain is real.

## Tools you will meet

- Surprise
- implicit
- TensorFlow Recommenders

## Where it can lead

- Recommendation engineer
- Personalisation engineer
- Data scientist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Matrix Factorization Techniques for Recommender Systems](https://doi.org/10.1109/mc.2009.263) (Koren and others, 2009). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Deep Neural Networks for YouTube Recommendations](https://doi.org/10.1145/2959100.2959190) (Covington and others, 2016). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Item-based collaborative filtering recommendation algorithms](https://doi.org/10.1145/371920.372071) (Sarwar and others, 2001). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
