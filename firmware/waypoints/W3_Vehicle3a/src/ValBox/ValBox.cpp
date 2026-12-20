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
bool setUpBefore = false;              // the setup was done (this time on, or remembered)

// ---- The setup screens ----
// NOTHING: the moon (light) or small square (distance); FULL: the sun or big square
enum Screen { OFF, ENTER, MOUNT, NO_SENSOR, SIGN, NOTHING, FULL, DONE };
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
  saved.end();
}

int savedKind = NOTHING_FOUND;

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
  Serial.printf("Setup done: servo on the %s, wire %+d, nothing %ld, full %ld\n", side, wireSign,
                noneReading, fullReading);
  face.tuneIn(Face::HAPPY);
  lastActivityMs = millis();
}

void handleSetupPress(int press, long reading) {
  if (screen == MOUNT) {
    if (press == SHORT_PRESS) {
      wheelDirection = -wheelDirection;  // the other side: the wheel turns the other way
    } else if (press == LONG_PRESS) {
      if (kindInUse == NOTHING_FOUND) {
        goTo(NO_SENSOR);
      } else {
        goTo(SIGN);
      }
    }
  } else if (screen == SIGN) {
    if (press == SHORT_PRESS) {
      // + -> - -> x -> +
      if (wireSign > 0) {
        wireSign = -1;
      } else if (wireSign < 0) {
        wireSign = 0;
      } else {
        wireSign = 1;
      }
    } else if (press == LONG_PRESS) {
      if (wireSign == 0) {
        goTo(DONE);                      // not connected: nothing to calibrate
      } else {
        goTo(NOTHING);
      }
    }
  } else if (screen == NOTHING) {
    if (press == LONG_PRESS) {
      noneReading = reading;
      goTo(FULL);
    }
  } else if (screen == FULL) {
    if (press == LONG_PRESS) {
      fullReading = reading;
      goTo(DONE);
    }
  }
}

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
float meterLevel(long reading) {
  float level = 0;
  if (kindInUse == DLIGHT_UNIT) {
    level = log10f(1 + (float)reading) / log10f(1 + 54612.0f);
  } else if (kindInUse == COLOR_UNIT) {
    level = sqrtf(constrain((float)reading / 65535.0f, 0.0f, 1.0f));
  } else if (kindInUse == LIGHT_UNIT) {
    level = (float)reading / 4095.0f;
  } else if (kindInUse == DISTANCE_UNIT) {
    level = 1.0f - (float)reading / 1200.0f;   // nearer = fuller, as in Val_Vehicle
  }
  return constrain(level, 0.0f, 1.0f);
}

void drawSetup(long reading) {
  canvas.clear();
  float t = (millis() - screenMs) / 1000.0f;
  float pulse = 0.6f + 0.3f * sinf(t * PI * 2);
  int dotCol = Icons::DOT_COLS[1][0];  // one wire: its dot in the middle of the top row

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
    canvas.put(0, dotCol, colorForSign(wireSign), 0.7f);
    canvas.putRows(Icons::CHECK, '#', Palette::GREEN, 0.9f);
  } else {
    // the wire's dot blinks while it is being set up
    float blink = 0.15f;
    if (sinf(t * PI * 3) > -0.3f) {
      blink = 0.9f;
    }
    canvas.put(0, dotCol, Palette::WHITE, blink);
    if (screen == SIGN) {
      if (wireSign > 0) {
        canvas.putRows(Icons::PLUS, '#', Palette::GREEN, pulse);
      } else if (wireSign < 0) {
        canvas.putRows(Icons::MINUS, '#', Palette::RED, pulse);
      } else {
        canvas.putRows(Icons::CROSS, '#', Palette::GREY, pulse);
      }
    } else if (kindInUse == DISTANCE_UNIT) {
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
    float level = meterLevel(reading);
    for (int k = 0; k < 4; k++) {
      float fill = constrain(level * 4 - k, 0.0f, 1.0f);
      canvas.put(4 - k, 4, Palette::WHITE, 0.15f + 0.75f * fill);
    }
  }
  canvas.push(leds);
}

// Runs the setup screens for one pass of loop(). Returns false once they are over.
bool runSetup(int press, long reading) {
  handleSetupPress(press, reading);
  uint32_t now = millis();
  if (screen == ENTER && now - screenMs >= ENTER_MS) {
    goTo(MOUNT);
  } else if (screen == NO_SENSOR && now - screenMs >= NO_SENSOR_MS) {
    goTo(DONE);
  } else if (screen == DONE && now - screenMs >= DONE_MS) {
    screen = OFF;
    finishSetup();
    return false;
  }
  if (timer.due()) {
    drawSetup(reading);                // (drawing ends with the picture shown on the matrix)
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

// The face that ends a run: a + wire stopped (it got away) -> Scared;
// a - wire stopped (it slowed right down by what it feels) -> Love
Face::Expression restingFace() {
  if (wireSign > 0) {
    return Face::SCARED;
  }
  if (wireSign < 0) {
    return Face::LOVE;
  }
  return Face::NEUTRAL;
}

// + wire: feeling it strongly at full speed for a second -> Angry (charging at it)
// - wire: felt it, then it faded while the wheel sped up -> Curious (moving on)
Face::Expression emotionDuringRun(float felt, float speed, unsigned long now) {
  if (wireSign > 0) {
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
  if (wireSign < 0) {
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

}  // namespace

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
    if (I2CBus::answers(0x23) || I2CBus::answers(0x5C)) {
      return DLIGHT_UNIT;
    }
    if (I2CBus::answers(I2CBus::SHARED_ADDRESS)) {
      if (I2CBus::isDistanceChip()) {
        return DISTANCE_UNIT;
      }
      if (I2CBus::isColorChip()) {
        return COLOR_UNIT;
      }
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
    return runSetup(press, reading);
  }
  return false;
}

float setupWheelSpeed() {
  if (screen == MOUNT) {
    return MOUNT_SPEED;                // turn slowly "forward" so you can check it
  }
  return 0;
}

void showVal(float felt, float speed) {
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
    spikes.setLanes(1);
    spikes.setLane(0, felt, (float)wireSign);
    spikes.setWheel(speed);
    spikes.update();
  } else {
    face.update();
  }
  updateIdle();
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
  return "nothing";
}
