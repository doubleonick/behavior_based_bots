/*
  MicSensor - the M5 Mini PDM Unit (an SPM1423 microphone): how loud it is.

  Not an I2C sensor, so it cannot say what it is: a sketch only uses one in the port
  its settings name (Val_Vehicle: MIC_PORT). It then checks that something is really
  sending sound: an empty port sends nothing that changes, so begin() says no.

  How a PDM microphone talks: the Atom sends it a clock (about 1.4 million ticks a
  second) on one wire, and the microphone answers on the other wire with one bit per
  tick: more 1s when the air is pushed one way, more 0s the other. The ESP32's I2S
  hardware turns that stream into ordinary sound samples, 22050 a second.
  Only one PDM microphone per Atom (only the first I2S unit can read PDM), so a
  two-module Val has one per module: one ear each side.

  The wires (from M5Stack's PDM example for the Core, data on G21 and clock on G22,
  i.e. the yellow wire is data and the white is clock; not yet tried on Val):
     Port A: data G26, clock G32     Port B: data G33, clock G23
     Port C: data G19, clock G22
  If begin() hears nothing, try MIC_WIRES_SWAPPED 1.

  What Val hears: the loudness of the sound below a cut-off (MIC_LOWPASS_HZ; 0 = all
  of it), so the whine of Val's own servos, which is mostly higher, counts less.
  firmware/tools/Mic_Test is for finding where that cut-off should be.
  Raw reading: (decibels below the loudest possible + 90) x 10, so 0 = silence,
  900 = as loud as it can measure. Calibrated in setup: "low" quiet, "high" loud.
*/
#pragma once
#include <Arduino.h>
#include "Sensor.h"

#ifndef MIC_WIRES_SWAPPED
#define MIC_WIRES_SWAPPED 0           // 1 = the clock is on the yellow wire, data on the white
#endif
#ifndef MIC_LOWPASS_HZ
#define MIC_LOWPASS_HZ 400.0f         // hear only below this (0 = everything). A guess: measure with Mic_Test
#endif

class MicSensor : public Sensor {
public:
  static const uint32_t SAMPLE_RATE = 22050;

  explicit MicSensor(const Port& port) : Sensor(port) {}

  bool begin() override;
  char typeCode() const override { return 'M'; }
  const char* typeName() const override { return "microphone"; }
  float meterLevel() const override;
  void reclaimPins();                 // after an I2C search used the port: give the pins back to the microphone
  float levelDb() const { return _db; }   // the last loudness, in decibels below the loudest (0 = loudest)

protected:
  bool readRaw(long& out) override;
  uint32_t readIntervalMs() const override { return 25; }
  long fullScale() const override { return 900; }
  long defaultLow() const override { return 300; }    // -60 dB: a quiet room (a guess)
  long defaultHigh() const override { return 650; }   // -25 dB: a clap nearby (a guess)

private:
  int yellowPin() const;                              // the unit's yellow and white wires, in this port
  int whitePin() const;
  int dataPin() const;
  int clockPin() const;
  bool startHardware();
  int readSamples(int16_t* buf, int maxCount);        // what has arrived since last time
  float filter(float x);                              // take away the steady part, then the high part

  bool _started = false;
  float _db = -90;
  int _stillReads = 0;                                // readings in a row with no wobble at all
  // the filters' memory
  float _dcIn = 0, _dcOut = 0;                        // a slow high-pass: takes away the steady offset
  float _b0 = 1, _b1 = 0, _b2 = 0, _a1 = 0, _a2 = 0;  // the low-pass (a "biquad")
  float _x1 = 0, _x2 = 0, _y1 = 0, _y2 = 0;
};
