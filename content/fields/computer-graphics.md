---
name: "3D graphics and rendering"
floor: games-and-graphics
languages: [glsl, cpp, javascript, cuda]
books: [T13, T12]
order: 15
---

Turning numbers into pictures that look real.

## What it is

A 3D object is a list of points joined into triangles. Rendering works out which triangles you can see and how light lands on them. Games draw quick approximations; film studios trace the path of light for hours per frame.

> **Real-life example:** The bookshelves you walked past at this library's entrance are drawn this way, as thousands of small boxes.

## The main ideas

- **Mesh:** triangles that make a shape
- **Camera:** turns 3D into a flat picture
- **Shader:** code that colours a pixel
- **Texture:** a picture wrapped onto a shape
- **Ray tracing:** following light backwards

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Draw one triangle
2. Spin a cube
3. Add light and texture
4. Write a shader
5. Build a tiny ray tracer

**Build this first:** A ray tracer that draws three shiny balls.

### Level 2: Confident

- Move a camera with matrices
- Light a scene with a simple model
- Wrap an image around a shape

### Level 3: Advanced

- Physically based materials
- Path tracing
- Shadow and reflection techniques in real time

### Level 4: Master's level

- Light transport theory and sampling
- Neural rendering
- Geometry processing

**A master's-size project:** Add one variance-reduction method to a path tracer and show how much noise it removes for the same time.

## Learn it, level by level

**1. Beginner.** Computer graphics makes pictures with code. A 3D scene is made of **triangles**; a **camera** looks at them; the computer works out which pixel each triangle covers and what colour it should be.

**2. Confident.** Learn coordinates and vectors, transforms (move, rotate, scale), projection onto the screen, and simple lighting: a surface is brighter when it faces the light. OpenGL, WebGL or a game engine let you try this quickly.

**3. Advanced.** Advanced topics: shaders on the GPU, texture mapping, shadows, physically based rendering, and **ray tracing**, which follows light rays through the scene.

**4. Master's level.** Master's level: global illumination, real-time ray tracing, neural rendering and geometry processing (see T13).

## See it in code

```python
# A tiny ray tracer: one sphere, one light, drawn with text characters.
import math
W, H, shades = 40, 20, " .:-=+*#%@"
light = (-0.6, 0.6, -0.5)
L = math.sqrt(sum(c * c for c in light)); light = tuple(c / L for c in light)
for j in range(H):
    row = ""
    for i in range(W):
        x, y = (i - W / 2) / (W / 2), (H / 2 - j) / (H / 2)
        d = 1 - x * x - y * y                       # does the ray from this pixel hit the sphere?
        if d < 0:
            row += " "
        else:
            z = -math.sqrt(d)                       # the point on the front of the sphere
            bright = max(0, x * light[0] + y * light[1] + z * light[2])   # surface facing the light
            row += shades[int(bright * (len(shades) - 1))]
    print(row)
```

**What you should see:** A shaded ball, bright at the top left where it faces the light and dark at the bottom right. Real ray tracers do this for millions of pixels and many bounces.

```text
                    +                   
            #%%#####***+++==-           
         %%%%%%%%####***+++==--:        
      %%%%%%%%%%%####***+++==--::.      
     %%%%%%%%%%%####****+++==--::..     
   %%%%%%%%%%%%####****+++===--::..     
  #%%%%%%%%%%#####****+++===--:::..     
 #%%%%%%%%%######****+++===---::..      
 ###%%%%#######****++++===--:::..       
 ###########*****++++===---:::..        
+**#####*******++++===----::...         
 **********++++++===----:::...          
 +++++++++++++====----:::...            
 -==+++++======----::::...              
  -========-----::::....                
   :--------:::::....                   
     ::::::::.....                      
       ......
```

## Tools you will meet

- Three.js
- Blender
- OpenGL, Vulkan or WebGPU
- Shadertoy

## Where it can lead

- Graphics programmer
- Technical artist
- Visual effects developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The rendering equation](https://doi.org/10.1145/15922.15902) (Kajiya, 1986). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Illumination for computer generated pictures](https://doi.org/10.1145/360825.360839) (Phong, 1975). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis](https://arxiv.org/abs/2003.08934) (Mildenhall and others, 2020). Paper. Read it with a question in mind: what has changed since it was published?
4. *Physically Based Rendering* (Pharr, Jakob and Humphreys, first published 2004). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
