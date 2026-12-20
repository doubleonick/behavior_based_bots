/*
  Waypoint 3: Vehicle 3b, the hummingbird (one half of Val)
  =========================================================

  WHAT VAL DOES
    A hummingbird flies to a flower, lingers to drink, then moves on to the next.
    Each half has a light sensor and a - wire, CROSSED to the wheel on the other
    side: the more light, the slower the far wheel. Val heads towards a lamp, slows
    as it nears it, then turns away and wanders off to find another. Lamps are its
    flowers.

  WHAT IS NEW AT THIS WAYPOINT
    The wire's sign, as for the roundworm (3a): this sketch is 3a's, word for word,
    apart from this header and the name it sends to the computer. The body changes: light sensors instead of distance,
    and crossed, as for the hatchling (2b): take the two sensors off and swap them
    between the halves, so each half's sensor looks out from the other side of Val.
    Then set both halves up again.

  HOW THE CODE IS ARRANGED
    Every time round, each half of Val does what an animal does:
      SENSE    feel, through the sensor
      PROCESS  decide how fast to turn its wheel
      ACT      turn the wheel, and show its face
    The code is in three tabs. Each tab is a file; the Arduino IDE joins them into
    one program.
      W3_Vehicle3b  this tab: the settings, and what each half of Val decides
      Senses        reading the sensor (the same in every waypoint sketch)
      Wheel         turning the wheel, and the jelly's pushes (the same in every
                    waypoint sketch)

  HARDWARE (for each of the two halves)
    M5Stack Atom Matrix on an Atom Motion
    one continuous servo in S1: on the left half, the servo is on Val's left;
      on the right half, on Val's right
    one light sensor: a DLight Unit (the guide puts it in Port B), a Color Unit
      (any port), or a Light Unit (Port A only: see LIGHT_UNIT_IN_PORT_A).
      Crossed: each half's sensor looks out from the OTHER half's side.
    Upload this sketch to both Atoms.

  SETTING VAL UP (no computer needed; do it on each Atom)
    The first time, after Val says hello, the setup screens start by themselves.
    Hold the screen for 2 seconds to start them again.
      arrow   which side the servo is on    short press: the other side   long press: yes
              (the amber dot shows the side)
      + - x   the wire's sign: - for the hummingbird
      moon    (light) or small square (distance): feeling nothing. Cover a light
              sensor, or clear the space in front of a distance sensor. Long press.
      sun     (light) or big square (distance): feeling it fully. Shine a light on a
              light sensor, or hold something close to a distance sensor. Long press.

  WHAT IS KEPT OUT OF SIGHT
    Val's face, the setup screens, the button, and finding which sensor is plugged in
    are in ValBox, in this sketch's src/ValBox folder. The ToF sensor's library is in
    src/VL53L0X. The Arduino IDE builds both but doesn't show them as tabs. You don't
    need them to follow what Val decides.

  Needs: FastLED, and the M5Stack board package (M5Atom). Nothing else to install.

  A NOTE FOR READERS NEW TO CODE
    Two slashes start a comment: a note for people, which the computer skips.
    A slash and a star start a longer comment, like this whole block; a star and
    a slash end it.
*/

// #include brings in code from another file: here, ValBox
#include "src/ValBox/ValBox.h"

// =====================================================================
//  CHANGE THESE AND SEE
// =====================================================================
// "const" means the value never changes while Val runs. To try a different value,
// change it here and upload again.
// "bool" is true or false.

// true: the jelly's pushes. false: a steady speed, which the wire sets.
// NEW AT WAYPOINT 2: false (the jelly's was true).
// Try true on both Atoms: the two halves push out of step. How will Val move?
// Predict, then try.
const bool PULSE_DRIVE = false;

// A Light Unit can't tell Val what it is. If one is plugged into Port A, set this
// to true so Val uses it.
const bool LIGHT_UNIT_IN_PORT_A = false;

// How often to send what Val feels to the computer, in milliseconds (1000 ms = 1 s).
// "unsigned long" is a whole number that can't go below 0, big enough for times.
const unsigned long PRINT_EVERY_MS = 500;

// =====================================================================
//  WHAT THE SETUP SCREENS CHOSE
// =====================================================================
// These are variables: named boxes that hold a value, which can change. Val's setup
// screens change them (and ValBox remembers them). The numbers here are only where
// they start. "int" and "long" are whole numbers; a long can hold bigger ones.

// The wire's sign: +1 feel more, go faster. -1 feel more, go slower. 0 no wire.
// The setup's + - x screen starts on this one.
// NEW AT WAYPOINT 3: -1 (it was +1). In the code, this is the only change from
// waypoint 2.
int wireSign = -1;

// The sensor's reading that counts as feeling nothing (the moon screen for light,
// the small square for distance).
long noneReading = 0;

// The sensor's reading that counts as feeling it fully (the sun screen for light,
// the big square for distance).
long fullReading = 1000;

// Which way is forward: +1 or -1. It depends on which side the servo is on
// (the arrow screen): -1 with the servo on Val's left, +1 on Val's right (v31 frame).
int wheelDirection = -1;

// When Val last sent a line to the computer, in milliseconds
unsigned long lastPrintMs = 0;

// =====================================================================
//  setup() runs once, when Val is switched on
// =====================================================================
// A function is a named set of steps. You call it by its name, like startVal().
// "void" means the function hands nothing back.
void setup() {
  startVal();                // ValBox: the matrix, the button, the computer link; Val says hello
  findTheSensor();           // Senses tab: which sensor is plugged in?
  startWheel();              // Wheel tab: get ready to talk to the servo
  Serial.println("Waypoint 3: Vehicle 3b, the hummingbird (one half of Val)");
}

// =====================================================================
//  loop() runs again and again, many times a second, while Val is on
// =====================================================================
void loop() {
  // ---- SENSE: how much does Val feel? ----
  // "float" is a number with a decimal point, like 0.5.
  long reading = readSensor();          // the sensor's own number (Senses tab)
  float felt = howMuchFelt(reading);    // 0 = nothing, 1 = fully, as set on the setup screens
  int press = readButton();             // was the button pressed? (ValBox)

  // Val's own business comes first: saying hello, and the setup screens.
  // "if" runs the steps in { } only when the test is true.
  // "return" ends loop() here for this time round, so the rest waits until they're done.
  if (valIsBusy(press, reading)) {
    turnWheel(setupWheelSpeed());       // the arrow screen turns the wheel slowly
    return;
  }

  // ---- PROCESS: the wire, from what Val feels to how fast its wheel turns ----
  // speed: 0 = stay still, 1 = as fast as the wheel can.
  // Only one of these two tests can be true; with a 0 wire neither is, and speed stays 0.
  float speed = 0;
  if (wireSign > 0) {
    speed = felt;               // + wire: feel more, go faster
  }
  if (wireSign < 0) {
    speed = 1 - felt;           // - wire: feel more, go slower (full speed when it feels nothing)
  }

  // ---- ACT: turn the wheel, then show Val's face ----
  float push = speed;           // a steady speed: the wheel gets the speed as it is
  if (PULSE_DRIVE) {
    push = jellyPush(speed);    // the jelly's pushes: speed sets how often Val pushes (Wheel tab)
  }
  turnWheel(push);              // Wheel tab
  showVal(felt, speed);         // ValBox: Val's face, or its spikes while it moves
  printWhatValFeels(reading, felt, speed, push);
}

// Send what Val feels and does to the computer, twice a second. To see it, open the
// Arduino IDE's Serial Monitor at 115200 baud.
// The values in ( ) are what this function is handed when it is called.
void printWhatValFeels(long reading, float felt, float speed, float push) {
  // millis() is how many milliseconds since Val was switched on.
  // Not time yet? "return" ends the function here, and nothing is sent.
  if (millis() - lastPrintMs < PRINT_EVERY_MS) {
    return;
  }
  lastPrintMs = millis();
  Serial.printf("Reading: %ld  Felt: %.2f  Speed: %.2f  Push: %.2f\n",
                reading, felt, speed, push);
}
