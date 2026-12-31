---
name: "Mobile app development"
floor: web-and-apps
languages: [kotlin, swift, dart, java, objective-c]
books: [T3]
order: 9
---

Apps for phones and tablets.

## What it is

Phones add their own challenges: small screens, fingers instead of a mouse, limited battery and connections that come and go. You can write separate apps for Android and iPhone, or use Flutter or React Native to share most of the code.

> **Real-life example:** A bus ticket app has to show your ticket in a tunnel, with no signal at all.

## The main ideas

- **Lifecycle:** the phone may pause your app at any moment
- **Offline first:** keep working without internet
- **Permissions:** ask before using the camera or location
- **App store:** review and release

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Pick one platform
2. Build a screen with a list
3. Save data on the phone
4. Call an API
5. Publish a test version

**Build this first:** A shopping list that works offline.

### Level 2: Confident

- Save data on the phone and sync it later
- Handle rotation, pauses and lost signal
- Ask for permissions politely

### Level 3: Advanced

- Profile battery, memory and start-up time
- Structure a large app
- Test on many devices automatically

### Level 4: Master's level

- Energy use of mobile software
- Machine learning on the device
- Privacy of sensors and app data

**A master's-size project:** Measure how much battery three designs of the same feature use, and explain the result.

## Learn it, level by level

**1. Beginner.** Mobile development builds apps for phones and tablets. Android apps are written in Kotlin, iPhone apps in Swift, and cross-platform tools (Flutter, React Native) build both from one code base.

**2. Confident.** Phones are different from computers: small screens, touch, a battery to save, patchy networks and strict app stores. Learn layouts, navigation between screens, lists, and fetching data from an API.

**3. Advanced.** Advanced work: offline storage and sync, push notifications, permissions and privacy, performance on cheap phones, accessibility, and automated testing and release (see Mobile DevOps).

**4. Master's level.** Master's level: platform internals, energy-aware design, on-device ML and large-scale app architecture (see T3).

## See it in code

```python
# Offline-first: save actions locally, then sync when the network comes back.
queue, server = [], []
network_up = [False, False, True, True]            # signal over four moments

def tap(action):
    queue.append(action)                           # the app reacts instantly
    print(f"tapped: {action:18} (queued: {len(queue)})")

def sync(moment):
    if network_up[moment] and queue:
        server.extend(queue); queue.clear()
        print(f"moment {moment}: network back, synced -> server has {len(server)} actions")

for moment, action in enumerate(["like photo", "add to cart", "send message", None]):
    if action:
        tap(action)
    sync(moment)
```

**What you should see:** Taps work instantly even with no signal; the queued actions reach the server as soon as the network returns. Good apps feel fast because of this pattern.

```text
tapped: like photo         (queued: 1)
tapped: add to cart        (queued: 2)
tapped: send message       (queued: 3)
moment 2: network back, synced -> server has 3 actions
```

## Tools you will meet

- Android Studio
- Xcode
- Flutter
- React Native

## Where it can lead

- Android developer
- iOS developer
- Mobile engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [MAUI: Making Smartphones Last Longer with Code Offload](https://doi.org/10.1145/1814433.1814441) (Cuervo and others, 2010). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [TaintDroid: An Information-Flow Tracking System for Realtime Privacy Monitoring on Smartphones](https://doi.org/10.1145/2619091) (Enck and others, 2014). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
