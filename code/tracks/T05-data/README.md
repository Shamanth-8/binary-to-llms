# Track 5 code: data analysis and BI

Code for [Track 5: Data analysis and business intelligence](../../../content/books/tracks/T05-data-analysis-and-bi.md).

**All data here is synthetic.** `make_data.py` invents a small store chain with 150 customers,
10 products and 600 orders in 2026. The names and numbers mean nothing.

## Setup (once)

```bash
cd code/tracks/T05-data
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install pandas matplotlib
python make_data.py          # writes data/*.csv and sales.db
```

The CSVs in `data/` are already included, so you can open them in Excel or Power BI straight away.
`sales.db` is not included; `make_data.py` builds it in a second.

## The projects

| # | Run | What it does |
|---|---|---|
| 1 | `python analyse_sql.py` | Runs every query in `queries.sql` (GROUP BY, JOIN, CTE, window functions) against `sales.db` |
| 2 | `python clean_and_chart.py` | Cleans `data/raw_orders_messy.csv` with pandas (duplicates, mixed dates, "₹1,200" text, city spellings) and saves 3 charts to `output/` |
| 3 | `python kpi_summary.py` | Writes a one-page KPI summary (revenue, orders, AOV, active customers, month-on-month change) to `output/kpi_summary.md` |

Tip: open `sales.db` in [DB Browser for SQLite](https://sqlitebrowser.org/) or the SQLite extension
for VS Code and try the queries by hand.

## Dashboard

To rebuild the analysis as a dashboard, load `data/orders.csv`, `data/customers.csv` and
`data/products.csv` (or `output/clean_orders.csv`) into Power BI Desktop or Looker Studio.
The track walks through the model, the measures and the layout.

Tested with Python 3.13, pandas 3.1, matplotlib (December 2026).
