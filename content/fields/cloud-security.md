---
name: "Cloud security"
floor: security
languages: [terraform, python, go]
books: [T8, T9]
order: 58
---

Protecting systems that live on rented computers.

## What it is

In the cloud, one wrong setting can show private files to the world. Cloud security teams control who may do what, check settings automatically and watch for unusual behaviour.

> **Real-life example:** Renting a flat: the landlord secures the building, but locking your own door is up to you.

## The main ideas

- **Identity and access:** who may do what
- **Misconfiguration:** the most common hole
- **Encryption:** at rest and on the move
- **Audit log:** who did what and when
- **Zero trust:** check every request

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Learn one cloud
2. Study its access rules
3. Scan a test account
4. Fix what it finds
5. Automate the scan

**Build this first:** Scan your own test cloud account and close every finding.

### Level 2: Confident

- Read an access policy
- Find open storage in your test account
- Turn on audit logs

### Level 3: Advanced

- Policies as code
- Detection across accounts
- Secure pipelines

### Level 4: Master's level

- Isolation between customers
- Confidential computing
- Formal checks of policies

**A master's-size project:** Write a tool that checks a set of access policies against one plain-English rule.

## Tools you will meet

- Cloud provider security tools
- Prowler
- Checkov
- Open Policy Agent

## Where it can lead

- Cloud security engineer
- Security architect
- Compliance engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Hey, You, Get Off of My Cloud](https://doi.org/10.1145/1653662.1653687) (Ristenpart and others, 2009). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Semantic-based Automated Reasoning for AWS Access Policies using SMT](https://doi.org/10.23919/fmcad.2018.8602994) (Backes and others, 2018). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
