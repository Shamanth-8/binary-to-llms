---
name: "Game engine programming"
floor: games-and-graphics
languages: [cpp, c, rust, glsl]
books: [T4, T13]
order: 14
---

Building the machine that games run on.

## What it is

Engine programmers write the parts other game makers rely on: drawing, physics, sound, memory and tools. Every frame has about 16 milliseconds at 60 frames a second, so each piece must be quick and predictable.

> **Real-life example:** If a game is a play, the engine is the theatre: stage, lights, curtains and trapdoors.

## The main ideas

- **Frame budget:** the time allowed for one picture
- **Entity component system:** data arranged for speed
- **Renderer:** turns a scene into pixels
- **Asset pipeline:** getting art into the game

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Open a window and draw a square
2. Load a picture
3. Add input and sound
4. Move to 3D
5. Measure and speed it up

**Build this first:** A tiny 2D engine that can run your own Pong.

### Level 2: Confident

- Load images and sounds
- Keep the game running at the same speed on every computer
- Write a simple physics step

### Level 3: Advanced

- Entity component systems and data-oriented design
- Shadows and lighting
- Threads and job systems

### Level 4: Master's level

- Real-time global illumination
- Stable physics for many bodies
- Deterministic networking

**A master's-size project:** Implement two ways to cull unseen objects and measure them on three very different scenes.

## Learn it, level by level

**1. Beginner.** A game engine is the toolkit underneath many games: rendering, physics, sound, input, scenes and an editor. Unity, Unreal and Godot are the best known.

**2. Confident.** Engines organise games as **scenes** full of **objects**, each with **components** (a sprite, a collider, a script). Understanding the update order and how physics steps are timed helps you fix most odd bugs.

**3. Advanced.** Advanced topics: entity-component-system (ECS) design for speed, asset pipelines, scripting systems, editor tools, and profiling.

**4. Master's level.** Master's level: writing your own engine, data-oriented design, and engine architecture for large worlds.

## See it in code

```python
# A tiny entity-component system: entities are ids, components are plain data.
positions = {1: [0.0, 0.0], 2: [5.0, 0.0], 3: [0.0, 9.0]}
velocities = {1: [1.0, 0.5], 2: [-0.5, 0.0]}         # entity 3 does not move
gravity = {1}                                       # only entity 1 falls

def movement_system(dt):
    for e, v in velocities.items():
        positions[e][0] += v[0] * dt
        positions[e][1] += v[1] * dt

def gravity_system(dt):
    for e in gravity:
        velocities[e][1] -= 9.8 * dt

for tick in range(3):
    gravity_system(0.1); movement_system(0.1)
print({e: [round(c, 2) for c in p] for e, p in positions.items()})
```

**What you should see:** Each system only touches the entities that have its components: entity 1 moves and falls, entity 2 slides, entity 3 stays still. Engines such as Unity's DOTS and Bevy are built this way.

```text
{1: [0.3, -0.44], 2: [4.85, 0.0], 3: [0.0, 9.0]}
```

## Tools you will meet

- C++
- SDL
- Vulkan or OpenGL
- RenderDoc
- Tracy

## Where it can lead

- Engine programmer
- Graphics programmer
- Tools programmer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Position based dynamics](https://doi.org/10.1016/j.jvcir.2007.01.005) (Müller and others, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Game Engine Architecture* (Gregory, first published 2009). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. *Real-Time Rendering* (Akenine-Möller and Haines, first published 1999). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
