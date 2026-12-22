/*
  Waypoint 5: Vehicle 4b, the tick (one half of Val)
  ==================================================

  WHAT VAL DOES
    A tick waits on a grass stem, sometimes for months. It smells for one thing, the
    sweat of an animal. While the smell is weak it does nothing at all; when it is
    strong enough, it lets go, all at once.
    Each half has a light sensor and a + wire, CROSSED, as the hatchling's were, with
    a nerve cell ON the wire. In the dim Val sits still. Bring a lamp slowly closer:
    nothing, nothing, then, as the light reaches the cell's threshold, the far wheel
    goes at full speed, all at once, and Val turns to the lamp.

  WHAT IS NEW AT THIS WAYPOINT
    A nerve cell on the wire (the Cell tab). Nothing reaches the wheel until what
    the sensor feels reaches the cell's threshold. The body is the hatchling's (2b):
    light sensors, crossed. The code is waypoint 3's, with the lines marked
    NEW AT WAYPOINT 5 added. Setup has one more screen, for the cell's threshold.

  HOW THE CODE IS ARRANGED
    Every time round, each half of Val does what an animal does:
      SENSE    feel, through the sensor
      PROCESS  decide how fast to turn its wheel
      ACT      turn the wheel, and show its face
    The code is in four tabs. Each tab is a file; the Arduino IDE joins them into
    one program.
      W5_Vehicle4b  this tab: the settings, and what each half of Val decides
      Senses        reading the sensor (the same in every waypoint sketch)
      Cell          the nerve cell (the same in every waypoint sketch with one)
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
      + - x   the wire's sign: + for the tick
      moon    (light) or small square (distance): feeling nothing. Cover a light
              sensor, or clear the space in front of a distance sensor. Long press.
      sun     (light) or big square (distance): feeling it fully. Shine a light on a
              light sensor, or hold something close to a distance sensor. Long press.
      cell    a cyan block, the nerve cell, asleep; the right-hand column is what
              the sensor feels. Hold the lamp where Val should go: the cell's
              threshold. Long press. Then try it: the cell lights up whenever the
              sensor feels that much. Long press keeps it, short press sets it again.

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

// NEW AT WAYPOINT 5: the nerve cell's strength (Cell tab). 20: all at once, as the
// tick lets go. Try 1: will Val still go all at once, or a little at a time?
// Predict, then try.
const float CELL_STRENGTH = 20;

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
int wireSign = 1;

// The sensor's reading that counts as feeling nothing (the moon screen for light,
// the small square for distance).
long noneReading = 0;

// The sensor's reading that counts as feeling it fully (the sun screen for light,
// the big square for distance).
long fullReading = 1000;

// Which way is forward: +1 or -1. It depends on which side the servo is on
// (the arrow screen): -1 with the servo on Val's left, +1 on Val's right (v31 frame).
int wheelDirection = -1;

// NEW AT WAYPOINT 5: the nerve cell's level, from 0 (feeling nothing) to 1 (feeling
// it fully). The cell's setup screen sets it: show Val the light at the level you want.
float cellLevel = 0.5;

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
  useCell();                 // ValBox: setup ends with the nerve cell's screen (NEW AT WAYPOINT 5)
  Serial.println("Waypoint 5: Vehicle 4b, the tick (one half of Val)");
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
  // NEW AT WAYPOINT 5: the nerve cell, ON the wire (Cell tab). What reaches the
  // wheel is what the cell fires, not what the sensor feels: nothing until the
  // sensor feels the cell's threshold.
  float signal = nerveCell(felt, cellLevel, CELL_STRENGTH);

  // speed: 0 = stay still, 1 = as fast as the wheel can.
  // Only one of these two tests can be true; with a 0 wire neither is, and speed stays 0.
  float speed = 0;
  if (wireSign > 0) {
    speed = signal;             // + wire: more signal, go faster (NEW AT WAYPOINT 5: signal, not felt)
  }
  if (wireSign < 0) {
    speed = 1 - signal;         // - wire: more signal, go slower
  }

  // ---- ACT: turn the wheel, then show Val's face ----
  float push = speed;           // a steady speed: the wheel gets the speed as it is
  if (PULSE_DRIVE) {
    push = jellyPush(speed);    // the jelly's pushes: speed sets how often Val pushes (Wheel tab)
  }
  turnWheel(push);              // Wheel tab
  showVal(felt, speed);         // ValBox: Val's face, or its spikes while it moves
  printWhatValFeels(reading, felt, signal, speed);
}

// Send what Val feels and does to the computer, twice a second. To see it, open the
// Arduino IDE's Serial Monitor at 115200 baud.
// The values in ( ) are what this function is handed when it is called.
void printWhatValFeels(long reading, float felt, float signal, float speed) {
  // millis() is how many milliseconds since Val was switched on.
  // Not time yet? "return" ends the function here, and nothing is sent.
  if (millis() - lastPrintMs < PRINT_EVERY_MS) {
    return;
  }
  lastPrintMs = millis();
  Serial.printf("Reading: %ld  Felt: %.2f  Signal: %.2f  Speed: %.2f\n",
                reading, felt, signal, speed);
}
