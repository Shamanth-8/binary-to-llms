---
name: "Open source"
floor: craft
languages: [markdown, python, javascript, c]
books: [M13]
order: 64
---

Software anyone can read, use and improve.

## What it is

Much of the world runs on code that people share openly. Contributing teaches you to read large projects and work with strangers. Documentation, translations and clear bug reports are real contributions too.

> **Real-life example:** A neighbourhood garden: everyone may eat from it, and some people water it.

## The main ideas

- **Licence:** what you may do with it
- **Issue:** a reported problem or idea
- **Fork:** your own copy
- **Maintainer:** the person who looks after it
- **Code of conduct:** how to treat each other

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Use a project
2. Fix a typo
3. Reproduce a bug
4. Fix a small one
5. Help other newcomers

**Build this first:** Get one small change accepted by a project you use.

### Level 2: Confident

- Fix a labelled beginner issue
- Follow a project's rules
- Review a small change

### Level 3: Advanced

- Maintain a small project
- Release and handle security reports
- Mentor newcomers

### Level 4: Master's level

- Research on communities and funding
- Licensing law
- Sustainability

**A master's-size project:** Interview maintainers of five projects about why newcomers leave and compare it with the data.

## Learn it, level by level

**1. Beginner.** Open-source software can be read, used, changed and shared by anyone, under a **licence** that sets the rules. Linux, Python, React and most of the internet run on it.

**2. Confident.** Start by using open-source tools, reading their documentation and issues, then fix a typo, improve docs, or take an issue labelled "good first issue". Learn Git, pull requests and how to ask good questions.

**3. Advanced.** Advanced work: maintaining a project, reviewing others' code, release management, community and governance, security of dependencies, and choosing licences (MIT, Apache, GPL).

**4. Master's level.** Master's level: open-source economics and sustainability, software supply-chain research, and governance of large foundations.

## See it in code

```python
# What can I do with code under each licence? (Simplified; read the full text for real decisions.)
licences = {
    "MIT":        {"use commercially": True, "modify": True, "must share changes": False, "keep notice": True},
    "Apache-2.0": {"use commercially": True, "modify": True, "must share changes": False, "keep notice": True},
    "GPL-3.0":    {"use commercially": True, "modify": True, "must share changes": True,  "keep notice": True},
}
for name, rules in licences.items():
    print(f"{name:11}", ", ".join(f"{k}: {'yes' if v else 'no'}" for k, v in rules.items()))
```

**What you should see:** All three allow commercial use and changes; the GPL also requires sharing your changes when you distribute the software. This library itself uses the MIT licence.

```text
MIT         use commercially: yes, modify: yes, must share changes: no, keep notice: yes
Apache-2.0  use commercially: yes, modify: yes, must share changes: no, keep notice: yes
GPL-3.0     use commercially: yes, modify: yes, must share changes: yes, keep notice: yes
```

## Tools you will meet

- GitHub
- Git
- Good first issue labels

## Where it can lead

- Developer advocate
- Maintainer
- Open source engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A Case Study of Open Source Software Development: The Apache Server](https://doi.org/10.1145/337180.337209) (Mockus and others, 2000). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *The Cathedral and the Bazaar* (Raymond, first published 1999). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *Working in Public* (Eghbal, first published 2020). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
