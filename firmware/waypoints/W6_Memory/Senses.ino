// =====================================================================
//  Senses: reading the sensor (the roundworm's: a Color Unit reads how blue the ground is)
// =====================================================================
// ValBox finds WHICH sensor is plugged in, and in which port. This tab asks it what
// it feels. Each kind of sensor is asked in its own way:
//   DLight Unit   light, in lux (the unit for how bright light looks to our eyes)
//   Color Unit    how blue the ground looks: the roundworm's food is blue tape
//                 (at this waypoint only; everywhere else, light)
//   Light Unit    light, as a voltage on a pin
//   ToF Unit      distance, in millimetres: how far away the nearest thing is
//
// Most sensors talk I2C: the way the Atom talks to its sensors over two wires, a bit
// like a phone line where each chip has its own number, its address. "Wire1" is the
// Atom's I2C line to its sensor ports. Inside a chip, each setting or reading has a
// number too: a register.
//
// Numbers written like 0x23 are in hexadecimal (base 16), the way chip makers write
// addresses and registers. 0x23 is 35 in ordinary numbers.
//
// This tab is the roundworm's own (waypoint 6). It is the same as every other waypoint
// sketch's Senses tab except for the Color Unit, which here looks down at the ground and
// reads how blue it is, as the earthworm's damp sense does (waypoint 3c). The lines that
// differ are marked NEW AT WAYPOINT 6. The common tab is in firmware/waypoints/common/.

// The ToF sensor needs dozens of settings sent before it can measure, so it uses a
// library: code someone else wrote and shared, for a job many sketches need. This
// one is Pololu's, in this sketch's src/VL53L0X folder (VL53L0X is the ToF's chip).
#include "src/VL53L0X/VL53L0X.h"

// =====================================================================
//  THESE MUST MATCH THE HARDWARE
// =====================================================================
// These come from the chips' data sheets. Changing them stops Val working.

// The DLight Unit
const int DLIGHT_ADDRESS = 0x23;                   // its usual address...
const int DLIGHT_OTHER_ADDRESS = 0x5C;             // ...and the one some boards use
const int DLIGHT_POWER_ON = 0x01;                  // command: switch on
const int DLIGHT_MEASURE_AGAIN_AND_AGAIN = 0x10;   // command: a new reading about every 120 ms

// The Color Unit (sees red, green, blue, and "clear": all colours together)
const int COLOR_ADDRESS = 0x29;
const int COLOR_COMMAND = 0x80;           // every register number is sent with this added
const int COLOR_ENABLE = 0x00;            // register: switch on, start measuring
const int COLOR_TIME = 0x01;              // register: how long each measurement takes
const int COLOR_GAIN = 0x0F;              // register: how strongly it amplifies
const int COLOR_CLEAR_LOW = 0x14;         // register: the clear reading, low byte first
const int COLOR_BLUE_LOW = 0x1A;          // register: the blue reading (NEW AT WAYPOINT 6)

// The Light Unit doesn't talk I2C: it puts a voltage on a pin (one of the Atom's
// metal connections; the number is its name, G32)
const int LIGHT_UNIT_PIN = 32;            // Port A's pin that can measure a voltage

// The ToF Unit
const long TOF_FARTHEST_MM = 2000;        // further than this (or nothing seen) counts as this

// ---- Remembered while Val runs ----
int sensorKind = NOTHING_FOUND;           // which kind ValBox found
int dlightAddress = DLIGHT_ADDRESS;       // which address the DLight answered at

// The ToF sensor, as the library sees it. "VL53L0X tof" makes an object: a variable
// that also has its own functions. A dot asks it to do one of its jobs, like
// tof.init(): "get yourself ready".
VL53L0X tof;

// Look in Port B, then A, then C, for a sensor.
// "ports" is an array: a row of values under one name. ports[0] is the first, PORT_B.
// "char" is one letter, like 'B'. "for" repeats the steps in { }, counting i from
// 0 to 2. As soon as a sensor is found, "return" ends the function, so the ports
// after it aren't checked.
void findTheSensor() {
  char ports[3] = {PORT_B, PORT_A, PORT_C};
  for (int i = 0; i < 3; i++) {
    int kind = findSensor(ports[i]);       // ValBox: what is in this port?
    if (kind != NOTHING_FOUND) {           // != means "is not"
      // NEW AT WAYPOINT 6: a Color Unit is read for how blue the ground looks
      if (kind == COLOR_UNIT) {
        kind = COLOR_BLUE;
      }
      sensorKind = kind;
      useSensor(kind, ports[i]);           // tell ValBox, for its setup screens
      startTheSensor();
      return;
    }
  }
  // No I2C sensor answered. A Light Unit can't answer, so the setting says
  // whether one is there.
  if (LIGHT_UNIT_IN_PORT_A) {
    sensorKind = LIGHT_UNIT;
    useSensor(LIGHT_UNIT, PORT_A);
    pinMode(LIGHT_UNIT_PIN, INPUT);        // the pin will be read, not written
    return;
  }
  useSensor(NOTHING_FOUND, PORT_B);        // ValBox will say no sensor was found
}

// Switch the sensor on and tell it how to measure
void startTheSensor() {
  if (sensorKind == DLIGHT_UNIT) {
    if (!isThere(dlightAddress)) {         // ! means "not"
      dlightAddress = DLIGHT_OTHER_ADDRESS;
    }
    sendToDLight(DLIGHT_POWER_ON);
    sendToDLight(DLIGHT_MEASURE_AGAIN_AND_AGAIN);
  }
  if (sensorKind == COLOR_BLUE) {         // NEW AT WAYPOINT 6: COLOR_BLUE
    writeColorRegister(COLOR_TIME, 0xC0);   // 64 steps of 2.4 ms: about 154 ms a measurement
    writeColorRegister(COLOR_GAIN, 1);      // amplify 4 times
    writeColorRegister(COLOR_ENABLE, 0x01); // power on
    delay(3);                               // wait 3 ms for it to wake
    writeColorRegister(COLOR_ENABLE, 0x03); // start measuring
  }
  if (sensorKind == DISTANCE_UNIT) {
    tof.setBus(&Wire1);                     // talk on the sensor ports' line (&: "this one")
    tof.setTimeout(100);                    // wait at most 100 ms for an answer
    tof.init();                             // send it all its settings
    tof.startContinuous();                  // measure again and again, about 30 times a second
  }
}

// Which sensor is Val using? Ask for its reading in the way that sensor
// understands. "return" hands the reading back and ends the function at once, so
// as soon as one kind matches, the checks below it are skipped. No sensor found:
// the reading is 0.
// The reading is in the sensor's own units: for light, bigger means brighter; for
// distance, bigger means further away.
long readSensor() {
  if (sensorKind == DLIGHT_UNIT) {
    return readDLight();
  }
  if (sensorKind == COLOR_BLUE) {
    return readColorBlue();                // NEW AT WAYPOINT 6: how blue, not how bright
  }
  if (sensorKind == LIGHT_UNIT) {
    return analogRead(LIGHT_UNIT_PIN);     // the pin's voltage, as 0 to 4095
  }
  if (sensorKind == DISTANCE_UNIT) {
    return readDistance();
  }
  return 0;
}

// DLight: ask for two bytes (whole numbers from 0 to 255; bigger numbers are sent
// as two bytes), the high one first. Together, divided by 1.2, they are the light
// in lux. If the DLight doesn't answer, the reading is 0.
long readDLight() {
  if (Wire1.requestFrom(dlightAddress, 2) != 2) {
    return 0;
  }
  int high = Wire1.read();
  int low = Wire1.read();
  return (long)((high * 256 + low) / 1.2 + 0.5);    // + 0.5 rounds to the nearest whole lux
}

// NEW AT WAYPOINT 6: how blue the ground looks, as thousandths of all the light the
// Color Unit sees (blue / clear). The food, blue tape, looks bluer than the floor.
// Dividing by the clear reading means a brighter or dimmer room doesn't change it
// much. No light at all: the reading is 0.
long readColorBlue() {
  long clear = readColorRegister(COLOR_CLEAR_LOW);
  long blue = readColorRegister(COLOR_BLUE_LOW);
  if (clear == 0) {
    return 0;                              // no light: can't tell a colour
  }
  return blue * 1000 / clear;
}

// Color Unit: one of its readings (clear, red, green or blue), from 0 to 65535.
// First say which register to read, then ask for two bytes, the low one first. If
// it doesn't answer, the reading is 0.
long readColorRegister(int reg) {
  Wire1.beginTransmission(COLOR_ADDRESS);
  Wire1.write(COLOR_COMMAND + 0x20 + reg);   // + 0x20: read the bytes after it too
  if (Wire1.endTransmission() != 0) {
    return 0;
  }
  if (Wire1.requestFrom(COLOR_ADDRESS, 2) != 2) {
    return 0;
  }
  int low = Wire1.read();
  int high = Wire1.read();
  return high * 256 + low;
}

// ToF: how far away the nearest thing is, in millimetres. It times light: the
// sensor sends out a flash of invisible light and measures how long it takes to
// bounce back (ToF stands for "time of flight"). Nothing seen, or no answer, counts
// as as far as it can see.
long readDistance() {
  long mm = tof.readRangeContinuousMillimeters();
  if (tof.timeoutOccurred()) {
    return TOF_FARTHEST_MM;
  }
  if (mm > TOF_FARTHEST_MM) {
    mm = TOF_FARTHEST_MM;
  }
  return mm;
}

// How much Val feels, from 0 to 1. Each sensor counts in its own units, and every
// room and lamp is different, so this uses the two readings from setup: the reading
// that counts as feeling nothing (the moon screen, or the small square) is 0, and the
// reading that counts as feeling it fully (the sun, or the big square) is 1, with a
// straight line in between. Less than nothing stays 0; more than full stays 1.
// This works even when full is the smaller number, as it is for distance (near is
// full). It is why the same PROCESS steps work with any of the sensors.
float howMuchFelt(long reading) {
  float span = fullReading - noneReading;
  if (span > -1 && span < 1) {             // && means "and"
    return 0;                              // nothing and full the same: nothing to feel
  }
  float felt = (reading - noneReading) / span;
  if (felt < 0) {
    felt = 0;
  }
  if (felt > 1) {
    felt = 1;
  }
  return felt;
}

// ---- Small helpers for talking I2C ----

// Does a chip answer at this address? Start a message, send nothing, and see if
// it replies (0 means it did).
bool isThere(int address) {
  Wire1.beginTransmission(address);
  return Wire1.endTransmission() == 0;     // == means "is equal to"
}

// Send the DLight a one-byte command
void sendToDLight(int command) {
  Wire1.beginTransmission(dlightAddress);
  Wire1.write(command);
  Wire1.endTransmission();
}

// Set one of the Color Unit's registers to a value
void writeColorRegister(int reg, int value) {
  Wire1.beginTransmission(COLOR_ADDRESS);
  Wire1.write(COLOR_COMMAND + reg);
  Wire1.write(value);
  Wire1.endTransmission();
}
