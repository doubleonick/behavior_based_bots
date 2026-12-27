/*
  Waypoint 7: a potential field, the desert ant (all of Val, one Atom)
  ====================================================================

  WHAT VAL DOES
    A desert ant heads home across the sand. Home pulls it; a rock on the way pushes
    it aside; it goes round, and on home. (The real ant carries its home arrow inside
    it, by counting its steps and reading the sun. Val gets its arrow from a lamp.)
    Val has three senses: a light sensor on each side, looking up, and a distance
    sensor looking ahead. Each one is an ARROW: it points the way its sensor is (left,
    ahead, right), as long as how much the sensor feels. A pull points toward what it
    feels; a push points away from it. Val adds the arrows up, and drives along the
    sum: the lamp pulls, the box pushes, and Val goes round the box to the lamp.

  WHAT IS NEW AT THIS WAYPOINT
    A new way of steering, so this is a new sketch, not Vehicle 1's with a few lines
    changed. Until now each half of Val had its own Atom and its own wheel, and the
    wires went from senses to that one wheel. Now ONE Atom drives BOTH wheels, and
    decides with arrows: a potential field. It sits in the middle of the joined frame,
    on the segment made for a Motion; the two side modules keep only their wheels.
    The tabs are the same kind as before, but Senses reads three sensors (one in each
    port) and Wheel turns two wheels, forwards or backwards.

  HOW THE CODE IS ARRANGED
    Every time round, Val does what an animal does:
      SENSE    feel, through the three sensors
      PROCESS  add up their arrows, and decide how fast to turn each wheel
      ACT      turn the wheels, and show its face
    The code is in three tabs. Each tab is a file; the Arduino IDE joins them into
    one program.
      W7_Field  this tab: the settings, and the arrows
      Senses    reading the three sensors (the ant's own)
      Wheel     turning the two wheels (the ant's own)

  HARDWARE
    one M5Stack Atom Matrix on one Atom Motion, on the middle segment of the joined
      frame (its Motion mount); the side modules' Atoms and Motions come off
    two continuous servos, still on the side modules: the left wheel's in S1, the
      right wheel's in S2
    Port B: a DLight looking up, on the left side
    Port C: a DLight looking up, on the right side
    Port A: a ToF looking ahead
    (Any sensor works in any port: its port says which way its arrow points.)

  SETTING VAL UP (no computer needed)
    The first time, after Val says hello, the setup screens start by themselves.
    Hold the screen for 2 seconds to start them again. There are three wires, one
    for each sensor; the dot on the top row shows which: left, middle (ahead), right.
    For each:
      + - x   pull, push or off: + (green) pulls Val toward what it feels, - (red)
              pushes Val away, x (grey) is no arrow. For the ant: the lights +,
              the ToF -.
      moon    (light) or small square (distance): feeling nothing. Cover a light
              sensor, or clear the space in front of the ToF. Long press.
      sun     (light) or big square (distance): feeling it fully. Shine the lamp on
              a light sensor, or hold the box close to the ToF. Long press.
    There is no screen for the servo's side: the left wheel is always in S1.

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

// How fast Val creeps forward when it feels nothing at all, from 0 to 1. With 0, a
// Val that feels nothing stays still. Try 0: will Val ever find the lamp?
// Predict, then try.
const float CRUISE = 0.25;

// How much the arrows' forward part speeds Val up (or, pointing back, slows it and
// backs it away).
const float FORWARD_GAIN = 0.6;

// How much the arrows' sideways part turns Val. Try 2: what happens near the box?
// Predict, then try.
const float TURN_GAIN = 0.8;

// A Light Unit can't tell Val what it is. If one is plugged into Port A, set this
// to true so Val uses it.
const bool LIGHT_UNIT_IN_PORT_A = false;

// How often to send what Val feels to the computer, in milliseconds (1000 ms = 1 s).
// "unsigned long" is a whole number that can't go below 0, big enough for times.
const unsigned long PRINT_EVERY_MS = 500;

// =====================================================================
//  THESE MUST MATCH THE HARDWARE
// =====================================================================
// The side sensors' arrows point half way between ahead and sideways (45 degrees).
// An arrow 1 long at 45 degrees goes 0.71 across and 0.71 forward (0.71 x 0.71 x 2 = 1).
const float DIAGONAL = 0.71;

// Names for the three sensors, as numbers 0, 1, 2: the order of ValBox's wires, and of
// the dots on the setup screens' top row (left, middle, right)
const int LEFT = 0;          // Port B
const int AHEAD = 1;         // Port A
const int RIGHT = 2;         // Port C

// =====================================================================
//  WHAT THE SETUP SCREENS CHOSE
// =====================================================================
// These are variables: named boxes that hold a value, which can change. Val's setup
// screens change them (and ValBox remembers them). The numbers here are only where
// they start. "int" and "long" are whole numbers; a long can hold bigger ones.
// The names are ValBox's: wire 1 is the left sensor, wire 2 the one ahead, wire 3
// the right.

// Each wire's sign: +1 pull (toward what it feels), -1 push (away from it), 0 no arrow.
int wireSign = 1;            // the left sensor (Port B): the lamp pulls
int wireSign2 = -1;          // the sensor ahead (Port A): the box pushes
int wireSign3 = 1;           // the right sensor (Port C): the lamp pulls

// Each sensor's reading that counts as feeling nothing (the moon, or the small square)
// and feeling it fully (the sun, or the big square)
long noneReading = 5;        // the left: dark, in lux
long fullReading = 1000;     //           a lamp close by
long noneReading2 = 1200;    // ahead: nothing near, in millimetres
long fullReading2 = 100;     //        the box close in front
long noneReading3 = 5;       // the right, as the left
long fullReading3 = 1000;

// When Val last sent a line to the computer, in milliseconds
unsigned long lastPrintMs = 0;

// =====================================================================
//  setup() runs once, when Val is switched on
// =====================================================================
// A function is a named set of steps. You call it by its name, like startVal().
// "void" means the function hands nothing back.
void setup() {
  startVal();                // ValBox: the matrix, the button, the computer link; Val says hello
  useTwoWheels();            // ValBox: two wheels, each on its own side, so no screen for that
  findTheSensors();          // Senses tab: which sensor is in each port?
  startWheels();             // Wheel tab: get ready to talk to the two servos
  Serial.println("Waypoint 7: a potential field, the desert ant (all of Val)");
}

// =====================================================================
//  loop() runs again and again, many times a second, while Val is on
// =====================================================================
void loop() {
  // ---- SENSE: how much does each sensor feel? ----
  // "float" is a number with a decimal point, like 0.5.
  long leftReading = readSensor(LEFT);              // each sensor's own number (Senses tab)
  long aheadReading = readSensor(AHEAD);
  long rightReading = readSensor(RIGHT);
  float leftFelt = howMuchFelt(leftReading, noneReading, fullReading);     // 0 to 1
  float aheadFelt = howMuchFelt(aheadReading, noneReading2, fullReading2);
  float rightFelt = howMuchFelt(rightReading, noneReading3, fullReading3);
  int press = readButton();                         // was the button pressed? (ValBox)

  // Val's own business comes first: saying hello, and the setup screens.
  // "if" runs the steps in { } only when the test is true.
  // "return" ends loop() here for this time round, so the rest waits until they're done.
  if (valIsBusyWithThree(press, leftReading, aheadReading, rightReading)) {
    turnWheels(0, 0);                               // stand still during setup
    return;
  }

  // ---- PROCESS: each sensor's arrow, then all the arrows added up ----
  // Each arrow is as long as what its sensor feels, times its wire's sign: + pulls
  // (the arrow points the way the sensor is), - pushes (it points the other way),
  // and a wire set to x (0) has no arrow at all.
  float leftArrow = wireSign * leftFelt;
  float aheadArrow = wireSign2 * aheadFelt;
  float rightArrow = wireSign3 * rightFelt;

  // Add them up. An arrow is two numbers: how far ACROSS (right is +, left is -) and
  // how far FORWARD (forward is +, back is -). The left arrow points forward and to
  // the left, the right arrow forward and to the right, the one ahead straight ahead.
  float across = DIAGONAL * rightArrow - DIAGONAL * leftArrow;
  float forward = DIAGONAL * leftArrow + DIAGONAL * rightArrow + aheadArrow;

  // From the sum arrow to the wheels. Forward sets how fast both wheels go; across
  // turns Val: to turn right, the left wheel goes faster and the right one slower.
  float drive = CRUISE + FORWARD_GAIN * forward;
  float turn = TURN_GAIN * across;
  float leftSpeed = drive + turn;
  float rightSpeed = drive - turn;

  // ---- ACT: turn the wheels, then show Val's face ----
  turnWheels(leftSpeed, rightSpeed);                // Wheel tab (it keeps each between -1 and 1)
  showValWithThree(leftFelt, aheadFelt, rightFelt, leftSpeed, rightSpeed);   // ValBox
  printWhatValFeels(leftFelt, aheadFelt, rightFelt, across, forward, leftSpeed, rightSpeed);
}

// Send what Val feels and does to the computer, twice a second. To see it, open the
// Arduino IDE's Serial Monitor at 115200 baud.
// The values in ( ) are what this function is handed when it is called.
void printWhatValFeels(float leftFelt, float aheadFelt, float rightFelt, float across, float forward,
                       float leftSpeed, float rightSpeed) {
  // millis() is how many milliseconds since Val was switched on.
  // Not time yet? "return" ends the function here, and nothing is sent.
  if (millis() - lastPrintMs < PRINT_EVERY_MS) {
    return;
  }
  lastPrintMs = millis();
  Serial.printf("Felt: left %.2f ahead %.2f right %.2f  Arrow: across %.2f forward %.2f  Wheels: %.2f %.2f\n",
                leftFelt, aheadFelt, rightFelt, across, forward, leftSpeed, rightSpeed);
}
