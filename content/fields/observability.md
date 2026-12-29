---
name: "Monitoring and observability"
floor: cloud
languages: [go, python, json-yaml]
books: [T9]
order: 50
---

Seeing what your software is doing while it runs.

## What it is

You cannot step through a program that thousands of people are using. So it reports on itself with logs, numbers and traces that follow one request through many services. Good signals let you answer questions you did not plan for.

> **Real-life example:** The dashboard of a car: speed, fuel and a warning light, without opening the bonnet.

## The main ideas

- **Log:** a diary line
- **Metric:** a number over time
- **Trace:** one request's whole journey
- **Alert:** wake me only if it matters

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Write useful logs
2. Count errors
3. Draw a graph
4. Trace one slow request
5. Make one good alert

**Build this first:** Add timing to an app and find its slowest step.

### Level 2: Confident

- Write structured logs
- Choose useful metrics
- Follow a trace

### Level 3: Advanced

- Alert on what users feel
- Sample traces
- Control the cost of data

### Level 4: Master's level

- Finding causes automatically
- Anomaly detection
- Tracing at very large scale

**A master's-size project:** Break a small system in twenty known ways and score how often your signals point to the true cause.

## Learn it, level by level

**1. Beginner.** Observability means being able to see what your software is doing while it runs, so you can answer new questions about it without shipping new code. It rests on three signals: **logs**, **metrics** and **traces**.

**2. Confident.** Logs record events, metrics count and time things (requests per second, error rate, latency), and traces follow one request across many services. Watch **percentiles**, not averages: the slowest 1% of users are often the ones who complain.

**3. Advanced.** Advanced work: structured logging, OpenTelemetry, dashboards that answer real questions, alerts on symptoms users feel, and service level objectives.

**4. Master's level.** Master's level: high-cardinality data at scale, automatic anomaly detection, and causal analysis of incidents.

## See it in code

```python
import random
random.seed(5)

# Request times in ms: most are quick, a few are very slow.
times = [random.gauss(80, 15) for _ in range(980)] + [random.uniform(800, 2000) for _ in range(20)]
times.sort()
pct = lambda p: times[int(p / 100 * len(times)) - 1]
print(f"average {sum(times) / len(times):6.0f} ms")
print(f"p50     {pct(50):6.0f} ms   (typical user)")
print(f"p95     {pct(95):6.0f} ms")
print(f"p99     {pct(99):6.0f} ms   (1 in 100 users waits this long)")
errors, total = 12, 1000
print(f"error rate {errors / total:.1%}: alert if above 1%")
```

**What you should see:** The average looks fine, but p99 shows one user in a hundred waiting over a second. This is why dashboards track percentiles and error rates.

```text
average    105 ms
p50         81 ms   (typical user)
p95        108 ms
p99       1326 ms   (1 in 100 users waits this long)
error rate 1.2%: alert if above 1%
```

## Tools you will meet

- OpenTelemetry
- Prometheus
- Grafana
- Jaeger

## Where it can lead

- Observability engineer
- Site reliability engineer
- Operations engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. *X-Trace: A Pervasive Network Tracing Framework* (Fonseca, first published 2007). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
2. [Gorilla: a fast, scalable, in-memory time series database](https://doi.org/10.14778/2824032.2824078) (Pelkonen and others, 2015). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
3. *Observability Engineering* (Majors, Fong-Jones and Miranda, first published 2022). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
