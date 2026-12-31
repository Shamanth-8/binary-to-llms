---
name: "Audio programming"
floor: games-and-graphics
languages: [cpp, c, python, rust]
books: [C11]
order: 18
---

Creating and shaping sound with code.

## What it is

Sound is air wobbling, stored as tens of thousands of numbers each second. Audio programs filter, mix or invent those numbers. In live music the answer must be ready within a few milliseconds, or you hear a click.

> **Real-life example:** Noise-cancelling headphones listen to the hum around you and play its exact opposite.

## The main ideas

- **Sample:** one measurement of the sound wave
- **Frequency:** how high or low a note is
- **Filter:** keep some pitches, remove others
- **Buffer:** a small batch of samples
- **Fourier transform:** finding the notes inside a sound

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Make a beep
2. Combine tones
3. Add an echo
4. Build a filter
5. Make a small synthesiser

**Build this first:** A piano in the browser with eight keys and an echo.

### Level 2: Confident

- Make envelopes, filters and simple effects
- Read a waveform and a spectrum
- Avoid clicks and gaps

### Level 3: Advanced

- The fast Fourier transform
- Write a plug-in without blocking the sound thread
- Reverb and time stretching

### Level 4: Master's level

- Physical modelling of instruments
- Learned audio synthesis
- Hearing and how to test it

**A master's-size project:** Model a plucked string and run a listening test against a recording.

## Learn it, level by level

**1. Beginner.** Audio programming creates and shapes sound with code: music apps, game sound, voice calls, effects pedals. Sound is a wave, stored as numbers (samples), usually 44,100 or 48,000 per second.

**2. Confident.** Learn to generate tones, mix signals, change volume (in decibels), and apply simple **filters** and effects such as echo. Python with NumPy is fine for learning; real-time audio is usually C++ (JUCE).

**3. Advanced.** Advanced work: real-time constraints (a late buffer is a click you can hear), FFTs and spectral effects, synthesis methods, spatial audio, and plugin formats.

**4. Master's level.** Master's level: digital signal processing theory, audio machine learning (source separation, generation) and psychoacoustics.

## See it in code

```python
import math, struct, wave, os, tempfile

rate, seconds = 22050, 1.5
notes = [(261.63, 0.5), (329.63, 0.5), (392.00, 0.5)]     # C, E, G: a C major arpeggio
samples = []
for freq, dur in notes:
    n = int(rate * dur)
    for i in range(n):
        envelope = min(1, i / 500, (n - i) / 500)          # fade in and out to avoid clicks
        samples.append(0.4 * envelope * math.sin(2 * math.pi * freq * i / rate))

path = os.path.join(tempfile.gettempdir(), "arpeggio.wav")
with wave.open(path, "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b"".join(struct.pack("<h", int(s * 32767)) for s in samples))
print(f"wrote {len(samples):,} samples ({len(samples) / rate:.1f} s) to {os.path.basename(path)}")
```

**What you should see:** A WAV file with three notes is written to your temp folder; open it in any music player. The short fade on each note is what stops the clicks you would otherwise hear.

```text
wrote 33,075 samples (1.5 s) to arpeggio.wav
```

## Tools you will meet

- JUCE
- Web Audio API
- Pure Data
- Audacity

## Where it can lead

- Audio programmer
- Plug-in developer
- Game audio engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [An Algorithm for the Machine Calculation of Complex Fourier Series](https://doi.org/10.1090/s0025-5718-1965-0178586-1) (Cooley and others, 1965). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Digital Synthesis of Plucked-String and Drum Timbres](https://doi.org/10.2307/3680062) (Karplus and others, 1983). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [WaveNet: A Generative Model for Raw Audio](https://arxiv.org/abs/1609.03499) (van den Oord and others, 2016). Paper. Read it with a question in mind: what has changed since it was published?

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
