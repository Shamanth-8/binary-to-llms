---
name: "Speech and voice technology"
floor: ai
languages: [python, cpp]
books: [M21]
order: 40
---

Turning talk into text, and text into talk.

## What it is

Speech recognition listens to sound and writes the words. Speech synthesis does the reverse. Accents, background noise and people talking over each other make it hard, and copying a real person's voice without permission is a serious wrong.

> **Real-life example:** Live captions on a video call, or asking your phone to set a timer while your hands are wet.

## The main ideas

- **Spectrogram:** a picture of sound
- **Speech to text:** writing what was said
- **Text to speech:** reading aloud
- **Speaker separation:** who said what
- **Wake word:** the phrase it listens for

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Record and plot your voice
2. Transcribe it
3. Measure the mistakes
4. Build a voice command

**Build this first:** A timer you control with your voice.

### Level 2: Confident

- Turn sound into a spectrogram
- Measure word error rate
- Adapt a ready-made recogniser

### Level 3: Advanced

- Sequence training for speech
- Noise and echo
- Separate speakers

### Level 4: Master's level

- Self-supervised speech models
- Expressive speech
- Fairness across accents

**A master's-size project:** Measure how a popular recogniser treats several accents and test one way to narrow the gap.

## Learn it, level by level

**1. Beginner.** Speech technology turns talk into text (**speech recognition**) and text into talk (**speech synthesis**). Sound is a wave: air pressure measured thousands of times a second, stored as a list of numbers.

**2. Confident.** The first step is usually a **spectrogram**: how much of each pitch is present over time. Models learn to map spectrograms to sounds, words and sentences. Indian languages and accents need their own training data to work well.

**3. Advanced.** Advanced work: end-to-end models (Whisper-style transformers), voice activity detection, speaker identification, low-latency streaming, and evaluation with word error rate.

**4. Master's level.** Master's level: self-supervised speech models, expressive and multilingual synthesis, deepfake voice detection and the ethics of voice cloning.

## See it in code

```python
import math, cmath

rate = 800                                          # samples per second (tiny, for speed)
tone = [math.sin(2 * math.pi * 50 * t / rate) + 0.5 * math.sin(2 * math.pi * 120 * t / rate)
        for t in range(rate)]                       # one second of a 50 Hz and a 120 Hz note mixed

def strength(signal, freq):                         # one bin of a Fourier transform
    return abs(sum(x * cmath.exp(-2j * math.pi * freq * t / rate) for t, x in enumerate(signal))) / len(signal)

for f in (30, 50, 80, 120, 200):
    print(f"{f:3} Hz: {'#' * int(strength(tone, f) * 60)}")
```

**What you should see:** Bars appear only at 50 Hz and 120 Hz, the two notes hidden in the wave. A spectrogram does this for every slice of time, and speech models start from it.

```text
 30 Hz: 
 50 Hz: #############################
 80 Hz: 
120 Hz: ###############
200 Hz:
```

## Tools you will meet

- Whisper
- Kaldi
- Coqui TTS
- Praat

## Where it can lead

- Speech engineer
- Voice app developer
- Audio researcher

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Connectionist temporal classification](https://doi.org/10.1145/1143844.1143891) (Graves and others, 2006). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Robust Speech Recognition via Large-Scale Weak Supervision](https://arxiv.org/abs/2212.04356) (Radford and others, 2022). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [wav2vec 2.0: A Framework for Self-Supervised Learning of Speech Representations](https://arxiv.org/abs/2006.11477) (Baevski and others, 2020). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
