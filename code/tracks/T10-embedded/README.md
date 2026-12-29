# Track 10 code: Embedded systems and IoT

Code for [Track 10: Embedded systems and IoT](../../../content/books/tracks/T10-embedded-and-iot.md).

| Folder | Project | Needs |
|---|---|---|
| `01-arduino-blink-button/` | Blink an LED without `delay()`, button pauses it | Arduino Uno (or clone), push button, Arduino IDE |
| `02-esp32-micropython-mqtt/` | ESP32 reads a DHT22 sensor and publishes over MQTT; laptop script shows it | ESP32 dev board, DHT22 sensor, MicroPython, Thonny or mpremote |
| `03-c-state-machine/` | Pedestrian crossing state machine in C | Only a C compiler (runs on your PC) |

Start with 03 if you have no hardware yet: it teaches the main idea with nothing to buy.

## 1. Arduino blink and button

1. Install the Arduino IDE from arduino.cc.
2. Wire a push button between **pin 2** and **GND**. No resistor needed (the code turns on the internal pull-up).
3. Open `01-arduino-blink-button/blink_button/blink_button.ino` (the folder name must match the file name, as here).
4. Pick **Tools > Board > Arduino Uno** and the right **Port**, then click **Upload**.
5. Open **Tools > Serial Monitor** at 9600 baud. Press the button to pause and resume blinking.

## 2. ESP32 + MicroPython + MQTT

Wiring for a DHT22 module: VCC to **3V3**, GND to **GND**, DATA to **GPIO 4**. (A bare 4-pin DHT22 also needs a 10 kΩ resistor between DATA and 3V3; most modules have it built in.)

1. Flash MicroPython onto the ESP32: download the ESP32 firmware from micropython.org/download and follow the instructions on that page (they use `esptool`). Thonny can also do this from **Tools > Options > Interpreter**.
2. Copy `config.example.py` to `config.py` and fill in your Wi-Fi name, password and a unique topic. Do not commit `config.py` (it's in `.gitignore`).
3. Upload `config.py` and `main.py` to the board, with Thonny (**File > Save as > MicroPython device**) or with mpremote:

   ```bash
   pip install mpremote
   mpremote cp config.py :config.py
   mpremote cp main.py :main.py
   mpremote reset
   ```

   If the board says `ImportError: no module named 'umqtt'`, run `mpremote mip install umqtt.simple`: mpremote downloads the package on your laptop and copies it onto the board.
4. On your laptop, put the same topic in `subscriber.py`, then:

   ```bash
   python3 -m venv .venv && source .venv/bin/activate
   pip install -r requirements.txt
   python subscriber.py
   ```

`test.mosquitto.org` is a public test broker: anyone who knows your topic can read the readings. Fine for room temperature, not for anything private. To run your own broker, install Mosquitto or run `docker run -p 1883:1883 eclipse-mosquitto:2` with a config file that has `listener 1883` and `allow_anonymous true`.

## 3. C state machine (PC)

```bash
cd 03-c-state-machine
make run            # or: gcc -Wall -std=c99 traffic_light.c -o traffic_light && ./traffic_light
make clean
```

Windows: use WSL, or install MinGW-w64 and run `gcc` the same way.

## What was tested

- `traffic_light.c`: built with gcc (`-Wall -Wextra -Wpedantic`, also with address and undefined-behaviour sanitizers) and run. Output checked by eye.
- `blink_button.ino`: **not run on a real Arduino here.** It was compiled with g++ against a small fake Arduino API and simulated for a few seconds: it toggles the LED every 500 ms, and a bouncy button press counts as one press and pauses blinking.
- `main.py` (ESP32): **not run on a real ESP32 here.** It was run under desktop Python with fake `machine`, `network` and `dht` modules and a fake `umqtt.simple` that sent to a real local Mosquitto broker; `subscriber.py` received and printed the readings. Real Wi-Fi, the DHT22 and MicroPython's own `umqtt` were not tested.
