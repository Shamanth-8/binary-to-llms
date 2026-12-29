---
name: "Data engineering"
floor: data
languages: [python, sql, scala, java]
books: [T5, C9]
order: 29
---

The plumbing that brings clean data to the people who need it.

## What it is

Data arrives messy, late and from many places. Data engineers build pipelines that collect it, check it, reshape it and deliver it on time. Analysts and AI teams depend on that work every day.

> **Real-life example:** Water reaches your tap clean because of pipes and filters you never see.

## The main ideas

- **Pipeline:** steps that data flows through
- **Batch and stream:** once a night, or all the time
- **Data warehouse:** a store made for questions
- **Schema:** the agreed shape
- **Data quality:** checks that catch rubbish

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Get strong at SQL
2. Load a CSV with Python
3. Schedule a daily job
4. Add quality checks
5. Try Spark

**Build this first:** A daily job that saves the weather and charts the month.

### Level 2: Confident

- Load data so that running twice does no harm
- Model facts and dimensions
- Test your data

### Level 3: Advanced

- Streaming with late events
- Column file formats and partitioning
- Lineage and cost

### Level 4: Master's level

- Stream processing theory
- Lakehouse design
- Data quality as a research problem

**A master's-size project:** Compare a nightly and a streaming version of one pipeline for cost, delay and correctness.

## Learn it, level by level

**1. Beginner.** Data engineers build the pipes that bring clean data to analysts and models. The basic pattern is **ETL**: extract data from a source, transform (clean, join, reshape) it, and load it into a database or warehouse.

**2. Confident.** Pipelines must be **repeatable**: running one twice should not double the data (this is called **idempotent**). Learn SQL deeply, file formats such as CSV, JSON and Parquet, and a scheduler that runs jobs in order (Airflow, Dagster).

**3. Advanced.** At scale, you process data in batches or streams with tools like Spark and Kafka, model warehouses for fast queries, track data quality with tests, and record where every column came from (lineage).

**4. Master's level.** Master's-level topics: distributed query engines, exactly-once streaming, lakehouse table formats, and the cost and governance trade-offs of large data platforms.

## See it in code

```python
import csv, io, sqlite3

raw = """order_id,city,amount
101, Bengaluru ,1200
102,bangalore,
103,Mysuru,850
101, Bengaluru ,1200
104,MUMBAI,2300"""

def transform(rows):
    fix = {"bangalore": "Bengaluru", "bengaluru": "Bengaluru"}
    for r in rows:
        if not r["amount"].strip():
            continue                                    # drop rows with no amount
        city = r["city"].strip().lower()
        yield int(r["order_id"]), fix.get(city, city.title()), int(r["amount"])

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (order_id INTEGER PRIMARY KEY, city TEXT, amount INTEGER)")
for _ in range(2):                                      # run the pipeline twice
    rows = transform(csv.DictReader(io.StringIO(raw)))
    db.executemany("INSERT OR REPLACE INTO orders VALUES (?, ?, ?)", rows)
print(db.execute("SELECT city, COUNT(*), SUM(amount) FROM orders GROUP BY city").fetchall())
```

**What you should see:** Three clean cities with one row each, even though the pipeline ran twice and the input had a duplicate, a blank and messy spellings. That is idempotent loading.

```text
[('Bengaluru', 1, 1200), ('Mumbai', 1, 2300), ('Mysuru', 1, 850)]
```

## Tools you will meet

- Apache Spark
- Airflow
- Kafka
- dbt
- DuckDB

## Where it can lead

- Data engineer
- Analytics engineer
- Platform engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The dataflow model: a practical approach to balancing correctness, latency, and cost in massive-scale, unbounded, out-of-order data processing](https://doi.org/10.14778/2824032.2824076) (Akidau and others, 2015). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Kafka: a distributed messaging system for log processing* (Kreps, first published 2011). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *The Data Warehouse Toolkit* (Kimball, first published 1996). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
