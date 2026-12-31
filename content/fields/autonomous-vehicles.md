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

## Learn it, level by level

**1. Beginner.** Autonomous vehicles (self-driving cars, drones, delivery robots) sense their surroundings, work out where they are, plan a path and control their motors, many times a second.

**2. Confident.** Learn the pipeline: **perception** (cameras, lidar, radar), **localisation** (GPS plus sensors), **planning** (a safe path) and **control** (steering, speed). Simulators such as CARLA let you try it safely.

**3. Advanced.** Advanced work: sensor fusion with Kalman filters, path-planning algorithms (A*, sampling-based planners), predicting what other road users will do, and testing for rare situations.

**4. Master's level.** Master's level: end-to-end learning, safety verification, and the ethics and regulation of autonomy.

## See it in code

```python
import heapq

# A* path-finding on a small map: S = start, G = goal, # = obstacle.
grid = ["S..#....",
        ".#.#.##.",
        ".#...#..",
        ".####.#.",
        "......#G"]
rows, cols = len(grid), len(grid[0])
start, goal = (0, 0), (4, 7)
h = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])
frontier, came, cost = [(h(start), start)], {start: None}, {start: 0}
while frontier:
    _, cur = heapq.heappop(frontier)
    if cur == goal:
        break
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nxt = (cur[0] + dr, cur[1] + dc)
        if 0 <= nxt[0] < rows and 0 <= nxt[1] < cols and grid[nxt[0]][nxt[1]] != "#" and cost[cur] + 1 < cost.get(nxt, 99):
            cost[nxt], came[nxt] = cost[cur] + 1, cur
            heapq.heappush(frontier, (cost[nxt] + h(nxt), nxt))
path, p = set(), goal
while p:
    path.add(p); p = came[p]
for r in range(rows):
    print("".join("*" if (r, c) in path and grid[r][c] == "." else grid[r][c] for c in range(cols)))
print("steps:", cost[goal])
```

**What you should see:** The shortest route from S to G, drawn with stars, avoiding every obstacle. Robot and game path-finding both start from A*.

```text
S**#****
.#*#*##*
.#***#.*
.####.#*
......#G
steps: 15
```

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
