// =====================================================================
//  Senses: three sensors, one in each port (the ant's), and a bump
// =====================================================================
// This tab is the ant's (waypoint 7), with one sense more: the Atom's own motion
// sensor, inside it, feels a bump (see the end of this tab). The ant reads one sensor
// in each of the Atom's three ports, and each port says which side it is on:
//   Port B   the left side      (the guide puts a DLight here, looking up)
//   Port A   straight ahead     (a ToF, looking forward)
//   Port C   the right side     (a DLight, looking up)
// Any sensor can go in any port: ValBox finds WHICH sensor is in each, and this tab
// reads it in the way that sensor understands:
//   DLight Unit   light, in lux (the unit for how bright light looks to our eyes)
//   Color Unit    light: all its colours together
//   Light Unit    light, as a voltage on a pin (Port A only)
//   ToF Unit      distance, in millimetres: how far away the nearest thing is
//
// The sensors talk I2C: a way for chips to send numbers to each other over two
// wires, a data wire and a clock wire. Each chip has an address, a number it answers
// to; and inside a chip, each thing you can read or set (a register) has a
// number too. The Atom has one line for its sensor ports, "Wire1"; with a sensor in
// each port, Wire1 is pointed at one port, then the next, before each is read. That
// is how two DLights, which answer at the same address, can both be used.

// The ToF sensor needs dozens of settings sent before it can measure, so it uses a
// library: code someone else wrote and shared, for a job many sketches need. This
// one is Pololu's, in this sketch's src/VL53L0X folder (VL53L0X is the ToF's chip).
#include "src/VL53L0X/VL53L0X.h"

// The newer Atom Matrix's motion sensor (its chip is a BMI270) also needs a library:
// SparkFun's "SparkFun BMI270 Arduino Library", installed from the Arduino IDE's Library
// Manager. (The older Atom Matrix has an MPU6886, read here without one.)
#include "SparkFun_BMI270_Arduino_Library.h"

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

// The Light Unit doesn't talk I2C: it puts a voltage on a pin (one of the Atom's
// metal connections; the number is its name, G32)
const int LIGHT_UNIT_PIN = 32;            // Port A's pin that can measure a voltage

// The ToF Unit
const long TOF_FARTHEST_MM = 2000;        // further than this (or nothing seen) counts as this

// =====================================================================
//  Remembered while Val runs
// =====================================================================
// LEFT, AHEAD and RIGHT (the main tab) name the three sensors; each array below
// holds one value for each, in that order.
const char PORT_OF[3] = {PORT_B, PORT_A, PORT_C};          // where each one is plugged in
int kindOf[3] = {NOTHING_FOUND, NOTHING_FOUND, NOTHING_FOUND};   // which kind ValBox found
int dlightAddress[3] = {DLIGHT_ADDRESS, DLIGHT_ADDRESS, DLIGHT_ADDRESS};

// A ToF for each port that might have one. "VL53L0X tof[3]" makes three objects: an
// object is a variable that also has its own functions. A dot asks it to do one of
// its jobs, like tof[AHEAD].init(): "get yourself ready".
VL53L0X tof[3];

// Look in each port for a sensor, and tell ValBox what is where, for its setup
// screens. "for" repeats the steps in { }, counting which from 0 to 2.
void findTheSensors() {
  for (int which = 0; which < 3; which++) {
    kindOf[which] = findSensor(PORT_OF[which]);   // ValBox: what is in this port?
  }
  // No I2C sensor answered in Port A. A Light Unit can't answer, so the setting says
  // whether one is there.
  if (kindOf[AHEAD] == NOTHING_FOUND && LIGHT_UNIT_IN_PORT_A) {
    kindOf[AHEAD] = LIGHT_UNIT;
    pinMode(LIGHT_UNIT_PIN, INPUT);        // the pin will be read, not written
  }
  useSensor(kindOf[LEFT], PORT_OF[LEFT]);           // wire 1: the left
  useSecondSensor(kindOf[AHEAD], PORT_OF[AHEAD]);   // wire 2: ahead
  useThirdSensor(kindOf[RIGHT], PORT_OF[RIGHT]);    // wire 3: the right
  for (int which = 0; which < 3; which++) {
    startTheSensor(which);
  }
}

// Switch one sensor on and tell it how to measure
void startTheSensor(int which) {
  int kind = kindOf[which];
  if (kind == DLIGHT_UNIT) {
    talkToPort(PORT_OF[which]);            // ValBox: point Wire1 at this port
    if (!isThere(DLIGHT_ADDRESS)) {        // ! means "not"
      dlightAddress[which] = DLIGHT_OTHER_ADDRESS;
    }
    sendToDLight(dlightAddress[which], DLIGHT_POWER_ON);
    sendToDLight(dlightAddress[which], DLIGHT_MEASURE_AGAIN_AND_AGAIN);
  }
  if (kind == COLOR_UNIT) {
    talkToPort(PORT_OF[which]);
    writeColorRegister(COLOR_TIME, 0xC0);   // 64 steps of 2.4 ms: about 154 ms a measurement
    writeColorRegister(COLOR_GAIN, 1);      // amplify 4 times
    writeColorRegister(COLOR_ENABLE, 0x01); // power on
    delay(3);                               // wait 3 ms for it to wake
    writeColorRegister(COLOR_ENABLE, 0x03); // start measuring
  }
  if (kind == DISTANCE_UNIT) {
    talkToPort(PORT_OF[which]);
    tof[which].setBus(&Wire1);              // talk on the sensor ports' line (&: "this one")
    tof[which].setTimeout(100);             // wait at most 100 ms for an answer
    tof[which].init();                      // send it all its settings
    tof[which].startContinuous();           // measure again and again, about 30 times a second
  }
}

// One sensor's reading, in its own units: for light, bigger means brighter; for
// distance, bigger means further away. "return" hands the reading back and ends the
// function at once. No sensor in that port: the reading is 0.
long readSensor(int which) {
  int kind = kindOf[which];
  if (kind == LIGHT_UNIT) {
    return analogRead(LIGHT_UNIT_PIN);     // the pin's voltage, as 0 to 4095
  }
  if (kind == NOTHING_FOUND) {
    return 0;
  }
  talkToPort(PORT_OF[which]);              // the I2C sensors: point Wire1 at this port first
  if (kind == DLIGHT_UNIT) {
    return readDLight(dlightAddress[which]);
  }
  if (kind == COLOR_UNIT) {
    return readColorLight();
  }
  if (kind == DISTANCE_UNIT) {
    return readDistance(which);
  }
  return 0;
}

// DLight: ask for two bytes (whole numbers from 0 to 255; bigger numbers are sent
// as two bytes), the high one first. Together, divided by 1.2, they are the light
// in lux. If the DLight doesn't answer, the reading is 0.
long readDLight(int address) {
  if (Wire1.requestFrom(address, 2) != 2) {   // != means "is not"
    return 0;
  }
  int high = Wire1.read();
  int low = Wire1.read();
  return (long)((high * 256 + low) / 1.2 + 0.5);    // + 0.5 rounds to the nearest whole lux
}

// Color Unit: its "clear" reading sees every colour together, so it says how bright
// it is, from 0 to 65535. First say which register to read, then ask for two bytes,
// the low one first. If it doesn't answer, the reading is 0.
long readColorLight() {
  Wire1.beginTransmission(COLOR_ADDRESS);
  Wire1.write(COLOR_COMMAND + 0x20 + COLOR_CLEAR_LOW);   // + 0x20: read the bytes after it too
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
long readDistance(int which) {
  long mm = tof[which].readRangeContinuousMillimeters();
  if (tof[which].timeoutOccurred()) {
    return TOF_FARTHEST_MM;
  }
  if (mm > TOF_FARTHEST_MM) {
    mm = TOF_FARTHEST_MM;
  }
  return mm;
}

// How much Val feels, from 0 to 1, between the two readings from setup: "none"
// (the moon, or the small square) is 0, "full" (the sun, or the big square) is 1,
// with a straight line in between. Less than nothing stays 0; more than full stays
// 1. This works even when full is the smaller number, as it is for distance (near
// is full). The values in ( ) are what the function is handed: each sensor's own
// reading and setup readings.
float howMuchFelt(long reading, long none, long full) {
  float span = full - none;
  if (span > -1 && span < 1) {             // && means "and"
    return 0;                              // nothing and full the same: nothing to feel
  }
  float felt = (reading - none) / span;
  if (felt <= 0) {
    felt = 0;                              // (<= also tidies -0, which distance can give, into 0)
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

// Send a DLight a one-byte command
void sendToDLight(int address, int command) {
  Wire1.beginTransmission(address);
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

// =====================================================================
//  The bump: the Atom's own motion sensor
// =====================================================================
// Inside the Atom is a motion sensor (an IMU: inertial measurement unit). It feels
// which way is down, and every push and jolt: it measures acceleration, how fast Val's
// speed is changing, in g (1 g is the pull of the Earth). A bump is a sudden change:
// Val stops dead, or is knocked sideways. It shares the Atom's inside line, "Wire",
// with the Motion.

// ---- These must match the hardware ----
const int IMU_ADDRESS = 0x68;             // both chips answer here
// Which of the sensor's three directions (0 = x, 1 = y, 2 = z) points across Val, and
// which way. Found on Val with the Matrix at the back (owner, 2026-11): x, pointing
// left. With the Atom in the middle of the joined frame, check it: tools/IMU_Test.
const int SIDEWAYS_AXIS = 0;
const int HIT_ON_RIGHT = 1;               // knocked from the right, x goes up: +1 (else -1)

// ---- Change these and see ----
const float BUMP_G = 0.6;                 // a sudden change bigger than this is a bump
// A knock rebounds: the reading swings back the other way just after it. So for this
// long after a bump, in milliseconds, another one doesn't count.
const unsigned long BUMP_SETTLES_MS = 300;

// ---- Remembered while Val runs ----
BMI270 imu;                               // the newer chip, through its library
bool newerChip = false;                   // which chip answered
bool olderChip = false;
float steady[3] = {0, 0, 1};              // the reading, followed slowly (gravity, not jolts)
unsigned long lastBumpMs = 0;             // when Val was last bumped (0 = not yet)
int bumpSide = 0;                         // where from: -1 the left, 0 ahead, +1 the right

// Find the motion sensor and get it ready
void startBumpSense() {
  if (imu.beginI2C(IMU_ADDRESS, Wire) == BMI2_OK) {
    newerChip = true;
    Serial.println("Bump sense: BMI270");
  } else if (startOlderChip()) {
    olderChip = true;
    Serial.println("Bump sense: MPU6886");
  } else {
    Serial.println("Bump sense: NOT found");
  }
}

// Read the motion sensor, and remember a bump. A bump is the difference between the
// reading now and the steady one; its sideways part says which side it came from.
void feelForBump() {
  float g[3];
  if (!readAcceleration(g)) {
    return;
  }
  float change = 0;
  float sideways = 0;
  for (int k = 0; k < 3; k++) {
    float sudden = g[k] - steady[k];
    change = change + sudden * sudden;
    if (k == SIDEWAYS_AXIS) {
      sideways = sudden * HIT_ON_RIGHT;
    }
    steady[k] = steady[k] + 0.2 * sudden;   // follow slowly
  }
  change = sqrt(change);                     // how big the change is, whatever its way
  if (change > BUMP_G && !bumpedWithin(BUMP_SETTLES_MS)) {
    lastBumpMs = millis();
    bumpSide = 0;                            // ahead, unless it was mostly sideways
    if (sideways > change / 2) {
      bumpSide = 1;
    }
    if (sideways < -change / 2) {
      bumpSide = -1;
    }
  }
}

// Was Val bumped in the last few milliseconds? (No bump yet: no.) && means "and".
bool bumpedWithin(unsigned long ms) {
  return lastBumpMs > 0 && millis() - lastBumpMs < ms;
}

// Where the last bump came from: -1 the left, 0 ahead, +1 the right
int whereWasTheBump() {
  return bumpSide;
}

// The three accelerations, in g, from whichever chip answered. Hands back false if
// there's nothing to read.
bool readAcceleration(float g[3]) {
  if (newerChip) {
    if (imu.getSensorData() != BMI2_OK) {
      return false;
    }
    g[0] = imu.data.accelX;
    g[1] = imu.data.accelY;
    g[2] = imu.data.accelZ;
    return true;
  }
  if (olderChip) {
    return readOlderChip(g);
  }
  return false;
}

// The older chip, read directly from its data sheet (not yet tried on a real one)
bool startOlderChip() {
  Wire.beginTransmission(IMU_ADDRESS);
  Wire.write(0x75);                        // register: who am I?
  Wire.endTransmission(false);
  if (Wire.requestFrom(IMU_ADDRESS, 1) != 1) {
    return false;
  }
  if (Wire.read() != 0x19) {               // an MPU6886 answers 0x19
    return false;
  }
  Wire.beginTransmission(IMU_ADDRESS);
  Wire.write(0x6B);                        // register: power
  Wire.write(0x00);                        // wake up
  Wire.endTransmission();
  delay(10);
  Wire.beginTransmission(IMU_ADDRESS);
  Wire.write(0x1C);                        // register: accelerometer range
  Wire.write(0x10);                        // up to 8 g: 4096 counts for each g
  Wire.endTransmission();
  return true;
}

bool readOlderChip(float g[3]) {
  Wire.beginTransmission(IMU_ADDRESS);
  Wire.write(0x3B);                        // the six acceleration bytes start here
  Wire.endTransmission(false);
  if (Wire.requestFrom(IMU_ADDRESS, 6) != 6) {
    return false;
  }
  for (int k = 0; k < 3; k++) {
    int high = Wire.read();
    int low = Wire.read();
    int counts = (int16_t)(high * 256 + low);   // int16_t: a whole number that can be negative
    g[k] = counts / 4096.0;
  }
  return true;
}

