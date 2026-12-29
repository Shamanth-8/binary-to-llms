"""Indexes and query plans in SQLite, with EXPLAIN QUERY PLAN and timings.

Run:  python3 explain_demo.py
Uses an in-memory database, so it leaves no files behind.
"""
import random
import sqlite3
import time


def plan(con, sql, params=()):
    rows = con.execute("EXPLAIN QUERY PLAN " + sql, params).fetchall()
    return [r[-1] for r in rows]          # the last column is the human-readable detail


def timed(con, sql, params=(), repeat=200):
    t0 = time.perf_counter()
    for _ in range(repeat):
        con.execute(sql, params).fetchall()
    return (time.perf_counter() - t0) / repeat * 1000   # ms per query


def build(n=200_000, seed=42):
    random.seed(seed)
    con = sqlite3.connect(":memory:")
    con.execute("""CREATE TABLE orders(
        order_id INTEGER PRIMARY KEY,
        customer_id INTEGER, city TEXT, amount INTEGER)""")
    cities = ["Bangalore", "Mysore", "Chennai", "Pune", "Delhi", "Kochi"]
    con.executemany("INSERT INTO orders VALUES (?,?,?,?)",
                    ((i, random.randint(1, 20_000), random.choice(cities),
                      random.randint(100, 20_000)) for i in range(1, n + 1)))
    con.commit()
    return con


if __name__ == "__main__":
    con = build()
    q = "SELECT order_id, amount FROM orders WHERE customer_id = ?"
    print("Before the index:")
    print("  plan:", plan(con, q, (1234,)))
    print(f"  time: {timed(con, q, (1234,), 20):.3f} ms per query")

    con.execute("CREATE INDEX idx_orders_customer ON orders(customer_id)")
    print("After CREATE INDEX idx_orders_customer ON orders(customer_id):")
    print("  plan:", plan(con, q, (1234,)))
    print(f"  time: {timed(con, q, (1234,)):.3f} ms per query")

    print("Primary key lookup:", plan(con, "SELECT * FROM orders WHERE order_id = 5"))
    print("Covering index (only indexed columns needed):",
          plan(con, "SELECT customer_id FROM orders WHERE customer_id > 19990"))
    print("Function on the column defeats the index:",
          plan(con, "SELECT * FROM orders WHERE customer_id + 0 = 1234"))
    con.execute("CREATE INDEX idx_city_amount ON orders(city, amount)")
    print("Composite index, leftmost column used:",
          plan(con, "SELECT * FROM orders WHERE city = 'Pune' AND amount > 19000"))
    print("Composite index, leftmost column missing:",
          plan(con, "SELECT * FROM orders WHERE amount > 19000"))
