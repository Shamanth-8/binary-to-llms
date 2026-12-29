# Track T10: Embedded systems and IoT

**For:** anyone who wants their code to touch the physical world (sensors, motors, cars, appliances, wearables), or an AI/ML student curious about running models on tiny chips · **Before this:** [Lesson 3: Machine code and assembly](../main-path/03-machine-code-and-assembly.md), [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md), [Lesson 6: C++ from scratch](../main-path/06-cpp-from-scratch.md), [Lesson 8: Operating systems](../main-path/08-operating-systems.md) · **Time:** 8 to 10 weeks for the roadmap, one weekend for the build-alongs (plus a few days for parts to arrive)

## What you'll be able to build

- An Arduino sketch that blinks an LED without freezing and reads a button properly (debounced)
- An ESP32 running MicroPython that reads a temperature sensor and sends readings over Wi-Fi with MQTT, plus a laptop script that shows them live
- A state machine in C for a pedestrian crossing, the pattern behind most firmware, which runs on your PC with no hardware

All code is in [code/tracks/T10-embedded/](../../../code/tracks/T10-embedded/README.md). **No hardware yet?** Start with section 7, or try the sketches in a free online simulator such as Wokwi.

---

## 1. How this field got here

An **embedded system** is a computer hidden inside a product: a washing machine, a car's brakes, a smartwatch. Most run on a **microcontroller (MCU)**: CPU, a little memory and **pins** that read and drive electrical signals, all on one chip, usually with no operating system, running one program forever.

| Year | Milestone | Why it matters |
|---|---|---|
| 1971 | Intel **4004**, built for a calculator | The first commercial single-chip CPU, made for an embedded product ([Lesson 2](../main-path/02-logic-gates-and-the-cpu.md)) |
| 1970s to 1980 | First microcontrollers; Intel **8051** (1980) | CPU, memory and I/O on one chip. The 8051 family is still taught in many Indian engineering colleges |
| 1980s to 1990s | Firmware moves from **assembly** to **C** | C is close enough to the hardware to set single bits in registers, and portable across chips ([Lesson 5](../main-path/05-c-from-scratch.md)) |
| 1999 | **MQTT** protocol, first used to monitor oil pipelines; the phrase "Internet of Things" is coined | A tiny messaging protocol for unreliable links, later the IoT standard |
| 2003 | **FreeRTOS** | A free real-time operating system for doing several jobs on one small chip |
| 2004 onward | **ARM Cortex-M** chips (later STM32 and many more) | Cheap 32-bit microcontrollers take over from 8-bit ones in industry |
| 2005 | **Arduino** (Ivrea, Italy) | A cheap board and a simple IDE made microcontrollers easy for students, artists and hobbyists |
| 2012 | **Raspberry Pi** | A cheap credit-card-sized Linux computer (not a microcontroller) that brought hardware projects to schools |
| 2014 | **ESP8266** Wi-Fi chip becomes popular; **MicroPython** is released | Wi-Fi on a tiny cheap chip, and Python on microcontrollers |
| 2016 | **ESP32** | Wi-Fi plus Bluetooth, dual-core, still cheap: the default chip for hobby IoT |

In embedded, the bottom half of this guide never went away: engineers still read **datasheets**, set bits in **registers**, count bytes of RAM, and sometimes read assembly. C is still the main language; C++ is common, and Rust is growing.

## 2. How AI changed it

**What AI tools do well now**

- **TinyML: AI on the chip itself.** Small neural networks, shrunk with **quantisation** (storing weights as 8-bit integers), now run on microcontrollers with under a megabyte of memory. Examples: wake-word detection, gesture recognition, and spotting a failing motor from its vibration. TensorFlow Lite for Microcontrollers and Edge Impulse are well-known tools.
- **Edge AI on bigger boards.** Boards like NVIDIA Jetson and phones with neural processing units run vision models locally: lower delay, no internet needed, private data stays on the device ([Lesson 23](../main-path/23-open-vs-closed-models-and-running-locally.md)).
- **Coding agents for firmware.** Agents write drivers and state machines, explain unfamiliar code, and answer questions about a 300-page datasheet.

**What still needs a human**

- **The model can't see your board.** Debugging a wrong wire or a weak power supply needs a multimeter, a logic analyser and you.
- **Hallucinated hardware details.** Models invent register names, pin numbers and functions that look right. Check the datasheet.
- **Timing, memory and power.** Code that works may still use too much RAM, miss a deadline, or drain a battery in a day.
- **Safety.** Code in cars, medical devices and factories follows strict standards and reviews (for example ISO 26262 for cars). A human engineer signs off, not a model.

## 3. The stack today

| Board / platform | Languages | Best for |
|---|---|---|
| **ESP32** dev board | C/C++ (Arduino or Espressif's ESP-IDF), MicroPython | Wi-Fi and Bluetooth IoT projects; cheap and easy to find in India |
| **Arduino Uno** and clones | C++ (Arduino framework) | First steps with pins, buttons, LEDs, sensors |
| **STM32** (ARM Cortex-M) | C, C++ with STM32CubeIDE | What industry uses: automotive, industrial, consumer products |
| **Raspberry Pi** (Linux) | Python and more | Cameras, edge AI, gateways |

Around them: **protocols** (GPIO, UART, I2C, SPI on the board; MQTT, HTTP, BLE over the air), an **RTOS** (FreeRTOS, Zephyr), and a multimeter and cheap logic analyser.

**Recommendation:** buy an **ESP32 dev board**, a breadboard, jumper wires, a push button, LEDs with resistors and a DHT22 sensor. It runs both hardware projects below. Then move to **STM32 with plain C**, which is what most core embedded interviews test.

## 4. Roadmap

| Stage | Weeks | Learn | Prove it with |
|---|---|---|---|
| 1. C for hardware | 1 to 2 | Pointers, bit operations (`&`, `\|`, `<<`), `volatile`, fixed-size types (`uint8_t`), structs | Section 7 state machine; set and clear bits in a pretend register |
| 2. Pins and timing | 3 | GPIO, pull-up resistors, debouncing, `millis()` instead of `delay()`, PWM, ADC | Section 5 sketch; dim an LED with PWM |
| 3. Talking to chips | 4 to 5 | UART, I2C, SPI; reading a datasheet; interrupts | Read a sensor over I2C without a library |
| 4. Connected devices | 6 | Wi-Fi, MQTT, HTTP, JSON, reconnecting, deep sleep for battery life | Section 6 project, then a battery version |
| 5. Real firmware | 7 to 8 | STM32 and its HAL, FreeRTOS tasks and queues, a debugger (breakpoints on the chip) | A two-task FreeRTOS project |
| 6. Edge AI | 9 to 10 | Collecting sensor data, training a tiny model, quantisation, deploying it | Gesture or keyword detection on an ESP32 |

---

## 5. Build along: blink and button on an Arduino

**Goal:** the "hello world" of hardware, done properly. `delay(500)` freezes the chip so it misses presses; this version checks the time with `millis()` and handles **bounce** (a button's contacts flicker for a few milliseconds when pressed).

**Wiring:** a push button between pin 2 and GND. The code turns on the internal **pull-up resistor**, so the pin reads HIGH until you press.

```cpp
// blink_button.ino: blink an LED without delay(), and use a button to turn blinking on/off.
// Board: Arduino Uno (or any Arduino-compatible board).
// Wiring: built-in LED (pin 13 on Uno). Button between pin 2 and GND (no resistor needed:
// we switch on the chip's internal pull-up resistor, so the pin reads HIGH until pressed).

const int LED_PIN = LED_BUILTIN;
const int BUTTON_PIN = 2;
const unsigned long BLINK_MS = 500;      // LED changes every half second
const unsigned long DEBOUNCE_MS = 30;    // ignore button "bounce" shorter than this

bool blinking = true;
bool ledOn = false;
unsigned long lastBlink = 0;

int lastReading = HIGH;                  // raw reading last time round loop()
int buttonState = HIGH;                  // the debounced, trusted state
unsigned long lastChange = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(9600);                    // open Tools > Serial Monitor to see messages
  Serial.println("Ready. Press the button to pause or resume blinking.");
}

void loop() {
  unsigned long now = millis();          // milliseconds since the board started

  // 1. Read the button and debounce it
  int reading = digitalRead(BUTTON_PIN);
  if (reading != lastReading) {
    lastChange = now;                    // it moved: start the timer again
  }
  if (now - lastChange > DEBOUNCE_MS && reading != buttonState) {
    buttonState = reading;               // stable long enough: accept the new state
    if (buttonState == LOW) {            // LOW means pressed (pull-up wiring)
      blinking = !blinking;
      Serial.println(blinking ? "Blinking ON" : "Blinking OFF");
    }
  }
  lastReading = reading;

  // 2. Blink without delay(), so the button is checked thousands of times a second
  if (blinking && now - lastBlink >= BLINK_MS) {
    lastBlink = now;
    ledOn = !ledOn;
    digitalWrite(LED_PIN, ledOn ? HIGH : LOW);
  }
  if (!blinking && ledOn) {
    ledOn = false;
    digitalWrite(LED_PIN, LOW);
  }
}
```

In the Arduino IDE: open the file, choose **Tools > Board** and **Port**, click **Upload**, and open the Serial Monitor at 9600 baud. On an ESP32, use a free GPIO such as 4 for the button, and LED pin 2 if `LED_BUILTIN` isn't defined.

**Notice:** `setup()` runs once and `loop()` forever. Nothing in `loop()` waits, so it watches the button and the clock at once. This is called **non-blocking** code.

## 6. Build along: ESP32 sensor to MQTT over Wi-Fi

**Goal:** a real IoT device. The ESP32 reads temperature and humidity every 10 seconds and **publishes** them as JSON to an MQTT **broker**; any program that **subscribes** to the same **topic** receives them.

```
ESP32 + DHT22 --publish--> MQTT broker --deliver--> subscriber.py on your laptop
                           (test.mosquitto.org)      (or a dashboard, a database...)
```

**Wiring (DHT22 module):** VCC to 3V3, GND to GND, DATA to GPIO 4. Flash MicroPython (see micropython.org), then copy files with Thonny or `mpremote` (steps in the code README).

`config.example.py`: copy it to `config.py` and fill it in. Never commit `config.py`.

```python
# Copy this file to config.py, fill it in, and upload both files to the ESP32.
# Never commit config.py: it holds your Wi-Fi password. Add it to .gitignore.
WIFI_SSID = "your-wifi-name"
WIFI_PASSWORD = "your-wifi-password"

MQTT_BROKER = "test.mosquitto.org"     # free public test broker: anyone can read what you send
CLIENT_ID = "esp32-room1-change-me"
TOPIC = "change-me-1234/esp32/room1"   # make this unique so you don't see other people's data

SENSOR_PIN = 4                          # DHT22 data pin wired to GPIO 4
INTERVAL_S = 10                         # seconds between readings
```

`main.py` runs automatically every time the board starts:

```python
# main.py: read a DHT22 temperature/humidity sensor on an ESP32 and publish it over MQTT.
# MicroPython runs main.py automatically after every reset.
import json
import time

import dht
import machine
import network
from umqtt.simple import MQTTClient

import config

sensor = dht.DHT22(machine.Pin(config.SENSOR_PIN))
led = machine.Pin(2, machine.Pin.OUT)           # many ESP32 dev boards have an LED on GPIO 2


def connect_wifi():
    wlan = network.WLAN(network.STA_IF)          # STA = "station": join an existing network
    wlan.active(True)
    if not wlan.isconnected():
        print("Connecting to Wi-Fi", config.WIFI_SSID)
        wlan.connect(config.WIFI_SSID, config.WIFI_PASSWORD)
        for _ in range(40):                      # wait up to 20 seconds
            if wlan.isconnected():
                break
            time.sleep(0.5)
    if not wlan.isconnected():
        raise RuntimeError("Wi-Fi connection failed: check name and password")
    print("Wi-Fi connected, IP address:", wlan.ifconfig()[0])


def connect_mqtt():
    client = MQTTClient(config.CLIENT_ID, config.MQTT_BROKER, port=1883, keepalive=60)
    client.connect()
    print("MQTT connected to", config.MQTT_BROKER)
    return client


def read_sensor():
    sensor.measure()                              # the DHT22 needs about 2 s between reads
    return {"temp_c": sensor.temperature(), "humidity": sensor.humidity(),
            "uptime_s": time.ticks_ms() // 1000}


def main():
    connect_wifi()
    client = connect_mqtt()
    while True:
        try:
            reading = read_sensor()
            led.value(1)
            client.publish(config.TOPIC, json.dumps(reading))
            led.value(0)
            print("Sent", reading)
        except OSError as error:                  # sensor glitch or lost connection
            print("Error:", error, "- reconnecting")
            time.sleep(2)
            try:
                connect_wifi()
                client = connect_mqtt()
            except (OSError, RuntimeError) as again:
                print("Still failing:", again)
        time.sleep(config.INTERVAL_S)


main()
```

`subscriber.py` runs on your laptop (`pip install paho-mqtt`):

```python
"""Run on your laptop to watch the ESP32's readings arrive.

Setup: pip install paho-mqtt     Run: python subscriber.py [broker]
"""
import json
import sys

import paho.mqtt.client as mqtt

BROKER = sys.argv[1] if len(sys.argv) > 1 else "test.mosquitto.org"
TOPIC = "change-me-1234/esp32/room1"            # must match TOPIC in config.py


def on_connect(client, userdata, flags, reason_code, properties):
    print("Connected to", BROKER, "-", reason_code)
    client.subscribe(TOPIC)


def on_message(client, userdata, msg):
    data = json.loads(msg.payload)
    print(f"{data['temp_c']:.1f} C   {data['humidity']:.0f} % humidity   (uptime {data['uptime_s']} s)")


client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
client.on_connect = on_connect
client.on_message = on_message
client.connect(BROKER, 1883)
client.loop_forever()                            # Ctrl+C to stop
```

**Why MQTT, not HTTP?** One small open connection and tiny messages suit weak networks and batteries, and publishers and subscribers don't need to know about each other. HTTP is fine when one device posts to one API. The `try/except` reconnect matters: Wi-Fi drops, and devices must recover on their own.

**Try next:** store readings in the PostgreSQL from [Track 9](T09-devops-and-cloud.md), or use `machine.deepsleep()` between readings to run on batteries.

## 7. Build along: a state machine in C (runs on your PC)

**Goal:** learn the most important firmware pattern with no hardware. A **finite state machine** is always in exactly one **state**, and **events** (a button press, a timer running out) move it to the next one. Traffic lights, washing machines, chargers and network protocols are all built this way.

```
CARS_GREEN --(button pressed and 10 s passed)--> CARS_YELLOW --(3 s)--> CARS_RED_WALK
     ^                                                                       |
     +------------------(2 s)------ CARS_RED_CLEAR <-------(8 s)------------+
```

```c
/* traffic_light.c: a pedestrian crossing as a finite state machine.
 * Runs on a PC: time is simulated one second per "tick". On a microcontroller
 * you would call the same update() function from loop() using millis().
 *
 * Build and run:  make && ./traffic_light      (or: gcc -Wall -std=c99 traffic_light.c -o traffic_light)
 */
#include <stdbool.h>
#include <stdio.h>

typedef enum { CARS_GREEN, CARS_YELLOW, CARS_RED_WALK, CARS_RED_CLEAR } State;

static const char *STATE_NAMES[] = {"CARS_GREEN", "CARS_YELLOW", "CARS_RED_WALK", "CARS_RED_CLEAR"};

/* How long each state lasts, in seconds. Green is a minimum: it waits for a button press. */
static const int DURATION[] = {10, 3, 8, 2};

typedef struct {
    State state;
    int seconds_in_state;
    bool walk_requested;    /* set by the button, cleared when people get to walk */
} Crossing;

/* One tick of the state machine: decide whether to move to the next state. */
static void update(Crossing *c, bool button_pressed) {
    if (button_pressed) {
        c->walk_requested = true;
    }
    c->seconds_in_state++;

    State next = c->state;
    switch (c->state) {
    case CARS_GREEN:
        if (c->walk_requested && c->seconds_in_state >= DURATION[CARS_GREEN]) next = CARS_YELLOW;
        break;
    case CARS_YELLOW:
        if (c->seconds_in_state >= DURATION[CARS_YELLOW]) next = CARS_RED_WALK;
        break;
    case CARS_RED_WALK:
        if (c->seconds_in_state >= DURATION[CARS_RED_WALK]) next = CARS_RED_CLEAR;
        break;
    case CARS_RED_CLEAR:
        if (c->seconds_in_state >= DURATION[CARS_RED_CLEAR]) next = CARS_GREEN;
        break;
    }

    if (next != c->state) {
        if (next == CARS_RED_WALK) c->walk_requested = false;   /* request served */
        c->state = next;
        c->seconds_in_state = 0;
    }
}

/* What the lights show in each state: the "outputs" of the machine. */
static void show(int t, const Crossing *c) {
    const char *car = "RED", *walker = "DON'T WALK";
    if (c->state == CARS_GREEN) car = "GREEN";
    if (c->state == CARS_YELLOW) car = "YELLOW";
    if (c->state == CARS_RED_WALK) walker = "WALK";
    printf("t=%2ds  %-14s  cars: %-6s  people: %-10s%s\n", t, STATE_NAMES[c->state],
           car, walker, c->walk_requested ? "  (button waiting)" : "");
}

int main(void) {
    Crossing c = {CARS_GREEN, 0, false};
    const int presses[] = {4, 30};           /* someone presses the button at t=4 s and t=30 s */
    const int n_presses = sizeof presses / sizeof presses[0];

    for (int t = 0; t <= 45; t++) {
        bool pressed = false;
        for (int i = 0; i < n_presses; i++) {
            if (presses[i] == t) pressed = true;
        }
        if (pressed) printf("        --- button pressed ---\n");
        update(&c, pressed);
        show(t, &c);
    }
    return 0;
}
```

Run with `make run`. After the press at 4 s the light stays green until green has lasted 10 s, then goes yellow, then WALK.

**Why this shape matters:** `update()` changes the state; `show()` only displays it. On a microcontroller, keep `update()` as it is, call it once a second from `loop()` using `millis()`, pass in the real button, and make `show()` drive three LEDs. Logic that doesn't touch hardware can be tested on a PC first, as professional firmware teams do.

**Try next:** add a flashing-yellow night mode, or a C test that checks GREEN and WALK never show together.

---

## 8. Working with AI tools in this field

- **Give exact part numbers** ("ESP32-WROOM-32, MicroPython, DHT22 on GPIO 4"), not "my sensor board".
- **Treat every pin, register and function as a guess** until the datasheet confirms it.
- **Check wiring yourself.** A wrong connection can destroy a part, so don't trust a diagram you haven't checked.
- **Ask for testable structure:** logic in functions that don't touch hardware (the section 7 pattern).
- **Paste real serial output** from the Serial Monitor or REPL, not your guess of what happened.
- **Keep secrets out.** Wi-Fi passwords belong in a git-ignored config file, not in prompts.

## 9. Jobs and next steps

**Role names freshers apply for in India:**

- Embedded Software Engineer / Trainee
- Firmware Engineer (junior)
- IoT Developer / IoT Engineer
- Embedded Systems Intern
- Automotive Embedded Engineer (often AUTOSAR-based)
- Validation / Test Engineer (a common way in)
- Edge AI Engineer (a good fit for an AI/ML graduate who knows C)

Bangalore has many automotive and semiconductor engineering centres. Interviews test C deeply: pointers, bit manipulation, `volatile`, interrupts, and "how would you debounce a button?".

**Portfolio ideas:**

1. **Room monitor with a dashboard:** the ESP32 project feeding a database and a chart, with a wiring diagram.
2. **TinyML gesture or keyword detector** on an ESP32: your own data, trained, quantised and deployed, with accuracy, size and latency reported.
3. **A bare-metal STM32 project in plain C:** your own GPIO and UART drivers written from the datasheet, without the vendor's library.
4. **A battery-powered sensor** using deep sleep, with a measured battery life estimate.

Record a short video of each one working.

---

## Key terms

- **Embedded system**: a computer built into a product to do one job
- **Microcontroller (MCU)**: CPU, memory and I/O pins on one chip
- **GPIO**: general-purpose input/output pins you read or drive from code
- **Pull-up resistor**: holds a pin HIGH until a button pulls it LOW
- **Debouncing**: ignoring the flicker of a mechanical switch
- **RTOS**: a small real-time operating system for running several tasks with timing guarantees
- **MQTT**: a light publish/subscribe messaging protocol for IoT
- **TinyML**: running small machine learning models on microcontrollers

## Check yourself

1. Why is `delay()` a problem in a sketch that also needs to read a button?
2. In MQTT, what are a broker, a topic, a publisher and a subscriber?
3. Why does `traffic_light.c` keep `update()` separate from `show()`, and how does that help on real hardware?
4. Name two ways AI is used in embedded systems today and two things a human engineer must still check.

**Back to:** [README](../../reference/contents.md)
