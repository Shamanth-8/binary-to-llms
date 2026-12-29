---
name: "Big data and streaming"
floor: data
languages: [scala, java, python, sql]
books: [C9, T5]
order: 33
---

Working with data that no single computer can hold.

## What it is

When data is too large for one machine, you split it and send the work to where the pieces are. Streaming systems go further and handle each event the moment it happens.

> **Real-life example:** Counting the coins in a thousand jars: give each friend a few jars, then add up their totals.

## The main ideas

- **Partition:** a slice of the data
- **MapReduce:** work on slices, then combine
- **Stream:** events that never stop
- **Fault tolerance:** carry on when a machine fails

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Count words on one machine
2. Do it with Spark
3. Send events through Kafka
4. Handle late events

**Build this first:** A live counter of events from a stream you generate yourself.

### Level 2: Confident

- Partition data sensibly
- Write a Spark job
- Send and read events

### Level 3: Advanced

- Fix skewed joins
- Exactly-once processing
- Tune a cluster

### Level 4: Master's level

- Fault-tolerant dataflow
- Sketches and approximate answers
- Scheduling

**A master's-size project:** Answer the same question exactly and with a sketch, and chart error against memory.

## Tools you will meet

- Apache Spark
- Apache Kafka
- Apache Flink
- Hadoop

## Where it can lead

- Big data engineer
- Streaming engineer
- Data platform engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [MapReduce: simplified data processing on large clusters](https://doi.org/10.1145/1327452.1327492) (Dean and others, 2008). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Resilient distributed datasets: a fault-tolerant abstraction for in-memory cluster computing* (Zaharia, first published 2012). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [The Google file system](https://doi.org/10.1145/945445.945450) (Ghemawat and others, 2003). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
4. *Mining of Massive Datasets* (Leskovec, Rajaraman and Ullman, first published 2011). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
