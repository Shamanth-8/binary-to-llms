---
name: "Distributed systems"
floor: cloud
languages: [go, java, erlang, rust, elixir]
books: [C9]
order: 48
---

Many computers acting as one, even when some of them fail.

## What it is

Once a system uses two machines, messages can be lost, late or repeated, and clocks disagree. Distributed systems are designed to give correct answers anyway. Most of the difficulty is in deciding what to do when you cannot tell whether the other side is dead or just slow.

> **Real-life example:** Friends choosing a restaurant by text when some messages never arrive.

## The main ideas

- **Replication:** keeping copies
- **Consensus:** agreeing on one answer
- **Partition:** the network splits
- **Idempotent:** safe to repeat
- **Eventual consistency:** copies agree in the end

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Two programs exchanging messages
2. Handle lost messages
3. Copy data to three nodes
4. Read about Raft

**Build this first:** A key and value store kept on three machines that survives losing one.

### Level 2: Confident

- Handle timeouts and retries
- Use logical clocks
- Copy data between nodes

### Level 3: Advanced

- Implement Raft
- Consistency models
- Test with broken networks

### Level 4: Master's level

- Impossibility results
- Byzantine faults
- Formal models of protocols

**A master's-size project:** Implement a consensus protocol, model it in TLA+ and inject failures until something breaks.

## Learn it, level by level

**1. Beginner.** A distributed system is many computers working as one: a bank, a messaging app, a search engine. They must keep working when some machines crash and messages arrive late or never.

**2. Confident.** Key ideas: **replication** (copies of data on several machines), **partitioning** (splitting data), **consistency** (do all copies agree?), and the **CAP** trade-off when the network splits. Clocks on different machines disagree, so order is hard.

**3. Advanced.** Advanced topics: consensus (Raft, Paxos), quorums, leader election, idempotent retries, event logs (Kafka), and designing for partial failure.

**4. Master's level.** Master's level: formal models and proofs, Byzantine fault tolerance, geo-distributed databases and verification of distributed protocols (see C9).

## See it in code

```python
import random
random.seed(2)

# Quorum replication: 5 replicas, write to W, read from R. If W + R > N, reads see the latest write.
N, W, R = 5, 3, 3
replicas = [{"value": "v1", "version": 1} for _ in range(N)]

def write(value, version):
    for i in random.sample(range(N), W):           # only W replicas get it (others are slow or down)
        replicas[i] = {"value": value, "version": version}

def read():
    answers = [replicas[i] for i in random.sample(range(N), R)]
    return max(answers, key=lambda r: r["version"])["value"]

write("v2", 2)
print("replicas:", [r["value"] for r in replicas])
print("10 reads:", [read() for _ in range(10)])
```

**What you should see:** Only three replicas hold the new value, yet every read returns v2, because any 3 readers must overlap the 3 writers. That overlap rule (W + R > N) is used in databases such as Cassandra.

```text
replicas: ['v2', 'v1', 'v1', 'v2', 'v2']
10 reads: ['v2', 'v2', 'v2', 'v2', 'v2', 'v2', 'v2', 'v2', 'v2', 'v2']
```

## Tools you will meet

- etcd
- Kafka
- Jepsen reports
- Docker Compose

## Where it can lead

- Distributed systems engineer
- Infrastructure engineer
- Database engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Time, clocks, and the ordering of events in a distributed system](https://doi.org/10.1145/359545.359563) (Lamport, 1978). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Impossibility of distributed consensus with one faulty process](https://doi.org/10.1145/3149.214121) (Fischer and others, 1985). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *In Search of an Understandable Consensus Algorithm* (Ongaro, first published 2014). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
4. [Spanner: Google's Globally Distributed Database](https://doi.org/10.1145/2491245) (Corbett and others, 2013). Paper. Read it with a question in mind: what has changed since it was published?
5. *Distributed Systems* (van Steen and Tanenbaum, first published 2017). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
