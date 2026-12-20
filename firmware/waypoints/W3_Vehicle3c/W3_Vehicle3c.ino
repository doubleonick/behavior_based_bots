/*
  Waypoint 3: Vehicle 3c, the earthworm (one half of Val)
  =======================================================

  WHAT VAL DOES
    An earthworm stays out of the light and keeps to damp ground, where its skin
    won't dry out. Each half of Val has TWO senses, each with its own wire to the
    wheel on the same side:
      light: a + wire. The more light, the faster the wheel. The side nearer the
             light turns faster, so Val turns away from it, as the flatworm did.
      damp:  a - wire. The damper the ground under that side, the slower the wheel,
             so Val turns onto the damp ground and stays there.
    The wheel gets the sum of the two wires. Out of the light, or on damp ground,
    the earthworm rests.

  WHAT IS NEW AT THIS WAYPOINT
    Two senses on one half, two wires into one wheel. This is the first sketch with
    its own Senses tab (it reads two sensors), and its PROCESS step adds the two
    wires together. The changes are marked NEW AT WAYPOINT 3c.

  HOW THE CODE IS ARRANGED
    Every time round, each half of Val does what an animal does:
      SENSE    feel, through both sensors
      PROCESS  decide how fast to turn its wheel
      ACT      turn the wheel, and show its face
    The code is in three tabs. Each tab is a file; the Arduino IDE joins them into
    one program.
      W3_Vehicle3c  this tab: the settings, and what each half of Val decides
      Senses        reading the two sensors (the earthworm's own)
      Wheel         turning the wheel, and the jelly's pushes (the same in every
                    waypoint sketch)

  HARDWARE (for each of the two halves)
    M5Stack Atom Matrix on an Atom Motion
    one continuous servo in S1: on the left half, the servo is on Val's left;
      on the right half, on Val's right
    a light sensor looking out from that half's own side: a DLight Unit (any port;
      the guide puts it in Port B), or a Light Unit (Port A: see LIGHT_UNIT_IN_PORT_A)
    a Color Unit pointing down at the ground, in another port (the guide uses C)
    Upload this sketch to both Atoms.

  SETTING VAL UP (no computer needed; do it on each Atom)
    The first time, after Val says hello, the setup screens start by themselves.
    Hold the screen for 2 seconds to start them again. The dots on the top row show
    which wire is being set up: the left dot light, the right dot damp.
      arrow   which side the servo is on    short press: the other side   long press: yes
              (the amber dot shows the side)
    then for the light wire:
      + - x   the wire's sign: + for the earthworm
      moon    feeling nothing: cover the light sensor. Long press.
      sun     feeling it fully: shine a light on it. Long press.
    then for the damp wire:
      + - x   the wire's sign: - for the earthworm
      grey    feeling nothing: stand Val on the dry floor. Long press.
      cyan    feeling it fully: stand Val with the Color Unit over the tape. Long press.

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

// NEW AT WAYPOINT 3c: two wires, so two of everything the setup chooses.
// Wire 1, light: its sign (+1 feel more, go faster; -1 feel more, go slower; 0 no
// wire), and the readings that count as feeling nothing (the moon) and fully (the sun).
int wireSign = 1;
long noneReading = 0;
long fullReading = 1000;

// Wire 2, damp: the same three, for the Color Unit looking down. Its reading is how
// blue the ground looks: feeling nothing on the dry floor (the grey block), fully on
// the tape (the cyan block).
int wireSign2 = -1;
long noneReading2 = 0;
long fullReading2 = 1000;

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
  findTheSensors();          // Senses tab: which sensors are plugged in? (NEW AT WAYPOINT 3c)
  startWheel();              // Wheel tab: get ready to talk to the servo
  Serial.println("Waypoint 3: Vehicle 3c, the earthworm (one half of Val)");
}

// =====================================================================
//  loop() runs again and again, many times a second, while Val is on
// =====================================================================
void loop() {
  // ---- SENSE: how much light, and how damp? (NEW AT WAYPOINT 3c: two senses) ----
  // "float" is a number with a decimal point, like 0.5.
  long lightReading = readLight();      // the light sensor's own number (Senses tab)
  long dampReading = readDamp();        // how blue the ground looks (Senses tab)
  // each 0 = nothing, 1 = fully, as set on the setup screens
  float lightFelt = howMuchFelt(lightReading, noneReading, fullReading);
  float dampFelt = howMuchFelt(dampReading, noneReading2, fullReading2);
  int press = readButton();             // was the button pressed? (ValBox)

  // Val's own business comes first: saying hello, and the setup screens.
  // "if" runs the steps in { } only when the test is true.
  // "return" ends loop() here for this time round, so the rest waits until they're done.
  if (valIsBusyWithTwo(press, lightReading, dampReading)) {
    turnWheel(setupWheelSpeed());       // the arrow screen turns the wheel slowly
    return;
  }

  // ---- PROCESS: the wires, from what Val feels to how fast its wheel turns ----
  // speed: 0 = stay still, 1 = as fast as the wheel can.
  // NEW AT WAYPOINT 3c: two wires into one wheel. The wheel gets their sum: each
  // wire's sign times what its sensor feels ("*" means "times"). A + wire adds, a -
  // wire takes away, a 0 wire adds nothing.
  float speed = wireSign * lightFelt + wireSign2 * dampFelt;
  // There is no head start here: in the dark, the earthworm rests. (A lone - wire,
  // as in 3a and 3b, starts from full speed: "1 - felt". That 1 is like a battery
  // always powering the wheel. Try adding one here: predict, then try.)
  // constrain keeps speed between 0 and 1: the wheel can't go faster than full,
  // and this Val doesn't go backwards.
  speed = constrain(speed, 0.0, 1.0);

  // ---- ACT: turn the wheel, then show Val's face ----
  float push = speed;           // a steady speed: the wheel gets the speed as it is
  if (PULSE_DRIVE) {
    push = jellyPush(speed);    // the jelly's pushes: speed sets how often Val pushes (Wheel tab)
  }
  turnWheel(push);              // Wheel tab
  showValWithTwo(lightFelt, dampFelt, speed);   // ValBox: Val's face, or its spikes
  printWhatValFeels(lightReading, lightFelt, dampReading, dampFelt, speed, push);
}

// Send what Val feels and does to the computer, twice a second. To see it, open the
// Arduino IDE's Serial Monitor at 115200 baud.
// The values in ( ) are what this function is handed when it is called.
void printWhatValFeels(long lightReading, float lightFelt, long dampReading, float dampFelt,
                       float speed, float push) {
  // millis() is how many milliseconds since Val was switched on.
  // Not time yet? "return" ends the function here, and nothing is sent.
  if (millis() - lastPrintMs < PRINT_EVERY_MS) {
    return;
  }
  lastPrintMs = millis();
  Serial.printf("Light: %ld (felt %.2f)  Damp: %ld (felt %.2f)  Speed: %.2f  Push: %.2f\n",
                lightReading, lightFelt, dampReading, dampFelt, speed, push);
}
