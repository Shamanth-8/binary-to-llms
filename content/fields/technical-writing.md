---
name: "Technical writing"
floor: craft
languages: [markdown, html, latex]
books: [M13]
order: 65
---

Explaining complicated things so that people can use them.

## What it is

Good software with poor instructions feels broken. Technical writers learn a tool, work out what the reader wants to do and write the shortest path there. Engineers who write well are valued on every team.

> **Real-life example:** Flat-pack furniture: the same parts can be a pleasant hour or a terrible evening, depending on the leaflet.

## The main ideas

- **Audience:** who is reading
- **Tutorial:** learning by doing
- **How-to:** solving one task
- **Reference:** looking up a fact
- **Plain language:** short words and short sentences

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Rewrite a README
2. Watch someone follow it
3. Fix where they got stuck
4. Write one tutorial
5. Contribute docs to a project

**Build this first:** Write a one-page guide that a relative can follow without your help.

### Level 2: Confident

- Write a tutorial and watch someone use it
- Edit for shorter sentences
- Structure a set of pages

### Level 3: Advanced

- Document an API
- Keep docs tested
- Plan content for several audiences

### Level 4: Master's level

- How people read and learn on screen
- Measuring usefulness
- Controlled language

**A master's-size project:** Write two versions of one guide and test which lets people finish a task faster and with fewer mistakes.

## Learn it, level by level

**1. Beginner.** Technical writers explain complex things so people can use them: documentation, tutorials, API references, release notes. Good docs often matter more to users than extra features.

**2. Confident.** Know your reader and their goal. Put the answer first, use short sentences, one idea per paragraph, numbered steps for tasks, and examples that really run. Test your instructions by following them yourself.

**3. Advanced.** Advanced work: information architecture for large doc sites, docs-as-code (Markdown in Git, built automatically), style guides, API documentation from specs, and measuring whether docs help.

**4. Master's level.** Master's level: research on readability and comprehension, documentation for AI systems, and localisation for many languages.

## See it in code

```python
import re

def readability(text):
    """Flesch reading ease: higher is easier (60 to 70 is plain English)."""
    sentences = max(1, len(re.findall(r"[.!?]", text)))
    words = re.findall(r"[A-Za-z]+", text)
    syllables = sum(max(1, len(re.findall(r"[aeiouy]+", w.lower()))) for w in words)
    return 206.835 - 1.015 * len(words) / sentences - 84.6 * syllables / len(words)

before = ("The utilisation of the aforementioned configuration parameter facilitates "
          "the optimisation of synchronisation performance characteristics.")
after = "Set this option to make syncing faster."
print(f"before: {readability(before):6.1f}")
print(f"after:  {readability(after):6.1f}")
```

**What you should see:** The plain sentence scores far higher than the jargon version while saying the same thing. Scores are rough guides; reading your text aloud is the best test.

```text
before: -103.5
after:    66.8
```

## Tools you will meet

- Markdown
- A docs site builder
- Vale
- Screenshots

## Where it can lead

- Technical writer
- Documentation engineer
- Developer advocate

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. *The Nurnberg Funnel* (Carroll, first published 1990). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
2. [What should developers be aware of? An empirical study on the directives of API documentation](https://doi.org/10.1007/s10664-011-9186-4) (Monperrus and others, 2012). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
3. *Docs for Developers* (Bhatti and others, first published 2021). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
