---
name: "AR, VR and spatial computing"
floor: games-and-graphics
languages: [csharp, cpp, swift]
books: [T4, T13]
order: 17
---

Digital things placed around you, or a whole world to step into.

## What it is

Virtual reality replaces what you see. Augmented reality adds to it, for example by placing a sofa in your room through the phone camera. The software must follow your head quickly, because any delay can make people feel sick.

> **Real-life example:** Furniture shops let you place a full-size chair in your living room on your phone before you buy.

## The main ideas

- **Tracking:** knowing where your head and hands are
- **Anchors:** pinning an object to a real place
- **Latency:** the delay that causes sickness
- **Comfort:** gentle movement and readable text

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Learn 3D basics
2. Place an object with phone AR
3. Build a small VR room
4. Test comfort with other people

**Build this first:** A phone app that puts a labelled model of the solar system on your table.

### Level 2: Confident

- Place and move objects with your hands
- Keep a steady frame rate
- Design for comfort

### Level 3: Advanced

- Tracking and spatial mapping
- Interaction without a controller
- Shared spaces for several people

### Level 4: Master's level

- Presence, perception and motion sickness studies
- Simultaneous localisation and mapping
- Rendering where the eye looks

**A master's-size project:** Compare two ways of moving around a VR room and measure comfort with a standard questionnaire.

## Learn it, level by level

**1. Beginner.** Virtual reality (VR) puts you inside a computer-made world; augmented reality (AR) adds digital things to the real world through a phone or glasses. Both must track where your head is and redraw very quickly, or people feel sick.

**2. Confident.** Learn 3D basics (coordinates, rotations), a game engine with XR support (Unity or Unreal), and the rules of comfort: keep frame rates high, avoid moving the camera without the user moving, keep text readable.

**3. Advanced.** Advanced work: tracking and SLAM, hand and eye input, spatial audio, placing objects on real surfaces, multi-user shared spaces, and performance on headsets.

**4. Master's level.** Master's level: perception research, rendering optimisations such as foveated rendering, and human factors in mixed reality.

## See it in code

```python
# Why VR needs high frame rates: how far the world "lags" when you turn your head.
head_speed_deg_per_s = 200                          # a quick head turn
for fps in (30, 60, 90, 120):
    frame_ms = 1000 / fps
    lag_deg = head_speed_deg_per_s * frame_ms / 1000
    print(f"{fps:3} fps: {frame_ms:5.1f} ms per frame, the world trails by {lag_deg:4.1f} degrees")
```

**What you should see:** At 30 fps the view trails a fast head turn by several degrees, which causes discomfort; at 90 to 120 fps the lag shrinks a lot. That is why headsets target 90 Hz or more.

```text
 30 fps:  33.3 ms per frame, the world trails by  6.7 degrees
 60 fps:  16.7 ms per frame, the world trails by  3.3 degrees
 90 fps:  11.1 ms per frame, the world trails by  2.2 degrees
120 fps:   8.3 ms per frame, the world trails by  1.7 degrees
```

## Tools you will meet

- Unity
- Unreal Engine
- ARCore and ARKit
- WebXR

## Where it can lead

- XR developer
- 3D artist
- Interaction designer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Simulator Sickness Questionnaire: An Enhanced Method for Quantifying Simulator Sickness](https://doi.org/10.1207/s15327108ijap0303_3) (Kennedy and others, 1993). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [A survey of augmented reality](https://doi.org/10.1162/pres.1997.6.4.355) (Azuma, 1997). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [ORB-SLAM: A Versatile and Accurate Monocular SLAM System](https://arxiv.org/abs/1502.00956) (Mur-Artal and others, 2015). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
