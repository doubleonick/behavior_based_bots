/*
  ValBox - the parts of Val kept out of sight.

  A Val sketch does three things itself, in plain code you can read:
    SENSE    read the sensor            (its Senses tab)
    PROCESS  decide how fast to go      (its main tab)
    ACT      turn the wheel             (its Wheel tab)

  Everything else is in this box:
    - the face, and the spikes while Val drives
    - the setup screens (hold the button 2 s): the wire's sign, what counts as
      feeling nothing and feeling it fully, (waypoint 5) the nerve cell's level, and
      (waypoint 6) how much the cell listens to itself
    - the button: short press, long press, hold
    - finding which sensor is in which port
    - remembering the setup when Val is switched off

  The box never reads a sensor for the sketch and never moves the wheel itself.
  It is handed numbers, and it fills in the setup's choices in the sketch's own
  variables (wireSign, noneReading, fullReading, wheelDirection, cellLevel,
  cellListens).

  You don't need to read this box to understand what Val decides. You can, though:
  it is all in the sketch's src/ValBox folder. The Arduino IDE compiles everything in
  src/ but doesn't open it as tabs, so the sketch shows only its own three.
  These files are copies: the originals are in firmware/shared/, copied in by
  firmware/sync_shared.py. Edit the originals, never the copies.
*/
#pragma once
#include <Arduino.h>
#include <Wire.h>
#include "robot_config.h"   // numbers the real Val and the digital Val share

// ---------------------------------------------------------------------
//  The setup's choices. The SKETCH makes these variables (in its main tab);
//  the setup screens change them, and the box remembers them.
// ---------------------------------------------------------------------
extern int  wireSign;         // +1 excitatory, -1 inhibitory, 0 not connected
extern long noneReading;      // the sensor's reading that counts as feeling nothing (dark; far)
extern long fullReading;      // the sensor's reading that counts as feeling it fully (bright; near)
extern int  wheelDirection;   // +1: forward is towards angle 180; -1: towards 0

// A second sense, for a sketch with two wires into its wheel (Vehicle 3c). A sketch
// with one sense doesn't make these; the box then has its own, unused.
extern int  wireSign2;
extern long noneReading2;
extern long fullReading2;

// A third sense, for a sketch with three (the ant's potential field, waypoint 7). On
// the field's setup screens, + is pull, - is push, x is off.
extern int  wireSign3;
extern long noneReading3;
extern long fullReading3;

// A nerve cell on the wire (waypoint 5): the level it answers to, 0..1 of what the
// sensor feels. A sketch with a cell makes this variable and calls useCell() in
// setup(); the setup screens then end with one more screen, to set the level.
extern float cellLevel;

// A nerve cell that listens to itself (waypoint 6): how much of what it fired a moment
// ago it hears again. A sketch with one makes this variable and calls useListeningCell()
// in setup(); the setup screens then end with the listening screen: a ring going round
// the cell, three choices, nothing going round (not at all, 0), dim (a little,
// LISTEN_A_LITTLE: the memory fades) and bright (a lot, LISTEN_A_LOT: it holds).
extern float cellListens;
const float LISTEN_A_LITTLE = 0.97f;
const float LISTEN_A_LOT    = 1.2f;

// ---------------------------------------------------------------------
//  Ports and the kinds of sensor the box can find
// ---------------------------------------------------------------------
const char PORT_A = 'A';      // on the Atom Matrix: G26, G32
const char PORT_B = 'B';      // on the Atom Motion: G23, G33
const char PORT_C = 'C';      // on the Atom Motion: G19, G22

const int NOTHING_FOUND = 0;
const int DLIGHT_UNIT   = 1;  // light, in lux
const int COLOR_UNIT    = 2;  // light through red, green, blue and clear filters
const int DISTANCE_UNIT = 3;  // ToF
const int LIGHT_UNIT    = 4;  // can't say what it is: the sketch's setting assumes it
const int COLOR_BLUE    = 5;  // a Color Unit read for how blue it looks (damp ground), not light

// Button presses
const int NO_PRESS    = 0;
const int SHORT_PRESS = 1;    // changes a choice on the setup screens
const int LONG_PRESS  = 2;    // confirms it
const int HOLD        = 3;    // held 2 s: starts setup

// ---------------------------------------------------------------------
//  What the sketch calls
// ---------------------------------------------------------------------
// In setup(): Serial, the LEDs and the button; loads the saved setup; Val says hello.
void startVal();

// Is there an I2C sensor in this port, and what kind? Tries both wire orders. When it
// finds one, Wire1 is left talking to that port, ready for the sketch to use.
int findSensor(char port);

// Tell the box which sensor the sketch is using (for the setup screens' pictures and
// meter, and to know when a different sensor has been plugged in since last time).
void useSensor(int kind, char port);

// A second sense (Vehicle 3c): its kind and port, for the setup screens' second wire
void useSecondSensor(int kind, char port);

// A third sense (waypoint 7): its kind and port, for the setup screens' third wire.
// The top row's dots stand for the wires left to right: with three, the first is on
// the left, the second in the middle, the third on the right.
void useThirdSensor(int kind, char port);

// Two wheels, S1 left and S2 right, each fixed on its side (waypoint 7): setup has no
// screen for which side the servo is on
void useTwoWheels();

// The signs are the sketch's, not the child's (waypoint 8: each card fixes its own): setup
// skips the + / - / x screen and only calibrates each sense
void useFixedSigns();

// The sketch has a nerve cell on its wire: add the cell's screen to setup
void useCell();

// The sketch's nerve cell listens to itself: add the listening screen to setup
void useListeningCell();

// Two sensors in two ports share the Atom's one sensor line, Wire1: point it at a
// port before reading the sensor there. (findSensor() remembers each port's wire order.)
void talkToPort(char port);

// The button, once per loop
int readButton();

// Val's own business: saying hello, and the setup screens. Returns true while it is
// busy; the sketch then leaves the matrix alone and drives the wheel at
// setupWheelSpeed() (the mount screen turns it slowly, to show which way is forward).
// reading = the sensor's own number now, for the setup's nothing and full points.
bool valIsBusy(int press, long reading);
bool valIsBusyWithTwo(int press, long reading, long reading2);   // two senses
bool valIsBusyWithThree(int press, long reading, long reading2, long reading3);   // three
float setupWheelSpeed();

// The face (or the spikes while the wheel turns), once per loop when Val isn't busy.
// felt = 0..1, speed = what the wiring asks the wheel for.
void showVal(float felt, float speed);
void showValWithTwo(float felt, float felt2, float speed);       // two senses
// three senses and two wheels (each -1..1, negative backwards): the spikes show both wheels
void showValWithThree(float felt, float felt2, float felt3, float leftSpeed, float rightSpeed);

// The names of things, for Serial
// Only Val's face, never the wiring (waypoint 8: nothing may give the layers away): Unsure
// while Val waits for something to do, Neutral while it drives
void showFaceOnly(bool driving);

// Happy: the notebook has joined Val, which waits for something to do (waypoint 8)
void showHappyFace();

// Val's name for Bluetooth (waypoint 8): two blue figures, one after the other, 00 to FF
void showName(int name);

const char* sensorName(int kind);
