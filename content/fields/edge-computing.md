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

## Learn it, level by level

**1. Beginner.** Edge computing runs work close to where data is made, on a phone, a camera, a factory gateway or a nearby mini data centre, instead of sending everything to a far-away cloud.

**2. Confident.** Reasons: lower **latency** (a self-driving car cannot wait for a server), less **bandwidth** (send summaries, not raw video), **privacy** (data stays local) and working **offline**. Learn small devices, containers on gateways and lightweight messaging (MQTT).

**3. Advanced.** Advanced work: running compressed ML models on devices, syncing edge and cloud, fleet management and updates for thousands of devices, and edge security.

**4. Master's level.** Master's level: placement and scheduling across edge and cloud, federated learning, and energy-aware edge AI.

## See it in code

```python
# A camera sends every frame to the cloud, or filters at the edge and sends only events.
fps, hours, frame_kb = 15, 24, 80
frames = fps * 3600 * hours
events = 300                                           # frames where something moved
cloud_gb = frames * frame_kb / 1e6
edge_gb = events * frame_kb / 1e6
print(f"send everything: {cloud_gb:,.1f} GB a day per camera")
print(f"filter at edge:  {edge_gb:,.3f} GB a day per camera ({cloud_gb / edge_gb:,.0f}x less)")
for where, ms in [("on the device", 8), ("nearby edge server", 15), ("far cloud region", 120)]:
    print(f"decision {where:18}: about {ms} ms round trip")
```

**What you should see:** Filtering on the camera cuts a day's upload from about 100 GB to a few megabytes, and local decisions are many times faster. The latencies are typical figures, not measurements.

```text
send everything: 103.7 GB a day per camera
filter at edge:  0.024 GB a day per camera (4,320x less)
decision on the device     : about 8 ms round trip
decision nearby edge server: about 15 ms round trip
decision far cloud region  : about 120 ms round trip
```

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
