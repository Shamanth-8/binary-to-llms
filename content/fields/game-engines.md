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
