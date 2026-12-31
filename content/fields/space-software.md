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

## Learn it, level by level

**1. Beginner.** Space software runs satellites, rovers and launch vehicles, where nobody can press restart and a bug can end a mission. ISRO's missions such as Chandrayaan-3 depend on software as much as on hardware.

**2. Confident.** Learn embedded and real-time programming, orbital basics (how satellites stay up), and the habits of safety-critical code: simple designs, strict coding standards, heavy testing and simulation before flight.

**3. Advanced.** Advanced work: fault detection and recovery, radiation effects on chips, flight software frameworks (such as NASA's F Prime), ground station software and telemetry.

**4. Master's level.** Master's level: autonomous spacecraft operations, formal verification for flight software and mission planning optimisation.

## See it in code

```python
import math

# How fast must a satellite move, and how long is one orbit? (circular orbits)
GM = 3.986e14                     # Earth's gravity constant, m^3/s^2
R = 6_371_000                     # Earth's radius, m
for name, altitude_km in [("low orbit like the ISS", 400), ("navigation satellites", 20_200), ("geostationary", 35_786)]:
    r = R + altitude_km * 1000
    v = math.sqrt(GM / r)
    period_h = 2 * math.pi * r / v / 3600
    print(f"{name:25} {altitude_km:6} km: {v / 1000:4.1f} km/s, one orbit every {period_h:5.1f} h")
```

**What you should see:** A low orbit needs about 7.7 km/s and takes about an hour and a half; at about 35,786 km one orbit takes about 24 hours, so the satellite seems to hang still over one spot.

```text
low orbit like the ISS       400 km:  7.7 km/s, one orbit every   1.5 h
navigation satellites      20200 km:  3.9 km/s, one orbit every  12.0 h
geostationary              35786 km:  3.1 km/s, one orbit every  23.9 h
```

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
