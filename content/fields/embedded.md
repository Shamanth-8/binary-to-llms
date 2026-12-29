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

## Learn it, level by level

**1. Beginner.** Embedded systems are computers inside things: washing machines, cars, smart meters. They are small, cheap and often battery-powered, and many must react within a fixed time.

**2. Confident.** Start with a board such as Arduino or ESP32: read a **sensor**, drive an **actuator** (LED, motor), and talk over serial, I2C or SPI. Code is usually C or C++, sometimes MicroPython. Learn to read a datasheet.

**3. Advanced.** Advanced topics: interrupts and timers, real-time operating systems (FreeRTOS), low-power design, debugging with an oscilloscope, firmware updates over the air, and IoT security.

**4. Master's level.** Master's level: hard real-time scheduling analysis, safety standards for cars and medical devices, and TinyML on microcontrollers (see T10).

## See it in code

```python
import random
random.seed(4)

# A thermostat control loop, as firmware would run it: read sensor, decide, act.
temp, heater, target, band = 18.0, False, 22.0, 0.5
for second in range(0, 60, 5):
    temp += (0.6 if heater else -0.3) + random.uniform(-0.1, 0.1)    # the room responds
    if temp < target - band:
        heater = True                                              # hysteresis stops rapid on-off
    elif temp > target + band:
        heater = False
    print(f"t={second:2}s  temp {temp:5.2f} C  heater {'ON ' if heater else 'off'}")
```

**What you should see:** The heater switches on, the room warms past 22.5 C, then it switches off and the temperature hovers in the band. The dead band (hysteresis) protects the relay from switching every second.

```text
t= 0s  temp 17.65 C  heater ON 
t= 5s  temp 18.17 C  heater ON 
t=10s  temp 18.75 C  heater ON 
t=15s  temp 19.28 C  heater ON 
t=20s  temp 19.79 C  heater ON 
t=25s  temp 20.37 C  heater ON 
t=30s  temp 21.06 C  heater ON 
t=35s  temp 21.72 C  heater ON 
t=40s  temp 22.37 C  heater ON 
t=45s  temp 22.91 C  heater off
t=50s  temp 22.62 C  heater off
t=55s  temp 22.28 C  heater off
```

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
