/*
  Link_Light_Test - can the screen send Val a number with light?

  One of three small sketches that try different ways to give Val a number from 1 to 64
  (Link_BLE_Test, Link_Picture_Test, Link_Light_Test). Waypoint 8's stacks of cards could
  each be such a number. The page tools/link_bench/ sends the numbers and keeps the score.

  Hold a DLight Unit close to the blinking square on the page, facing it. The page blinks
  the number, like Morse code, and Val's light sensor reads it.

  HOW THE MESSAGE GOES
    Everything is counted in beats (200 to 400 ms each; the page chooses):
      light for 5 beats            start: "here comes a number", and how long a beat is
      then nine blinks             light for 1 beat = a dark dot, for 2 beats = a lit dot
      with 1 beat of dark after each, and a longer dark before it all starts again
    The nine dots are the same code as Link_Picture_Test's: a number and a check. If the
    check is wrong Val says nothing and waits for the next time round.
    The blinking stays under three flashes a second, slow enough to be safe for most
    people who are sensitive to flashing lights. It can still be unpleasant: look away.

  Matrix:
    bottom row, white     how bright it is now, between the darkest and brightest seen lately
    three rows of three   the dots as they arrive: blue = dark, orange = lit
    two green figures     the number. Press the screen to listen for the next
    a purple cross        no DLight Unit found in any port

  Serial (115200): each number or failed check, how long it took, and the light levels.
  With SHOW_LIGHT true, every reading (for the Serial Plotter).

  Needs: FastLED. A DLight Unit in any port: it is found by itself.
*/
#include <Wire.h>
#include <FastLED.h>

// ---------- Settings (safe to change) ----------
const float SMALLEST_STEP_LUX = 20;   // light and dark must differ by this much to count
const bool SHOW_LIGHT = false;        // print every reading

// ---------- The matrix ----------
const int MATRIX_PIN = 27;
const int BUTTON_PIN = 39;
const int LED_BRIGHTNESS = 20;        // keep low: the matrix is very bright and gets warm
CRGB leds[25];

// Small pictures, five rows of five: '#' is lit
const char* CROSS = "#...#.#.#...#...#.#.#...#";

// The figures 0 to 9 and the letters A to F, five rows of three
const char* FIGURES[16] = {
  "####.##.##.####", ".#.##..#..#.###", "###..#####..###", "###..####..####",
  "#.##.####..#..#", "####..###..####", "####..####.####", "###..#..#..#..#",
  "####.#####.####", "####.####..####", ".#.#.#####.##.#", "##.#.###.#.###.",
  "####..#..#..###", "##.#.##.##.###.", "####..##.#..###", "####..##.#..#.."
};

void clearMatrix() {
  for (int k = 0; k < 25; k++) {
    leds[k] = CRGB(0, 0, 0);
  }
}

void showPicture(const char* picture, CRGB colour) {
  clearMatrix();
  for (int k = 0; k < 25; k++) {
    if (picture[k] == '#') {
      leds[k] = colour;
    }
  }
  FastLED.show();
}

// One figure: on the left of the matrix or, for the second of two, on the right
void showFigure(int figure, bool second, CRGB colour) {
  clearMatrix();
  for (int row = 0; row < 5; row++) {
    for (int column = 0; column < 3; column++) {
      if (FIGURES[figure][row * 3 + column] == '#') {
        int x = column;
        if (second) {
          x = column + 2;
        }
        leds[row * 5 + x] = colour;
      }
    }
  }
  FastLED.show();
}

// Two figures, one after the other, again and again: the first on the left, then the
// second on the right, then a short dark gap
void showTwoFigures(int first, int second, CRGB colour) {
  unsigned long t = millis() % 2000;
  if (t < 800) {
    showFigure(first, false, colour);
  } else if (t < 1600) {
    showFigure(second, true, colour);
  } else {
    clearMatrix();
    FastLED.show();
  }
}

// The number Val was given, in green
void showNumber(int number) {
  showTwoFigures(number / 10, number % 10, CRGB(0, 180, 40));
}

// ---------- The code: a number from 1 to 64 as nine dots ----------
// The first six dots are the number, mixed up so it can't be read by eye. The last
// three are a check, worked out from the first six: one dot wrong is always noticed,
// and most bigger mistakes too. (tools/link_bench/link_code.js makes the same code.)

// The check for a mixed number: a remainder, as in long division, but in binary
int checkFor(int mixed) {
  int left = mixed << 3;                          // make room for three more dots
  for (int k = 8; k >= 3; k--) {
    if (left & (1 << k)) {
      left = left ^ (0b1011 << (k - 3));
    }
  }
  return left ^ 0b101;                            // so that "all dark" is never a code
}

// Nine dots back to the number, or 0 if the check says something is wrong
int numberFrom(int code) {
  int mixed = code >> 3;
  if (checkFor(mixed) != (code & 7)) {
    return 0;
  }
  for (int number = 1; number <= 64; number++) {
    if ((((number - 1) * 37 + 21) & 63) == mixed) {
      return number;
    }
  }
  return 0;
}

// ---------- The DLight Unit (BH1750) ----------
const int PORTS[3][2] = {{26, 32}, {33, 23}, {19, 22}};   // Port A, Port B, Port C
const int POWER_ON = 0x01;
const int MEASURE_FAST = 0x13;        // again and again, about every 16 ms, in 4 lux steps
int address = 0;                      // where the chip answers (0 = not found)

void command(int c) {
  Wire1.beginTransmission(address);
  Wire1.write(c);
  Wire1.endTransmission();
}

bool lookForLight(int sda, int scl) {
  Wire1.end();
  Wire1.begin(sda, scl);
  delay(5);
  const int places[2] = {0x23, 0x5C};             // its two possible addresses
  for (int k = 0; k < 2; k++) {
    Wire1.beginTransmission(places[k]);
    if (Wire1.endTransmission() == 0) {
      address = places[k];
      return true;
    }
  }
  return false;
}

// The brightness in lux, or -1 if the unit didn't answer
float readLux() {
  if (Wire1.requestFrom(address, 2) != 2) {
    return -1;
  }
  int high = Wire1.read();
  int low = Wire1.read();
  return (high * 256 + low) / 1.2;
}

// ---------- Reading the message ----------
float brightest = 0;                  // the brightest and darkest seen lately: each slowly
float darkest = 0;                    // drifts towards the other, so old light is forgotten
bool anyReading = false;
bool lit = false;                     // is the square light now?
unsigned long changedMs = 0;          // when it last changed
unsigned long lastReadingMs = 0;
float beatMs = 0;                     // how long a beat is (0 = no start seen yet)
int dots = 0;                         // how many dots have arrived
int code = 0;
int number = 0;                       // what the message said (0 = nothing yet)
unsigned long listeningSinceMs = 0;

void listenAgain() {
  beatMs = 0;
  dots = 0;
  code = 0;
}

// The square was light for this long: a start, a dot, or nonsense
void lightLasted(unsigned long ms) {
  if (ms > 900 && ms < 2300) {                    // longer than any dot: a start
    listenAgain();
    beatMs = ms / 5.0;
    return;
  }
  if (beatMs == 0) {
    return;                                       // no start yet: can't tell what this is
  }
  float beats = ms / beatMs;
  if (beats < 0.5 || beats > 2.7) {
    listenAgain();
    return;
  }
  code = code * 2;                                // move the dots along, and add this one
  if (beats > 1.5) {
    code = code + 1;
  }
  dots = dots + 1;
  if (dots == 9) {
    float seconds = (millis() - listeningSinceMs) / 1000.0;
    number = numberFrom(code);
    if (number > 0) {
      Serial.printf("Got %d in %.1f s (beat %.0f ms, light %.0f lux, dark %.0f lux)\n", number, seconds,
                    beatMs, brightest, darkest);
    } else {
      Serial.printf("The check failed after %.1f s (beat %.0f ms, light %.0f lux, dark %.0f lux)\n",
                    seconds, beatMs, brightest, darkest);
      listenAgain();
    }
  }
}

// One reading of the light: has the square changed?
void feelTheLight(float lux) {
  unsigned long now = millis();
  if (!anyReading) {
    anyReading = true;
    brightest = lux;
    darkest = lux;
    lastReadingMs = now;
    changedMs = now;
  }
  float drift = (brightest - darkest) * 0.08 * (now - lastReadingMs) / 1000.0;   // 8% a second
  lastReadingMs = now;
  brightest = max(lux, brightest - drift);
  darkest = min(lux, darkest + drift);
  float step = brightest - darkest;
  if (step < SMALLEST_STEP_LUX) {
    return;
  }
  // Above 60% of the way is light, below 40% is dark; in between, no change (so a reading
  // that trembles in the middle doesn't count as blinking)
  bool now_lit = lit;
  if (lux > darkest + 0.6 * step) {
    now_lit = true;
  }
  if (lux < darkest + 0.4 * step) {
    now_lit = false;
  }
  if (now_lit != lit) {
    if (lit) {
      lightLasted(now - changedMs);
    } else if (beatMs > 0 && now - changedMs > 2.2 * beatMs) {
      listenAgain();                              // too long a dark in the middle: missed one
    }
    lit = now_lit;
    changedMs = now;
  }
}

void showListening(float lux) {
  clearMatrix();
  float step = brightest - darkest;
  if (step >= SMALLEST_STEP_LUX) {
    int bar = (lux - darkest) / step * 5 + 0.5;
    for (int k = 0; k < bar && k < 5; k++) {
      leds[20 + k] = CRGB(90, 90, 90);
    }
  }
  for (int k = 0; k < dots; k++) {
    CRGB colour = CRGB(0, 40, 200);
    if (code & (1 << (dots - 1 - k))) {
      colour = CRGB(255, 150, 0);
    }
    leds[(k / 3) * 5 + (k % 3) + 1] = colour;
  }
  FastLED.show();
}

unsigned long lastShowMs = 0;

void setup() {
  Serial.begin(115200);
  pinMode(BUTTON_PIN, INPUT);
  FastLED.addLeds<WS2812, MATRIX_PIN, GRB>(leds, 25);
  FastLED.setBrightness(LED_BRIGHTNESS);
  for (int p = 0; p < 3 && address == 0; p++) {   // each port, both wire orders
    if (!lookForLight(PORTS[p][0], PORTS[p][1])) {
      lookForLight(PORTS[p][1], PORTS[p][0]);
    }
  }
  if (address == 0) {
    Serial.println("Link_Light_Test: no DLight Unit in any port");
    showPicture(CROSS, CRGB(150, 0, 200));
    return;
  }
  command(POWER_ON);
  command(MEASURE_FAST);
  delay(30);
  Serial.println("Link_Light_Test: hold the DLight close to the blinking square");
}

void loop() {
  if (address == 0) {
    delay(100);
    return;
  }
  if (digitalRead(BUTTON_PIN) == LOW) {           // pressed: listen for the next number
    number = 0;
    listenAgain();
    listeningSinceMs = millis();
  }
  float lux = readLux();
  if (lux >= 0 && number == 0) {
    feelTheLight(lux);
    if (SHOW_LIGHT) {
      Serial.printf("light:%.0f\n", lux);
    }
  }
  if (millis() - lastShowMs >= 60) {              // not every time: drawing takes a moment
    lastShowMs = millis();
    if (number > 0) {
      showNumber(number);
    } else {
      showListening(lux);
    }
  }
  delay(8);
}
