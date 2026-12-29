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
