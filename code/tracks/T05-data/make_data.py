"""Make a small, MADE-UP sales dataset for Track 5.

Everything here is synthetic: the store, customers and numbers are random.
Creates, next to this script:
  data/customers.csv, data/products.csv, data/orders.csv  (clean tables)
  data/raw_orders_messy.csv                               (the same orders, made messy on purpose)
  sales.db                                                (SQLite database with the three clean tables)
Run:  python make_data.py
"""
import csv
import random
import sqlite3
from datetime import date, timedelta
from pathlib import Path

random.seed(42)
HERE = Path(__file__).parent
DATA = HERE / "data"
DATA.mkdir(exist_ok=True)

CITIES = ["Bangalore", "Mysore", "Chennai", "Hyderabad", "Pune", "Mumbai"]
SEGMENTS = ["Student", "Professional", "Business"]
FIRST = ["Asha", "Ravi", "Meera", "Arjun", "Divya", "Kiran", "Sneha", "Rahul", "Pooja", "Vikram",
         "Ananya", "Rohan", "Kavya", "Nikhil", "Isha", "Suresh", "Lakshmi", "Manoj", "Nisha", "Aditya"]
PRODUCTS = [  # (name, category, unit price in rupees)
    ("Notebook pack", "Stationery", 250), ("Gel pens (10)", "Stationery", 180),
    ("Scientific calculator", "Electronics", 1200), ("Wireless mouse", "Electronics", 650),
    ("USB-C cable", "Electronics", 350), ("Backpack", "Bags", 1800),
    ("Laptop sleeve", "Bags", 900), ("Desk lamp", "Home", 1100),
    ("Water bottle", "Home", 400), ("Headphones", "Electronics", 2200),
]

customers = []
for cid in range(1, 151):
    signup = date(2025, 1, 1) + timedelta(days=random.randint(0, 540))
    customers.append((cid, f"{random.choice(FIRST)} {cid:03d}", random.choice(CITIES),
                      random.choice(SEGMENTS), signup.isoformat()))

products = [(pid, n, c, p) for pid, (n, c, p) in enumerate(PRODUCTS, start=1)]

orders = []
for oid in range(1001, 1601):  # 600 orders
    cust = random.choice(customers)
    prod = random.choice(products)
    qty = random.choices([1, 2, 3, 4, 5], weights=[50, 25, 12, 8, 5])[0]
    discount = random.choice([0, 0, 0, 5, 10, 15])  # percent
    day = date(2026, 1, 1) + timedelta(days=random.randint(0, 333))
    channel = random.choices(["Online", "Store"], weights=[60, 40])[0]
    amount = round(prod[3] * qty * (1 - discount / 100), 2)
    orders.append((oid, cust[0], prod[0], day.isoformat(), qty, discount, channel, amount))


def write_csv(name, header, rows):
    with open(DATA / name, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)


write_csv("customers.csv", ["customer_id", "name", "city", "segment", "signup_date"], customers)
write_csv("products.csv", ["product_id", "name", "category", "unit_price"], products)
write_csv("orders.csv", ["order_id", "customer_id", "product_id", "order_date", "qty",
                         "discount_pct", "channel", "amount"], orders)

# A messy export of the same orders, like the ones you get in real jobs
city_of = {c[0]: c[2] for c in customers}
messy = []
for o in orders:
    oid, cid, pid, day, qty, disc, ch, amt = o
    city = city_of[cid]
    if city == "Bangalore":
        city = random.choice(["Bangalore", "bangalore", "Bengaluru", " Bangalore "])
    d = date.fromisoformat(day)
    day_txt = d.strftime("%d/%m/%Y") if random.random() < 0.3 else day   # mixed date formats
    amt_txt = f"₹{amt:,.0f}" if random.random() < 0.2 else str(amt)        # some amounts as text
    if random.random() < 0.03:
        amt_txt = ""                                                       # missing values
    messy.append([oid, cid, city, pid, day_txt, qty, ch.upper() if random.random() < 0.1 else ch, amt_txt])
messy += random.sample(messy, 12)   # a few duplicate rows
random.shuffle(messy)
write_csv("raw_orders_messy.csv",
          ["order_id", "customer_id", "city", "product_id", "order_date", "qty", "channel", "amount"], messy)

# SQLite database with the clean tables
db_path = HERE / "sales.db"
db_path.unlink(missing_ok=True)
con = sqlite3.connect(db_path)
con.executescript("""
CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT, city TEXT,
                        segment TEXT, signup_date TEXT);
CREATE TABLE products  (product_id INTEGER PRIMARY KEY, name TEXT, category TEXT,
                        unit_price REAL);
CREATE TABLE orders    (order_id INTEGER PRIMARY KEY,
                        customer_id INTEGER REFERENCES customers(customer_id),
                        product_id INTEGER REFERENCES products(product_id),
                        order_date TEXT, qty INTEGER, discount_pct REAL,
                        channel TEXT, amount REAL);
""")
con.executemany("INSERT INTO customers VALUES (?,?,?,?,?)", customers)
con.executemany("INSERT INTO products VALUES (?,?,?,?)", products)
con.executemany("INSERT INTO orders VALUES (?,?,?,?,?,?,?,?)", orders)
con.commit()
con.close()
print(f"Made {len(customers)} customers, {len(products)} products, {len(orders)} orders "
      f"({len(messy)} messy rows). All data is synthetic.")
