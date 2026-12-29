# Lesson M11: Data, databases and SQL

**Era:** 1960s to 2010s · **Time to read:** about 25 minutes

## What you'll learn

- Why we need databases instead of just files
- The relational model: tables, rows, keys
- SQL basics you'll use forever
- NoSQL, data warehouses and "big data", and when each fits
- How data became the fuel for machine learning

---

## 1. Why not just use files?

Imagine a shop storing orders in a spreadsheet file. Problems pile up fast:

- Two cashiers save at the same time → one person's changes vanish.
- The power cuts mid-save → the file is corrupted.
- Finding "all orders from Bangalore last month over ₹5,000" in a million rows is slow.
- A customer's address is copied into 50 order rows; they move, and you update 49.

A **database** is software designed to store data safely, let many people use it at once, and answer questions quickly. The program managing it is a **DBMS** (Database Management System).

## 2. The relational model (1970)

In **1970** Edgar F. Codd at IBM published the **relational model**: store data in **tables** (he called them relations), and describe *what* data you want rather than *how* to find it.

**customers**

| customer_id | name | city |
|---|---|---|
| 1 | Asha | Bangalore |
| 2 | Ravi | Mysore |

**orders**

| order_id | customer_id | amount | order_date |
|---|---|---|---|
| 101 | 1 | 4500 | 2026-11-02 |
| 102 | 1 | 7200 | 2026-11-15 |
| 103 | 2 | 1200 | 2026-11-20 |

- Each **row** is one record; each **column** is one attribute.
- A **primary key** uniquely identifies a row (`customer_id` in customers).
- A **foreign key** points to a row in another table (`orders.customer_id` → `customers.customer_id`).
- **Normalisation**: store each fact once (Asha's city lives only in `customers`) and link with keys. No more 49-out-of-50 updates.

## 3. SQL: asking questions

**SQL** (Structured Query Language) was developed at IBM in the 1970s (first called SEQUEL, 1974, by Donald Chamberlin and Raymond Boyce). It became the standard language for relational databases and is still one of the most-used languages in the world. It's **declarative**: you say what result you want, and the database works out how to get it fast.

```sql
-- All orders over 5000
SELECT order_id, amount
FROM orders
WHERE amount > 5000;

-- Total spent per customer, highest first
SELECT c.name, SUM(o.amount) AS total
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.name
ORDER BY total DESC;
```

The core verbs: `SELECT` (read), `INSERT` (add), `UPDATE` (change), `DELETE` (remove), plus `JOIN` (combine tables), `GROUP BY` (summarise), `WHERE` (filter).

Popular relational databases: **Oracle** (1979), **Microsoft SQL Server**, **MySQL** (1995), **PostgreSQL** (grew out of Berkeley's POSTGRES project, renamed 1996), **SQLite** (2000, a tiny database inside a single file; it's in every phone and browser).

### Transactions and ACID

A **transaction** groups steps that must all happen or none happen. Moving ₹1,000 from Asha to Ravi means "subtract from Asha" *and* "add to Ravi". Relational databases guarantee **ACID**:

- **Atomic**: all or nothing.
- **Consistent**: rules (like "balance can't be negative") always hold.
- **Isolated**: simultaneous transactions don't trip over each other.
- **Durable**: once confirmed, it survives a crash.

That's why banks, airlines and shops trust relational databases.

### Indexes

An **index** is like the index at the back of a book: a sorted lookup structure so the database can jump straight to matching rows instead of scanning everything. Good indexes turn a 10-second query into a 10-millisecond one.

## 4. NoSQL: when tables don't fit

In the 2000s, web giants hit limits: billions of users, data spread across thousands of machines, and data that didn't fit neat tables. A family of **NoSQL** ("not only SQL") databases appeared:

| Type | Stores data as | Examples | Good for |
|---|---|---|---|
| Document | JSON-like documents | MongoDB (2009) | Flexible app data, user profiles |
| Key-value | key → value pairs | Redis (2009), DynamoDB | Caching, sessions, super-fast lookups |
| Wide-column | Rows with flexible columns across many machines | Cassandra (2008) | Massive write-heavy data |
| Graph | Nodes and relationships | Neo4j | Social networks, fraud rings, recommendations |

Trade-off: many NoSQL systems relax some ACID guarantees to scale across many machines. Today the line is blurry: PostgreSQL stores JSON well, and many NoSQL systems added transactions. A sensible default for a new app is still a relational database like PostgreSQL, and you reach for others when you have a specific need.

## 5. Analytics: warehouses, big data, lakes

Running the shop (**OLTP**, online transaction processing) is different from analysing it (**OLAP**, online analytical processing: "which products sell best on weekends by region?").

- **Data warehouse**: a database built for big analytical queries over history. Modern cloud ones: Snowflake, Google BigQuery, Amazon Redshift.
- **ETL / ELT**: Extract data from apps, Transform it (clean, join), Load it into the warehouse.
- **Big data** (mid-2000s onward): when data is too large for one machine. **Hadoop** (2006) spread storage and computation across clusters; **Apache Spark** (from 2009 at UC Berkeley) made it much faster by working in memory.
- **Data lake**: cheap storage holding raw files of every kind (logs, images, CSVs) for later analysis.
- **BI tools** (Tableau, Power BI, Looker) sit on top so analysts can build dashboards without much code.

## 6. Where data meets AI

Machine learning is learning patterns *from data*. The explosion of digital data (web pages, photos, clicks, sensor readings) in the 2000s and 2010s is a big reason AI took off:

- ImageNet (2009) gave researchers 14 million labelled images, enabling the deep learning breakthrough (Lesson 15).
- LLMs are trained on huge amounts of text gathered from the web, books and code (Lessons 16 and 17).
- **Vector databases** (Pinecone, Weaviate, pgvector for PostgreSQL, 2020s) store text as lists of numbers so an AI system can find passages by meaning, which powers RAG (Lesson 19).

And in day-to-day data jobs, the toolkit is: **SQL** to pull data, **Python** (pandas) to clean and analyse, a **BI tool** to show it.

---

## Key terms

- **Database / DBMS**: organised data store and the software that runs it
- **Table, row, column, primary key, foreign key**
- **SQL**: declarative language for relational data
- **Transaction / ACID**: all-or-nothing safety guarantees
- **Index**: lookup structure for fast queries
- **NoSQL**: document, key-value, wide-column, graph databases
- **OLTP vs OLAP / data warehouse / ETL**: running the business vs analysing it

## Check yourself

1. Why is copying a customer's address into every order row a bad idea?
2. Write a SQL query to find all customers from Bangalore.
3. What does "atomic" mean in ACID, using the money-transfer example?
4. When might you choose Redis over PostgreSQL?

**Previous:** [Lesson 10](10-the-internet-and-the-web.md) · **Next:** [Lesson 12: Choosing a language: why Python here, Java there](12-choosing-a-language.md)
