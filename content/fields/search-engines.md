---
name: "Search and information retrieval"
floor: data
languages: [java, python, rust, cpp]
books: [C2, M19]
order: 32
---

Finding the right page among billions, in a blink.

## What it is

A search engine prepares in advance. It builds an index, a list of words and the pages they appear on, then ranks the matches by how useful they seem. Newer systems also compare meaning, not only words.

> **Real-life example:** The index at the back of a cookbook takes you to every page that mentions garlic.

## The main ideas

- **Inverted index:** from a word to its pages
- **Ranking:** best answers first
- **TF-IDF:** rare words tell you more
- **Embedding:** meaning as numbers
- **Crawler:** a program that follows links

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Search a folder of files
2. Build an index
3. Rank the results
4. Handle typos
5. Add search by meaning

**Build this first:** A search engine for your own notes.

### Level 2: Confident

- Build an inverted index
- Rank with BM25
- Handle typing mistakes

### Level 3: Advanced

- Measure quality with judged queries
- Combine word and meaning search
- Spread an index over machines

### Level 4: Master's level

- Learning to rank
- Dense retrieval
- Fairness and evaluation of search

**A master's-size project:** Compare BM25, embeddings and a mix of both on a public test collection.

## Tools you will meet

- Elasticsearch
- Apache Lucene
- Meilisearch
- FAISS

## Where it can lead

- Search engineer
- Relevance engineer
- Back-end developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The anatomy of a large-scale hypertextual Web search engine](https://doi.org/10.1016/s0169-7552(98)00110-x) (Brin and others, 1998). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [The Probabilistic Relevance Framework: BM25 and Beyond](https://doi.org/10.1561/1500000019) (Robertson and others, 2009). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Introduction to Information Retrieval* (Manning, Raghavan and Schütze, first published 2008). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
