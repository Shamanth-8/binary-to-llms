---
name: "Deep learning"
floor: ai
languages: [python, cuda, cpp]
books: [M15, T6, C11]
order: 36
---

Many simple layers that together can recognise a face or a voice.

## What it is

A neural network is a stack of layers. Each layer multiplies its inputs by numbers called weights and passes the result on. Training nudges the weights, again and again, until the final answer improves.

> **Real-life example:** A photo app can find every picture of your dog without anyone writing rules about dogs.

## The main ideas

- **Weight:** a number that is learned
- **Layer:** one step of the network
- **Loss:** how wrong the answer is
- **Backpropagation:** sharing out the blame
- **Epoch:** one pass through the data

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Build a neuron by hand
2. Recognise handwritten digits
3. Use a ready-trained model
4. Fine-tune it on your own photos

**Build this first:** Recognise handwritten digits with a small network you wrote yourself.

### Level 2: Confident

- Train a small image classifier
- Read a loss curve
- Fine-tune a ready-made model

### Level 3: Advanced

- Write backpropagation by hand
- Normalisation, residual links and attention
- Train on several GPUs

### Level 4: Master's level

- Why big networks generalise
- Generative models
- Scaling laws and efficient training

**A master's-size project:** Remove one part of a published model, retrain it at small scale and measure what that part was worth.

## Tools you will meet

- PyTorch
- JAX
- TensorFlow
- Google Colab

## Where it can lead

- Deep learning engineer
- Research engineer
- AI scientist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Learning representations by back-propagating errors](https://doi.org/10.1038/323533a0) (Rumelhart and others, 1986). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385) (He and others, 2016). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980) (Kingma and others, 2014). Paper. Read it with a question in mind: what has changed since it was published?
4. *Deep Learning* (Goodfellow, Bengio and Courville, first published 2016). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
