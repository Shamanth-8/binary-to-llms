---
name: "Creative coding"
floor: games-and-graphics
languages: [javascript, python, glsl, java]
books: [M12]
order: 19
---

Programming as a way to make art.

## What it is

Here the goal is something beautiful, playful or surprising. A few lines with some randomness can create patterns nobody would draw by hand. It is also one of the most enjoyable ways to learn programming.

> **Real-life example:** Moving artworks in museums and light shows at concerts are often written by artists who code.

## The main ideas

- **Randomness:** let chance choose
- **Noise:** smooth, natural-looking randomness
- **Loops:** repeat with small changes
- **Interaction:** react to the mouse, sound or camera

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Draw shapes
2. Add movement
3. Add randomness
4. React to the mouse
5. Share your sketch

**Build this first:** A picture that grows a different tree on every click.

### Level 2: Confident

- Use noise, easing and particles
- React to sound or a camera
- Export prints and video

### Level 3: Advanced

- Shaders and simulations
- Software for a live show
- Drawing machines and lights

### Level 4: Master's level

- Theory of generative art
- Artificial life
- Studying how audiences respond

**A master's-size project:** Build a system with simple rules and show, with pictures and numbers, how one rule changes the whole result.

## Learn it, level by level

**1. Beginner.** Creative coding uses programming to make art: drawings, animations, music, installations. The goal is expression, not a business problem, so experimenting is the whole point.

**2. Confident.** Start with Processing or p5.js, or Python with turtle. Learn loops to repeat shapes, randomness for variety, and simple maths (sine waves, polar coordinates) for patterns. Small rule changes make big visual changes.

**3. Advanced.** Advanced work: generative systems (L-systems, noise fields, particles), shaders, interaction with sound and cameras, and physical work with Arduino and projection.

**4. Master's level.** Master's level: computational aesthetics, procedural generation research and AI as a creative partner.

## See it in code

```python
import math

# A rose curve r = cos(k * theta), drawn in text. Change k and watch the petals change.
k, size = 4, 12
grid = [[" "] * (4 * size + 1) for _ in range(2 * size + 1)]
for step in range(2000):
    theta = step / 2000 * 2 * math.pi
    r = math.cos(k * theta)
    x, y = r * math.cos(theta), r * math.sin(theta)
    grid[int(size - y * size)][int(2 * size + 2 * x * size)] = "*"
print("\n".join("".join(row) for row in grid))
```

**What you should see:** A flower with eight petals made from one line of maths. Try k = 3 (three petals) or k = 2.5 and see how a tiny change transforms the picture.

```text
                     ******                      
                     *    *                      
                    **    **                     
      *******       *      *       *******       
      *     ***     *      *     ***     *       
      **      ***   *      *   ***      **       
       ***      *** **    ** ***      ***        
         ***      ** *    * **      ***          
           ***     ***    ***     ***            
             ****    **  **    ****              
 *******************  ****  *******************  
**                ************                ** 
**                ************                ***
 *******************  ****  *******************  
             ****    **  **    ****              
           ***     ***    ***     ***            
         ***      ** *    * **      ***          
       ***      *** **    ** ***      ***        
      **      ***   *      *   ***      **       
      *     ***     *      *     ***     *       
      *******       *      *       *******       
                    **    **                     
                     *    *                      
                     ******                      
                       *
```

## Tools you will meet

- p5.js
- Processing
- TouchDesigner
- openFrameworks

## Where it can lead

- Creative developer
- Installation artist
- Motion designer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [An image synthesizer](https://doi.org/10.1145/325334.325247) (Perlin, 1985). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Flocks, herds and schools: A distributed behavioral model](https://doi.org/10.1145/37401.37406) (Reynolds, 1987). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *The Nature of Code* (Shiffman, first published 2012). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
