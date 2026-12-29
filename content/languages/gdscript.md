---
name: "GDScript"
year: 2014
by: "The Godot engine team"
shelf: "Chips, graphics and special jobs"
typing: "dynamic, optional types"
runs: "runs inside the Godot engine"
files: ".gd"
books: [T4]
order: 65
---

A Python-like language made for one job: games in Godot.

## What it is

Godot is a free, open-source game engine. GDScript is built into it, so moving a character takes a few lines and there is nothing extra to install.

> **Real-life example:** Many small teams and game-jam entries now use Godot and GDScript.

## A first taste

```gdscript
extends CharacterBody2D

const SPEED = 200.0

func _physics_process(_delta):
    velocity = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down") * SPEED
    move_and_slide()
```

To try it: press play in the Godot editor.

## Good at

- Your first game
- Free engine
- Easy if you know a little Python

## Watch out for

- Only useful inside Godot
- Slower than C++ for heavy work

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A square that moves with the arrow keys and collects coins.

### Level 2: Confident

- Scenes and signals
- Move with physics
- Save progress

### Level 3: Advanced

- Custom tools in the editor
- Shaders
- Profile a scene

### Level 4: Master's level

- Enemy planning
- Generated levels
- Game research

**A master's-size project:** Write a level generator and test whether players enjoy its levels as much as yours.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Godot documentation](https://docs.godotengine.org/en/stable/) (Godot project). Official or free guide. Read its contents page first, then keep it open while you work.
2. [A Formal Basis for the Heuristic Determination of Minimum Cost Paths](https://doi.org/10.1109/tssc.1968.300136) (Hart and others, 1968). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
