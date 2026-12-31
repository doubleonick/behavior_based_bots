/*
  Waypoint 8: layers, the jawless fish (all of Val, one Atom)
  ===========================================================

  WHAT VAL DOES
    The fish does several things, and sometimes two would pull it different ways at
    once. Only one can win. Val is the same: it has several behaviours in LAYERS, one
    on top of another. Each layer is a card you have met before. Every time round,
    Val asks each layer, from the top down, "do you want the wheels?". The first that
    says yes drives; the ones below it are held back (subsumed) until it lets go.
    Nothing in a layer is new. What is new is the order.

  WHAT IS NEW AT THIS WAYPOINT
    The cards, as layers: a hierarchy. Val doesn't know which cards it has, or in what
    order, until the notebook tells it: the notebook draws a mystery stack for you to
    work out, and sends each guess you make, so you can run your guess on Val and compare. Val's face gives nothing
    away. The body is the ant's (waypoint 7), with one sense more: the Atom's own
    motion sensor feels a bump.

  THE CARDS (each layer is one of these: WHEN it wants the wheels, and WHAT it does)
    Startled    when something bumps it: back away, turning away   (the motion sensor)
    Repulsed    when the box is near: the ant's push               (the ToF)
    Aggressive  when it sees the lamp: Vehicle 2b, crossed + wires (the two DLights)
    Afraid      when it sees the lamp: Vehicle 2a, same side +     (the two DLights)
    In love     when it sees the lamp: Vehicle 3a, same side -     (the two DLights)
    Explorer    always: Vehicle 3b, crossed - wires                (the two DLights)
    Cruise      always: straight ahead, steady                     (no sense at all)
    A mystery has only one card for each sense: two cards with the same WHEN would never
    share, as the upper one always wins.
    Explorer and Cruise always want the wheels, so only one of them can be in a stack,
    at the bottom: anything under a layer that always wants the wheels would never
    get a turn.

  HOW THE CODE IS ARRANGED
    Every time round, Val does what an animal does:
      SENSE    feel, through the three sensors and the bump
      PROCESS  find the top layer that wants the wheels, and how it would drive them
      ACT      turn the wheels, and show its face
    The code is in three tabs. Each tab is a file; the Arduino IDE joins them into
    one program.
      W8_Layers  this tab: the settings, the cards, and the layers
      Senses     the ant's three sensors, and the bump
      Wheel      turning the two wheels (as the ant's)

  HARDWARE
    as waypoint 7: one Atom Matrix on one Atom Motion, in the middle of the joined
      frame; the left wheel's servo in S1, the right wheel's in S2
    Port B: a DLight looking up, on the left side
    Port C: a DLight looking up, on the right side
    Port A: a ToF looking ahead
    the bump: the motion sensor inside the Atom (nothing to plug in)

  SETTING VAL UP (no computer needed for this part)
    The first time, after Val says hello, the setup screens start by themselves.
    Hold the screen for 2 seconds to start them again. There is one wire for each
    sensor; the dot on the top row shows which: left, middle (ahead), right. Each
    card decides its own sign, so setup only asks, for each:
      moon    (light) or small square (distance): feeling nothing. Long press.
      sun     (light) or big square (distance): feeling it fully. Long press.

  GETTING A STACK OF LAYERS
    The notebook (in Chrome or Edge on a computer) sends it by Bluetooth, so Val can
    drive with no cable. While Val waits for the notebook to find it, it shows its name:
    two blue figures, one after the other. Once the notebook has joined, Val looks happy,
    and waits for its cards. The same lines work over the USB cable; or the notebook can
    write a stack into this tab for you to upload (the lines marked FROM THE NOTEBOOK
    below).

  WHAT IS KEPT OUT OF SIGHT
    Val's face, the setup screens, the button, and finding which sensor is plugged in
    are in ValBox, in this sketch's src/ValBox folder. Bluetooth is in src/ValRadio. The ToF sensor's library is in
    src/VL53L0X. The Arduino IDE builds them all but doesn't show them as tabs.

  Needs: FastLED, "SparkFun BMI270 Arduino Library", "NimBLE-Arduino" (version 2, by
  h2zero), and the M5Stack board package (M5Atom).

  A NOTE FOR READERS NEW TO CODE
    Two slashes start a comment: a note for people, which the computer skips.
    A slash and a star start a longer comment, like this whole block; a star and
    a slash end it.
*/

// #include brings in code from another file: here, ValBox and ValRadio
#include "src/ValBox/ValBox.h"
#include "src/ValRadio/ValRadio.h"

// =====================================================================
//  FROM THE NOTEBOOK
// =====================================================================
// When the notebook can't reach Val, it writes one of these two lines
// for you, and you upload the sketch. Both 0: Val waits for the notebook.
// Your guess, top layer first, written plainly (0 = no layer):
const int GUESS[4] = {0, 0, 0, 0};
// Or the mystery, as a number from 1 to 64. Val works its stack out while it runs,
// so nobody can read it here.
const int MYSTERY_NUMBER = 0;

// =====================================================================
//  CHANGE THESE AND SEE
// =====================================================================
// "const" means the value never changes while Val runs. To try a different value,
// change it here and upload again. "float" is a number with a decimal point.

// How much a sense must feel (from 0 to 1) before its layer wants the wheels
const float WANTS_THE_WHEELS_AT = 0.2;

// Startled: how long Val backs away after a bump, in milliseconds (1000 ms = 1 s)
const unsigned long BACK_AWAY_MS = 1200;
const float BACK_AWAY_SPEED = 0.5;        // how fast
const float BACK_AWAY_TURN = 0.2;         // how much it turns away while it backs

// Repulsed: the ant's push (waypoint 7), with nothing else pulling
const float ANT_CRUISE = 0.25;
const float ANT_FORWARD_GAIN = 0.6;

// Cruise: how fast. Explorer runs at full speed in the dark, so Cruise goes slower,
// to tell them apart. Try 1: can you still tell which is which? Predict, then try.
const float CRUISE_SPEED = 0.5;

// A Light Unit can't tell Val what it is. If one is plugged into Port A, set this
// to true so Val uses it.
const bool LIGHT_UNIT_IN_PORT_A = false;

// How often to send what Val feels to the computer, in milliseconds
const unsigned long PRINT_EVERY_MS = 500;

// =====================================================================
//  THE CARDS, AND NAMES FOR THE SENSORS
// =====================================================================
// Each card is a number, so a stack is a row of numbers: {STARTLED, CRUISE} is Startled
// on top of Cruise.
const int NO_LAYER = 0;
const int STARTLED = 1;
const int REPULSED = 2;
const int AGGRESSIVE = 3;
const int EXPLORER = 4;
const int CRUISE = 5;
const int AFRAID = 6;
const int IN_LOVE = 7;

// The three sensors, as numbers 0, 1, 2: the order of ValBox's wires and of the dots
// on the setup screens' top row (left, middle, right)
const int LEFT = 0;          // Port B
const int AHEAD = 1;         // Port A
const int RIGHT = 2;         // Port C

// =====================================================================
//  WHAT THE SETUP SCREENS CHOSE
// =====================================================================
// Variables: named boxes that hold a value, which can change. Val's setup screens
// change them (and ValBox remembers them). The names are ValBox's: wire 1 is the left
// sensor, wire 2 the one ahead, wire 3 the right. "int" and "long" are whole numbers.
int wireSign = 1;            // the cards decide each sign; these only colour setup's dots
int wireSign2 = 1;
int wireSign3 = 1;
long noneReading = 5;        // the left: dark, in lux
long fullReading = 1000;     //           a lamp close by
long noneReading2 = 1200;    // ahead: nothing near, in millimetres
long fullReading2 = 100;     //        the box close in front
long noneReading3 = 5;       // the right, as the left
long fullReading3 = 1000;

// =====================================================================
//  Remembered while Val runs
// =====================================================================
// The stack: up to four layers, top first. An array is a row of values under one
// name; layers[0] is the top.
int layers[4] = {NO_LAYER, NO_LAYER, NO_LAYER, NO_LAYER};
bool mysteryRunning = false;  // a mystery: never say which layer drives
bool saidReady = false;       // has Val told the notebook it's ready for a stack?
char line[40];                // what the notebook is sending, a letter at a time
int lineLength = 0;
unsigned long lastPrintMs = 0;

// =====================================================================
//  setup() runs once, when Val is switched on
// =====================================================================
void setup() {
  startVal();                // ValBox: the matrix, the button, the computer link; Val says hello
  useTwoWheels();            // ValBox: two wheels, each on its own side
  useFixedSigns();           // ValBox: the cards decide the signs, so setup only calibrates
  findTheSensors();          // Senses tab: which sensor is in each port?
  startWheels();             // Wheel tab
  startBumpSense();          // Senses tab: the motion sensor inside the Atom
  startRadio();              // ValRadio: Bluetooth, so the notebook can find Val
  Serial.println("Waypoint 8: layers, the jawless fish (all of Val)");
  if (MYSTERY_NUMBER > 0) {
    useMystery(MYSTERY_NUMBER);
  } else if (GUESS[0] != NO_LAYER) {
    useGuess(GUESS);
  }
}

// =====================================================================
//  loop() runs again and again, many times a second, while Val is on
// =====================================================================
void loop() {
  // ---- SENSE ----
  long leftReading = readSensor(LEFT);              // each sensor's own number (Senses tab)
  long aheadReading = readSensor(AHEAD);
  long rightReading = readSensor(RIGHT);
  float leftFelt = howMuchFelt(leftReading, noneReading, fullReading);     // 0 to 1
  float aheadFelt = howMuchFelt(aheadReading, noneReading2, fullReading2);
  float rightFelt = howMuchFelt(rightReading, noneReading3, fullReading3);
  feelForBump();                                    // Senses tab: remembers when and where
  int press = readButton();                         // ValBox
  listenToTheNotebook();                            // a new stack, by radio or cable?

  // Val's own business comes first: saying hello, and the setup screens.
  if (valIsBusyWithThree(press, leftReading, aheadReading, rightReading)) {
    turnWheels(0, 0);
    return;
  }
  // The first time Val is free (hello said, set up), tell the notebook. It waits for
  // this line, so a stack isn't sent while Val is still starting up.
  if (!saidReady) {
    saidReady = true;
    tellTheNotebook("Val: ready for a stack");
  }
  // No stack yet: stand still, and wait for the notebook to find Val, then to send one
  if (layers[0] == NO_LAYER) {
    turnWheels(0, 0);
    if (radioJoined()) {                            // ValRadio
      showHappyFace();                              // ValBox
    } else {
      showName(radioName());                        // ValBox: two blue figures, to find Val by
    }
    return;
  }

  // ---- PROCESS: the top layer that wants the wheels drives them ----
  // "for" counts down the stack from the top; "break" stops counting once one says yes.
  int driver = NO_LAYER;
  for (int i = 0; i < 4; i++) {
    if (layers[i] != NO_LAYER && wantsTheWheels(layers[i], leftFelt, aheadFelt, rightFelt)) {
      driver = layers[i];
      break;
    }
  }
  float leftSpeed = 0;
  float rightSpeed = 0;
  if (driver == STARTLED) {
    // Back away, turning away: hit on the right (+1), the left wheel backs faster
    int side = whereWasTheBump();                   // Senses tab
    leftSpeed = -BACK_AWAY_SPEED - BACK_AWAY_TURN * side;
    rightSpeed = -BACK_AWAY_SPEED + BACK_AWAY_TURN * side;
  }
  if (driver == REPULSED) {
    // The ant's push, alone: the nearer the box, the more Val slows, then backs off
    leftSpeed = ANT_CRUISE - ANT_FORWARD_GAIN * aheadFelt;
    rightSpeed = leftSpeed;
  }
  if (driver == AGGRESSIVE) {
    // Crossed + wires: each light sensor speeds up the wheel on the other side
    leftSpeed = rightFelt;
    rightSpeed = leftFelt;
  }
  if (driver == AFRAID) {
    // Same side + wires: each light sensor speeds up its own wheel, so Val turns away
    leftSpeed = leftFelt;
    rightSpeed = rightFelt;
  }
  if (driver == IN_LOVE) {
    // Same side - wires: each light sensor slows its own wheel, so Val turns to the lamp,
    // slows, and stays
    leftSpeed = 1 - leftFelt;
    rightSpeed = 1 - rightFelt;
  }
  if (driver == EXPLORER) {
    // Crossed - wires: each light sensor slows the wheel on the other side
    leftSpeed = 1 - rightFelt;
    rightSpeed = 1 - leftFelt;
  }
  if (driver == CRUISE) {
    leftSpeed = CRUISE_SPEED;
    rightSpeed = CRUISE_SPEED;
  }

  // ---- ACT ----
  turnWheels(leftSpeed, rightSpeed);                // Wheel tab
  showFaceOnly(true);                               // ValBox: only the face, never the layers
  printWhatValFeels(leftFelt, aheadFelt, rightFelt, driver);
}

// Does this card want the wheels right now? (Its WHEN.) Explorer and Cruise always do.
// "||" means "or".
bool wantsTheWheels(int card, float leftFelt, float aheadFelt, float rightFelt) {
  if (card == STARTLED) {
    return bumpedWithin(BACK_AWAY_MS);              // Senses tab
  }
  if (card == REPULSED) {
    return aheadFelt > WANTS_THE_WHEELS_AT;
  }
  if (card == AGGRESSIVE || card == AFRAID || card == IN_LOVE) {
    return leftFelt > WANTS_THE_WHEELS_AT || rightFelt > WANTS_THE_WHEELS_AT;
  }
  return card == EXPLORER || card == CRUISE;
}

// =====================================================================
//  Stacks from the notebook
// =====================================================================

// A guess: the layers as written, top first. A number that isn't a card, or a guess
// with no top layer, is refused, and Val keeps what it had.
void useGuess(const int guess[4]) {
  for (int i = 0; i < 4; i++) {
    if (guess[i] < NO_LAYER || guess[i] > IN_LOVE) {
      tellTheNotebook("Val: that guess has a card I don't know");
      return;
    }
  }
  if (guess[0] == NO_LAYER) {
    tellTheNotebook("Val: that guess has no layers");
    return;
  }
  for (int i = 0; i < 4; i++) {
    layers[i] = guess[i];
  }
  mysteryRunning = false;
  char words[40];
  snprintf(words, sizeof(words), "Val: running a guess: %d %d %d %d", layers[0], layers[1], layers[2], layers[3]);
  tellTheNotebook(words);
}

// The mystery: its number, from 1 to 64, turned into a stack. The number is mixed up
// first (times 37, plus 21, then the remainder after 64: % gives the remainder), so its
// stack can't be read off it. Then: odd or even picks the bottom; the rest picks which
// cards go above it, two of them (easy) or three (hard), and in what order.
void useMystery(int number) {
  if (number < 1 || number > 64) {
    tellTheNotebook("Val: that isn't a mystery number");
    return;
  }
  int mixed = ((number - 1) * 37 + 21) % 64;   // 0 to 63, each once
  int bottom = EXPLORER;
  if (mixed % 2 == 1) {
    bottom = CRUISE;
  }
  int which = mixed / 2;                       // 0 to 31

  // The orders, top first. Where one says AGGRESSIVE, the lamp's card goes: any one of
  // its three. Rows 0 to 5 are hard (three cards), 6 to 11 easy (two).
  const int ORDERS[12][3] = {
    {STARTLED, REPULSED, AGGRESSIVE}, {STARTLED, AGGRESSIVE, REPULSED},
    {REPULSED, STARTLED, AGGRESSIVE}, {REPULSED, AGGRESSIVE, STARTLED},
    {AGGRESSIVE, STARTLED, REPULSED}, {AGGRESSIVE, REPULSED, STARTLED},
    {STARTLED, AGGRESSIVE, NO_LAYER}, {AGGRESSIVE, STARTLED, NO_LAYER},
    {REPULSED, AGGRESSIVE, NO_LAYER}, {AGGRESSIVE, REPULSED, NO_LAYER},
    {STARTLED, REPULSED, NO_LAYER},   {REPULSED, STARTLED, NO_LAYER}};
  const int LAMP_CARDS[3] = {AGGRESSIVE, AFRAID, IN_LOVE};
  int order = which / 3;                       // 0 to 29: ten orders, each with three lamp cards
  int lampCard = LAMP_CARDS[which % 3];
  if (which >= 30) {
    order = which - 20;                        // 30 and 31: the two orders with no lamp card
  }

  for (int i = 0; i < 4; i++) {
    layers[i] = NO_LAYER;
  }
  int place = 0;                               // the next empty layer, from the top
  for (int i = 0; i < 3; i++) {
    int card = ORDERS[order][i];
    if (card == AGGRESSIVE) {
      card = lampCard;
    }
    if (card != NO_LAYER) {
      layers[place] = card;
      place = place + 1;
    }
  }
  layers[place] = bottom;
  mysteryRunning = true;
  tellTheNotebook("Val: running the mystery");
}

// Read what the notebook sends, a letter at a time, until the end of a line. It sends
// "GUESS" and four card numbers ("GUESS 1 2 5 0"), "MYSTERY" and a number
// ("MYSTERY 17"), "STOP", or "ASK" (who's there?).
void listenToTheNotebook() {
  // "while (true)" goes round until "return" leaves
  while (true) {
    int letter = nextLetter();
    if (letter < 0) {
      return;                              // no more letters for now
    }
    if (letter == '\n' || letter == '\r') {
      if (lineLength > 0) {
        line[lineLength] = 0;              // 0 marks the end of the words
        followTheLine();
      }
      lineLength = 0;
    } else if (lineLength < 39) {
      line[lineLength] = letter;
      lineLength = lineLength + 1;
    }
  }
}

// The next letter from the notebook, by cable or by radio, or -1 if none is waiting.
// Serial.available() is how many letters are waiting on the cable.
int nextLetter() {
  if (Serial.available() > 0) {
    return Serial.read();
  }
  return letterFromRadio();                // ValRadio
}

// Say something to the notebook, by cable and by radio, whichever is listening
void tellTheNotebook(const char* words) {
  Serial.println(words);
  sayByRadio(words);                       // ValRadio
}

// Do what the line says. sscanf reads numbers out of words, and says how many it found.
void followTheLine() {
  int a = 0;
  int b = 0;
  int c = 0;
  int d = 0;
  if (sscanf(line, "GUESS %d %d %d %d", &a, &b, &c, &d) >= 2) {
    int guess[4] = {a, b, c, d};
    useGuess(guess);
  } else if (sscanf(line, "MYSTERY %d", &a) == 1) {
    useMystery(a);
  } else if (strcmp(line, "STOP") == 0) {  // strcmp is 0 when two words are the same
    for (int i = 0; i < 4; i++) {
      layers[i] = NO_LAYER;
    }
    tellTheNotebook("Val: stopped");
  } else if (strcmp(line, "ASK") == 0) {
    // Who's there, and is it free? (It never says which stack it has.)
    if (!saidReady) {
      tellTheNotebook("Val: W8_Layers, starting up");
    } else if (layers[0] == NO_LAYER) {
      tellTheNotebook("Val: W8_Layers, ready for a stack");
    } else {
      tellTheNotebook("Val: W8_Layers, running a stack");
    }
  } else {
    tellTheNotebook("Val: I don't know that");
  }
}

// Send what Val feels to the notebook, twice a second (on the cable, the Serial Monitor
// shows it, at 115200 baud). Which layer drives is said only for a guess, never for the mystery.
void printWhatValFeels(float leftFelt, float aheadFelt, float rightFelt, int driver) {
  if (millis() - lastPrintMs < PRINT_EVERY_MS) {
    return;
  }
  lastPrintMs = millis();
  char words[80];                              // snprintf writes words into this row of letters
  if (mysteryRunning) {
    snprintf(words, sizeof(words), "Felt: left %.2f ahead %.2f right %.2f", leftFelt, aheadFelt, rightFelt);
  } else {
    snprintf(words, sizeof(words), "Felt: left %.2f ahead %.2f right %.2f  Driving: card %d",
             leftFelt, aheadFelt, rightFelt, driver);
  }
  tellTheNotebook(words);
}
