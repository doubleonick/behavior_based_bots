/*
  Waypoint 4: habituation, the sea hare (one half of Val)
  =======================================================

  WHAT VAL DOES
    Touch a sea hare near its gill and it pulls the gill in. Touch it again, and
    again, and it pulls in less each time, until it hardly bothers: it has got used
    to the touch. Leave it alone for a while and the full pull comes back.
    Val does the same with a box. Each half has a ToF distance sensor and a - wire,
    CROSSED, as the hummingbird's were: Val cruises at a steady speed, and as a box comes
    near, the far wheel slows, so Val swerves away from it. Val keeps driving, so
    catch it after each swerve and set it back at the start, facing the box: again,
    and again. Each time, Val swerves less. Each half has its own supply, so one
    side can run low first; then the other side does more of the turning.
    If Val stops swerving before you have seen any change, its supply has run down:
    leave it alone for a minute to fill up, then start again.

  WHAT IS NEW AT THIS WAYPOINT
    The wire itself changes, over time. It has a supply, a number from 0 to 1.
    What reaches the wheel is what the sensor feels times the supply. Carrying a
    signal spends some of the supply; resting slowly refills it. This is the first
    PROCESS step that keeps something from one time round loop() to the next.
    Val also drives slower (TOP_SPEED), so there is time to see each swerve.
    The new lines are marked NEW AT WAYPOINT 4; the rest is 3a's and 3b's code.
    In the sea hare, the supply is real: the nerve cell runs short of the chemical
    it passes on to the next cell, and makes more while it rests. A supply that has
    run low is "depleted" (used up). Scientists call this synaptic depression, and
    the getting used to it habituation.

  HOW THE CODE IS ARRANGED
    Every time round, each half of Val does what an animal does:
      SENSE    feel, through the sensor
      PROCESS  decide how fast to turn its wheel (through the wire's supply)
      ACT      turn the wheel, and show its face
    The code is in three tabs. Each tab is a file; the Arduino IDE joins them into
    one program.
      W4_Habituation  this tab: the settings, and what each half of Val decides
      Senses          reading the sensor (the same in every waypoint sketch)
      Wheel           turning the wheel, and the jelly's pushes (the same in every
                      waypoint sketch)

  HARDWARE (for each of the two halves)
    M5Stack Atom Matrix on an Atom Motion
    one continuous servo in S1: on the left half, the servo is on Val's left;
      on the right half, on Val's right
    one ToF distance sensor, in Port B. Crossed: each half's sensor looks out from
      the OTHER half's side (take the two sensors off and swap them between the
      halves, as for the hatchling and the hummingbird).
    Upload this sketch to both Atoms.

  SETTING VAL UP (no computer needed; do it on each Atom)
    The first time, after Val says hello, the setup screens start by themselves.
    Hold the screen for 2 seconds to start them again.
      arrow   which side the servo is on    short press: the other side   long press: yes
              (the amber dot shows the side)
      + - x   the wire's sign: - for the sea hare
      small square   feeling nothing: clear the space in front of the sensor. Long press.
      big square     feeling it fully: hold the box where Val should swerve hardest.
                     Long press.
    Setting up refills the supply: a new start.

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

// NEW AT WAYPOINT 4: the wire's supply.
// How much of the supply carrying a full signal spends each second. Try 0.3: will
// Val get used to the box sooner? Predict, then try. (On Val, 2026-12-22: at 0.3 it
// stopped swerving after about three meetings on one side and two on the other; 0.1
// gave a slower, clearer change.)
const float SPENT_PER_SECOND = 0.1;

// About how long resting takes to refill the supply, in seconds (it refills fast
// when nearly empty, then slower and slower). Try 10: will Val ever get used to it?
const float REFILL_SECONDS = 60;

// NEW AT WAYPOINT 4: the fastest Val goes, from 0 to 1 (until now it was 1, as fast
// as the wheel can). Slower gives you time to put the box in Val's way and watch
// each swerve. Try 1: is it harder to see what Val does?
const float TOP_SPEED = 0.6;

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

// NEW AT WAYPOINT 4: the wire's supply, from 0 (spent) to 1 (full). It is kept
// from one time round loop() to the next: that is how the wire changes with use.
float supply = 1.0;

// When loop() last ran, in milliseconds: to know how much time has passed
unsigned long lastLoopMs = 0;

// =====================================================================
//  setup() runs once, when Val is switched on
// =====================================================================
// A function is a named set of steps. You call it by its name, like startVal().
// "void" means the function hands nothing back.
void setup() {
  startVal();                // ValBox: the matrix, the button, the computer link; Val says hello
  findTheSensor();           // Senses tab: which sensor is plugged in?
  startWheel();              // Wheel tab: get ready to talk to the servo
  Serial.println("Waypoint 4: habituation, the sea hare (one half of Val)");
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

  // NEW AT WAYPOINT 4: how many seconds since last time round (a tiny fraction)
  unsigned long now = millis();
  float seconds = (now - lastLoopMs) / 1000.0;
  lastLoopMs = now;

  // Val's own business comes first: saying hello, and the setup screens.
  // "if" runs the steps in { } only when the test is true.
  // "return" ends loop() here for this time round, so the rest waits until they're done.
  if (valIsBusy(press, reading)) {
    turnWheel(setupWheelSpeed());       // the arrow screen turns the wheel slowly
    supply = 1.0;                       // (NEW AT WAYPOINT 4) setting up: a full supply
    return;
  }

  // ---- PROCESS: the wire, from what Val feels to how fast its wheel turns ----
  // NEW AT WAYPOINT 4: the wire passes on what Val feels times its supply. Carrying
  // it spends some supply; then resting refills a little of what is missing.
  // constrain keeps the supply between 0 and 1.
  float carried = felt * supply;
  supply = supply - SPENT_PER_SECOND * carried * seconds;
  supply = supply + (1 - supply) * seconds / REFILL_SECONDS;
  supply = constrain(supply, 0.0, 1.0);

  // speed: 0 = stay still, 1 = as fast as the wheel can.
  // Only one of these two tests can be true; with a 0 wire neither is, and speed stays 0.
  // (NEW AT WAYPOINT 4: "carried" where waypoint 3 had "felt".)
  float speed = 0;
  if (wireSign > 0) {
    speed = TOP_SPEED * carried;          // + wire: feel more, go faster (NEW AT WAYPOINT 4: TOP_SPEED *)
  }
  if (wireSign < 0) {
    speed = TOP_SPEED * (1 - carried);    // - wire: feel more, go slower (top speed when it feels nothing)
  }

  // ---- ACT: turn the wheel, then show Val's face ----
  float push = speed;           // a steady speed: the wheel gets the speed as it is
  if (PULSE_DRIVE) {
    push = jellyPush(speed);    // the jelly's pushes: speed sets how often Val pushes (Wheel tab)
  }
  turnWheel(push);              // Wheel tab
  showVal(carried, speed);      // ValBox: Val's face, or its spikes (fainter as supply runs low)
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
  Serial.printf("Reading: %ld  Felt: %.2f  Supply: %.2f  Speed: %.2f  Push: %.2f\n",
                reading, felt, supply, speed, push);
}
