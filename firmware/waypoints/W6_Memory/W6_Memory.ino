/*
  Waypoint 6: a fading memory, the roundworm again (one half of Val)
  ==================================================================

  WHAT VAL DOES
    On a rich patch of food a roundworm stays, crawling slowly and turning often: it
    dwells. When it leaves the food it keeps dwelling for a while, then roams off in
    long straight runs. It remembers the food for a while, then forgets.
    Each half of Val has a Color Unit looking down at the ground, and a - wire on its
    own side, with the nerve cell from waypoint 5 on the wire. The food is blue tape.
    On the tape the cell fires and slows the wheel: Val crawls. Off the tape, the cell
    keeps itself going for a while, a little weaker each moment: Val keeps crawling,
    then speeds up.

  WHAT IS NEW AT THIS WAYPOINT
    The nerve cell listens to itself: what it is given is what the sensor feels, AND
    what the cell itself fired a moment ago. How much it listens is set on Val's
    setup screens: not at all (the tick's cell), a little (a memory that fades), or a
    lot (a memory that holds: Braitenberg's Vehicle 5, the guide's side trail).
    The body is new too: a Color Unit looking down (the earthworm's damp sense, 3c),
    so the Senses tab reads how blue the ground is. The lines that changed from the
    tick's sketch (5b) are marked NEW AT WAYPOINT 6.

  HOW THE CODE IS ARRANGED
    Every time round, each half of Val does what an animal does:
      SENSE    feel, through the sensor
      PROCESS  decide how fast to turn its wheel
      ACT      turn the wheel, and show its face
    The code is in four tabs. Each tab is a file; the Arduino IDE joins them into
    one program.
      W6_Memory  this tab: the settings, and what each half of Val decides
      Senses     reading the sensor (the roundworm's own: a Color Unit reads how blue)
      Cell       the nerve cell (the same in every waypoint sketch with one)
      Wheel      turning the wheel, and the jelly's pushes (the same in every
                 waypoint sketch)

  HARDWARE (for each of the two halves)
    M5Stack Atom Matrix on an Atom Motion
    one continuous servo in S1: on the left half, the servo is on Val's left;
      on the right half, on Val's right
    one Color Unit (any port; the guide puts it in Port C), looking straight down at
      the ground, under its own half of Val: uncrossed, each sensor on its own side
    a patch of blue tape on the floor: the food
    Upload this sketch to both Atoms.

  SETTING VAL UP (no computer needed; do it on each Atom)
    The first time, after Val says hello, the setup screens start by themselves.
    Hold the screen for 2 seconds to start them again.
      arrow   which side the servo is on    short press: the other side   long press: yes
              (the amber dot shows the side)
      + - x   the wire's sign: - for the roundworm (food slows Val)
      grey    block: the floor, no food. Put Val on the floor. Long press.
      cyan    block: the food. Put Val on the blue tape. Long press.
      ring    the cell listening to itself: a light goes round the cell's edge.
              Short press: not at all (nothing goes round), a little (dim), a lot
              (bright). Long press: yes.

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
const bool PULSE_DRIVE = false;

// A Light Unit can't tell Val what it is. If one is plugged into Port A, set this
// to true so Val uses it. (The roundworm uses a Color Unit, so this stays false.)
const bool LIGHT_UNIT_IN_PORT_A = false;

// NEW AT WAYPOINT 6: the nerve cell's level, fixed here (the tick set it on a setup
// screen). 0.2: the cell ignores the floor's small flickers of blue, so only the
// food, and the cell's own memory of it, make it fire.
const float CELL_LEVEL = 0.2;

// NEW AT WAYPOINT 6: the nerve cell's strength (Cell tab). 1.25: a little at a time,
// so its memory can fade a little at a time. (The tick's was 20, all at once.)
// Try 20: does Val still remember for a while, or not at all, or for ever?
// Predict, then try.
const float CELL_STRENGTH = 1.25;

// NEW AT WAYPOINT 6: how long "a moment" is, in milliseconds: once a moment, the
// cell hears what it fired a moment ago. Longer: Val remembers longer.
const unsigned long A_MOMENT_MS = 300;

// NEW AT WAYPOINT 6: how much the food slows Val: 0.7 of the way to stopped.
// The roundworm crawls on its food; it doesn't stop. Try 1: what happens on the
// tape? Predict, then try.
const float FOOD_SLOWS = 0.7;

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
// NEW AT WAYPOINT 6: -1 (the tick's was +1): food slows Val.
int wireSign = -1;

// The sensor's reading that counts as feeling nothing (the grey block: the floor).
long noneReading = 250;

// The sensor's reading that counts as feeling it fully (the cyan block: the tape).
long fullReading = 500;

// Which way is forward: +1 or -1. It depends on which side the servo is on
// (the arrow screen): -1 with the servo on Val's left, +1 on Val's right (v31 frame).
int wheelDirection = -1;

// NEW AT WAYPOINT 6: how much the cell listens to itself: how much of what it fired
// a moment ago it hears again. The listening screen sets it:
//   not at all  0     the tick's cell: it forgets at once
//   a little    0.97  it remembers for a while, a little less each moment
//   a lot       1.2   it hears itself more strongly than it fades: it holds on for good
float cellListens = LISTEN_A_LITTLE;

// NEW AT WAYPOINT 6: what the cell fired a moment ago, which it hears now; and when
// that moment was, in milliseconds
float cellAMomentAgo = 0;
unsigned long lastMomentMs = 0;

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
  useListeningCell();        // ValBox: setup ends with the listening screen (NEW AT WAYPOINT 6)
  Serial.println("Waypoint 6: a fading memory, the roundworm (one half of Val)");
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
  // The nerve cell, ON the wire (Cell tab), as the tick's.
  // NEW AT WAYPOINT 6: the cell listens to itself. What it is given is what the
  // sensor feels, and what the cell fired a moment ago, times how much it listens.
  float given = felt + cellListens * cellAMomentAgo;
  float signal = nerveCell(given, CELL_LEVEL, CELL_STRENGTH);

  // NEW AT WAYPOINT 6: once a moment, remember what the cell is firing now: a moment
  // from now, it hears it again. millis() is how many milliseconds since Val was
  // switched on.
  if (millis() - lastMomentMs >= A_MOMENT_MS) {
    lastMomentMs = millis();
    cellAMomentAgo = signal;
  }

  // speed: 0 = stay still, 1 = as fast as the wheel can.
  // Only one of these two tests can be true; with a 0 wire neither is, and speed stays 0.
  float speed = 0;
  if (wireSign > 0) {
    speed = signal;                     // + wire: more signal, go faster
  }
  if (wireSign < 0) {
    speed = 1 - FOOD_SLOWS * signal;    // - wire: more signal, go slower (NEW AT WAYPOINT 6: slower, not stopped)
  }

  // ---- ACT: turn the wheel, then show Val's face ----
  float push = speed;           // a steady speed: the wheel gets the speed as it is
  if (PULSE_DRIVE) {
    push = jellyPush(speed);    // the jelly's pushes: speed sets how often Val pushes (Wheel tab)
  }
  turnWheel(push);              // Wheel tab
  showVal(felt, speed);         // ValBox: Val's face, or its spikes while it moves
  printWhatValFeels(reading, felt, speed, push, signal);
}

// Send what Val feels and does to the computer, twice a second. To see it, open the
// Arduino IDE's Serial Monitor at 115200 baud.
// The values in ( ) are what this function is handed when it is called.
void printWhatValFeels(long reading, float felt, float speed, float push, float signal) {
  // Not time yet? "return" ends the function here, and nothing is sent.
  if (millis() - lastPrintMs < PRINT_EVERY_MS) {
    return;
  }
  lastPrintMs = millis();
  Serial.printf("Reading: %ld  Felt: %.2f  Speed: %.2f  Push: %.2f  Signal: %.2f\n",
                reading, felt, speed, push, signal);
}
