---
name: "Databases"
floor: data
languages: [sql, c, cpp, rust, go]
books: [M11, C8]
order: 28
---

Keeping data safe, organised and quick to find.

## What it is

A database stores information so that many people can read and change it at once without damage, even if the power fails. Relational databases use tables and SQL. Others store documents, key and value pairs, or graphs.

> **Real-life example:** A bank transfer must take money from one account and add it to another, or do neither. A database guarantees that.

## The main ideas

- **Table:** rows and columns
- **Index:** like the index of a book
- **Transaction:** all or nothing
- **Join:** linking two tables
- **Replication:** keeping copies on other machines

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Write basic queries
2. Design tables
3. Join them
4. Add indexes and measure
5. Learn about transactions

**Build this first:** A database for a school library with books, members and loans.

### Level 2: Confident

- Design tables without repetition
- Read a query plan
- Use transactions correctly

### Level 3: Advanced

- B-trees, LSM trees and logs
- Isolation levels and their surprises
- Replication and backup

### Level 4: Master's level

- Query optimisation
- Distributed transactions
- Column stores and new hardware

**A master's-size project:** Build a small storage engine and compare a B-tree with an LSM tree on reads and writes.

## Tools you will meet

- PostgreSQL
- SQLite
- MySQL
- MongoDB
- Redis

## Where it can lead

- Database administrator
- Database engineer
- Back-end developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A relational model of data for large shared data banks](https://doi.org/10.1145/362384.362685) (Codd, 1970). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [ARIES: a transaction recovery method supporting fine-granularity locking and partial rollbacks using write-ahead logging](https://doi.org/10.1145/128765.128770) (Mohan and others, 1992). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Access path selection in a relational database management system](https://doi.org/10.1145/582095.582099) (Selinger and others, 1979). Paper. Read it with a question in mind: what has changed since it was published?
4. *Database Internals* (Petrov, first published 2019). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
