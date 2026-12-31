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

This page is a complete course. You need no other page and no earlier knowledge, not even programming. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Get a database running

A **database** is a program that keeps data safe and answers questions about it. We use SQLite, which is free, small and keeps everything in one file.

1. Mac and most Linux systems have it. Windows: download "sqlite-tools" from sqlite.org and unpack it.
2. Open a terminal and type `sqlite3 shop.db`. You are now inside the database, in a file called `shop.db`.
3. Type `.mode column` and `.headers on` for tidy output.
4. Type the example below. `.quit` leaves.

```sql
SELECT 'Hello' AS greeting, 2 + 3 AS answer;
```
```text
greeting  answer
--------  ------
Hello     5
```

`SELECT` means "show me". `AS` names a column. Every statement ends with a semicolon. If you forget it, SQLite waits for more: type `;` and press Enter.

#### Tables

Data lives in **tables**. A **row** is one thing, a **column** is one fact about it.

> **Real-life example:** A table is a stack of identical forms. Each filled form is a row, and each box on the form is a column.

```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  kind TEXT
);
INSERT INTO products (id, name, price, kind) VALUES
  (1, 'pen', 10, 'paper'),
  (2, 'notebook', 60, 'paper'),
  (3, 'lamp', 900, 'home'),
  (4, 'mystery box', 500, NULL);
SELECT * FROM products;
```
```text
id  name         price  kind
--  -----------  -----  -----
1   pen          10     paper
2   notebook     60     paper
3   lamp         900    home
4   mystery box  500
```

The words after the names are rules. `PRIMARY KEY` identifies each row and can never repeat. `NOT NULL` means it must be filled in. `CHECK` refuses nonsense. The database enforces them for every program that uses it. `*` means "all columns". Text goes in **single** quotes.

`NULL` means "unknown". It is not zero and not empty text.

#### Ask for what you want

```sql
SELECT name, price
FROM products
WHERE (price >= 50 AND kind = 'paper') OR name LIKE 'l%'
ORDER BY price DESC;
```
```text
name      price
--------  -----
lamp      900
notebook  60
```

`WHERE` keeps the rows for which the test is true. `LIKE 'l%'` means "begins with l", because `%` stands for any letters. `ORDER BY ... DESC` sorts from large to small. Use brackets when you mix `AND` and `OR`, so that nobody has to guess what belongs together.

You describe the result and not the steps. Without `ORDER BY`, the order is up to the database and can change.

**Predict:** `SELECT name FROM products WHERE kind <> 'paper';` Is the mystery box in the answer? *(Answer: no, only the lamp. Its kind is unknown, so "is it different from paper?" is also unknown, and `WHERE` keeps only what is true. Ask for it with `kind IS NULL`.)*

#### Change and delete

```sql
UPDATE products SET price = price + 5 WHERE id = 1;
DELETE FROM products WHERE name = 'mystery box';
SELECT id, name, price FROM products;
```
```text
id  name      price
--  --------  -----
1   pen       15
2   notebook  60
3   lamp      900
```

> **Warning:** A `DELETE` without `WHERE` deletes **every** row, and an `UPDATE` without `WHERE` changes every row. Write the `WHERE` first and try it with a `SELECT`.

#### Count and group

```sql
SELECT kind, COUNT(*) AS items, SUM(price) AS total
FROM products
GROUP BY kind
HAVING COUNT(*) >= 1
ORDER BY total DESC;
```
```text
kind   items  total
-----  -----  -----
home   1      900
paper  2      75
```

`GROUP BY` makes one pile for each kind, and `COUNT`, `SUM`, `AVG`, `MIN` and `MAX` boil each pile down to one value. `WHERE` filters rows before the piles are made, `HAVING` filters piles afterwards.

**Predict:** can you add `name` to this `SELECT`? *(Answer: it makes no sense, because one pile has several names. Most databases refuse. SQLite picks one for you, which hides the mistake.)*

**You are ready for level 2 when** you can write, without looking, a query for the three most expensive products of one kind (add `LIMIT 3` at the end).

### Level 2: Confident

#### Join tables

Keep each fact in one place. An order should not repeat the product's name: it stores the product's **id**. A **join** brings the facts together again.

```sql
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  qty INTEGER NOT NULL,
  day TEXT NOT NULL
);
INSERT INTO customers VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Meera');
INSERT INTO orders VALUES
  (1, 1, 1, 10, '2026-03-01'),
  (2, 1, 3, 1, '2026-03-02'),
  (3, 2, 2, 2, '2026-03-02'),
  (4, 1, 2, 1, '2026-03-05');

SELECT c.name, p.name AS product, o.qty * p.price AS amount
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
JOIN products AS p ON p.id = o.product_id
ORDER BY o.id;
```
```text
name  product   amount
----  --------  ------
Asha  pen       150
Asha  lamp      900
Ravi  notebook  120
Asha  notebook  60
```

`REFERENCES` declares a **foreign key**: an order may only point at a customer who exists. (SQLite checks this only after `PRAGMA foreign_keys = ON;`.)

Meera is missing, because she has no order to match. A `LEFT JOIN` keeps every row of the left table and fills the gaps with NULL:

```sql
SELECT c.name, COUNT(o.id) AS orders
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id
ORDER BY c.id;
```
```text
name   orders
-----  ------
Asha   3
Ravi   1
Meera  0
```

**Predict:** what does Meera get if you write `COUNT(*)` instead of `COUNT(o.id)`? *(Answer: 1. `COUNT(*)` counts rows, and the left join made one row for her. `COUNT(o.id)` counts values that are not NULL.)*

#### Queries inside queries

`WITH` gives a part of the query a name, so that you can read it from top to bottom like a story.

```sql
WITH spent AS (
  SELECT o.customer_id, SUM(o.qty * p.price) AS total
  FROM orders AS o JOIN products AS p ON p.id = o.product_id
  GROUP BY o.customer_id
)
SELECT c.name, s.total
FROM spent AS s JOIN customers AS c ON c.id = s.customer_id
WHERE s.total > (SELECT AVG(total) FROM spent);
```
```text
name  total
----  -----
Asha  1110
```

#### All or nothing

A **transaction** groups changes. Either all of them happen or none.

> **Real-life example:** Sending money means taking it from one account and adding it to another. If the power fails in between, nobody should lose it.

```sql
BEGIN;
UPDATE products SET price = 0;
ROLLBACK;
SELECT MIN(price) AS cheapest FROM products;
```
```text
cheapest
--------
15
```

`ROLLBACK` undid the change. `COMMIT` would have kept it.

#### Never glue a visitor's text into SQL

If a program builds `"... WHERE name = '" + input + "'"`, a visitor can type `' OR '1'='1` and see every row, or worse. This attack is **SQL injection**. Always send the value apart from the query, with a placeholder. In Python: `db.execute("SELECT * FROM customers WHERE name = ?", (name,))`.

### Level 3: Advanced

#### Window functions

`GROUP BY` turns many rows into one. A **window function** looks at the neighbours and keeps every row.

```sql
SELECT o.day, c.name, o.qty * p.price AS amount,
  SUM(o.qty * p.price) OVER (PARTITION BY c.id ORDER BY o.day) AS running,
  RANK() OVER (ORDER BY o.qty * p.price DESC) AS place
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
JOIN products AS p ON p.id = o.product_id
ORDER BY c.id, o.day;
```
```text
day         name  amount  running  place
----------  ----  ------  -------  -----
2026-03-01  Asha  150     150      2
2026-03-02  Asha  900     1050     1
2026-03-05  Asha  60      1110     4
2026-03-02  Ravi  120     120      3
```

`PARTITION BY` starts again for each customer, and `ORDER BY` inside makes it a running total. `LAG(amount) OVER (...)` gives the value of the row before.

To filter on a window's result, wrap the query in `WITH` first: windows are worked out after `WHERE`.

#### Indexes and query plans

Without help, the database reads every row (a **scan**). An **index** is a sorted copy of some columns with pointers to the rows, like the index at the back of a book.

```sql
CREATE INDEX orders_by_customer ON orders (customer_id, day);
EXPLAIN QUERY PLAN
SELECT * FROM orders WHERE customer_id = 1 AND day >= '2026-03-02';
```
```text
QUERY PLAN
`--SEARCH orders USING INDEX orders_by_customer (customer_id=? AND day>?)
```

`SEARCH` means that it jumps, `SCAN` that it reads everything. An index on two columns works like a phone book sorted by surname and then first name: it helps you find a surname, and not a first name alone.

Every index makes writing slower, so create one for a query you have, not for one you imagine.

**Predict:** there is an index on `day`. Does `WHERE substr(day, 1, 7) = '2026-03'` use it? *(Answer: no. The index is sorted by `day` and not by the result of a function. Write `day >= '2026-03-01' AND day < '2026-04-01'`.)*

#### Isolation

Many people use the database at the same moment. The **isolation level** decides what they may see of each other.

| Level | What can still go wrong |
|---|---|
| Read committed | the same question asked twice gives two answers |
| Snapshot (PostgreSQL's repeatable read) | two transactions each check a rule and break it together |
| Serializable | nothing: the result is as if they ran one after another. You must be ready to retry |

The classic example of the second line is **write skew**. Two doctors are on call, and at least one must stay. Both check "are there two of us?", both see yes, and both sign off. PostgreSQL uses read committed unless you say otherwise.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### The idea underneath

In 1970 Edgar Codd proposed treating data as **relations** in the mathematical sense: sets of rows with no order. Programs should say what they want and not how to walk through storage. Two languages describe the same questions. In **relational algebra** you combine operations: select, project, join. In **relational calculus** you state a condition in logic. Codd showed that they can express the same things. That is why a database may turn your query into steps, and swap those steps for better ones, with no change to the answer.

SQL is not exactly this. It allows duplicate rows, and NULL brings a third truth value besides true and false. So some textbook rules fail. `NOT IN` with a single NULL in the list returns nothing at all:

```sql
SELECT COUNT(*) AS found FROM products WHERE id NOT IN (1, NULL);
```
```text
found
-----
0
```

Whether product 2 is different from "unknown" is unknown. Use `NOT EXISTS`.

#### How the optimiser thinks

For a join of ten tables there are millions of possible orders. The Selinger paper of 1979 set the pattern still in use: estimate the cost of each plan, and build the best plan for a set of tables from the best plans of its parts (dynamic programming). It also keeps a dearer plan if its result comes out sorted, because that may help later.

The weak spot is guessing how many rows come out of each step. Databases keep statistics for single columns and assume that columns are independent. But city and postcode are not. Errors multiply from join to join and can be wrong by a factor of thousands. Leis and others measured this in "How good are query optimizers, really?" (2015), and found that these estimates do more harm than flaws in the cost formula. Learned estimators are a busy field, and their open problem is behaving well on queries they have never seen.

#### Queries that call themselves

Relational algebra cannot follow a chain of any length, such as "all bosses above me". `WITH RECURSIVE` adds it:

```sql
WITH RECURSIVE staff(name, boss) AS (
  VALUES ('Asha', NULL), ('Ravi', 'Asha'), ('Meera', 'Ravi')
), chain(name, depth) AS (
  SELECT name, 0 FROM staff WHERE boss IS NULL
  UNION ALL
  SELECT s.name, c.depth + 1 FROM staff AS s JOIN chain AS c ON s.boss = c.name
)
SELECT * FROM chain;
```
```text
name   depth
-----  -----
Asha   0
Ravi   1
Meera  2
```

It starts with the first part and repeats the second on the newest rows until nothing new appears. Datalog, a small logic language, treats such questions in a cleaner way and is again an active research topic.

#### Open questions to work on

- How should an optimiser act when it knows that its estimate is unsure?
- Can a database choose its own indexes without making a bad day worse?
- How well do language models translate questions into SQL when the column names are unclear, and how would a user notice a wrong answer?

**A master's-size project:** Take ten slow queries, predict the best plan for each and check your predictions. For each miss, find the first step where the estimated number of rows went wrong, and say why.

## Project: a library's records, step by step

You will design a small database for lending books and answer the questions a librarian asks. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: which tables?** Write down the things: books, members, loans. One book can be lent many times, and one member can borrow many books. Where does the date of return belong?

<details><summary>Show step 1</summary>

```sql
CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE lib_books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE);
CREATE TABLE loans (
  id INTEGER PRIMARY KEY,
  book_id INTEGER NOT NULL REFERENCES lib_books(id),
  member_id INTEGER NOT NULL REFERENCES members(id),
  lent TEXT NOT NULL,
  due TEXT NOT NULL,
  returned TEXT,
  CHECK (due >= lent)
);
```

It belongs to the loan, not to the book. `returned` is NULL while the book is out. Dates written as year-month-day sort correctly as text.

</details>

**Step 2: make one mistake impossible.** A book must not be lent twice at the same time. Can the database itself refuse this?

<details><summary>Show step 2</summary>

```sql
CREATE UNIQUE INDEX one_open_loan ON loans (book_id) WHERE returned IS NULL;

INSERT INTO members VALUES (1, 'Asha'), (2, 'Ravi');
INSERT INTO lib_books VALUES (1, 'Binary'), (2, 'Logic'), (3, 'Networks');
INSERT INTO loans (book_id, member_id, lent, due, returned) VALUES
  (1, 1, '2026-03-01', '2026-03-15', '2026-03-10'),
  (1, 2, '2026-03-11', '2026-03-25', NULL),
  (2, 1, '2026-03-12', '2026-03-26', NULL);
INSERT OR IGNORE INTO loans (book_id, member_id, lent, due) VALUES (2, 2, '2026-03-13', '2026-03-27');
SELECT COUNT(*) AS loans FROM loans;
```
```text
loans
-----
3
```

A unique index on only the open loans. The fourth loan was refused, because Logic was still out. (`OR IGNORE` skips the bad row quietly. Without it you get an error, which is what a real program wants.)

</details>

**Step 3: who is late?** Take 28 March 2026 as today. Show the member, the title and the number of days late.

<details><summary>Show step 3</summary>

```sql
SELECT m.name, b.title,
  CAST(julianday('2026-03-28') - julianday(l.due) AS INTEGER) AS days_late
FROM loans AS l
JOIN members AS m ON m.id = l.member_id
JOIN lib_books AS b ON b.id = l.book_id
WHERE l.returned IS NULL AND l.due < '2026-03-28'
ORDER BY days_late DESC;
```
```text
name  title   days_late
----  ------  ---------
Ravi  Binary  3
Asha  Logic   2
```

</details>

**Step 4: every book, with the number of loans and who has it now.** Books that were never lent must appear too.

<details><summary>Show step 4</summary>

```sql
SELECT b.title, COUNT(l.id) AS times_lent,
  COALESCE(MAX(CASE WHEN l.returned IS NULL THEN m.name END), 'on the shelf') AS now
FROM lib_books AS b
LEFT JOIN loans AS l ON l.book_id = b.id
LEFT JOIN members AS m ON m.id = l.member_id
GROUP BY b.id
ORDER BY times_lent DESC, b.title;
```
```text
title     times_lent  now
--------  ----------  ------------
Binary    2           Ravi
Logic     1           Asha
Networks  0           on the shelf
```

`CASE` chooses a value for each row, and `COALESCE` gives the first value that is not NULL.

</details>

**Step 5: make it yours.**

1. Beginner: add three books and lend one. Then return it with an `UPDATE`.
2. Confident: show the most active member of each month.
3. Advanced: fill the table with a million random loans, then make step 3 fast with an index. Compare the plans.
4. Master's: allow several copies of one book. Which rule can the database still enforce by itself, and which needs a transaction at a stronger level?

## Test yourself

```tutor
# Asking questions -> ask-for-what-you-want
? Which word filters rows?
= WHERE
~ It comes after `FROM`.
! `WHERE` keeps rows for which the test is true.
? A query has no `ORDER BY`. In which order do the rows come?
* Any order, and it may change
- In the order they were added
- Sorted by the primary key
~ Did you ask for an order? Does a table have one?
! A table is a set. Only `ORDER BY` promises an order.
? How do you find rows where `kind` is unknown?
* `WHERE kind IS NULL`
- `WHERE kind = NULL`
- `WHERE kind = ''`
~ Is "unknown equals unknown" true?
! Comparing with NULL gives unknown, never true. `IS NULL` is the right test.
# Changing data -> change-and-delete
? What does an `UPDATE` without `WHERE` change?
* Every row
- The first row
- Nothing
~ Which rows did you exclude?
! Without `WHERE` it applies to all rows.
? Which rule makes a column refuse missing values?
= NOT NULL
~ Two words: what is the special word for "unknown"?
! `NOT NULL` is enforced for every program.
? What undoes the changes since `BEGIN`?
= ROLLBACK
~ The opposite of `COMMIT`.
! `ROLLBACK` returns to the state before `BEGIN`.
# Grouping -> count-and-group
? A table has 5 rows with 2 different kinds. How many rows does `GROUP BY kind` return?
= 2 || two
~ How many piles are there?
! One row for each group.
? Which word filters groups after counting?
= HAVING
~ `WHERE` runs too early for this.
! `HAVING` tests the finished groups.
? Column `x` holds 1, NULL, 3. What is `COUNT(x)`?
= 2
~ Does it count rows or known values?
! `COUNT(x)` skips NULL. `COUNT(*)` would give 3.
# Joins -> join-tables
? Which join keeps customers without orders, when customers are on the left?
= LEFT JOIN || left outer join || left
~ It is named after the side it keeps.
! `LEFT JOIN` keeps all left rows and fills the gaps with NULL.
? 3 customers, 4 orders, and you forget the `ON` condition. How many rows?
= 12
~ What does every row pair with when there is no condition?
! Each customer with each order: 3 times 4.
? A `LEFT JOIN orders o`, then `WHERE o.qty > 1`. What happens to customers without orders?
* They disappear
- They stay with NULL
- They are counted as 0
~ What is NULL > 1?
! Unknown is not true, so `WHERE` drops them. Put the test in `ON`.
# Windows -> window-functions
? 10 rows go in, and you add `SUM(x) OVER ()`. How many rows come out?
= 10 || ten
~ Does a window merge rows?
! Window functions keep every row.
? What makes a window start again for each customer?
* `PARTITION BY`
- `GROUP BY`
- `ORDER BY`
~ It cuts the rows into parts.
! `PARTITION BY` sets the borders of each window.
? Why can `WHERE` not use a window's result?
* Windows are worked out after `WHERE`
- Windows give text
- `WHERE` allows only one column
~ Which step comes first?
! Wrap the query in `WITH`, and filter outside.
# Indexes and plans -> indexes-and-query-plans
? In SQLite's plan, which word means that all rows are read?
= SCAN
~ The other word is `SEARCH`.
! `SCAN` reads everything, `SEARCH` jumps with an index.
? The index is on `(surname, first_name)`. Which query can it not help much?
* `WHERE first_name = 'Asha'`
- `WHERE surname = 'Rao'`
- `WHERE surname = 'Rao' AND first_name = 'Asha'`
~ Think of a phone book.
! Without the surname, the matches are scattered through the whole index.
? What most often misleads an optimiser?
* Wrong guesses about the number of rows
- Slow disks
- Long column names
~ On what does it base the cost of each plan?
! Row estimates feed everything else, and their errors multiply from join to join.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A relational model of data for large shared data banks](https://doi.org/10.1145/362384.362685) (Codd, 1970). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [SEQUEL: a structured English query language](https://doi.org/10.1145/800296.811515) (Chamberlin and others, 1974). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Access path selection in a relational database management system](https://doi.org/10.1145/582095.582099) (Selinger and others, 1979). Paper. Read it with a question in mind: what has changed since it was published?
4. [PostgreSQL documentation](https://www.postgresql.org/docs/current/) (PostgreSQL project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
