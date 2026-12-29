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
