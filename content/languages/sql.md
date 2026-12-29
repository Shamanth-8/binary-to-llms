---
name: "SQL"
year: 1974
by: "Donald Chamberlin and Raymond Boyce at IBM"
shelf: "Data and maths"
typing: "static, set by the table"
runs: "run by a database"
files: ".sql"
books: [M11, C8, T5]
order: 46
---

Say which data you want and let the database work out how to get it.

## What it is

SQL is the language for asking questions of tables. You describe the result you want, and the database picks the quickest way to find it. The basics have barely changed in decades, so learning it pays off for a long time.

> **Real-life example:** Your order history on a shopping site is almost certainly the answer to an SQL query.

## A first taste

```sql
CREATE TABLE books (title TEXT, year INTEGER);
INSERT INTO books VALUES ('Binary', 1936), ('The Web', 1991), ('Transformers', 2017);

SELECT title, year FROM books WHERE year > 1950 ORDER BY year DESC;
```

To run it:

```bash
sqlite3 < hello.sql
```

## Good at

- Questions about tables of data
- Useful in nearly every software job
- Works the same way across many databases

## Watch out for

- Each database has its own small differences
- Long queries get hard to read

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Read rows with SELECT
2. Filter with WHERE
3. Sort and limit
4. Count and total with GROUP BY

**Build this first:** Put your monthly expenses in SQLite and find your three biggest categories.

### Level 2: Confident

- Join tables
- Subqueries and named queries
- Change data inside a transaction

### Level 3: Advanced

- Window functions
- Indexes and query plans
- Isolation levels

### Level 4: Master's level

- Relational theory
- Query optimisers
- Queries that recurse

**A master's-size project:** Take ten slow queries, predict the best plan for each and check your predictions.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A relational model of data for large shared data banks](https://doi.org/10.1145/362384.362685) (Codd, 1970). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [SEQUEL: a structured English query language](https://doi.org/10.1145/800296.811515) (Chamberlin and others, 1974). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Access path selection in a relational database management system](https://doi.org/10.1145/582095.582099) (Selinger and others, 1979). Paper. Read it with a question in mind: what has changed since it was published?
4. [PostgreSQL documentation](https://www.postgresql.org/docs/current/) (PostgreSQL project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
