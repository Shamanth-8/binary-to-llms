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
