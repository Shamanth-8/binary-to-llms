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
