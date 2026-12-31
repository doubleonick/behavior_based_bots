/*
  Link_Picture_Test - can you give Val a number by copying a picture of dots?

  One of three small sketches that try different ways to give Val a number from 1 to 64
  (Link_BLE_Test, Link_Picture_Test, Link_Light_Test). Waypoint 8's stacks of cards could
  each be such a number. The page tools/link_bench/ shows the pictures and keeps the score.

  This way needs nothing but Val's own lights and button.

  The page shows nine dots, three rows of three, some lit. Val shows nine dots too, all
  dark (dim blue) at first. One blinks: that is the one you are on. You go through them
  like reading: along the top row, then the middle, then the bottom.

  With PRESSES_AS_IN_SETUP true (as on Val's setup screens):
    short press   change this dot: lit or dark
    long press    this dot is right: on to the next
  With PRESSES_AS_IN_SETUP false (fewer presses: nine, always):
    short press   this dot is dark: on to the next
    long press    this dot is lit: on to the next
  Either way:
    hold 2 s      start again

  After the ninth dot Val works out the number:
    two green figures, in turn   the number
    a red cross                  a mistake in the copying: Val starts again
  When Val shows a number, any press starts the next one.

  Serial (115200): each number, how long it took (from the first press), and the presses.

  Needs: FastLED. Nothing plugged in.
*/
#include <FastLED.h>

// ---------- Settings (safe to change) ----------
const bool PRESSES_AS_IN_SETUP = true;   // try both: which is easier?
const unsigned long LONG_MS = 700;       // hold at least this long: a long press
const unsigned long HOLD_MS = 2000;      // hold this long: start again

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

// ---------- The dots ----------
int code = 0;                         // the dots so far, as the bits of a number
int dot = 0;                          // the dot you are on, 0 to 8; 9 = all done
int number = 0;                       // what the dots said (0 = nothing yet)
int presses = 0;
unsigned long firstPressMs = 0;
unsigned long crossUntilMs = 0;       // show the cross until then

void startAgain() {
  code = 0;
  dot = 0;
  number = 0;
  presses = 0;
}

// On to the next dot; after the ninth, work out the number
void nextDot() {
  dot = dot + 1;
  if (dot < 9) {
    return;
  }
  number = numberFrom(code);
  float seconds = (millis() - firstPressMs) / 1000.0;
  if (number > 0) {
    Serial.printf("Got %d in %.1f s, %d presses\n", number, seconds, presses);
  } else {
    Serial.printf("A mistake in the dots, after %.1f s, %d presses\n", seconds, presses);
    startAgain();
    crossUntilMs = millis() + 1500;
  }
}

void showDots() {
  clearMatrix();
  for (int k = 0; k < 9; k++) {
    CRGB colour = CRGB(0, 12, 50);                // dark, but you can see where it is
    if (code & (1 << (8 - k))) {
      colour = CRGB(255, 150, 0);                 // lit
    }
    if (k == dot && millis() % 600 < 200) {
      colour = CRGB(0, 0, 0);                     // the blink: the one you are on
    }
    leds[(k / 3) * 2 * 5 + (k % 3) * 2] = colour; // every other row and column
  }
  FastLED.show();
}

// ---------- The button ----------
const int NO_PRESS = 0;
const int SHORT_PRESS = 1;
const int LONG_PRESS = 2;
const int HELD = 3;
bool wasDown = false;
bool holdDone = false;                // this press already counted as held
unsigned long downSinceMs = 0;

int readButton() {
  bool down = digitalRead(BUTTON_PIN) == LOW;     // the button joins the pin to ground
  unsigned long lasted = millis() - downSinceMs;
  if (down && !wasDown) {
    wasDown = true;
    holdDone = false;
    downSinceMs = millis();
  } else if (down && !holdDone && lasted >= HOLD_MS) {
    holdDone = true;
    return HELD;
  } else if (!down && wasDown) {
    wasDown = false;
    if (holdDone || lasted < 30) {                // (under 30 ms: the switch bouncing)
      return NO_PRESS;
    }
    if (lasted >= LONG_MS) {
      return LONG_PRESS;
    }
    return SHORT_PRESS;
  }
  return NO_PRESS;
}

void setup() {
  Serial.begin(115200);
  pinMode(BUTTON_PIN, INPUT);
  FastLED.addLeds<WS2812, MATRIX_PIN, GRB>(leds, 25);
  FastLED.setBrightness(LED_BRIGHTNESS);
  Serial.println("Link_Picture_Test: copy the dots");
}

void loop() {
  int press = readButton();
  if (press == HELD) {
    startAgain();
  } else if (press != NO_PRESS && number > 0) {
    startAgain();                                 // seen the number: ready for the next
  } else if (press != NO_PRESS) {
    crossUntilMs = 0;
    if (presses == 0) {
      firstPressMs = downSinceMs;
    }
    presses = presses + 1;
    int thisDot = 1 << (8 - dot);
    if (PRESSES_AS_IN_SETUP) {
      if (press == SHORT_PRESS) {
        code = code ^ thisDot;                    // ^ turns the bit over
      } else {
        nextDot();
      }
    } else {
      if (press == LONG_PRESS) {
        code = code | thisDot;                    // | turns the bit on
      }
      nextDot();
    }
  }

  if (number > 0) {
    showNumber(number);
  } else if (millis() < crossUntilMs) {
    showPicture(CROSS, CRGB(200, 0, 0));
  } else {
    showDots();
  }
  delay(10);
}
