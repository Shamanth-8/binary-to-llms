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

#### Theory

SQL (Structured Query Language) is how you ask questions of a **relational database**: data stored in **tables** with named **columns** and one **row** per record, like a very strict spreadsheet. Almost every company keeps its important data this way, so SQL is one of the most useful skills in tech.

A query starts with `SELECT` (which columns) and `FROM` (which table). `WHERE` keeps only rows that match a condition, `ORDER BY` sorts, and `LIMIT` keeps the first few. SQL describes **what** you want, not how to get it; the database works out the steps.

**Aggregate functions** summarise many rows: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`. `GROUP BY` splits rows into groups first, so you get one answer per group (total spending per category). `HAVING` filters groups, the way `WHERE` filters rows.

Values can be missing: SQL calls this `NULL`. `NULL` is not zero and not empty text; comparisons with it are neither true nor false, so you test it with `IS NULL`.

#### Worked example

> **Real-life example:** You track monthly expenses and want your three biggest spending categories.

1. Create a table `expenses` with date, category and amount.
2. `GROUP BY category` and `SUM(amount)` to total each category.
3. `ORDER BY` the total, largest first, and `LIMIT 3`.
4. Run a second query to see which single payments were above Rs 2,000.

#### Code

```sql
CREATE TABLE expenses (day TEXT, category TEXT, amount INTEGER);
INSERT INTO expenses VALUES
  ('2026-12-01', 'rent', 12000), ('2026-12-02', 'food', 450), ('2026-12-03', 'travel', 220),
  ('2026-12-05', 'food', 1300), ('2026-12-09', 'shopping', 2600), ('2026-12-12', 'travel', 900),
  ('2026-12-15', 'food', 800), ('2026-12-20', 'phone', 399), ('2026-12-24', 'shopping', 1500);

SELECT category, SUM(amount) AS total, COUNT(*) AS payments
FROM expenses
GROUP BY category
ORDER BY total DESC
LIMIT 3;

SELECT day, category, amount FROM expenses WHERE amount > 2000 ORDER BY amount DESC;
```

**What you should see:** Rent, shopping and food as the three biggest categories with their totals and number of payments, then the two single payments above Rs 2,000.

```text
rent | 12000 | 1
shopping | 4100 | 2
food | 2550 | 3
2026-12-01 | rent | 12000
2026-12-09 | shopping | 2600
```

#### Try it yourself

1. Write a query for the average amount spent on food. *(Answer: `SELECT AVG(amount) FROM expenses WHERE category = 'food';` which gives about 850)*
2. Show only categories whose total is above Rs 2,000. *(Answer: `SELECT category, SUM(amount) AS total FROM expenses GROUP BY category HAVING SUM(amount) > 2000;`)*

#### Common mistakes

- Using `WHERE` to filter on an aggregate (`WHERE SUM(amount) > 2000`); that needs `HAVING`.
- Writing `= NULL` instead of `IS NULL`, which never matches.
- Selecting a column that is neither grouped nor aggregated; strict databases reject it and others return a random row's value.

#### Diagram

The order in which the database logically processes a query, which is not the order you write it:

```mermaid
flowchart LR
    F[FROM: pick the table] --> W[WHERE: keep matching rows]
    W --> G[GROUP BY: form groups]
    G --> H[HAVING: keep matching groups]
    H --> S[SELECT: compute columns]
    S --> O[ORDER BY and LIMIT]
```

### Level 2: Confident

- Join tables
- Subqueries and named queries
- Change data inside a transaction

#### Theory

Real databases split data across tables so each fact is stored once: customers in one table, orders in another, linked by a **key**. A **primary key** identifies each row; a **foreign key** points to a row in another table. This is called **normalisation**, and it prevents copies that disagree.

A **JOIN** puts related tables back together for a query. `INNER JOIN` keeps rows that match in both tables; `LEFT JOIN` keeps every row from the left table and fills missing matches with `NULL`, which is how you find customers with no orders.

A **subquery** is a query inside another. A **common table expression** (`WITH name AS (...)`) gives a subquery a name, which makes long queries readable, step by step.

Changes are made with `INSERT`, `UPDATE` and `DELETE`, ideally inside a **transaction**: `BEGIN`, then the changes, then `COMMIT` to keep them or `ROLLBACK` to undo them all. A bank transfer must debit one account and credit another together, or not at all.

#### Worked example

> **Real-life example:** An online bookshop wants each customer's spending, including customers who have never ordered, and needs a money transfer between wallets to be all-or-nothing.

1. Join `customers` to `orders` with a `LEFT JOIN`, so Kiran (no orders) still appears with a total of 0.
2. Use a `WITH` query to name the per-customer totals, then pick those above the average.
3. Move Rs 200 from one wallet to another inside a transaction, then roll back a second transfer that would leave a balance below zero.

#### Code

```sql
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, wallet INTEGER);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), amount INTEGER);
INSERT INTO customers VALUES (1, 'Asha', 500), (2, 'Ravi', 300), (3, 'Kiran', 100);
INSERT INTO orders VALUES (1, 1, 450), (2, 1, 300), (3, 2, 250);

SELECT c.name, COALESCE(SUM(o.amount), 0) AS spent
FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id ORDER BY spent DESC;

WITH totals AS (
  SELECT customer_id, SUM(amount) AS spent FROM orders GROUP BY customer_id
)
SELECT c.name, t.spent FROM totals t JOIN customers c ON c.id = t.customer_id
WHERE t.spent > (SELECT AVG(spent) FROM totals);

BEGIN;
UPDATE customers SET wallet = wallet - 200 WHERE name = 'Asha';
UPDATE customers SET wallet = wallet + 200 WHERE name = 'Ravi';
COMMIT;
BEGIN;
UPDATE customers SET wallet = wallet - 900 WHERE name = 'Kiran';
ROLLBACK;
SELECT name, wallet FROM customers ORDER BY id;
```

**What you should see:** Spending per customer with Kiran at 0 thanks to the LEFT JOIN, then Asha as the only customer above the average, then wallets after one committed transfer (Asha 300, Ravi 500) and one rolled back (Kiran still 100).

```text
Asha | 750
Ravi | 250
Kiran | 0
Asha | 750
Asha | 300
Ravi | 500
Kiran | 100
```

#### Try it yourself

1. What would the first query show for Kiran with `INNER JOIN` instead of `LEFT JOIN`? *(Answer: Kiran would disappear, because an inner join keeps only customers who have at least one matching order)*
2. Why must the two wallet updates be in one transaction? *(Answer: if the program crashed between them, money would vanish from Asha without reaching Ravi; a transaction makes both happen or neither)*

#### Common mistakes

- Forgetting the `ON` condition or using the wrong column, which multiplies rows (a cartesian product) and inflates totals.
- Summing after a join that duplicates rows, for example joining orders and payments both to customers at once.
- Running `UPDATE` or `DELETE` without a `WHERE`, which changes every row in the table.

### Level 3: Advanced

- Window functions
- Indexes and query plans
- Isolation levels

#### Theory

**Window functions** compute values across related rows without collapsing them: running totals, ranks, moving averages and the previous row's value (`LAG`). The `OVER (PARTITION BY ... ORDER BY ...)` clause says which rows form each window.

An **index** is a sorted structure (usually a B-tree) that lets the database jump to matching rows instead of scanning the whole table, like the index at the back of a book. `EXPLAIN` (or `EXPLAIN QUERY PLAN` in SQLite) shows whether a query will **scan** or **search** using an index. Indexes speed up reads but slow down writes and take space.

When many users change data at once, the **isolation level** decides what each transaction can see of the others: from `READ COMMITTED` to `SERIALIZABLE`. Weaker levels allow anomalies such as two people booking the last seat; stronger ones prevent them at some cost in speed.

Advanced users read query plans, choose composite indexes in the right column order, avoid functions on indexed columns in `WHERE`, and use views and materialised views for repeated reports.

#### Worked example

> **Real-life example:** A food delivery app's dashboard query over millions of orders has become slow, and the team also wants each restaurant's running revenue by day.

1. Use a window function with `PARTITION BY restaurant ORDER BY day` for the running total and `RANK()` for each day's leader.
2. Check the plan of the lookup query: it says SCAN, so every row is read.
3. Add an index on the filtered column and check again: now it says SEARCH using the index.

#### Code

```sql
CREATE TABLE orders (id INTEGER PRIMARY KEY, restaurant TEXT, day TEXT, amount INTEGER);
INSERT INTO orders (restaurant, day, amount) VALUES
  ('Dosa Point', '2026-12-01', 1200), ('Biryani House', '2026-12-01', 2100),
  ('Dosa Point', '2026-12-02', 1500), ('Biryani House', '2026-12-02', 1900),
  ('Dosa Point', '2026-12-03', 1800), ('Biryani House', '2026-12-03', 1700);

SELECT restaurant, day, amount,
       SUM(amount) OVER (PARTITION BY restaurant ORDER BY day) AS running_total,
       amount - LAG(amount) OVER (PARTITION BY restaurant ORDER BY day) AS change,
       RANK() OVER (PARTITION BY day ORDER BY amount DESC) AS rank_that_day
FROM orders ORDER BY restaurant, day;

EXPLAIN QUERY PLAN SELECT * FROM orders WHERE restaurant = 'Dosa Point';
CREATE INDEX idx_orders_restaurant ON orders(restaurant);
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE restaurant = 'Dosa Point';
```

**What you should see:** A table with running totals, the change from the day before (empty on each restaurant's first day) and each day's ranking, then a plan that changes from SCAN to SEARCH using the new index.

```text
Biryani House | 2026-12-01 | 2100 | 2100 | None | 1
Biryani House | 2026-12-02 | 1900 | 4000 | -200 | 1
Biryani House | 2026-12-03 | 1700 | 5700 | -200 | 2
Dosa Point | 2026-12-01 | 1200 | 1200 | None | 2
Dosa Point | 2026-12-02 | 1500 | 2700 | 300 | 2
Dosa Point | 2026-12-03 | 1800 | 4500 | 300 | 1
2 | 0 | 0 | SCAN orders
3 | 0 | 0 | SEARCH orders USING INDEX idx_orders_restaurant (restaurant=?)
```

#### Try it yourself

1. Write a 2-day moving average of amount per restaurant. *(Answer: `AVG(amount) OVER (PARTITION BY restaurant ORDER BY day ROWS BETWEEN 1 PRECEDING AND CURRENT ROW)`)*
2. Why might `WHERE LOWER(restaurant) = 'dosa point'` not use the index? *(Answer: the function changes the column's values, so the sorted index on the raw column cannot be searched; store a normalised column or use an index on the expression)*

#### Common mistakes

- Adding an index for every column; each one slows inserts and updates and uses space.
- Confusing `RANK` (gaps after ties) with `DENSE_RANK` (no gaps) and `ROW_NUMBER` (always unique).
- Assuming the default isolation level prevents double booking; check what your database guarantees.

#### Diagram

How an index changes the work a query does:

```mermaid
flowchart TD
    Q[WHERE restaurant = 'Dosa Point'] --> I{Index on restaurant?}
    I -- no --> S[SCAN: read every row and test it]
    I -- yes --> B[SEARCH: walk the B-tree to matching keys]
    B --> R[Fetch only those rows]
```

### Level 4: Master's and PhD level

- Relational theory
- Query optimisers
- Queries that recurse

**A master's-size project:** Take ten slow queries, predict the best plan for each and check your predictions.

#### Theory

At master's and PhD level SQL rests on **relational algebra**: operations such as selection, projection, join, union and difference that act on relations (sets of tuples). Edgar Codd's 1970 relational model showed that data could be queried by what it is, independent of how it is stored. Every SQL query can be translated into an algebra expression.

A **query optimiser** turns that expression into the cheapest **plan** it can find. It rewrites the algebra (pushing filters down, reordering joins), estimates how many rows each step produces from table statistics, and chooses join algorithms (nested loop, hash join, merge join). Bad row estimates are the most common cause of slow plans.

**Recursive queries** (`WITH RECURSIVE`) walk hierarchies and graphs: an organisation chart, a bill of materials, routes between stations. They extend SQL beyond the original algebra, and research continues on recursion, graph queries and the new SQL/PGQ graph syntax.

Other active areas: **learned** optimisers and cardinality estimators, query processing on GPUs and in the cloud, provable consistency in distributed SQL databases, and translating natural language to SQL with LLMs while checking the result is correct.

#### Worked example

> **Real-life example:** A metro authority wants every station reachable from Majestic within three stops, from a table of direct links.

1. Store each direct link as a row (from, to).
2. Start the recursive query at Majestic with 0 stops.
3. Repeatedly join the current frontier to the links table, adding 1 stop, until 3 stops.
4. Keep the smallest number of stops for each station.

#### Code

```sql
CREATE TABLE links (src TEXT, dst TEXT);
INSERT INTO links VALUES
  ('Majestic', 'Cubbon Park'), ('Cubbon Park', 'MG Road'), ('MG Road', 'Indiranagar'),
  ('Indiranagar', 'Baiyappanahalli'), ('Majestic', 'Chickpete'), ('Chickpete', 'KR Market'),
  ('KR Market', 'Lalbagh'), ('Lalbagh', 'Jayanagar');

WITH RECURSIVE reach(station, stops) AS (
  SELECT 'Majestic', 0
  UNION
  SELECT l.dst, r.stops + 1 FROM reach r JOIN links l ON l.src = r.station
  WHERE r.stops < 3
)
SELECT station, MIN(stops) AS stops FROM reach GROUP BY station ORDER BY stops, station;
```

**What you should see:** Every station within three stops of Majestic with the fewest stops needed: two at 1 stop, two at 2 and two at 3, while Baiyappanahalli and Jayanagar are too far.

```text
Majestic | 0
Chickpete | 1
Cubbon Park | 1
KR Market | 2
MG Road | 2
Indiranagar | 3
Lalbagh | 3
```

#### Try it yourself

1. Which relational algebra operations does the recursive step use? *(Answer: a join between the current result and the links table, a projection to the destination and new stop count, and a union with the earlier results)*
2. Why does the optimiser care how many rows each step returns? *(Answer: join methods and join order are chosen from those estimates; a wrong estimate can pick a nested loop over millions of rows instead of a hash join)*

#### Common mistakes

- Writing a recursive query without a stopping condition, which runs until it exhausts memory on graphs with cycles.
- Trusting an LLM-written SQL query without checking it against known answers on small data.
- Blaming the database for a slow plan without first checking that table statistics are up to date.

#### Research questions

- Can machine-learned cardinality estimators beat classic statistics reliably, without surprising failures on new queries?
- How should optimisers plan graph-pattern queries written in the new SQL/PGQ syntax?
- How can natural-language-to-SQL systems prove that a generated query means what the user asked?

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A relational model of data for large shared data banks](https://doi.org/10.1145/362384.362685) (Codd, 1970). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [SEQUEL: a structured English query language](https://doi.org/10.1145/800296.811515) (Chamberlin and others, 1974). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Access path selection in a relational database management system](https://doi.org/10.1145/582095.582099) (Selinger and others, 1979). Paper. Read it with a question in mind: what has changed since it was published?
4. [PostgreSQL documentation](https://www.postgresql.org/docs/current/) (PostgreSQL project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
