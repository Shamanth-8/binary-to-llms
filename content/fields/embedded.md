---
name: "Embedded systems and IoT"
floor: systems
languages: [c, cpp, rust, python, ada]
books: [T10]
order: 21
---

Programs inside things that do not look like computers.

## What it is

A microwave, a car key and a fitness band each contain a small computer with one job. Memory is tiny, power is precious and nobody is there to restart it. IoT adds a network, so the device can report home.

> **Real-life example:** A thermostat reads the temperature, compares it with your setting and switches the heating, all day and every day.

## The main ideas

- **Microcontroller:** a whole computer on one chip
- **GPIO:** pins that read and switch things
- **Interrupt:** a tap on the shoulder from hardware
- **Real time:** the answer must be on time
- **Sleep mode:** saving the battery

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Blink an LED
2. Read a sensor
3. Send the reading over Wi-Fi
4. Run on a battery
5. Design a small circuit board

**Build this first:** A plant monitor that messages you when the soil is dry.

### Level 2: Confident

- Use interrupts and timers
- Talk to chips over I2C and SPI
- Read a datasheet

### Level 3: Advanced

- A real-time operating system
- Low-power design
- Safe updates over the air

### Level 4: Master's level

- Schedulability analysis
- Energy harvesting
- Security of tiny devices

**A master's-size project:** Make a sensor node run for a year on one battery, on paper first, then measure how close you are.

## Tools you will meet

- Arduino
- ESP32
- Raspberry Pi Pico
- PlatformIO
- A multimeter

## Where it can lead

- Embedded engineer
- Firmware developer
- IoT engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Scheduling Algorithms for Multiprogramming in a Hard-Real-Time Environment](https://doi.org/10.1145/321738.321743) (Liu and others, 1973). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Making Embedded Systems* (White, first published 2011). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
