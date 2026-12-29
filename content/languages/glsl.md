---
name: "Shaders (GLSL and HLSL)"
year: 2004
by: "The OpenGL group (GLSL) and Microsoft (HLSL)"
shelf: "Chips, graphics and special jobs"
typing: "static"
runs: "runs on the graphics chip"
files: ".glsl, .hlsl"
books: [T13, T12]
order: 62
---

Small programs that decide the colour of every pixel.

## What it is

A shader runs on the graphics chip, once for every pixel, millions of times at the same moment. You write a function that takes a position and returns a colour. Water, fire, glow and shadows in games are made this way.

> **Real-life example:** Rippling water in a game is a shader working on every pixel, many times a second.

## A first taste

```glsl
void mainImage(out vec4 color, in vec2 pixel) {
    vec2 uv = pixel / iResolution.xy;
    float wave = 0.5 + 0.5 * sin(uv.x * 10.0 + iTime);
    color = vec4(uv.x, wave, uv.y, 1.0);
}
```

To try it: paste it into shadertoy.com.

## Good at

- Stunning visuals from little code
- Extremely fast
- Fun to experiment with

## Watch out for

- Hard to debug
- Needs some geometry

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Colour the whole screen
2. Use the position of a pixel
3. Mix two colours
4. Move something with time

**Build this first:** A moving colour gradient on the Shadertoy website.

### Level 2: Confident

- Textures and light
- Noise
- Vertex movement

### Level 3: Advanced

- Physically based light
- Ray marching
- Compute shaders

### Level 4: Master's level

- Shading language design
- Global illumination
- Neural rendering

**A master's-size project:** Implement one recent rendering paper at small scale and compare your picture with theirs.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Shade trees](https://doi.org/10.1145/800031.808602) (Cook, 1984). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [The rendering equation](https://doi.org/10.1145/15922.15902) (Kajiya, 1986). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [OpenGL Shading Language specification](https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html) (Khronos). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
