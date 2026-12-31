---
name: "Game development"
floor: games-and-graphics
languages: [csharp, cpp, gdscript, lua]
books: [T4]
order: 13
---

Rules, art and sound working together, sixty times a second.

## What it is

A game repeats a loop: read the controls, update the world, draw the picture. An engine such as Unity, Unreal or Godot handles the drawing and physics so you can focus on the idea. Finishing a tiny game teaches more than starting a huge one.

> **Real-life example:** A flip book: draw the next page slightly differently, flip fast, and it moves.

## The main ideas

- **Game loop:** input, update, draw
- **Sprite:** a picture that moves
- **Collision:** have two things touched
- **Physics:** gravity and bouncing
- **Game feel:** the small touches that make it fun

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Copy Pong
2. Copy a platform game
3. Make something small of your own
4. Join a game jam
5. Put it on itch.io

**Build this first:** Pong with a score and one twist of your own.

### Level 2: Confident

- Finish a second small game
- Add sound, menus and saving
- Watch strangers play and change what confuses them

### Level 3: Advanced

- Pathfinding and enemy behaviour
- Physics you can tune
- Profile a slow scene

### Level 4: Master's level

- Procedural content and its evaluation
- Networked games and hiding delay
- Research on players and motivation

**A master's-size project:** Write a level generator and test whether players can tell its levels from hand-made ones.

## Learn it, level by level

**1. Beginner.** Game development combines code, art, sound and design into something fun. Every game runs a **game loop**: read input, update the world, draw the frame, many times a second.

**2. Confident.** Start small: Pong, a platformer, a puzzle. Learn an engine (Godot, Unity or Unreal), sprites and scenes, collisions, simple physics, and how to make controls feel good. Finishing small games teaches more than starting a big one.

**3. Advanced.** Advanced work: game AI (path-finding, state machines), animation systems, level design, saving games, multiplayer networking, and performance on target devices.

**4. Master's level.** Master's level: procedural generation, game AI research, player modelling and the design of large systems (see T4).

## See it in code

```python
# The game loop: input, update, draw. A ball bounces in a box.
x, y, vx, vy = 2.0, 1.0, 1.5, 1.0
W, H, dt = 20, 6, 1.0
for frame in range(8):
    x, y = x + vx * dt, y + vy * dt                 # update
    if x <= 0 or x >= W - 1: vx = -vx; x = max(0, min(x, W - 1))   # bounce off walls
    if y <= 0 or y >= H - 1: vy = -vy; y = max(0, min(y, H - 1))
    grid = [["." for _ in range(W)] for _ in range(H)]
    grid[int(y)][int(x)] = "O"                      # draw
    print(f"frame {frame}: " + "".join(grid[int(y)]))
```

**What you should see:** The ball moves each frame and reverses when it reaches an edge. Engines run this loop 60 or more times a second and hide most of it from you.

```text
frame 0: ...O................
frame 1: .....O..............
frame 2: ......O.............
frame 3: ........O...........
frame 4: .........O..........
frame 5: ...........O........
frame 6: ............O.......
frame 7: ..............O.....
```

## Tools you will meet

- Godot
- Unity
- Unreal Engine
- Aseprite

## Where it can lead

- Gameplay programmer
- Level designer
- Technical artist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. *MDA: A Formal Approach to Game Design and Game Research* (Hunicke, first published 2004). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
2. [A Formal Basis for the Heuristic Determination of Minimum Cost Paths](https://doi.org/10.1109/tssc.1968.300136) (Hart and others, 1968). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
3. *Game Programming Patterns* (Nystrom, first published 2014). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
