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
