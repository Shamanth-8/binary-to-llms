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

## Learn it, level by level

**1. Beginner.** A robot senses, thinks and acts in a loop. **Sensors** (cameras, distance sensors, encoders) measure the world, software decides, and **actuators** (motors) move. The real world is noisy, so every step must cope with error.

**2. Confident.** Start with a wheeled robot or a simulator: read distances, follow a line, avoid obstacles. Learn **feedback control** (PID), coordinate frames, and ROS, the common robot software framework.

**3. Advanced.** Advanced topics: localisation and mapping (SLAM), motion planning, kinematics for arms, sensor fusion with Kalman filters, and computer vision for robots.

**4. Master's level.** Master's level: learning-based control, legged robots, multi-robot systems and safety for robots working near people.

## See it in code

```python
# A PID controller steering a robot to keep 50 cm from a wall.
target, distance, speed = 50.0, 80.0, 0.0
kp, ki, kd = 0.5, 0.0, 0.4          # ki = 0: position already adds up speed, so I is not needed here
integral, last_error = 0.0, target - distance
for step in range(12):
    error = target - distance
    integral += error
    derivative = error - last_error
    command = kp * error + ki * integral + kd * derivative    # how hard to steer
    last_error = error
    speed = 0.5 * speed + 0.5 * command                       # the robot cannot turn instantly
    distance += speed
    print(f"step {step:2}: distance {distance:6.2f} cm")
```

**What you should see:** The distance moves from 80 cm and settles at 50 cm. Try kd = 0 to see it overshoot and wobble, or add ki = 0.02 to see how the integral term can push it past the target.

```text
step  0: distance  72.50 cm
step  1: distance  64.62 cm
step  2: distance  58.61 cm
step  3: distance  54.65 cm
step  4: distance  52.30 cm
step  5: distance  51.02 cm
step  6: distance  50.38 cm
step  7: distance  50.09 cm
step  8: distance  49.98 cm
step  9: distance  49.96 cm
step 10: distance  49.96 cm
step 11: distance  49.97 cm
```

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
