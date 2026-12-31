---
name: "Computer vision"
floor: ai
languages: [python, cpp]
books: [M15, M21]
order: 38
---

Teaching computers to understand pictures and video.

## What it is

To a computer, a photo is a grid of numbers. Vision software finds edges, shapes and finally objects in that grid. It can name what is in a picture, draw a box around each thing or follow it through a video.

> **Real-life example:** A car park camera reads your number plate and opens the gate.

## The main ideas

- **Pixel:** one dot, three numbers
- **Convolution:** a small window sliding over the picture
- **Object detection:** what and where
- **Segmentation:** which pixels belong to what
- **Bias:** working worse for some people

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Load and crop pictures
2. Find edges
3. Classify photos
4. Detect objects
5. Try live video

**Build this first:** Count the cars in a video of a street.

### Level 2: Confident

- Label your own images
- Train a detector
- Measure precision and recall

### Level 3: Advanced

- Camera geometry
- Segmentation and tracking
- Make a model small enough for a phone

### Level 4: Master's level

- Vision transformers
- 3D reconstruction
- Robustness and fairness

**A master's-size project:** Collect a small, hard test set of your own and show where a popular model breaks.

## Learn it, level by level

**1. Beginner.** To a computer an image is a grid of numbers: one number per pixel for grey, three for colour. Computer vision turns those numbers into meaning: is there a face, where is the road, what does the sign say?

**2. Confident.** Classic vision uses **filters**: small grids slid across the image to find edges, corners and blobs. Modern vision uses **convolutional neural networks** and vision transformers that learn their own filters from millions of labelled images.

**3. Advanced.** Advanced tasks: object detection (boxes), segmentation (every pixel labelled), tracking in video, 3D from images, and data augmentation to make models robust to light and angle.

**4. Master's level.** Master's level: self-supervised learning, vision-language models, generative models (diffusion) and safety-critical vision for medicine and driving.

## See it in code

```python
# A 7x7 picture: a bright square on a dark background.
img = [[0] * 7 for _ in range(7)]
for r in range(2, 5):
    for c in range(2, 5):
        img[r][c] = 9

# A vertical-edge filter, slid across the picture (a convolution).
k = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]
edges = [[sum(k[i][j] * img[r + i - 1][c + j - 1] for i in range(3) for j in range(3))
          for c in range(1, 6)] for r in range(1, 6)]
for row in edges:
    print(" ".join(f"{v:4}" for v in row))
```

**What you should see:** Large positive numbers where dark turns bright and large negative ones where bright turns dark: the left and right edges of the square. A CNN learns thousands of filters like this one.

```text
   9    9    0   -9   -9
  18   18    0  -18  -18
  27   27    0  -27  -27
  18   18    0  -18  -18
   9    9    0   -9   -9
```

## Tools you will meet

- OpenCV
- PyTorch
- YOLO
- CVAT

## Where it can lead

- Computer vision engineer
- Perception engineer
- Imaging scientist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [ImageNet Classification with Deep Convolutional Neural Networks](https://doi.org/10.1145/3065386) (Krizhevsky and others, 2017). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929) (Dosovitskiy and others, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [You Only Look Once: Unified, Real-Time Object Detection](https://arxiv.org/abs/1506.02640) (Redmon and others, 2016). Paper. Read it with a question in mind: what has changed since it was published?
4. *Computer Vision: Algorithms and Applications* (Szeliski, first published 2010). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
