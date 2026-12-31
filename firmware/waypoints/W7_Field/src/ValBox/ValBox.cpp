// ValBox.cpp - the parts of Val kept out of sight (see ValBox.h).
// The face, spikes, setup screens and button behave as in Val_Vehicle; only the way
// a sketch talks to them is new: plain numbers in, the setup's choices out.
#include "ValBox.h"
#include <FastLED.h>
#include <Preferences.h>
#include "Face.h"
#include "Spikes.h"
#include "Button.h"
#include "Canvas.h"
#include "Palette.h"
#include "Icons.h"
#include "Static.h"
#include "I2CBus.h"

namespace {

// ---- Settings for the box ----
const int  MATRIX_PIN = 27;
const int  BUTTON_PIN = 39;
const int  LED_BRIGHTNESS = 20;        // keep low: the matrix is very bright and gets warm
const bool REMEMBER_SETUP = false;     // true: keep the setup after power-off (as Val_Vehicle's SAVE_SETUP)
const bool SERVO_FACES_INWARD = true;  // the v31 frame: the servo's wheel sits in the middle

// Setup screens
const uint32_t ENTER_MS     = 500;     // half a second of static
const uint32_t DONE_MS      = 1600;
const uint32_t NO_SENSOR_MS = 2000;
const float    MOUNT_SPEED  = 0.3f;    // how fast the wheel turns on the mount screen

// The face (the same numbers as Val_Vehicle)
const unsigned long UNSURE_AFTER_MS = 30000;
const unsigned long ASLEEP_AFTER_MS = 60000;
const unsigned long REST_AFTER_MS   = 1500;
const float MOVING_SPEED = 0.05f;
const unsigned long MOMENT_MS = 3000;
const float CHARGE_FEELING = 0.85f;
const float CHARGE_SPEED   = 0.8f;
const unsigned long CHARGE_MS = 1000;
const float NOTICE_FEELING = 0.6f;
const float FADE_BY        = 0.3f;
const float SPEED_UP_BY    = 0.2f;
const float CHANGE_FRACTION = 0.15f;   // a 15% change in what Val feels counts as activity
const float DRIFT_RATE      = 0.02f;

CRGB leds[25];
Face face(leds);
Spikes spikes(leds);
Button button(BUTTON_PIN);
Preferences saved;

int  kindInUse = NOTHING_FOUND;
char portInUse = PORT_B;
int  secondKind = NOTHING_FOUND;       // a second sense (Vehicle 3c)
char secondPort = PORT_B;
int  thirdKind = NOTHING_FOUND;        // a third sense (waypoint 7)
char thirdPort = PORT_C;
int  wireCount = 1;                    // 2 once the sketch uses a second sense, 3 a third
bool twoWheels = false;                // S1 left, S2 right, fixed (useTwoWheels())
bool fixedSigns = false;               // no sign screen (useFixedSigns())
float leftNow = 0;                     // the two wheels' speeds, for the spikes
float rightNow = 0;
int  wireNow = 0;                      // the wire the setup screens are on (0 or 1)
long readingNow[3] = {0, 0, 0};        // each sense's reading now, for the setup
bool setUpBefore = false;              // the setup was done (this time on, or remembered)
bool cellInUse = false;                // the sketch has a nerve cell (useCell())
bool listeningInUse = false;           // the cell listens to itself (useListeningCell())

// Each port's wire order, as findSensor() found it (for talkToPort())
int foundSda[3] = {-1, -1, -1};
int foundScl[3] = {-1, -1, -1};

// The setup's choices for wire 0 (the sketch's first sense), 1 (its second) or 2 (third)
int& signOf(int w) {
  if (w == 1) {
    return wireSign2;
  }
  if (w == 2) {
    return wireSign3;
  }
  return wireSign;
}
long& noneOf(int w) {
  if (w == 1) {
    return noneReading2;
  }
  if (w == 2) {
    return noneReading3;
  }
  return noneReading;
}
long& fullOf(int w) {
  if (w == 1) {
    return fullReading2;
  }
  if (w == 2) {
    return fullReading3;
  }
  return fullReading;
}
int kindOf(int w) {
  if (w == 1) {
    return secondKind;
  }
  if (w == 2) {
    return thirdKind;
  }
  return kindInUse;
}

// ---- The setup screens ----
// NOTHING: the moon (light) or small square (distance); FULL: the sun or big square;
// CELL: the nerve cell's level (waypoint 5), one long press
// LISTEN: how much the cell listens to itself (waypoint 6): short press changes, long confirms
enum Screen { OFF, ENTER, MOUNT, NO_SENSOR, SIGN, NOTHING, FULL, CELL, LISTEN, DONE };
Screen screen = OFF;
uint32_t screenMs = 0;
FrameTimer timer;
Canvas canvas;

// ---- The face ----
bool greetingDone = false;
unsigned long lastActivityMs = 0;
bool showingSpikes = false;
bool inMoment = false;
unsigned long momentEndsMs = 0;
unsigned long lastMovingMs = 0;
float peakFeeling = 0;
float speedAtPeak = 0;
unsigned long chargingSinceMs = 0;
bool canCharge = true;
bool haveReference = false;
float reference = 0;

// ---------------------------------------------------------------------
//  Remembering the setup
// ---------------------------------------------------------------------
void saveSetup() {
  if (!REMEMBER_SETUP) {
    return;
  }
  saved.begin("valbox", false);
  saved.putUChar("kind", (uint8_t)kindInUse);
  saved.putLong("sign", wireSign);
  saved.putLong("none", noneReading);
  saved.putLong("full", fullReading);
  saved.putLong("dir", wheelDirection);
  saved.putUChar("kind2", (uint8_t)secondKind);
  saved.putLong("sign2", wireSign2);
  saved.putLong("none2", noneReading2);
  saved.putLong("full2", fullReading2);
  saved.putUChar("kind3", (uint8_t)thirdKind);
  saved.putLong("sign3", wireSign3);
  saved.putLong("none3", noneReading3);
  saved.putLong("full3", fullReading3);
  saved.putFloat("cell", cellLevel);
  saved.putFloat("listen", cellListens);
  saved.end();
}

int savedKind = NOTHING_FOUND;
int savedKind2 = NOTHING_FOUND;
int savedKind3 = NOTHING_FOUND;

void loadSetup() {
  if (!REMEMBER_SETUP) {
    return;
  }
  saved.begin("valbox", true);
  if (saved.isKey("kind")) {
    savedKind = saved.getUChar("kind", NOTHING_FOUND);
    wireSign = saved.getLong("sign", wireSign);
    noneReading = saved.getLong("none", noneReading);
    fullReading = saved.getLong("full", fullReading);
    wheelDirection = saved.getLong("dir", wheelDirection);
    savedKind2 = saved.getUChar("kind2", NOTHING_FOUND);
    wireSign2 = saved.getLong("sign2", wireSign2);
    noneReading2 = saved.getLong("none2", noneReading2);
    fullReading2 = saved.getLong("full2", fullReading2);
    savedKind3 = saved.getUChar("kind3", NOTHING_FOUND);
    wireSign3 = saved.getLong("sign3", wireSign3);
    noneReading3 = saved.getLong("none3", noneReading3);
    fullReading3 = saved.getLong("full3", fullReading3);
    cellLevel = saved.getFloat("cell", cellLevel);
    cellListens = saved.getFloat("listen", cellListens);
  }
  saved.end();
}

// ---------------------------------------------------------------------
//  Setup screens
// ---------------------------------------------------------------------
// Is the servo on Val's left? A wheel turning forward towards 180 faces left; when the
// servo faces inward, a servo on the left has a wheel that faces right.
bool servoOnLeft() {
  bool wheelFacesLeft = (wheelDirection > 0);
  if (SERVO_FACES_INWARD) {
    return !wheelFacesLeft;
  }
  return wheelFacesLeft;
}

void goTo(Screen s) {
  screen = s;
  screenMs = millis();
  timer.restart();
}

void startSetup() {
  showingSpikes = false;
  inMoment = false;
  Serial.printf("Setup: %s\n", sensorName(kindInUse));
  goTo(ENTER);
}

void finishSetup() {
  setUpBefore = true;
  saveSetup();
  const char* side = "right";
  if (servoOnLeft()) {
    side = "left";
  }
  if (wireCount == 3) {
    Serial.printf("Setup done: two wheels; wire 1 %+d, nothing %ld, full %ld; wire 2 %+d, nothing %ld, "
                  "full %ld; wire 3 %+d, nothing %ld, full %ld\n", wireSign, noneReading, fullReading,
                  wireSign2, noneReading2, fullReading2, wireSign3, noneReading3, fullReading3);
  } else if (wireCount == 2) {
    Serial.printf("Setup done: servo on the %s, wire %+d, nothing %ld, full %ld; "
                  "wire 2 %+d, nothing %ld, full %ld\n", side, wireSign, noneReading, fullReading,
                  wireSign2, noneReading2, fullReading2);
  } else if (cellInUse) {
    Serial.printf("Setup done: servo on the %s, wire %+d, nothing %ld, full %ld, cell level %.2f\n",
                  side, wireSign, noneReading, fullReading, cellLevel);
  } else if (listeningInUse) {
    Serial.printf("Setup done: servo on the %s, wire %+d, nothing %ld, full %ld, the cell listens %.2f\n",
                  side, wireSign, noneReading, fullReading, cellListens);
  } else {
    Serial.printf("Setup done: servo on the %s, wire %+d, nothing %ld, full %ld\n", side, wireSign,
                  noneReading, fullReading);
  }
  face.tuneIn(Face::HAPPY);
  lastActivityMs = millis();
}

// What wire w's sensor feels now, 0..1, between its nothing and full points (the
// same sum as the sketch's howMuchFelt())
float feltNow(int w) {
  float span = (float)(fullOf(w) - noneOf(w));
  if (span > -1 && span < 1) {
    return 0;
  }
  return constrain((readingNow[w] - noneOf(w)) / span, 0.0f, 1.0f);
}

// Set up wire w, or the next one with a sensor; after the last, done
void startWire(int w) {
  while (w < wireCount && kindOf(w) == NOTHING_FOUND) {
    w++;
  }
  if (w >= wireCount) {
    goTo(DONE);
    return;
  }
  wireNow = w;
  if (fixedSigns) {
    goTo(NOTHING);                     // the sketch fixes the sign: straight to calibrating
  } else {
    goTo(SIGN);
  }
}

void handleSetupPress(int press) {
  long reading = readingNow[wireNow];
  if (screen == MOUNT) {
    if (press == SHORT_PRESS) {
      wheelDirection = -wheelDirection;  // the other side: the wheel turns the other way
    } else if (press == LONG_PRESS) {
      if (kindInUse == NOTHING_FOUND && secondKind == NOTHING_FOUND) {
        goTo(NO_SENSOR);
      } else {
        startWire(0);
      }
    }
  } else if (screen == SIGN) {
    int& sign = signOf(wireNow);
    if (press == SHORT_PRESS) {
      // + -> - -> x -> +
      if (sign > 0) {
        sign = -1;
      } else if (sign < 0) {
        sign = 0;
      } else {
        sign = 1;
      }
    } else if (press == LONG_PRESS) {
      if (sign == 0) {
        startWire(wireNow + 1);          // not connected: nothing to calibrate
      } else {
        goTo(NOTHING);
      }
    }
  } else if (screen == NOTHING) {
    if (press == LONG_PRESS) {
      noneOf(wireNow) = reading;
      goTo(FULL);
    }
  } else if (screen == FULL) {
    if (press == LONG_PRESS) {
      fullOf(wireNow) = reading;
      if (cellInUse && wireNow == 0) {
        goTo(CELL);                      // the nerve cell's level next
      } else if (listeningInUse && wireNow == 0) {
        goTo(LISTEN);                    // how much the cell listens to itself next
      } else {
        startWire(wireNow + 1);
      }
    }
  } else if (screen == CELL) {
    if (press == LONG_PRESS) {
      cellLevel = feltNow(wireNow);      // the cell answers to what the sensor feels now
      startWire(wireNow + 1);            // one press: set and kept (owner, 2026-12-23)
    }
  } else if (screen == LISTEN) {
    if (press == SHORT_PRESS) {
      // not at all -> a little -> a lot -> not at all
      if (cellListens < LISTEN_A_LITTLE) {
        cellListens = LISTEN_A_LITTLE;
      } else if (cellListens < LISTEN_A_LOT) {
        cellListens = LISTEN_A_LOT;
      } else {
        cellListens = 0;
      }
    } else if (press == LONG_PRESS) {
      startWire(wireNow + 1);
    }
  }
}

// The listening screen's ring: the edge of the cell, round which its signal goes
const int8_t RING[8][2] = {{1, 1}, {2, 1}, {3, 1}, {3, 2}, {3, 3}, {2, 3}, {1, 3}, {1, 2}};

const Canvas::Color& colorForSign(int sign) {
  if (sign > 0) {
    return Palette::GREEN;
  }
  if (sign < 0) {
    return Palette::RED;
  }
  return Palette::GREY;
}

// 0..1 for the setup's meter: scaled so a dark room, a room and a lamp all show;
// for distance, a hand close fills it
float meterLevel(int kind, long reading) {
  float level = 0;
  if (kind == DLIGHT_UNIT) {
    level = log10f(1 + (float)reading) / log10f(1 + 54612.0f);
  } else if (kind == COLOR_UNIT) {
    level = sqrtf(constrain((float)reading / 65535.0f, 0.0f, 1.0f));
  } else if (kind == LIGHT_UNIT) {
    level = (float)reading / 4095.0f;
  } else if (kind == DISTANCE_UNIT) {
    level = 1.0f - (float)reading / 1200.0f;   // nearer = fuller, as in Val_Vehicle
  } else if (kind == COLOR_BLUE) {
    level = (float)reading / 600.0f;           // thousandths blue: blue tape is about half
  }
  return constrain(level, 0.0f, 1.0f);
}

// The top row: a dot for each wire. Set up already (or all of them, when done): its
// sign's colour; being set up: blinking white; still to come: dim.
void drawDots(float t) {
  for (int j = 0; j < wireCount; j++) {
    int col = Icons::DOT_COLS[wireCount][j];
    if (screen == DONE || j < wireNow) {
      canvas.put(0, col, colorForSign(signOf(j)), 0.7f);
    } else if (j == wireNow) {
      float blink = 0.15f;
      if (sinf(t * PI * 3) > -0.3f) {
        blink = 0.9f;
      }
      canvas.put(0, col, Palette::WHITE, blink);
    } else {
      canvas.put(0, col, Palette::WHITE, 0.15f);
    }
  }
}

void drawSetup() {
  canvas.clear();
  float t = (millis() - screenMs) / 1000.0f;
  float pulse = 0.6f + 0.3f * sinf(t * PI * 2);
  int kind = kindOf(wireNow);

  if (screen == ENTER) {
    uint32_t frame = (millis() - screenMs) / Static::FRAME_MS;
    for (int k = 0; k < 25; k++) {
      canvas.put(k / 5, k % 5, Palette::STATIC, Static::level(frame, k));
    }
  } else if (screen == MOUNT) {
    for (int k = 0; k < 9; k++) {
      float wave = 0.5f + 0.5f * sinf((Icons::ARROW[k][0] + t * 4) * 1.6f);
      canvas.put(Icons::ARROW[k][0], Icons::ARROW[k][1], Palette::BLUE, 0.35f + 0.55f * wave);
    }
    if (servoOnLeft()) {
      canvas.put(4, 0, Palette::AMBER, 0.9f);
    } else {
      canvas.put(4, 4, Palette::AMBER, 0.9f);
    }
  } else if (screen == NO_SENSOR) {
    canvas.putRows(Icons::NO_SENSOR, '#', Palette::GREY, pulse);
  } else if (screen == DONE) {
    drawDots(t);
    canvas.putRows(Icons::CHECK, '#', Palette::GREEN, 0.9f);
  } else {
    drawDots(t);                       // the wire's dot blinks while it is being set up
    if (screen == LISTEN) {
      // the cell listening to itself: its signal goes round its edge, anticlockwise (as
      // Val_Vehicle's self screen); not at all: nothing goes round; a little: dim; a
      // lot: bright. The middle is the cell.
      float shade = 0;
      if (cellListens >= LISTEN_A_LOT) {
        shade = 1.0f;
      } else if (cellListens >= LISTEN_A_LITTLE) {
        shade = 0.45f;
      }
      int head = (int)(t * 8) % 8;     // where the signal is on its way round
      for (int k = 0; k < 8; k++) {
        float b = 0.07f;
        int behind = (head - k + 8) % 8;
        if (shade > 0 && behind < 3) {
          b = shade * (1.0f - behind / 3.5f);
        }
        canvas.put(RING[k][0], RING[k][1], Palette::CYAN, b);
      }
      canvas.put(2, 2, Palette::CYAN, 0.25f);
      canvas.push(leds);
      return;
    }
    if (screen == CELL) {
      // the nerve cell, a cyan block, asleep (slowly pulsing) while its level is set.
      // The right-hand column is what the sensor feels, in the wire's colour, its top
      // light cyan: where the cell's level will be.
      float felt = feltNow(wireNow);
      float cell = 0.1f + 0.2f * (0.5f + 0.5f * sinf(t * PI));
      for (int row = 1; row <= 3; row++) {
        for (int col = 0; col <= 2; col++) {
          canvas.put(row, col, Palette::CYAN, cell);
        }
      }
      for (int k = 0; k < 4; k++) {
        float fill = constrain(felt * 4 - k, 0.0f, 1.0f);
        canvas.put(4 - k, 4, colorForSign(signOf(wireNow)), 0.12f + 0.78f * fill);
      }
      int mark = constrain((int)ceilf(felt * 4) - 1, 0, 3);
      canvas.put(4 - mark, 4, Palette::CYAN, 0.95f);
      canvas.push(leds);
      return;
    }
    if (screen == SIGN) {
      if (signOf(wireNow) > 0) {
        canvas.putRows(Icons::PLUS, '#', Palette::GREEN, pulse);
      } else if (signOf(wireNow) < 0) {
        canvas.putRows(Icons::MINUS, '#', Palette::RED, pulse);
      } else {
        canvas.putRows(Icons::CROSS, '#', Palette::GREY, pulse);
      }
    } else if (kind == COLOR_BLUE) {
      // damp ground: a grey block (dry floor), then a cyan one (on the tape)
      if (screen == NOTHING) {
        canvas.putRows(Icons::BLOCK, '#', Palette::GREY, pulse);
      } else {
        canvas.putRows(Icons::BLOCK, '#', Palette::CYAN, pulse);
      }
    } else if (kind == DISTANCE_UNIT) {
      if (screen == NOTHING) {
        canvas.putRows(Icons::FAR, '#', Palette::TEAL, pulse * 0.7f);
      } else {
        canvas.putRows(Icons::NEAR, '#', Palette::TEAL, pulse);
      }
    } else if (screen == NOTHING) {
      canvas.putRows(Icons::MOON, '#', Palette::MOON, pulse);
    } else {
      canvas.putRows(Icons::SUN, '#', Palette::SUN, pulse);
    }
    // the right-hand column: a live meter of the sensor
    float level = meterLevel(kind, readingNow[wireNow]);
    for (int k = 0; k < 4; k++) {
      float fill = constrain(level * 4 - k, 0.0f, 1.0f);
      canvas.put(4 - k, 4, Palette::WHITE, 0.15f + 0.75f * fill);
    }
  }
  canvas.push(leds);
}

// Runs the setup screens for one pass of loop(). Returns false once they are over.
bool runSetup(int press) {
  handleSetupPress(press);
  uint32_t now = millis();
  if (screen == ENTER && now - screenMs >= ENTER_MS) {
    if (!twoWheels) {
      goTo(MOUNT);
    } else if (kindInUse == NOTHING_FOUND && secondKind == NOTHING_FOUND && thirdKind == NOTHING_FOUND) {
      goTo(NO_SENSOR);                 // two wheels: no side to choose, straight to the wires
    } else {
      startWire(0);
    }
  } else if (screen == NO_SENSOR && now - screenMs >= NO_SENSOR_MS) {
    goTo(DONE);
  } else if (screen == DONE && now - screenMs >= DONE_MS) {
    screen = OFF;
    finishSetup();
    return false;
  }
  if (timer.due()) {
    drawSetup();                       // (drawing ends with the picture shown on the matrix)
  }
  return true;
}

// ---------------------------------------------------------------------
//  The face
// ---------------------------------------------------------------------
void noteActivity(const char* source) {
  lastActivityMs = millis();
  if (face.isTalking() || screen != OFF) {
    return;
  }
  Face::Expression e = face.expression();
  if (e == Face::UNSURE || e == Face::ASLEEP) {
    if (esp_random() & 1) {
      face.happy();
    } else {
      face.neutral();
    }
    Serial.printf("Activity (%s) -> woke up\n", source);
  }
}

// Did what Val feels change noticeably? Slow drift (daylight fading) does not count.
void noticeChange(float felt) {
  if (!haveReference) {
    reference = felt;
    haveReference = true;
    return;
  }
  float base = max(reference, 0.0015f);
  if (fabsf(felt - reference) / base > CHANGE_FRACTION) {
    reference = felt;
    noteActivity(sensorName(kindInUse));
  } else {
    reference += DRIFT_RATE * (felt - reference);
  }
}

void updateIdle() {
  if (face.isTalking() || showingSpikes || inMoment) {
    lastActivityMs = millis();
    return;
  }
  unsigned long idle = millis() - lastActivityMs;
  Face::Expression e = face.expression();
  if (idle >= ASLEEP_AFTER_MS) {
    if (e != Face::ASLEEP) {
      face.asleep();
    }
  } else if (idle >= UNSURE_AFTER_MS) {
    if (e != Face::UNSURE && e != Face::ASLEEP) {
      face.unsure();
    }
  }
}

// The wires' signs, together: +1 only + wires, -1 only - wires, 0 both or none
// (a wire whose sensor wasn't found doesn't count)
int wiring() {
  bool plus = false;
  bool minus = false;
  for (int w = 0; w < wireCount; w++) {
    if (kindOf(w) == NOTHING_FOUND && w > 0) {
      continue;
    }
    if (signOf(w) > 0) {
      plus = true;
    }
    if (signOf(w) < 0) {
      minus = true;
    }
  }
  if (plus && !minus) {
    return 1;
  }
  if (minus && !plus) {
    return -1;
  }
  return 0;
}

// The face that ends a run: + wires stopped (it got away) -> Scared;
// - wires stopped (it slowed right down by what it feels) -> Love; both -> Neutral
Face::Expression restingFace() {
  if (wiring() > 0) {
    return Face::SCARED;
  }
  if (wiring() < 0) {
    return Face::LOVE;
  }
  return Face::NEUTRAL;
}

// + wire: feeling it strongly at full speed for a second -> Angry (charging at it)
// - wire: felt it, then it faded while the wheel sped up -> Curious (moving on)
Face::Expression emotionDuringRun(float felt, float speed, unsigned long now) {
  if (wiring() > 0) {
    if (felt < 0.5f) {
      canCharge = true;
    }
    if (felt >= CHARGE_FEELING && speed >= CHARGE_SPEED) {
      if (chargingSinceMs == 0) {
        chargingSinceMs = now;
      }
      if (canCharge && now - chargingSinceMs >= CHARGE_MS) {
        canCharge = false;
        return Face::ANGRY;
      }
    } else {
      chargingSinceMs = 0;
    }
  }
  if (wiring() < 0) {
    if (felt > peakFeeling) {
      peakFeeling = felt;
      speedAtPeak = speed;
    }
    bool fadedAway = felt <= peakFeeling - FADE_BY;
    bool spedUp = speed >= speedAtPeak + SPEED_UP_BY;
    if (peakFeeling >= NOTICE_FEELING && fadedAway && spedUp) {
      peakFeeling = felt;
      speedAtPeak = speed;
      return Face::CURIOUS;
    }
  }
  return Face::NEUTRAL;
}

// What Val feels and does, once per loop (one sense or two)
void showFeelings(const float felts[], float speed) {
  float felt = felts[0];               // the strongest feeling, for the face
  for (int w = 1; w < wireCount; w++) {
    if (felts[w] > felt) {
      felt = felts[w];
    }
  }
  noticeChange(felt);
  bool moving = speed > MOVING_SPEED;
  unsigned long now = millis();

  if (inMoment && now >= momentEndsMs) {
    inMoment = false;
    if (moving) {
      showingSpikes = true;
      spikes.start();
      Serial.println("Matrix: spikes");
    } else {
      face.tuneIn(restingFace());
      Serial.println("Matrix: face");
    }
  }
  if (moving) {
    lastMovingMs = now;
    if (!showingSpikes && !inMoment) {
      showingSpikes = true;            // a new run
      spikes.start();
      peakFeeling = felt;
      speedAtPeak = speed;
      chargingSinceMs = 0;
      canCharge = true;
      Serial.println("Matrix: spikes");
    }
  }
  if (showingSpikes) {
    Face::Expression e = emotionDuringRun(felt, speed, now);
    if (e != Face::NEUTRAL) {
      showingSpikes = false;
      inMoment = true;
      momentEndsMs = now + MOMENT_MS;
      face.tuneIn(e);
      Serial.printf("Matrix: face (%s, during the run)\n", Face::name(e));
    } else if (now - lastMovingMs >= REST_AFTER_MS) {
      showingSpikes = false;           // the run is over
      face.tuneIn(restingFace());
      Serial.println("Matrix: face");
    }
  }
  if (showingSpikes || inMoment) {
    lastActivityMs = now;
  }
  if (showingSpikes) {
    spikes.setLanes(wireCount);
    for (int w = 0; w < wireCount; w++) {
      spikes.setLane(w, felts[w], (float)signOf(w));
    }
    if (twoWheels) {
      spikes.setWheels(leftNow, rightNow);
    } else {
      spikes.setWheel(speed);
    }
    spikes.update();
  } else {
    face.update();
  }
  updateIdle();
}

// Saying hello, then the setup screens
bool busy(int press) {
  // Saying hello
  if (!greetingDone) {
    if (face.isTalking()) {
      face.update();
      return true;
    }
    greetingDone = true;
    if (!setUpBefore) {
      startSetup();                    // the first time: set up
    }
  }
  if (screen == OFF && press == HOLD) {
    startSetup();
  }
  if (screen != OFF) {
    return runSetup(press);
  }
  return false;
}

}  // namespace

// The second sense's setup, when a sketch has only one (a sketch that makes its own
// replaces these: "weak" means "use this only if nothing else has the name")
__attribute__((weak)) int  wireSign2 = 0;
__attribute__((weak)) long noneReading2 = 0;
__attribute__((weak)) long fullReading2 = 1000;
__attribute__((weak)) int  wheelDirection = -1;   // a sketch with two wheels (each fixed on its side)
__attribute__((weak)) int  wireSign3 = 0;
__attribute__((weak)) long noneReading3 = 0;
__attribute__((weak)) long fullReading3 = 1000;
__attribute__((weak)) float cellLevel = 0.5f;   // a sketch without a nerve cell
__attribute__((weak)) float cellListens = 0;    // a sketch whose cell doesn't listen to itself

// ---------------------------------------------------------------------
//  What the sketch calls
// ---------------------------------------------------------------------
void startVal() {
  Serial.begin(115200);
  delay(200);
  button.begin();
  FastLED.addLeds<WS2812, MATRIX_PIN, GRB>(leds, 25);
  FastLED.setBrightness(LED_BRIGHTNESS);
  FastLED.clear(true);
  loadSetup();
  face.sayHello();
  lastActivityMs = millis();
}

int findSensor(char port) {
  int pin1 = 23;
  int pin2 = 33;
  if (port == PORT_A) {
    pin1 = 26;
    pin2 = 32;
  } else if (port == PORT_C) {
    pin1 = 19;
    pin2 = 22;
  }
  const int orders[2][2] = {{pin1, pin2}, {pin2, pin1}};
  for (int n = 0; n < 2; n++) {
    I2CBus::use(orders[n][0], orders[n][1]);
    int kind = NOTHING_FOUND;
    if (I2CBus::answers(0x23) || I2CBus::answers(0x5C)) {
      kind = DLIGHT_UNIT;
    } else if (I2CBus::answers(I2CBus::SHARED_ADDRESS)) {
      if (I2CBus::isDistanceChip()) {
        kind = DISTANCE_UNIT;
      } else if (I2CBus::isColorChip()) {
        kind = COLOR_UNIT;
      }
    }
    if (kind != NOTHING_FOUND) {
      foundSda[port - 'A'] = orders[n][0];   // remembered for talkToPort()
      foundScl[port - 'A'] = orders[n][1];
      return kind;
    }
  }
  I2CBus::release();                   // nothing here: let go of the pins
  return NOTHING_FOUND;
}

void useSensor(int kind, char port) {
  kindInUse = kind;
  portInUse = port;
  if (kind != NOTHING_FOUND) {
    Serial.printf("%s in Port %c\n", sensorName(kind), port);
  } else {
    Serial.println("No sensor found. Is it plugged in? (A Light Unit can't say what it is: see LIGHT_UNIT_IN_PORT_A.)");
  }
  if (kind != NOTHING_FOUND && kind == savedKind) {
    setUpBefore = true;                // the same kind of sensor as last time: keep its setup
  }
}

// The sketch has a nerve cell on its wire: setup ends with the cell's screen
void useCell() {
  cellInUse = true;
}

// The sketch's cell listens to itself: setup ends with the listening screen
void useListeningCell() {
  listeningInUse = true;
}

void useSecondSensor(int kind, char port) {
  wireCount = 2;
  secondKind = kind;
  secondPort = port;
  if (kind != NOTHING_FOUND) {
    Serial.printf("Second sense: %s in Port %c\n", sensorName(kind), port);
  } else {
    Serial.println("No second sensor found. Is it plugged in?");
  }
  if (kind != savedKind2) {
    setUpBefore = false;               // a different second sensor from last time: set up again
  }
}

void useThirdSensor(int kind, char port) {
  wireCount = 3;
  thirdKind = kind;
  thirdPort = port;
  if (kind != NOTHING_FOUND) {
    Serial.printf("Third sense: %s in Port %c\n", sensorName(kind), port);
  } else {
    Serial.println("No third sensor found. Is it plugged in?");
  }
  if (kind != savedKind3) {
    setUpBefore = false;               // a different third sensor from last time: set up again
  }
}

// The sketch fixes the signs: setup only calibrates
void useFixedSigns() {
  fixedSigns = true;
}

// Two wheels, each on its own side: no screen for which side the servo is on
void useTwoWheels() {
  twoWheels = true;
}

void talkToPort(char port) {
  int i = port - 'A';
  if (i < 0 || i > 2 || foundSda[i] < 0) {
    return;                            // nothing found there
  }
  I2CBus::use(foundSda[i], foundScl[i]);
}

int readButton() {
  Button::Event e = button.update(greetingDone && screen == OFF);
  int press = NO_PRESS;
  if (e == Button::SHORT_PRESS) {
    press = SHORT_PRESS;
  } else if (e == Button::LONG_PRESS) {
    press = LONG_PRESS;
  } else if (e == Button::HOLD) {
    press = HOLD;
  }
  if (press != NO_PRESS && screen == OFF) {
    noteActivity("button");
  }
  return press;
}

bool valIsBusy(int press, long reading) {
  readingNow[0] = reading;
  return busy(press);
}

bool valIsBusyWithTwo(int press, long reading, long reading2) {
  readingNow[0] = reading;
  readingNow[1] = reading2;
  return busy(press);
}

bool valIsBusyWithThree(int press, long reading, long reading2, long reading3) {
  readingNow[0] = reading;
  readingNow[1] = reading2;
  readingNow[2] = reading3;
  return busy(press);
}

float setupWheelSpeed() {
  if (screen == MOUNT) {
    return MOUNT_SPEED;                // turn slowly "forward" so you can check it
  }
  return 0;
}

void showVal(float felt, float speed) {
  float felts[3] = {felt, 0, 0};
  showFeelings(felts, speed);
}

void showValWithTwo(float felt, float felt2, float speed) {
  float felts[3] = {felt, felt2, 0};
  showFeelings(felts, speed);
}

void showValWithThree(float felt, float felt2, float felt3, float leftSpeed, float rightSpeed) {
  float felts[3] = {felt, felt2, felt3};
  leftNow = leftSpeed;
  rightNow = rightSpeed;
  float speed = max(fabsf(leftSpeed), fabsf(rightSpeed));   // moving: either wheel turning
  showFeelings(felts, speed);
}

void showFaceOnly(bool driving) {
  Face::Expression want = Face::UNSURE;
  if (driving) {
    want = Face::NEUTRAL;
  }
  if (face.expression() != want && !face.isTalking()) {
    face.tuneIn(want);
  }
  face.update();
}

void showHappyFace() {
  if (face.expression() != Face::HAPPY && !face.isTalking()) {
    face.tuneIn(Face::HAPPY);
  }
  face.update();
}

void showName(int name) {
  // The figures 0 to 9 and the letters A to F, five rows of three
  static const char* const FIGURES[16] = {
    "####.##.##.####", ".#.##..#..#.###", "###..#####..###", "###..####..####",
    "#.##.####..#..#", "####..###..####", "####..####.####", "###..#..#..#..#",
    "####.#####.####", "####.####..####", ".#.#.#####.##.#", "##.#.###.#.###.",
    "####..#..#..###", "##.#.##.##.###.", "####..##.#..###", "####..##.#..#.."
  };
  static FrameTimer timer;
  if (!timer.due()) {
    return;
  }
  // The first figure on the left, then the second on the right, then a short dark gap
  uint32_t t = millis() % 2000;
  canvas.clear();
  if (t < 1600) {
    int figure = (name >> 4) & 15;
    int left = 0;
    if (t >= 800) {
      figure = name & 15;
      left = 2;
    }
    for (int k = 0; k < 15; k++) {
      if (FIGURES[figure][k] == '#') {
        canvas.put(k / 3, left + k % 3, Palette::BLUE, 0.7f);
      }
    }
  }
  canvas.push(leds);
}

const char* sensorName(int kind) {
  if (kind == DLIGHT_UNIT) {
    return "DLight";
  }
  if (kind == COLOR_UNIT) {
    return "Color Unit";
  }
  if (kind == DISTANCE_UNIT) {
    return "ToF (distance)";
  }
  if (kind == LIGHT_UNIT) {
    return "Light Unit";
  }
  if (kind == COLOR_BLUE) {
    return "Color Unit (how blue)";
  }
  return "nothing";
}
