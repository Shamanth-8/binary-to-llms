---
name: "GraphQL"
year: 2015
by: "Facebook"
shelf: "Web, documents and formats"
typing: "static schema"
runs: "answered by a server"
files: ".graphql"
books: [T2]
order: 55
---

Ask an API for exactly the fields you want.

## What it is

With many APIs you get a fixed answer, often too much or too little. With GraphQL the app sends a query shaped like the answer it needs. A schema lists everything that can be asked for. Facebook used it privately from 2012 and released it in 2015.

> **Real-life example:** GitHub offers a GraphQL API, so a tool can fetch a project, its issues and their authors in one request.

## A first taste

```graphql
query OneShelf {
  floor(number: 2) {
    name
    books(first: 3) {
      title
      pages
    }
  }
}
```

To try it: send it to a GraphQL server.

## Good at

- Apps with many different screens
- One request instead of several
- Self-describing

## Watch out for

- More work on the server
- Caching is harder than with plain web addresses

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Ask for one field
2. Ask for a list
3. Pass a value
4. Follow a link between two things

**Build this first:** Query GitHub for your own repositories.

### Level 2: Confident

- Write a schema
- Change data
- Handle errors

### Level 3: Advanced

- Avoid many small database trips
- Limit costly queries
- Join several services

### Level 4: Master's level

- Complexity of queries
- Schema evolution
- API research

**A master's-size project:** Predict the cost of queries before running them and measure how good your prediction is.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Semantics and Complexity of GraphQL](https://doi.org/10.1145/3178876.3186014) (Hartig and others, 2018). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [GraphQL learning site](https://graphql.org/learn/) (GraphQL Foundation). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
