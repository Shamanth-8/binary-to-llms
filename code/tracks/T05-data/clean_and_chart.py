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
