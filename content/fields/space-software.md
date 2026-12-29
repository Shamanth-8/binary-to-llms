---
name: "Space and aerospace software"
floor: frontier
languages: [c, cpp, ada, rust, python]
books: [T10, T11]
order: 74
---

Code for places where nobody can press restart.

## What it is

Spacecraft use slow, tough computers because radiation can flip bits. Commands may take minutes or hours to arrive, so the craft must look after itself. Every line is reviewed and tested far beyond ordinary software.

> **Real-life example:** Engineers have repaired the software of the Voyager probes from billions of kilometres away.

## The main ideas

- **Redundancy:** spare systems that take over
- **Radiation:** bits can flip by themselves
- **Telemetry:** health reports sent home
- **Safe mode:** stop, point at the Sun, wait for help
- **Orbit:** falling around the Earth

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Embedded basics
2. Simulate an orbit
3. Decode real satellite signals
4. Study a famous failure
5. Join a student satellite team

**Build this first:** Predict when the space station will next pass over your home.

### Level 2: Confident

- Compute an orbit
- Decode telemetry
- Write code with no dynamic memory

### Level 3: Advanced

- Fault detection and recovery
- Attitude control
- Mission simulation

### Level 4: Master's level

- Autonomy far from Earth
- Radiation-tolerant computing
- Verification of flight code

**A master's-size project:** Study the public report of one mission failure and build a test that would have caught it.

## Tools you will meet

- NASA cFS
- F Prime
- GMAT
- Real-time operating systems

## Where it can lead

- Flight software engineer
- Ground systems engineer
- Mission operations engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The Power of 10: Rules for Developing Safety-Critical Code](https://doi.org/10.1109/MC.2006.212) (Holzmann, 2006). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Fundamentals of Astrodynamics* (Bate, Mueller and White, first published 1971). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
