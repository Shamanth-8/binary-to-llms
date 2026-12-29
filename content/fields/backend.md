---
name: "Back-end development"
floor: web-and-apps
languages: [python, java, go, php, ruby, csharp, sql]
books: [T2, M11]
order: 7
---

The hidden half of an app that stores data and enforces the rules.

## What it is

When you press Buy, a program on a server checks the stock, takes the payment and saves the order. Back-end developers write those programs, design the database and offer an API, which is a list of requests other programs may make.

> **Real-life example:** The kitchen of the restaurant: guests never see it, but nothing arrives without it.

## The main ideas

- **API:** the menu of requests a server accepts
- **Database:** where data stays safe
- **Authentication:** proving who you are
- **Cache:** keeping common answers ready
- **Queue:** work to do later

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Learn how HTTP works
2. Write a small API
3. Add a database
4. Add login
5. Put it online

**Build this first:** An API for a reading list: add a book, list the books, mark one as read.

### Level 2: Confident

- Design tables and write joins
- Add login and permissions safely
- Write tests for your API

### Level 3: Advanced

- Caching, queues and background jobs
- Transactions and isolation levels
- Load testing and profiling

### Level 4: Master's level

- Replication and consistency choices
- Designs that survive partial failure
- Capacity planning with queueing theory

**A master's-size project:** Build one service in two designs, one program and several services, then compare speed, failures and effort.

## Learn it, level by level

**1. Beginner.** The back end is the hidden half of an app: it stores data, applies the rules (can this user see this order?) and answers requests from the front end, usually over **HTTP** with **JSON**.

**2. Confident.** Learn one server language and framework (Python with FastAPI or Django, Java with Spring, Node with Express), **REST** APIs with clear URLs and status codes, a SQL database, and authentication.

**3. Advanced.** Advanced work: caching, background jobs and queues, rate limiting, API versioning, testing, observability and designing for many servers at once.

**4. Master's level.** Master's level: distributed data, event-driven architecture, consistency trade-offs and large-scale system design (see T2).

## See it in code

```python
import json, threading, urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

ORDERS = {"101": {"item": "masala dosa", "status": "cooking"}}

class Api(BaseHTTPRequestHandler):
    def do_GET(self):
        order = ORDERS.get(self.path.rsplit("/", 1)[-1])
        self.send_response(200 if order else 404)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(order or {"error": "not found"}).encode())
    def log_message(self, *args):
        pass

server = HTTPServer(("127.0.0.1", 0), Api)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_address[1]}"
print(urllib.request.urlopen(base + "/orders/101").read().decode())
try:
    urllib.request.urlopen(base + "/orders/999")
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode())
server.shutdown()
```

**What you should see:** A real HTTP API on your machine: order 101 comes back as JSON, and a missing order returns status 404 with an error message.

```text
{"item": "masala dosa", "status": "cooking"}
404 {"error": "not found"}
```

## Tools you will meet

- FastAPI, Express or Spring
- PostgreSQL
- Docker
- curl

## Where it can lead

- Back-end developer
- API engineer
- Platform engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Principled design of the modern Web architecture](https://doi.org/10.1145/514183.514185) (Fielding and others, 2002). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Dynamo: Amazon's Highly Available Key-value Store](https://doi.org/10.1145/1294261.1294281) (DeCandia and others, 2007). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Designing Data-Intensive Applications* (Kleppmann, first published 2017). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
