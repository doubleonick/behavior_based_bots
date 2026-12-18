/*
  Waypoint 1: Vehicle 1, the jelly
  ================================

  WHAT VAL DOES
    One light sensor, one wire, one wheel, like a jelly drifting in the sea.
    The wire carries what Val feels to its wheel, the way a nerve does:
      + wire: the more light Val feels, the more often it pushes.
      - wire: the more light Val feels, the less often it pushes.
    Each push is the same: a quick push, then a glide, as a jelly swims.

  HOW THE CODE IS ARRANGED
    Every time round, Val does what an animal does:
      SENSE    feel the light
      PROCESS  decide how fast to go
      ACT      move the wheel, and show its face
    The code is in three tabs. Each tab is a file; the Arduino IDE joins them into
    one program.
      W1_Vehicle1   this tab: the settings, and what Val decides
      Senses        reading the light sensor
      Wheel         the jelly's pushes, and turning the wheel

  HARDWARE
    M5Stack Atom Matrix on an Atom Motion
    one continuous servo in S1
    one light sensor: a DLight Unit (any port; the guide puts it in Port B),
      a Color Unit (any port), or a Light Unit (Port A only: see LIGHT_UNIT_IN_PORT_A)

  SETTING VAL UP (no computer needed)
    The first time, after Val says hello, the setup screens start by themselves.
    Hold the screen for 2 seconds to start them again.
      arrow   which side the servo is on    short press: the other side   long press: yes
      + - x   the wire's sign               short press: the next one     long press: yes
      moon    cover the sensor (dark)       long press
      sun     shine a light on it (bright)  long press

  WHAT IS KEPT OUT OF SIGHT
    Val's face, the setup screens, the button, and finding which sensor is plugged in
    are in ValBox, in this sketch's src/ValBox folder. The Arduino IDE builds it but
    doesn't show it as tabs. You don't need it to follow what Val decides.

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

// true: the jelly's pushes. false: Val goes at a steady speed instead.
// Try false: how will Val move under the lamp? Predict, then try.
const bool PULSE_DRIVE = true;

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

// The wire's sign: +1 more light, more pushes. -1 more light, fewer. 0 no wire.
int wireSign = 1;

// The sensor's reading when it is covered (the moon screen): counts as no light.
long darkReading = 0;

// The sensor's reading under the lamp (the sun screen): counts as full light.
long brightReading = 1000;

// Which way is forward: +1 or -1. It depends on which side the servo is on
// (the arrow screen). -1 with the servo on Val's left on the v31 frame.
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
  findLightSensor();         // Senses tab: which light sensor is plugged in?
  startWheel();              // Wheel tab: get ready to talk to the servo
  Serial.println("Waypoint 1: Vehicle 1");
}

// =====================================================================
//  loop() runs again and again, many times a second, while Val is on
// =====================================================================
void loop() {
  // ---- SENSE: how much light does Val feel? ----
  // "float" is a number with a decimal point, like 0.5.
  long lightReading = readLight();          // the sensor's own number (Senses tab)
  float felt = howMuchLight(lightReading);  // 0 = as dark as the moon screen, 1 = as bright as the sun
  int press = readButton();                 // was the button pressed? (ValBox)

  // Val's own business comes first: saying hello, and the setup screens.
  // "if" runs the steps in { } only when the test is true.
  // "return" ends loop() here for this time round, so the rest waits until they're done.
  if (valIsBusy(press, lightReading)) {
    turnWheel(setupWheelSpeed());           // the arrow screen turns the wheel slowly
    return;
  }

  // ---- PROCESS: the wire, from what Val feels to how fast to go ----
  // speed: 0 = stay still, 1 = as fast as Val can.
  // Only one of these two tests can be true; with a 0 wire neither is, and speed stays 0.
  float speed = 0;
  if (wireSign > 0) {
    speed = felt;               // + wire: more light, faster
  }
  if (wireSign < 0) {
    speed = 1 - felt;           // - wire: more light, slower (full speed in the dark)
  }

  // ---- ACT: move the wheel, then show Val's face ----
  float push = speed;
  if (PULSE_DRIVE) {
    push = jellyPush(speed);    // the jelly: speed sets how often Val pushes (Wheel tab)
  }
  turnWheel(push);              // Wheel tab
  showVal(felt, speed);         // ValBox: Val's face, or its spikes while it moves
  printWhatValFeels(lightReading, felt, speed, push);
}

// Send what Val feels and does to the computer, twice a second. To see it, open the
// Arduino IDE's Serial Monitor at 115200 baud.
// The values in ( ) are what this function is handed when it is called.
void printWhatValFeels(long lightReading, float felt, float speed, float push) {
  // millis() is how many milliseconds since Val was switched on.
  // Not time yet? "return" ends the function here, and nothing is sent.
  if (millis() - lastPrintMs < PRINT_EVERY_MS) {
    return;
  }
  lastPrintMs = millis();
  Serial.printf("Light reading: %ld  Felt: %.2f  Speed: %.2f  Push: %.2f\n",
                lightReading, felt, speed, push);
}
