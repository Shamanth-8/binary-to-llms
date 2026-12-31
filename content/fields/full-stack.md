---
name: "Full-stack development"
floor: web-and-apps
languages: [typescript, javascript, python, sql, html]
books: [T1, T2]
order: 8
---

Building the whole app yourself, from button to database.

## What it is

A full-stack developer can follow one feature all the way: the button on the page, the request it sends, the code that answers and the row saved in the database. You do not need to be an expert at every layer, but you need to know how they connect.

> **Real-life example:** The owner of a small cafe who cooks, serves and does the accounts.

## The main ideas

- **Client and server:** who asks and who answers
- **Request cycle:** the trip there and back
- **Deployment:** putting it where others can use it
- **Version control:** saving every step safely

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Front-end basics
2. A small API
3. Join them together
4. Login and permissions
5. Deploy and get feedback

**Build this first:** A notes app with login that friends can really use.

### Level 2: Confident

- Take one feature from button to database
- Keep secrets out of your code
- Deploy with one command

### Level 3: Advanced

- Automated tests and releases
- Security review of your own app
- Watch real use and fix the slowest step

### Level 4: Master's level

- Offline-first apps and conflict-free data
- Architecture trade-offs at scale
- Run a measured experiment on users with consent

**A master's-size project:** Build a notes app two people can edit at once, even offline, and prove that both copies end up the same.

## Learn it, level by level

**1. Beginner.** A full-stack developer builds the whole app: the page in the browser, the server, and the database. The skill is understanding how a click becomes a request, a query, a response and an updated screen.

**2. Confident.** Start with one simple stack (for example React or plain HTML, a Python or Node API, and PostgreSQL or SQLite) and build complete small apps: a to-do list, a booking form, a blog with login.

**3. Advanced.** Advanced work: authentication and sessions, file uploads, deployment, background jobs, testing across layers, and performance from database index to browser cache.

**4. Master's level.** Master's level: architecture for large products, real-time collaboration, offline-first apps and the trade-offs of different stacks.

## See it in code

```python
import sqlite3, json

# One request through the whole stack: form -> API -> database -> JSON -> page.
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE bookings (id INTEGER PRIMARY KEY, name TEXT, seats INTEGER)")

def api_create_booking(body):                         # back end
    data = json.loads(body)
    if not data.get("name") or not 1 <= data.get("seats", 0) <= 6:
        return 400, {"error": "name and 1 to 6 seats needed"}
    cur = db.execute("INSERT INTO bookings (name, seats) VALUES (?, ?)", (data["name"], data["seats"]))
    return 201, {"id": cur.lastrowid, **data}

def page_after(status, reply):                        # front end
    return f"Booked! Ref #{reply['id']} for {reply['seats']} seats." if status == 201 else f"Sorry: {reply['error']}"

for form in ['{"name": "Asha", "seats": 2}', '{"name": "", "seats": 9}']:
    print(page_after(*api_create_booking(form)))
print("database now holds:", db.execute("SELECT * FROM bookings").fetchall())
```

**What you should see:** A good booking flows through every layer and is saved; a bad one is rejected by the server with a clear message shown to the user.

```text
Booked! Ref #1 for 2 seats.
Sorry: name and 1 to 6 seats needed
database now holds: [(1, 'Asha', 2)]
```

## Tools you will meet

- Next.js or Django
- PostgreSQL
- Git
- Vercel or a small server

## Where it can lead

- Full-stack developer
- Startup engineer
- Freelancer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Conflict-Free Replicated Data Types](https://doi.org/10.1007/978-3-642-24550-3_29) (Shapiro and others, 2011). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [End-to-end arguments in system design](https://doi.org/10.1145/357401.357402) (Saltzer and others, 1984). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *The Pragmatic Programmer* (Hunt and Thomas, first published 1999). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
