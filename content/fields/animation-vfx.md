---
name: "Animation and visual effects"
floor: games-and-graphics
languages: [python, glsl]
books: [T13]
order: 16
---

Making things move, and mixing the unreal with the real.

## What it is

Animators set key poses and the computer fills in the frames between. Effects artists simulate smoke, water and explosions, then blend them with filmed scenes. Studios need programmers to write the tools that artists use.

> **Real-life example:** A bouncing ball looks alive when it squashes on landing and stretches in the air.

## The main ideas

- **Keyframe:** a pose you set by hand
- **Easing:** starting and stopping gently
- **Rig:** the skeleton inside a character
- **Simulation:** smoke, cloth and water by physics
- **Compositing:** layering pictures together

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Animate a bouncing ball
2. Animate a walk
3. Learn lighting
4. Write a small Blender script in Python

**Build this first:** A ten-second Blender film with one moving character.

### Level 2: Confident

- Animate weight and timing
- Build a simple rig
- Light a short scene

### Level 3: Advanced

- Cloth, smoke and water settings
- Python tools for a studio pipeline
- Match a 3D object to filmed footage

### Level 4: Master's level

- The maths of fluids and soft bodies
- Motion capture and learned motion
- Papers from the SIGGRAPH conference

**A master's-size project:** Implement a small smoke simulation and compare it with real footage.

## Learn it, level by level

**1. Beginner.** Animation makes things move; visual effects (VFX) blend made-up images with real film. Both rest on showing many still frames per second, usually 24 for film and 60 for games.

**2. Confident.** Learn **keyframes** (you set a few poses) and **interpolation** (the computer fills the frames between). **Easing** makes motion start and stop naturally. Tools: Blender, Maya, After Effects, Houdini for effects.

**3. Advanced.** Advanced work: rigging and skinning characters, simulation (cloth, smoke, water), compositing layers, motion capture, and render farms.

**4. Master's level.** Master's level: physically based simulation, procedural animation, and machine learning for motion and effects (see T13).

## See it in code

```python
# Keyframes and easing: move a ball from 0 to 30 over 10 frames.
def lerp(a, b, t):
    return a + (b - a) * t

def ease_in_out(t):
    return t * t * (3 - 2 * t)                       # slow start, slow end

for frame in range(11):
    t = frame / 10
    linear = int(lerp(0, 30, t))
    eased = int(lerp(0, 30, ease_in_out(t)))
    print(f"{frame:2} linear |{' ' * linear}o{' ' * (30 - linear)}|  eased |{' ' * eased}o{' ' * (30 - eased)}|")
```

**What you should see:** The linear ball moves the same distance every frame and looks robotic; the eased ball speeds up and slows down, which looks natural. Every animation tool has easing curves like this.

```text
 0 linear |o                              |  eased |o                              |
 1 linear |   o                           |  eased |o                              |
 2 linear |      o                        |  eased |   o                           |
 3 linear |         o                     |  eased |      o                        |
 4 linear |            o                  |  eased |          o                    |
 5 linear |               o               |  eased |               o               |
 6 linear |                  o            |  eased |                   o           |
 7 linear |                     o         |  eased |                       o       |
 8 linear |                        o      |  eased |                          o    |
 9 linear |                           o   |  eased |                             o |
10 linear |                              o|  eased |                              o|
```

## Tools you will meet

- Blender
- Houdini
- After Effects
- Natron

## Where it can lead

- Animator
- Effects artist
- Pipeline developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Stable fluids](https://doi.org/10.1145/311535.311548) (Stam, 1999). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Principles of traditional animation applied to 3D computer animation](https://doi.org/10.1145/37401.37407) (Lasseter, 1987). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *The Illusion of Life* (Thomas and Johnston, first published 1981). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
