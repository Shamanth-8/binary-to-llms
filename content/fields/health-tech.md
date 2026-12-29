---
name: "Health technology"
floor: frontier
languages: [python, java, csharp, sql, r]
books: [T5, M11]
order: 75
---

Software that helps people get well, and must never harm them.

## What it is

Hospitals need records, scans, bookings and devices to share information safely. Health data is very private and mistakes can hurt, so there are strict rules, and new tools must prove that they help.

> **Real-life example:** A pharmacy system that warns when two medicines should not be taken together.

## The main ideas

- **Interoperability:** systems that understand each other
- **FHIR:** a shared format for health data
- **Clinical safety:** what if it is wrong
- **Consent:** the patient decides
- **Validation:** evidence that it works

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Learn data privacy
2. Explore made-up patient data
3. Read a FHIR record
4. Talk to a nurse or doctor
5. Build something small

**Build this first:** A medicine reminder that keeps its data on the phone.

### Level 2: Confident

- Work with made-up patient data
- Read a FHIR record
- Sketch a screen with a nurse

### Level 3: Advanced

- Clinical risk management
- Secure health systems
- Study how a tool is used

### Level 4: Master's level

- Clinical evaluation of AI
- Fairness in health data
- Causal questions from records

**A master's-size project:** Check a published medical prediction model on a different public data set and report how well it travels.

## Learn it, level by level

**1. Beginner.** Health technology is software that helps people get well: hospital records, telemedicine, wearables, diagnostic AI. It must be accurate, private and safe, because mistakes can harm patients.

**2. Confident.** Learn health data basics (records, lab results, images), privacy rules, and standards such as FHIR for exchanging records. In India, the Ayushman Bharat Digital Mission links health records with patient consent.

**3. Advanced.** Advanced work: clinical decision support, medical imaging AI and how to evaluate it (sensitivity, specificity), regulation of software as a medical device, and interoperability.

**4. Master's level.** Master's level: clinical trials for AI, causal inference from health records, fairness across populations and federated learning across hospitals.

## See it in code

```python
# Evaluate a screening test: why a "95% accurate" test can still mislead.
population = 100_000
prevalence = 0.01                                   # 1 in 100 people have the condition
sensitivity, specificity = 0.95, 0.95

sick = population * prevalence
true_pos = sick * sensitivity
false_pos = (population - sick) * (1 - specificity)
ppv = true_pos / (true_pos + false_pos)
print(f"positive results: {true_pos + false_pos:,.0f}, of which truly sick: {true_pos:,.0f}")
print(f"chance a positive person is really sick: {ppv:.0%}")
```

**What you should see:** With a rare condition, most positive results are false alarms: only about 16% of positives are truly sick. This is why screening is followed by a second test, and why health AI must be judged on the right numbers.

```text
positive results: 5,900, of which truly sick: 950
chance a positive person is really sick: 16%
```

## Tools you will meet

- FHIR test servers
- DICOM viewers
- Synthetic patient data

## Where it can lead

- Health software engineer
- Clinical data analyst
- Medical device developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Dissecting racial bias in an algorithm used to manage the health of populations](https://doi.org/10.1126/science.aax2342) (Obermeyer and others, 2019). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [MIMIC-III, a freely accessible critical care database](https://doi.org/10.1038/sdata.2016.35) (Johnson and others, 2016). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [High-performance medicine: the convergence of human and artificial intelligence](https://doi.org/10.1038/s41591-018-0300-7) (Topol, 2019). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
