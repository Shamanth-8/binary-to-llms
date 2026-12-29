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
