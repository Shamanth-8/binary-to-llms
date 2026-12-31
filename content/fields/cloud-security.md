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

## Learn it, level by level

**1. Beginner.** In the cloud, the provider secures the buildings and hardware, and you secure what you put there: accounts, settings, data and code. This split is the **shared responsibility model**. Most cloud breaches are simple mistakes, such as a storage bucket left public.

**2. Confident.** Use **least privilege**: give each person and program only the permissions it needs. Turn on multi-factor sign-in, encrypt data at rest and in transit, and keep logs of who did what. Never put access keys in code.

**3. Advanced.** Advanced work: infrastructure as code with automatic policy checks, posture tools that scan for risky settings, network segmentation, workload identity instead of long-lived keys, and incident response playbooks for the cloud.

**4. Master's level.** Master's level: formal verification of access policies, multi-tenant isolation (containers, micro-VMs, confidential computing) and supply-chain security for cloud builds.

## See it in code

```python
# A tiny policy checker: flag risky settings before they reach the cloud.
resources = [
    {"name": "invoices-bucket", "type": "storage", "public": True, "encrypted": True},
    {"name": "logs-bucket", "type": "storage", "public": False, "encrypted": False},
    {"name": "ci-bot", "type": "role", "actions": ["*"]},
    {"name": "web-app", "type": "role", "actions": ["storage:read"]},
]
rules = [
    (lambda r: r.get("public"), "is open to the whole internet"),
    (lambda r: r["type"] == "storage" and not r.get("encrypted"), "is not encrypted"),
    (lambda r: "*" in r.get("actions", []), "can do everything (breaks least privilege)"),
]
for r in resources:
    for check, problem in rules:
        if check(r):
            print(f"RISK: {r['name']} {problem}")
```

**What you should see:** Three warnings: a public bucket, an unencrypted bucket and an all-powerful role. Real tools such as policy-as-code checkers run rules like these on every change.

```text
RISK: invoices-bucket is open to the whole internet
RISK: logs-bucket is not encrypted
RISK: ci-bot can do everything (breaks least privilege)
```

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
