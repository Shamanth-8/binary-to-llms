# Track T5: Data analysis and business intelligence

**For:** students aiming at data analyst, business analyst or BI roles, or anyone who wants to turn raw data into decisions · **Before this:** [Lesson 11](../main-path/11-data-databases-and-sql.md), [Lesson 12](../main-path/12-choosing-a-language.md), and the "data" parts of [Lesson 14](../main-path/14-classic-ai-and-machine-learning.md) · **Time:** 4 to 6 weeks at a few hours a day

## What you'll be able to build

- SQL queries that answer real business questions, including CTEs and window functions
- A pandas script that cleans a messy export and checks itself before drawing charts
- A one-page KPI summary that compares this month with last month
- The same analysis as an interactive dashboard in Power BI or Looker Studio
- A portfolio project you can explain line by line in an interview

All the code is in [`code/tracks/T05-data/`](../../../code/tracks/T05-data/). The data is synthetic: a made-up store chain with 150 customers, 10 products and 600 orders in 2026.

---

## 1. How this field got here

Businesses have always asked the same questions: what sold, who bought, what changed, what should we do next. What changed over the decades is the tooling.

| Year | Milestone | Why it mattered |
|---|---|---|
| 1970s | Relational model and SQL at IBM ([Lesson 11](../main-path/11-data-databases-and-sql.md)) | A standard way to ask questions of stored data |
| 1979 | **VisiCalc**, the first spreadsheet for personal computers | Managers could model numbers themselves; it sold many Apple II computers |
| 1983 | **Lotus 1-2-3** | The spreadsheet that ruled the IBM PC era |
| 1985 | **Microsoft Excel** (first on the Mac; Windows in 1987) | Became the default analysis tool of every office, and still is |
| 1990s | **Data warehouses** (Bill Inmon, Ralph Kimball's star schema) | Separate databases built for analysis, not for running the shop |
| 2003 | **Tableau** founded, from Stanford research | Drag-and-drop visual analysis instead of hand-built reports |
| 2008 | **pandas** started by Wes McKinney (open-sourced 2009) | Spreadsheet-style tables inside Python, scriptable and repeatable |
| ~2008 to 2012 | The job title **"data scientist"** spreads; Harvard Business Review calls it "the sexiest job of the 21st century" in 2012 | Analysis became a career, not a side task |
| 2010 | **Kaggle** launches | Public competitions and datasets for practice |
| 2010s | Cloud warehouses: **BigQuery**, **Redshift**, **Snowflake** | Query billions of rows without owning servers |
| 2014 | **Project Jupyter** spins out of IPython | The notebook became the analyst's lab book |
| 2015 | **Power BI** released by Microsoft | Cheap, Excel-friendly BI; very common in Indian companies |
| 2016 | **Google Data Studio** (renamed **Looker Studio** in 2022); **dbt** starts | Free browser dashboards; SQL-based transformation with version control |

Two ideas from this history still shape every job:

- **Running the business is not analysing it.** The shop's live database (OLTP) is tuned for small fast writes. Analysis (OLAP) wants big scans over history. That's why warehouses and the **star schema** exist: one central **fact table** of events (orders) surrounded by **dimension tables** that describe them (customers, products, dates). You will build exactly this in Power BI below.
- **The pipeline is the job.** Pull (SQL), clean (Python or Power Query), model (relationships and measures), show (dashboard), explain (a short written summary). Tools change; the pipeline doesn't.

## 2. How AI changed it

From 2023 the big tools all gained AI assistants: Microsoft added Copilot to Power BI and Excel, Google added Gemini to Sheets, BigQuery and Looker, Tableau added Tableau AI, and ChatGPT's data analysis mode (first called Code Interpreter, 2023) could load a CSV and write pandas for you. In notebooks, Jupyter AI and coding assistants in VS Code and Colab now autocomplete whole analyses.

What this means in practice:

| Task | Before | Now |
|---|---|---|
| Writing SQL | From memory and Stack Overflow | Describe it in English, get a first draft (**natural-language-to-SQL**) |
| Cleaning code | Hand-written pandas | Assistant drafts it; you check every step |
| Charts | Pick, format, label by hand | "Make a bar chart of revenue by city" in the BI tool |
| Explaining a dashboard | You write the summary | Tool drafts a narrative; you correct it |
| Ad hoc questions from managers | Ticket to the analyst | Some ask the BI tool's chat directly |

What still needs you, and is what interviews test:

- **Framing the question.** "Sales are down" is not a question. "Did revenue per active customer fall in November, and in which cities?" is.
- **Checking the data.** AI will happily average a column that has duplicates, mixed date formats and "₹1,200" stored as text. You have to know to look.
- **Knowing the business.** Is a drop real, or did the month end early, or did a store close? Only someone who understands the context can say.
- **Judgement and honesty.** Choosing the right chart, saying "the data can't tell us that", and not overselling a tiny change.

Rule of thumb: let AI write the first draft of SQL and pandas, but you own the numbers. If you can't explain a query line by line, don't put it in a report.

## 3. The stack today

| Layer | Common tools | Pick first |
|---|---|---|
| Spreadsheet | Excel, Google Sheets | **Excel**: pivot tables, XLOOKUP, charts. Still in almost every job description |
| Query language | SQL on PostgreSQL, MySQL, SQL Server, BigQuery, Snowflake | **SQL** with SQLite or PostgreSQL locally; the dialects differ only a little |
| Python analysis | pandas, Polars, DuckDB, NumPy | **pandas** first; try DuckDB later for SQL on big CSV files |
| Notebooks | Jupyter, VS Code notebooks, Google Colab | **Jupyter in VS Code** |
| Charts in code | matplotlib, seaborn, Plotly | **matplotlib**, then seaborn for quick statistical plots |
| BI and dashboards | Power BI, Tableau, Looker Studio, Metabase, Superset | **Power BI** (most common in Indian job listings). On Mac or Linux, where Power BI Desktop doesn't run, use **Looker Studio** |
| Transformation | dbt, Power Query, Airflow | Power Query (inside Power BI and Excel); dbt once you know SQL well |
| Statistics | scipy, statsmodels | Basics: mean vs median, distributions, A/B test with a t-test |

My direct recommendation: **SQL, Excel, pandas and Power BI**, in that order, and one solid portfolio project that uses all four. That combination covers most fresher analyst job descriptions in India.

## 4. Roadmap

**Stage 1: foundations (week 1 to 2)**
- Excel: cleaning, pivot tables, XLOOKUP, conditional formatting, a simple chart
- SQL: SELECT, WHERE, GROUP BY, HAVING, ORDER BY, all JOIN types, NULL handling
- Basic statistics: mean, median, percentiles, why averages lie when data is skewed

**Stage 2: analysis in code (week 2 to 4)**
- SQL: CTEs (`WITH`), window functions (`RANK`, `LAG`, running totals), date functions
- pandas: read, filter, groupby, merge, pivot, datetime handling, missing values
- Charts that fit the question: line for trends, bars for comparisons, histogram for distributions
- **Projects 1 and 2 below**

**Stage 3: business intelligence (week 4 to 5)**
- KPIs: revenue, orders, average order value (AOV), conversion, retention, churn, month-on-month change
- Star schema modelling, Power Query, DAX measures, slicers, drill-down
- **Project 3 and the dashboard below**

**Stage 4: job-ready (week 5 to 6)**
- One end-to-end project on a public dataset (Kaggle, data.gov.in) with a written summary
- A/B testing basics, cohort analysis, funnel analysis
- Git and GitHub for your SQL and notebooks ([Lesson 13](../main-path/13-how-modern-software-is-built.md))
- Practise SQL interview questions out loud, explaining your reasoning

---

## 5. Build along (1): SQL analysis on a sales database

Set up once:

```bash
cd code/tracks/T05-data
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install pandas matplotlib
python make_data.py      # creates data/*.csv and sales.db (all synthetic)
```

`make_data.py` (in the code folder) builds three tables, the classic star shape: `orders` (the fact table) with `customers` and `products` (dimensions). It also writes a deliberately messy copy of the orders for Project 2.

Each query below answers one question a manager might actually ask. Read the comment, guess the answer, then run it.

```sql
-- Track 5, Project 1: business questions in SQL (SQLite dialect)
-- Each query starts with a "name" comment line, so analyse_sql.py can run them one by one.

-- name: Revenue by month
SELECT substr(order_date, 1, 7) AS month,
       COUNT(*)                 AS orders,
       ROUND(SUM(amount), 0)    AS revenue
FROM orders
GROUP BY month
ORDER BY month;

-- name: Top 5 products by revenue
SELECT p.name, p.category,
       SUM(o.qty)               AS units,
       ROUND(SUM(o.amount), 0)  AS revenue
FROM orders o
JOIN products p ON p.product_id = o.product_id
GROUP BY p.product_id
ORDER BY revenue DESC
LIMIT 5;

-- name: Revenue and average order value by city
SELECT c.city,
       COUNT(DISTINCT c.customer_id) AS customers,
       ROUND(SUM(o.amount), 0)       AS revenue,
       ROUND(AVG(o.amount), 0)       AS avg_order_value
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
GROUP BY c.city
ORDER BY revenue DESC;

-- name: Online vs store share
SELECT channel,
       ROUND(SUM(amount), 0) AS revenue,
       ROUND(100.0 * SUM(amount) / (SELECT SUM(amount) FROM orders), 1) AS pct_of_revenue
FROM orders
GROUP BY channel;

-- name: Top 5 customers (with a CTE and a window function)
WITH spend AS (
    SELECT customer_id, SUM(amount) AS total
    FROM orders
    GROUP BY customer_id
)
SELECT c.name, c.city, ROUND(s.total, 0) AS total,
       RANK() OVER (ORDER BY s.total DESC) AS spend_rank
FROM spend s
JOIN customers c ON c.customer_id = s.customer_id
ORDER BY spend_rank
LIMIT 5;

-- name: Month-over-month revenue growth (LAG window function)
WITH m AS (
    SELECT substr(order_date, 1, 7) AS month, SUM(amount) AS revenue
    FROM orders GROUP BY month
)
SELECT month, ROUND(revenue, 0) AS revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct
FROM m
ORDER BY month;
```

A tiny runner prints every query's result as a table:

```python
"""Project 1: run every query in queries.sql against sales.db and print the results.
Run:  python make_data.py   (once)   then   python analyse_sql.py
"""
import sqlite3
from pathlib import Path

import pandas as pd

HERE = Path(__file__).parent
con = sqlite3.connect(HERE / "sales.db")

blocks = (HERE / "queries.sql").read_text(encoding="utf-8").split("-- name:")[1:]
for block in blocks:
    title, sql = block.split("\n", 1)
    print(f"\n=== {title.strip()} ===")
    print(pd.read_sql_query(sql, con).to_string(index=False))
con.close()
```

```bash
python analyse_sql.py
```

Things to notice:

- **`GROUP BY` collapses rows**, window functions (`RANK() OVER`, `LAG() OVER`) don't: they add a column to each row while looking at its neighbours. Interviewers love asking the difference.
- The month-over-month query shows **April dropping 48%**. In a real job that's your cue to ask "did something happen in April?" before writing "sales collapsed". (Here the data is random, so the honest answer is "noise".)
- **Try it yourself:** write a query for revenue by segment and channel; then find customers who ordered only once.

## 6. Build along (2): pandas cleaning and charts

Real exports are messy. `data/raw_orders_messy.csv` has the classic problems: 12 duplicate rows, "Bengaluru" and " bangalore " as different cities, dates in two formats, some amounts stored as text like "₹3,240", some blank, and channel names in mixed case. The script fixes each one, **checks itself with `assert`**, and only then draws charts.

```python
"""Project 2: clean the messy export with pandas, then draw three charts.
Run:  python clean_and_chart.py      (charts go to output/, cleaned data to output/clean_orders.csv)
"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")  # save files, no window needed
import matplotlib.pyplot as plt
import pandas as pd

HERE = Path(__file__).parent
OUT = HERE / "output"
OUT.mkdir(exist_ok=True)

df = pd.read_csv(HERE / "data" / "raw_orders_messy.csv")
print("Raw shape:", df.shape)

# 1. Duplicates: same order_id twice is the same order
before = len(df)
df = df.drop_duplicates(subset="order_id")
print(f"Dropped {before - len(df)} duplicate rows")

# 2. Text clean-up: spaces, case, and two names for one city
df["city"] = df["city"].str.strip().str.title().replace({"Bengaluru": "Bangalore"})
df["channel"] = df["channel"].str.title()

# 3. Dates: some are 2026-03-05, some are 05/03/2026 (day first)
iso = pd.to_datetime(df["order_date"], format="%Y-%m-%d", errors="coerce")
dmy = pd.to_datetime(df["order_date"], format="%d/%m/%Y", errors="coerce")
df["order_date"] = iso.fillna(dmy)

# 4. Amounts: "₹1,200" -> 1200.0, blanks -> NaN
df["amount"] = pd.to_numeric(
    df["amount"].astype(str).str.replace(r"[₹,]", "", regex=True).replace({"nan": None, "": None}),
    errors="coerce")
missing = df["amount"].isna().sum()
print(f"{missing} rows have no amount; dropping them (say so in your report!)")
df = df.dropna(subset=["amount"])

# 5. Sanity checks: fail loudly instead of charting nonsense
assert df["order_id"].is_unique
assert df["order_date"].notna().all(), "some dates did not parse"
assert (df["amount"] > 0).all()
print("Clean shape:", df.shape)
df.to_csv(OUT / "clean_orders.csv", index=False)

# Chart 1: monthly revenue (a line, because it is a trend over time)
monthly = df.set_index("order_date")["amount"].resample("MS").sum()
fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(monthly.index, monthly.values / 1000, marker="o")
ax.set_title("Monthly revenue (₹ thousand), synthetic data")
ax.set_ylabel("₹ thousand")
ax.grid(alpha=0.3)
fig.tight_layout()
fig.savefig(OUT / "monthly_revenue.png", dpi=120)

# Chart 2: revenue by city (sorted bars, because we compare categories)
by_city = df.groupby("city")["amount"].sum().sort_values()
fig, ax = plt.subplots(figsize=(7, 4))
ax.barh(by_city.index, by_city.values / 1000)
ax.set_title("Revenue by city (₹ thousand)")
fig.tight_layout()
fig.savefig(OUT / "revenue_by_city.png", dpi=120)

# Chart 3: order size distribution (a histogram)
fig, ax = plt.subplots(figsize=(7, 4))
ax.hist(df["amount"], bins=30)
ax.set_title("How big are orders? (₹)")
fig.tight_layout()
fig.savefig(OUT / "order_size_hist.png", dpi=120)
print("Saved 3 charts to", OUT)
```

```bash
python clean_and_chart.py
```

Output: `output/clean_orders.csv` and three PNG charts. Why the checks matter: without step 3, pandas could read "05/03/2026" as 3 May instead of 5 March; without step 1, revenue would be quietly overstated. Both mistakes produce a perfectly good-looking chart that is wrong.

Always write down what you dropped and why (here: 12 duplicates and 16 rows with no amount). That one sentence is what separates an analyst from someone who makes charts.

## 7. Build along (3): KPI summary, then a dashboard

The KPI script turns the clean tables into the one page a manager reads: this month vs last month, with the change.

```python
"""Project 3: a one-page KPI summary from the clean tables, written to output/kpi_summary.md.
Run:  python make_data.py   then   python kpi_summary.py
"""
import sqlite3
from pathlib import Path

import pandas as pd

HERE = Path(__file__).parent
OUT = HERE / "output"
OUT.mkdir(exist_ok=True)

con = sqlite3.connect(HERE / "sales.db")
orders = pd.read_sql_query("""
    SELECT o.*, c.city, c.segment, p.category
    FROM orders o
    JOIN customers c USING (customer_id)
    JOIN products  p USING (product_id)""", con, parse_dates=["order_date"])
con.close()

orders["month"] = orders["order_date"].dt.to_period("M")
prev, last = sorted(orders["month"].unique())[-2:]   # the two most recent months
cur, old = orders[orders["month"] == last], orders[orders["month"] == prev]


def change(a, b):
    return f"{100 * (a - b) / b:+.1f}%" if b else "n/a"


# Repeat-customer rate: customers with 2+ orders, out of all who ordered
counts = orders.groupby("customer_id").size()
repeat_rate = (counts >= 2).mean() * 100

kpis = [
    ("Revenue", f"₹{cur.amount.sum():,.0f}", change(cur.amount.sum(), old.amount.sum())),
    ("Orders", f"{len(cur)}", change(len(cur), len(old))),
    ("Average order value", f"₹{cur.amount.mean():,.0f}", change(cur.amount.mean(), old.amount.mean())),
    ("Active customers", f"{cur.customer_id.nunique()}",
     change(cur.customer_id.nunique(), old.customer_id.nunique())),
    ("Online share of revenue",
     f"{100 * cur.loc[cur.channel == 'Online', 'amount'].sum() / cur.amount.sum():.0f}%", ""),
]
top_cat = cur.groupby("category")["amount"].sum().sort_values(ascending=False)

lines = [f"# KPI summary for {last} (vs {prev})", "",
         "_Synthetic data from make_data.py. Not a real business._", "",
         "| KPI | Value | Change vs last month |", "|---|---|---|"]
lines += [f"| {k} | {v} | {c} |" for k, v, c in kpis]
lines += ["", f"Repeat-customer rate (all time): {repeat_rate:.0f}%", "",
          "## Revenue by category this month", ""]
lines += [f"- {cat}: ₹{amt:,.0f}" for cat, amt in top_cat.items()]
lines += ["", "## What I would check next", "",
          "- Is the change driven by one city or one product? (slice by city and category)",
          "- Is the latest month complete, or did the data stop mid-month?"]

(OUT / "kpi_summary.md").write_text("\n".join(lines), encoding="utf-8")
print("\n".join(lines))
```

```bash
python kpi_summary.py     # prints the summary and saves output/kpi_summary.md
```

Notice that orders went **up** 18% but average order value went **down** 8%. That's a real-looking insight worth one line: more people bought, but they bought cheaper things. The last two "check next" lines are habits worth keeping in every report.

### Rebuild it as a Power BI dashboard

Power BI Desktop is free and runs on Windows.

1. **Get data → Text/CSV**, load `orders.csv`, `customers.csv`, `products.csv`. In Power Query, check that `order_date` is a Date and `amount` is a Decimal number.
2. **Model view:** drag `orders[customer_id]` to `customers[customer_id]`, and `orders[product_id]` to `products[product_id]`. You've built a star schema.
3. Add a date table (**Modeling → New table**), mark it as a date table, and relate `Date[Date]` to `orders[order_date]`:
   ```
   Date = CALENDAR(DATE(2026,1,1), DATE(2026,12,31))
   ```
4. Create **measures** (Modeling → New measure). Measures, not calculated columns, because they recalculate for whatever filter is on screen:
   ```
   Revenue    = SUM(orders[amount])
   Orders     = COUNTROWS(orders)
   AOV        = DIVIDE([Revenue], [Orders])
   Revenue LM = CALCULATE([Revenue], DATEADD('Date'[Date], -1, MONTH))
   MoM %      = DIVIDE([Revenue] - [Revenue LM], [Revenue LM])
   ```
5. **Layout:** a row of cards (Revenue, Orders, AOV, MoM %) at the top; a line chart of Revenue by month; a bar chart of Revenue by city; a table of top products; slicers for channel, segment and category on the side.
6. Title it with the question it answers ("How did sales do in 2026, and where?"), not "Dashboard 1". Add a text box saying the data is synthetic.

### Or in Looker Studio (free, in the browser, any OS)

Go to lookerstudio.google.com, **Create → Report → File upload** (or put the CSVs in Google Sheets and connect that), add `output/clean_orders.csv`, and build scorecards, a time series and a bar chart. AOV is a calculated field: `SUM(amount) / COUNT_DISTINCT(order_id)`. Looker Studio can blend the customer and product files with the orders on their ID columns.

Put a screenshot of the dashboard in your GitHub README. Recruiters look at pictures before code.

---

## 8. Working with AI tools in this field

Good uses:

- "Here is my table schema: ... Write a query for monthly revenue by city with month-over-month growth." Then **run it on a small sample you can check by hand**.
- "Explain this query line by line" on SQL someone else wrote.
- Generating test cases: "What edge cases could break this cleaning code?"
- Drafting DAX measures and Power Query steps you then verify against a number you computed in SQL.

Rules that keep you safe:

1. **Give the schema, not the data.** Don't paste customer names, phone numbers or company figures into a public chatbot; use your company's approved tool.
2. **Reconcile.** The total in the dashboard must match the total in SQL. If they differ, one of them is wrong.
3. **Watch for confident nonsense:** made-up column names, `GROUP BY` that silently drops rows, averages of averages, and joins that duplicate rows (row counts going up after a join is the warning sign).
4. **You write the conclusion.** AI can draft "revenue rose 8%"; only you know whether that matters.

## 9. Jobs and next steps

Role names freshers apply for in India: **Data Analyst**, **Business Analyst**, **Junior Data Analyst**, **MIS Analyst / MIS Executive**, **BI Developer** or **Power BI Developer**, **Product Analyst**, **Analytics Associate** or **Analyst** at analytics and consulting firms, **Operations Analyst**, and **Data Analyst Intern**. Job descriptions usually ask for SQL, Excel, one BI tool, Python basics and "communication", which means explaining numbers clearly.

Portfolio ideas that stand out more than the usual Titanic notebook:

- **Indian open data:** a dashboard on data.gov.in or RBI data (state-wise anything, with a clear question)
- **Your own life:** UPI or expense exports (remove personal details), app usage, cricket stats
- **A business-style case study:** take a public e-commerce dataset, write five questions, answer each with SQL, show a dashboard, finish with three recommendations
- **This track, extended:** add a cohort retention table and an A/B test analysis to the synthetic store

Next: move on to [Track 6: Machine learning engineering](T06-machine-learning-engineering.md) to predict things, not just describe them.

---

## Key terms

- **KPI**: a key performance indicator, a number the business watches (revenue, AOV, churn)
- **AOV**: average order value, revenue divided by orders
- **Fact table / dimension table**: events (orders) / descriptions of them (customers, products, dates)
- **Star schema**: a fact table in the middle, dimensions around it
- **CTE**: a named sub-query written with `WITH`, to make SQL readable
- **Window function**: calculates across related rows without collapsing them (`RANK`, `LAG`)
- **Data cleaning**: fixing duplicates, types, formats and missing values before analysis
- **Measure (DAX)**: a Power BI calculation that responds to filters
- **Natural-language-to-SQL**: turning an English question into a SQL query with AI

## Check yourself

1. What's the difference between `GROUP BY` and a window function like `RANK() OVER (...)`? When would you use each?
2. Name three problems in `raw_orders_messy.csv` and how the script fixes each one.
3. Why should `Revenue` be a DAX measure rather than a calculated column?
4. An AI assistant writes a query whose total revenue is 20% higher than your SQL total. What two things would you check first?

**Back to:** [README](../../reference/contents.md)
