---
name: "Git and version control"
floor: craft
languages: [bash, markdown]
books: [M0, M13]
order: 63
---

A time machine and a shared workspace for code.

## What it is

Git saves snapshots of your project, so you can go back, try ideas on a separate branch and join your work with other people's. Sites such as GitHub add discussion and review on top.

> **Real-life example:** Save points in a video game, except that a whole team can play the same level.

## The main ideas

- **Commit:** a saved snapshot with a note
- **Branch:** a safe place to try things
- **Merge:** joining two lines of work
- **Conflict:** two people changed the same line
- **Pull request:** asking others to check your change

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Commit daily
2. Make a branch
3. Cause a conflict and fix it
4. Open a pull request
5. Undo a mistake

**Build this first:** Put a small project on GitHub and accept a change from a friend.

### Level 2: Confident

- Resolve conflicts calmly
- Undo safely
- Write useful commit messages

### Level 3: Advanced

- How Git stores objects
- Find a bug with bisect
- Manage releases

### Level 4: Master's level

- Merge theory
- Version control for data and models
- Mining histories

**A master's-size project:** Write a tiny Git that can commit, branch and merge, and read real repositories with it.

## Learn it, level by level

**1. Beginner.** Version control records every change to your files, who made it and why, so you can go back, compare and work in parallel. **Git** is the standard; GitHub and GitLab host Git projects online.

**2. Confident.** Learn the daily loop: `git status`, `add`, `commit` with a clear message, `push`, `pull`. Then **branches** for separate work and **pull requests** for review before merging.

**3. Advanced.** Advanced work: resolving merge conflicts, rebasing, tags and releases, bisect to find the commit that broke something, hooks, and workflows for large teams.

**4. Master's level.** Master's level: how Git stores data (a content-addressed graph of hashes), distributed version control theory, and large monorepo tooling.

## See it in code

```python
import hashlib

# Git stores content by its hash, and each commit points to its parent.
def blob_id(text):
    data = text.encode()
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()

commits, parent = [], None
for message, content in [("add menu", "chai 40"), ("add coffee", "chai 40\ncoffee 35"), ("raise chai price", "chai 45\ncoffee 35")]:
    cid = hashlib.sha1(f"{parent}{blob_id(content)}{message}".encode()).hexdigest()[:7]
    commits.append((cid, parent, message)); parent = cid
for cid, par, msg in reversed(commits):
    print(f"{cid} (parent {par}) {msg}")
print("same content, same id:", blob_id("chai 40") == blob_id("chai 40"))
```

**What you should see:** A chain of commits, each pointing to its parent, like `git log`. The blob id is computed the same way Git does, so identical content always gets the same id.

```text
07bc693 (parent d8f0e3a) raise chai price
d8f0e3a (parent 3b43f3a) add coffee
3b43f3a (parent None) add menu
same content, same id: True
```

## Tools you will meet

- Git
- GitHub or GitLab
- VS Code

## Where it can lead

- Needed in almost every software job

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The promises and perils of mining GitHub](https://doi.org/10.1145/2597073.2597074) (Kalliamvakou and others, 2014). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Pro Git* (Chacon and Straub, first published 2009). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
