---
name: "Edge computing"
floor: cloud
languages: [rust, go, javascript, webassembly]
books: [T9, T10]
order: 52
---

Doing the work close to where the data is.

## What it is

Sending everything to a far-off data centre takes time and bandwidth. Edge computing runs code on nearby servers, in a shop or on the device itself. It answers sooner and can carry on when the connection drops.

> **Real-life example:** A security camera that spots movement itself, instead of uploading a whole day of video.

## The main ideas

- **Latency:** the wait for an answer
- **CDN:** copies near the visitor
- **Local processing:** decide on the spot
- **Synchronising:** catch up later

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Put a site behind a CDN
2. Run a small function at the edge
3. Process a sensor locally
4. Handle going offline

**Build this first:** A page that greets visitors by their region from an edge function.

### Level 2: Confident

- Cache at the edge
- Run a small function near users
- Cope with lost connections

### Level 3: Advanced

- Sync data between edge and centre
- Update thousands of devices
- Split a model between device and cloud

### Level 4: Master's level

- Where to place work
- Federated learning
- Trust in unattended devices

**A master's-size project:** Decide by experiment which part of one task belongs on the device and which in the cloud.

## Tools you will meet

- Cloudflare Workers
- K3s
- Fastly Compute
- Raspberry Pi

## Where it can lead

- Edge engineer
- CDN engineer
- IoT engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Edge Computing: Vision and Challenges](https://doi.org/10.1109/jiot.2016.2579198) (Shi and others, 2016). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Communication-Efficient Learning of Deep Networks from Decentralized Data](https://arxiv.org/abs/1602.05629) (McMahan and others, 2016). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
