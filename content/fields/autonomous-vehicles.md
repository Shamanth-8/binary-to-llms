---
name: "Self-driving and drones"
floor: frontier
languages: [cpp, python, rust]
books: [T6, T10]
order: 73
---

Machines that find their own way.

## What it is

A self-driving system combines cameras, radar and maps, guesses what everyone nearby will do next and plans a safe path, many times a second. Ordinary roads are manageable; the rare, strange moments are the hard part.

> **Real-life example:** A learner driver can steer within a day but needs years to expect the ball that rolls out before the child.

## The main ideas

- **Perception:** what is around me
- **Sensor fusion:** combining several senses
- **Prediction:** what happens next
- **Planning:** choosing the path
- **Simulation:** practising dangerous moments safely

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Drive a car in a simulator
2. Follow lanes
3. Detect obstacles
4. Plan a route
5. Test in rain and darkness

**Build this first:** Keep a simulated car in its lane.

### Level 2: Confident

- Detect lanes and objects
- Follow a path in simulation
- Log and replay a drive

### Level 3: Advanced

- Combine camera, radar and lidar
- Predict other road users
- Plan in traffic

### Level 4: Master's level

- Learning to drive end to end
- Proving safety
- Rare events

**A master's-size project:** Build ten rare scenarios in a simulator and find which part of your system fails first.

## Tools you will meet

- CARLA
- ROS 2
- PX4
- OpenCV

## Where it can lead

- Autonomy engineer
- Perception engineer
- Drone software engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [CARLA: An Open Urban Driving Simulator](https://arxiv.org/abs/1711.03938) (Dosovitskiy and others, 2017). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Stanley: The robot that won the DARPA Grand Challenge](https://doi.org/10.1002/rob.20147) (Thrun and others, 2006). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [End to End Learning for Self-Driving Cars](https://arxiv.org/abs/1604.07316) (Bojarski and others, 2016). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
