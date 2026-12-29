---
name: "Robotics"
floor: systems
languages: [cpp, python, c]
books: [T10, T6]
order: 26
---

Software that senses the world and moves in it.

## What it is

A robot repeats three steps: sense, decide, act. Cameras and other sensors give uncertain readings, so it must guess where it is and keep correcting. Mistakes happen in the real world, so testing in simulation comes first.

> **Real-life example:** A robot vacuum maps your rooms, avoids the cat and finds its way back to the charger.

## The main ideas

- **Sensor:** how it sees and feels
- **Actuator:** a motor that moves
- **Control loop:** measure, correct, repeat
- **Localisation:** working out where it is
- **Path planning:** choosing a safe route

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Move one motor
2. Follow a line
3. Simulate a robot
4. Avoid obstacles
5. Map a room

**Build this first:** A small line-following car.

### Level 2: Confident

- Tune a PID controller
- Combine two sensors
- Use ROS nodes and messages

### Level 3: Advanced

- Kalman filters and mapping
- Motion planning
- Arms and inverse kinematics

### Level 4: Master's level

- Optimal and learned control
- Planning under uncertainty
- Moving from simulation to the real world

**A master's-size project:** Train or tune a controller in simulation, run it on hardware and measure what was lost on the way.

## Tools you will meet

- ROS 2
- Gazebo
- Arduino
- OpenCV

## Where it can lead

- Robotics engineer
- Controls engineer
- Automation engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A New Approach to Linear Filtering and Prediction Problems](https://doi.org/10.1115/1.3662552) (Kalman, 1960). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Rapidly-exploring random trees: A new tool for path planning* (LaValle, first published 1998). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *Probabilistic Robotics* (Thrun, Burgard and Fox, first published 2005). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
