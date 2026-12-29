---
name: "DevOps"
floor: cloud
languages: [bash, python, go, terraform, json-yaml, groovy]
books: [T9, M13]
order: 46
---

Getting code from a laptop to users quickly and safely.

## What it is

Developers want to change things and operators want nothing to break. DevOps joins the two: small changes, automatic tests, automatic releases and shared responsibility when something fails.

> **Real-life example:** A bakery that sends out small fresh batches all day, checking each one, instead of one enormous batch a month.

## The main ideas

- **CI:** test every change by itself
- **CD:** release automatically
- **Container:** an app packed with all it needs
- **Infrastructure as code:** servers written in files
- **Rollback:** a quick way back

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Linux and Git
2. Put an app in Docker
3. Test on every push
4. Deploy automatically
5. Learn Kubernetes last

**Build this first:** Make your project test and publish itself on every push.

### Level 2: Confident

- Test every push
- Build small containers
- Release with no downtime

### Level 3: Advanced

- Run Kubernetes
- Policy and secrets in pipelines
- Measure delivery speed and failures

### Level 4: Master's level

- Research on software delivery
- Supply-chain security
- Correct configuration

**A master's-size project:** Measure four delivery numbers for a real project, change one practice and measure again.

## Learn it, level by level

**1. Beginner.** DevOps is the set of habits that get code from a laptop to users quickly and safely. Developers and operations work as one team, and everything repeatable is automated.

**2. Confident.** Learn **Git**, then **continuous integration** (every change is built and tested automatically), **containers** (Docker packages an app with everything it needs), and **continuous delivery** (every passing change can be released).

**3. Advanced.** Advanced work: infrastructure as code, Kubernetes, blue-green and canary releases, secrets management, monitoring and alerting, and measuring delivery with the DORA metrics.

**4. Master's level.** Master's level: platform design, large-scale release engineering, and research on software delivery performance (see T9).

## See it in code

```python
import subprocess, sys

# A tiny CI pipeline: run each stage; stop at the first failure, as real CI does.
stages = [
    ("lint", [sys.executable, "-c", "import ast; ast.parse('x = 1 + 2')"]),
    ("unit tests", [sys.executable, "-c", "assert sum([1, 2, 3]) == 6"]),
    ("build", [sys.executable, "-c", "print('built app v1.4.2')"]),
    ("smoke test", [sys.executable, "-c", "assert 'v1' in 'app v1.4.2'"]),
]
for name, cmd in stages:
    ok = subprocess.run(cmd, capture_output=True).returncode == 0
    print(f"{name:10} {'passed' if ok else 'FAILED'}")
    if not ok:
        print("pipeline stopped: nothing is deployed"); break
else:
    print("all stages passed: ready to deploy")
```

**What you should see:** Four stages pass one after another and the pipeline reports it is ready to deploy. Break the unit test (change 6 to 7) and watch it stop before deploying.

```text
lint       passed
unit tests passed
build      passed
smoke test passed
all stages passed: ready to deploy
```

## Tools you will meet

- Git
- GitHub Actions
- Docker
- Kubernetes
- Terraform

## Where it can lead

- DevOps engineer
- Release engineer
- Build engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Borg, Omega, and Kubernetes](https://doi.org/10.1145/2890784) (Burns and others, 2016). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Accelerate* (Forsgren, Humble and Kim, first published 2018). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *Continuous Delivery* (Humble and Farley, first published 2010). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
