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
