---
name: "Privacy and data protection"
floor: security
languages: [sql, python]
books: [C10]
order: 59
---

Treating people's information with care.

## What it is

Laws such as Europe's GDPR and India's DPDP Act give people rights over their data. Privacy engineers design systems that collect less, keep it for a shorter time and can delete it when asked.

> **Real-life example:** A shop that asks for your date of birth to sell you a pen is asking for too much.

## The main ideas

- **Data minimisation:** collect only what you need
- **Consent:** a real choice
- **Anonymisation:** removing who it is about
- **Differential privacy:** adding noise to protect individuals
- **Right to erasure:** delete it when asked

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. List what your app collects
2. Delete what it does not need
3. Write a clear notice
4. Make deletion work
5. Read the law's plain summary

**Build this first:** List every piece of personal data in one of your projects and cut it in half.

### Level 2: Confident

- Map what data goes where
- Remove what is not needed
- Make deletion work

### Level 3: Advanced

- Risk of re-identification
- Privacy by design reviews
- Consent people understand

### Level 4: Master's level

- Differential privacy
- Secure computation
- Law and technology together

**A master's-size project:** Publish a private version of a public data set and measure what is lost in usefulness.

## Learn it, level by level

**1. Beginner.** Privacy means treating people's information with care: collect only what you need, tell people what you do with it, and keep it safe. Laws such as India's Digital Personal Data Protection Act 2023 and Europe's GDPR make this a legal duty.

**2. Confident.** Know what counts as **personal data** (names, phone numbers, location, health). Practise **data minimisation**, **purpose limitation** and **retention limits**. **Pseudonymisation** replaces names with codes, but it is not the same as true anonymity.

**3. Advanced.** Advanced work: privacy by design in products, consent management, data maps, access and deletion requests, and the risk that "anonymous" data can be linked back to people.

**4. Master's level.** Master's level: differential privacy, k-anonymity and its limits, privacy-preserving machine learning (federated learning), and the law and ethics of data.

## See it in code

```python
import hashlib, random, secrets
from statistics import mean

people = [{"phone": f"98{random.randint(10**7, 10**8 - 1)}", "age": random.randint(18, 70)} for _ in range(1000)]

# Pseudonymise: replace phone numbers with keyed hashes (keep the key separate and secret).
key = secrets.token_bytes(16)
pseudo = [{"id": hashlib.sha256(key + p["phone"].encode()).hexdigest()[:12], "age": p["age"]} for p in people]
print("pseudonymised record:", pseudo[0])

# Differential privacy: add calibrated noise so no single person changes the answer much.
true_mean = mean(p["age"] for p in people)
epsilon, sensitivity = 1.0, (70 - 18) / len(people)
noise = random.expovariate(epsilon / sensitivity) - random.expovariate(epsilon / sensitivity)   # Laplace noise
print(f"true average age {true_mean:.2f}, published with privacy {true_mean + noise:.2f}")
```

**What you should see:** Records with codes instead of phone numbers, and an average age published with a little random noise: close to the truth, but no single person can be singled out from it.

```text
pseudonymised record: {'id': 'ec01f7c16a4c', 'age': 53}
true average age 43.96, published with privacy 43.96
```

## Tools you will meet

- Data maps
- OpenDP
- ARX
- Privacy impact forms

## Where it can lead

- Privacy engineer
- Data protection officer
- Compliance analyst

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Calibrating Noise to Sensitivity in Private Data Analysis](https://doi.org/10.1007/11681878_14) (Dwork and others, 2006). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [k-Anonymity: A Model for Protecting Privacy](https://doi.org/10.1142/s0218488502001648) (Sweeney, 2002). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Robust De-anonymization of Large Sparse Datasets](https://doi.org/10.1109/sp.2008.33) (Narayanan and others, 2008). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
