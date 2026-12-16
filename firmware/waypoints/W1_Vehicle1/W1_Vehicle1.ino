/*
  Waypoint 1: Vehicle 1, the jelly
  ================================

  One light sensor, one wire, one wheel. The wire says how much the light matters:
    + wire: the more light Val feels, the faster it goes.
    - wire: the more light Val feels, the slower it goes.
  Val moves like a jelly: it pushes, then glides. The wire sets how OFTEN it pushes.

  HARDWARE
    M5Stack Atom Matrix on an Atom Motion
    one continuous servo in S1
    one light sensor: a DLight Unit (any port; the guide puts it in Port B),
    a Color Unit (any port), or a Light Unit (Port A only; see LIGHT_UNIT_IN_PORT_A)

  THE TABS
    W1_Vehicle1   this one: what Val decides, every time round loop()
    Senses        reading the light sensor
    Wheel         the jelly's pushes, and turning the wheel

  SETUP ON VAL (no computer needed)
    The first time, after Val says hello, the setup screens start by themselves.
    Hold the screen for 2 s to start them again.
      arrow   which side the servo is on    short press: the other side   long press: yes
      + - x   the wire's sign               short press: the next one     long press: yes
      moon    cover the sensor (dark)       long press
      sun     shine a light on it (bright)  long press
    The screens, the face and the button are in ValBox, kept out of sight in this
    sketch's src/ValBox folder (the Arduino IDE compiles it but doesn't show it as
    tabs). It only fills in the four "setup" variables below.

  Needs: FastLED, and the M5Stack board package (M5Atom). Nothing else to install.
*/
#include "src/ValBox/ValBox.h"   // in this sketch's src folder: compiled, but not shown as a tab

// ---------------------------------------------------------------------
//  Settings
// ---------------------------------------------------------------------
const bool PULSE_DRIVE = true;            // true: the jelly's pushes. false: a steady speed
const bool LIGHT_UNIT_IN_PORT_A = false;  // a Light Unit can't say what it is: true if one is in Port A
const unsigned long PRINT_EVERY_MS = 500; // how often to print to Serial

// ---------------------------------------------------------------------
//  The setup. Val's setup screens change these (and ValBox remembers them).
// ---------------------------------------------------------------------
int  wireSign = 1;            // +1: more light, faster. -1: more light, slower. 0: no wire
long darkReading = 0;         // the sensor's reading when it is covered (counts as 0)
long brightReading = 1000;    // the sensor's reading under the lamp (counts as 1)
int  wheelDirection = -1;     // +1 or -1: which way the angle goes for "forward"
                              // (-1 with the servo on Val's left on the v31 frame)

unsigned long lastPrintMs = 0;   // unsigned long: a whole number that can't go below 0,
                                 // big enough for millis() (the time in milliseconds)

void setup() {
  startVal();                // ValBox: Serial, the matrix, the button; Val says hello
  findLightSensor();         // Senses tab
  startWheel();              // Wheel tab
  Serial.println("Waypoint 1: Vehicle 1");
}

void loop() {
  // SENSE: how much light Val feels
  long lightReading = readLight();          // the sensor's own number
  float felt = howMuchLight(lightReading);  // 0 = as dark as setup's moon, 1 = as bright as its sun
  int press = readButton();

  // Val's own business first: saying hello, and the setup screens
  if (valIsBusy(press, lightReading)) {
    turnWheel(setupWheelSpeed());
    return;
  }

  // PROCESS: the wire, from the light to the wheel
  float speed = 0;
  if (wireSign > 0) {
    speed = felt;               // + wire: more light, faster
  }
  if (wireSign < 0) {
    speed = 1 - felt;           // - wire: more light, slower (full speed in the dark)
  }

  // ACT: turn the wheel, then show Val's face
  float push = speed;
  if (PULSE_DRIVE) {
    push = jellyPush(speed);    // the speed sets how often Val pushes
  }
  turnWheel(push);
  showVal(felt, speed);         // ValBox: the face, or the spikes while Val moves
  printWhatValFeels(lightReading, felt, speed, push);
}

// Serial (115200): what Val feels and does, twice a second
void printWhatValFeels(long lightReading, float felt, float speed, float push) {
  if (millis() - lastPrintMs < PRINT_EVERY_MS) {
    return;
  }
  lastPrintMs = millis();
  Serial.printf("Light reading: %ld  Felt: %.2f  Speed: %.2f  Push: %.2f\n",
                lightReading, felt, speed, push);
}
