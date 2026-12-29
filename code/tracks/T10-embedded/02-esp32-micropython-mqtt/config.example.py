# Copy this file to config.py, fill it in, and upload both files to the ESP32.
# Never commit config.py: it holds your Wi-Fi password. Add it to .gitignore.
WIFI_SSID = "your-wifi-name"
WIFI_PASSWORD = "your-wifi-password"

MQTT_BROKER = "test.mosquitto.org"     # free public test broker: anyone can read what you send
CLIENT_ID = "esp32-room1-change-me"
TOPIC = "change-me-1234/esp32/room1"   # make this unique so you don't see other people's data

SENSOR_PIN = 4                          # DHT22 data pin wired to GPIO 4
INTERVAL_S = 10                         # seconds between readings
