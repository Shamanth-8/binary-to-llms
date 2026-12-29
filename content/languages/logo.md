---
name: "Logo"
year: 1967
by: "Seymour Papert, Cynthia Solomon and Wally Feurzeig"
shelf: "First languages and classics"
typing: "dynamic"
runs: "interpreted"
files: ".logo"
books: [M7]
order: 71
---

Steer a turtle around the screen and draw.

## What it is

Papert believed children learn best by making things. In Logo you tell a turtle to move and turn, and its trail makes a picture. Scratch and Python's turtle module both come from this idea.

> **Real-life example:** In 1980s classrooms, Logo turtles, some of them real robots, drew shapes on paper.

## A first taste

```text
to square :size
  repeat 4 [forward :size right 90]
end

repeat 12 [square 80 right 30]
```

To try it: try any online Logo interpreter.

## Good at

- Seeing geometry happen
- Very gentle start
- Leads naturally to loops

## Watch out for

- Rarely used today
- Python's turtle does the same job

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Move the turtle
2. Turn it
3. Repeat to draw a square
4. Name your own command

**Build this first:** Draw a flower from repeated circles.

### Level 2: Confident

- Commands with inputs
- Recursion
- Spirals and trees

### Level 3: Advanced

- Many turtles at once
- Fractals
- Words and lists

### Level 4: Master's level

- Ideas behind learning by making
- Turtle geometry
- Studies of learning

**A master's-size project:** Design three turtle lessons for one idea in maths and test which helps most.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [History of Logo](https://doi.org/10.1145/3386329) (Solomon and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Mindstorms* (Papert, first published 1980). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
