---
name: "Application security"
floor: security
languages: [python, javascript, java, go]
books: [T8, T2]
order: 53
---

Building software that is hard to misuse.

## What it is

Most break-ins use ordinary mistakes: trusting what a user typed, weak login or an old library. Application security finds and prevents these while the software is being written, when they are cheapest to fix.

> **Real-life example:** A bank checks your ID at the counter even if you look honest. Software should check every input the same way.

## The main ideas

- **Input validation:** never trust what arrives
- **Injection:** data treated as commands
- **Least privilege:** only the access needed
- **Threat model:** what could go wrong
- **Patching:** updating old parts

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Read the OWASP Top Ten
2. Fix an injection bug in a practice app
3. Add safe login
4. Review your own code
5. Automate the checks

**Build this first:** Take a deliberately weak practice app and fix three of its holes.

### Level 2: Confident

- Fix the common web weaknesses
- Store passwords properly
- Review code for risk

### Level 3: Advanced

- Threat modelling
- Fuzzing and static analysis
- Secure design of login systems

### Level 4: Master's level

- Program analysis for bugs
- Memory safety and sandboxing
- Usable security

**A master's-size project:** Run a fuzzer on an open-source parser you are allowed to test, and report what you find to its authors.

## Learn it, level by level

**1. Beginner.** Most break-ins use ordinary bugs, not genius. The first rule: **never trust input**. Anything a user, a form or another system sends can be crafted to trick your code. Learn the OWASP Top 10, the most common web weaknesses.

**2. Confident.** **SQL injection** happens when input is glued into a query; **parameterised queries** stop it. **Cross-site scripting** happens when input is shown as HTML; **escaping** stops it. Store passwords only as slow, salted hashes, and check permissions on every request, not just in the menu.

**3. Advanced.** Advanced work builds security into the process: threat modelling before coding, code review, static and dependency scanners in CI, secrets kept out of code, and security tests for authentication and access control.

**4. Master's level.** Master's level: program analysis and fuzzing to find bugs automatically, memory-safe language migration, formal methods for critical code, and research on supply-chain attacks.

## See it in code

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, password TEXT)")
db.execute("INSERT INTO users VALUES ('asha', 's3cret')")
evil = "' OR '1'='1"

unsafe = f"SELECT * FROM users WHERE name = '{evil}' AND password = '{evil}'"
print("glued-in input logs in as:", db.execute(unsafe).fetchall())

safe = "SELECT * FROM users WHERE name = ? AND password = ?"
print("parameterised query logs in as:", db.execute(safe, (evil, evil)).fetchall())
```

**What you should see:** The glued-in query returns Asha's row without her password; the parameterised one returns nothing. One habit stops the whole class of SQL injection. (Never store plain passwords like this demo does.)

```text
glued-in input logs in as: [('asha', 's3cret')]
parameterised query logs in as: []
```

## Tools you will meet

- OWASP Top Ten
- Semgrep
- Dependabot
- ZAP

## Where it can lead

- Application security engineer
- Security developer
- Product security engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The protection of information in computer systems](https://doi.org/10.1109/proc.1975.9939) (Saltzer and others, 1975). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Why Johnny Can't Encrypt* (Whitten, first published 1999). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *The Web Application Hacker's Handbook* (Stuttard and Pinto, first published 2007). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
4. *Security Engineering* (Anderson, first published 2001). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
