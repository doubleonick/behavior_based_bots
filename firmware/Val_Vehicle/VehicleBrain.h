/*
  VehicleBrain - what Val decides.

  Every time round loop():
    SENSE   (the sketch)  reads every sensor and fills in one WireReading per port
    PROCESS (here)        adds up what every wire delivers: how fast the wheel should turn
    ACT     (the sketch)  turns that into the wheel's speed

  This is the only part that decides. It never reads a sensor or moves a servo itself:
  readings come in, a speed goes out. That is what lets the digital Val in the guide
  run the very same brain, line for line (web/brain/vehicleBrain.js), and the tests
  check the two give the same answers (tests/brain/).
*/
#pragma once
#include "Connection.h"

// What one wire brings the brain this moment
struct WireReading {
  bool  inUse    = false;   // the wire is set up and its sensor is plugged in
  bool  isBumper = false;   // the Key: a bumper, not a sense
  float felt     = 0;       // what the sensor feels, 0..1 (the Key: 1 = pressed)
};

// How fast the wheel should turn: 1 = full speed forwards, -1 = full speed backwards.
// wires: the wiring (each wire's sign, and its neuron if it has one).
// nowMs: the time now in milliseconds, for the neurons.
float decideSpeed(Connection wires[], const WireReading readings[], int count, unsigned long nowMs);
