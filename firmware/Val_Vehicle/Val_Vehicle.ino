/*
  Val_Vehicle - a Braitenberg-style vehicle module with a face.

  Hardware: M5 Atom Matrix on an Atom Motion base
            continuous-rotation servo in S1
            up to 3 sensors, one each in Port A, B and C, any mix of:
              M5 Color Unit (TCS3472)  used as a light sensor
              M5 ToF Unit   (VL53L0X)  used as a distance sensor
              M5 DLight Unit (BH1750)  light, in lux
            and, if switched on below, in ports where no I2C sensor answers:
              M5 Reflective IR Unit or M5 Light Unit   Port A only (a level, on G32)
              M5 Key Unit              Port C (a button; its LED shows the wire's colour)
              M5 Mini PDM Unit         the port MIC_PORT names (a microphone: how loud)
            These can't say what they are, so Val only uses them where PORT_A_UNIT /
            ASSUME_KEY_ON_PORT_C / MIC_PORT say. Switch one "off" (x) in setup if it isn't there.
            The usual layout: Color or ToF in Port B, IR or Light Unit in Port A,
            Key in Port C.

  Keep all these files together in a folder named Val_Vehicle:
    Val_Vehicle.ino                        this file: wiring + behaviour
    Face.h / Face.cpp                      Val's face
    Canvas, Palette.h, Icons.h             drawing on the matrix: the picture, colours, setup icons
    ReflectiveIRSensor.h / .cpp            reflective IR (Port A, a level)
    LightUnitSensor.h / .cpp               Light Unit (Port A, a level)
    KeySensor.h / .cpp                     key (Port C)
    MicSensor.h / .cpp                     microphone (the port MIC_PORT names)
    Spikes.h / Spikes.cpp                  the wiring's spikes, shown while driving
    Static.h                               white static (into setup, and tuning back in)
    MotionServo.h / MotionServo.cpp        the servo
    PulseDrive.h / PulseDrive.cpp          the pulse drive (a trial; off unless PULSE_DRIVE is 1)
    Port.h                                 the three Grove ports
    I2CBus.h / I2CBus.cpp                  the sensors' shared I2C bus
    Sensor.h / Sensor.cpp                  parent class for all sensors
    ColorSensor.h / ColorSensor.cpp        light sensor
    DistanceSensor.h / DistanceSensor.cpp  distance sensor
    DLightSensor.h / DLightSensor.cpp      DLight (light in lux)
    Connection.h                           one wire from a sensor to the motor
    Neuron.h                               one nerve cell (Vehicles 4 and 5)
    Button.h                               short press / long press / hold
    SetupMode.h / SetupMode.cpp            the one-button setup screens

  What it does
  - Val says "Hello, my name is, Val".
  - Every sensor that is plugged in is wired to this module's servo.
  - Setup (mount side, then each wire's sign and calibration) runs the first time,
    or any time you hold the button for 2 seconds.
  - Plugging in a new sensor while running (or a different kind of sensor on a port
    that was set up before): Val looks surprised, then only that sensor's wire is
    set up. The other wires are kept.
  - Then the vehicle runs: the servo's speed is the sum of what every wire delivers.
  - The key is a bumper: on a + wire Val drives forwards until the key is pressed,
    then backwards; on a - wire, backwards until pressed, then forwards.
  - A Color Unit can feel light (any colour, the default) or one colour: magenta,
    yellow or cyan. Setup asks which, first (an L, or a block in the colour); the
    low and high points are then set on brightness. One sensor, one stimulus.
  - Vehicles 4 and 5: a wire can have one nerve cell on the way (see Connection.h and
    Neuron.h). In the wire, nothing gets through below its threshold (4b). Against
    the wire, the wire has a favourite level (4a). A neuron that listens to itself
    stays on (5). For now these are settings below (PORT_A_NEURON ...), not setup
    screens.
  - The face is for talking to people: hello, setup, surprise at a new sensor.
    While the wheel turns, the matrix shows spikes instead: one lane per sensor
    (green +, red -), and the wheel firing along the bottom row.
  - When it becomes clear which "emotion" the run is playing out, Val shows it.
    This module only knows its own wires and what its sensors feel (not whether
    the wires are crossed), so it reads the emotion from how the run goes:
      + wires, feeling it strongly at full speed (charging at it)  -> Angry, 3 s
      - wires, felt it, then it faded while speeding up (moving on) -> Curious, 3 s
      + wires, wheel stopped (it got away, into the dark)           -> Scared
      - wires, wheel stopped (it stays by what it loves)            -> Love
      both kinds, wheel stopped                                     -> Neutral
    The 3 s faces come and go during a run; the others come when the wheel has
    been still for a moment. Then Unsure after 30 s with no activity, Asleep
    after 60 s, Happy or Neutral when something happens.

  Libraries needed: FastLED, and VL53L0X by Pololu.
  Readings print on Serial at 115200 baud.
*/

#include <Wire.h>
#include <FastLED.h>
#include <Preferences.h>
#include "Face.h"
#include "Spikes.h"
#include "Button.h"
#include "MotionServo.h"
#include "PulseDrive.h"
#include "ColorSensor.h"
#include "DistanceSensor.h"
#include "ReflectiveIRSensor.h"
#include "LightUnitSensor.h"
#include "DLightSensor.h"
#include "KeySensor.h"
#include "MicSensor.h"
#include "Palette.h"
#include "Connection.h"
#include "SetupMode.h"

// ---------- Settings ----------
const bool SAVE_SETUP = false;        // true: remember mount, wiring and calibration after power-off
const bool ALLOW_REVERSE = false;     // true: a negative sum drives the wheel backwards
// uint8_t is a whole number from 0 to 255: 8 bits, no minus sign ("u" = unsigned).
// Its cousins work the same way: int16_t is -32768 to 32767, uint32_t is 0 to about 4 billion.
const uint8_t LED_BRIGHTNESS = 20;    // keep low: the matrix is very bright and gets warm

// Which units are plugged in. The ToF and Color Units say what they are, so Val finds
// them in any port by itself (usually Port B). The others can't, so say here which
// one is there. Change, then upload again. Val still uses an I2C sensor if one
// answers in that port.
#define NO_UNIT    0
#define IR_UNIT    1                  // M5 Reflective IR Unit
#define LIGHT_UNIT 2                  // M5 Light Unit
#ifndef PORT_A_UNIT
#define PORT_A_UNIT NO_UNIT           // NO_UNIT, IR_UNIT or LIGHT_UNIT: read as a level on G32
#endif
#ifndef ASSUME_KEY_ON_PORT_C
#define ASSUME_KEY_ON_PORT_C 0        // 1 = an M5 Key Unit in Port C
#endif
// The Mini PDM Unit (a microphone): which port it is in, 'A', 'B' or 'C', or NO_MIC.
// Val then checks it is really sending sound. How loud counts as the stimulus; the
// servos' whine (high-pitched) is mostly filtered out: see MIC_LOWPASS_HZ in MicSensor.h.
#define NO_MIC 0
#ifndef MIC_PORT
#define MIC_PORT NO_MIC
#endif

// The Color Unit's colours (used when its channel is magenta, yellow or cyan). Each
// colour's hue round the colour wheel (red 0, yellow 60, green 120, cyan 180, blue 240,
// magenta 300), and how many degrees away still count, a little, as that colour.
#ifndef MAGENTA_HUE
#define MAGENTA_HUE 300.0f
#endif
#ifndef YELLOW_HUE
#define YELLOW_HUE 60.0f
#endif
#ifndef CYAN_HUE
#define CYAN_HUE 180.0f
#endif
#ifndef HUE_WIDTH
#define HUE_WIDTH 90.0f
#endif

// Vehicles 4 and 5 (a test bench for now: these are set here, not in setup on the robot).
// A wire can have one nerve cell (see Connection.h and Neuron.h). For each port say
// where it sits:
//   Connection::NO_NEURON         sensor straight to motor (Vehicles 1 to 3)
//   Connection::IN_THE_WIRE       Vehicle 4b: nothing gets through below the threshold
//   Connection::AGAINST_THE_WIRE  Vehicle 4a: a favourite level, at the threshold
// THRESHOLD: 0 = the sensor's low point, 1 = its high point (the ones set in setup).
// Change, then upload again. The key ignores these.
#ifndef PORT_A_NEURON
#define PORT_A_NEURON Connection::NO_NEURON
#endif
#ifndef PORT_A_THRESHOLD
#define PORT_A_THRESHOLD 0.5f
#endif
#ifndef PORT_B_NEURON
#define PORT_B_NEURON Connection::NO_NEURON
#endif
#ifndef PORT_B_THRESHOLD
#define PORT_B_THRESHOLD 0.5f
#endif
#ifndef PORT_C_NEURON
#define PORT_C_NEURON Connection::NO_NEURON
#endif
#ifndef PORT_C_THRESHOLD
#define PORT_C_THRESHOLD 0.5f
#endif
// The same for every neuron:
#ifndef NEURON_GAIN
#define NEURON_GAIN 1.0f              // 1 = graded (fires harder the further above the threshold); 20 = all-or-none
#endif
#ifndef NEURON_TIME_MS
#define NEURON_TIME_MS 100.0f         // how quickly a neuron follows its input (about this many milliseconds)
#endif
#ifndef NEURON_SELF
#define NEURON_SELF 0.0f              // Vehicle 5: how much a neuron listens to itself. 0 = not at all.
#endif                                //   At least threshold + 1 / gain: once on, it stays on (memory).
#ifndef AGAINST_STRENGTH
#define AGAINST_STRENGTH 2.0f         // AGAINST_THE_WIRE: how strongly the neuron holds the wire back
#endif
// The nerve cell screens in setup (Vehicles 4 and 5): 1 = after each wire's
// calibration, set its cell on Val (place, threshold, strength, self); the settings
// above are then only where each wire starts. 0 = no cell screens (Vehicles 1 to 3).
#ifndef NEURONS_IN_SETUP
#define NEURONS_IN_SETUP 0
#endif

// The pulse drive (a TRIAL, 2026-11). 0 = the regular drive: the wiring sets the
// wheel's speed. 1 = the wiring sets how OFTEN the wheel pushes, like a jellyfish's
// bell pulsing faster or slower; each push is the same. The faces and the end of a
// run still follow what the wiring asks for, not the beats.
#ifndef PULSE_DRIVE
#define PULSE_DRIVE 0
#endif
#ifndef PULSE_BEATS_AT_FULL
#define PULSE_BEATS_AT_FULL 1.6f      // pushes a second when the wiring asks for full speed
#endif
// Which way the servo faces (2026-12-01). On the v31 frame the servo hangs on one side
// with its wheel in the middle of the frame, so it faces inward: a servo on Val's left
// turns like a right-hand wheel. 1 for that frame; 0 for a wheel on the outside of
// the frame (vechicles_v2). Setup's mount screen then shows the dot on the servo's side.
#ifndef SERVO_FACES_INWARD
#define SERVO_FACES_INWARD 1
#endif

#ifndef PULSE_SHAPE
#define PULSE_SHAPE PulseDrive::PUSH_GLIDE   // PUSH_GLIDE (more lifelike: owner, 2026-12-16) or ON_OFF (same average speed)
#endif

// Speed steps: a MEASURING mode (2026-12-15), for filming Val against a ruler.
// 1 = no setup and no wiring: each short press drives the wheel at the next speed in
// SPEED_STEPS_LIST for SPEED_STEP_MS, then stops. The matrix shows which step is next
// (one dot per step; amber while driving). A long press goes back to step 1.
// The wheel turns the way the last setup's mount screen said. See docs/measuring-val.md.
#ifndef SPEED_STEPS
#define SPEED_STEPS 0
#endif

const unsigned long UNSURE_AFTER_MS = 30000;   // no activity for this long -> Unsure
const unsigned long ASLEEP_AFTER_MS = 60000;   // ... and this long in total -> Asleep
const unsigned long SURPRISE_MS     = 3300;    // how long Val looks surprised at a new sensor
const unsigned long REST_AFTER_MS   = 1500;    // wheel still this long -> the run is over, face comes back
const float MOVING_SPEED = 0.05f;              // below this the wheel counts as still
const unsigned long MOMENT_MS = 3000;          // how long a face shows during a run
// Charging (Angry): feeling at least this much, wheel at least this fast, for this long
const float CHARGE_FEELING = 0.85f;
const float CHARGE_SPEED   = 0.8f;
const unsigned long CHARGE_MS = 1000;
// Moving on (Curious): felt at least this much, then this much less, while this much faster
const float NOTICE_FEELING = 0.6f;
const float FADE_BY        = 0.3f;
const float SPEED_UP_BY    = 0.2f;

// ---------- Hardware ----------
CRGB leds[25];
Face face(leds);
Spikes spikes(leds);                  // shown instead of the face while the wheel turns
Button button(39);                    // the Matrix screen is the button
MotionServo servo(1);                 // servo in S1
PulseDrive pulse;                     // off unless PULSE_DRIVE is 1

// ---------- Ports and the sensors that can go in them ----------
// Each port can hold either kind of sensor; whichever answers is used.
// To stop using a port, set its entry in USE_PORT to false.
const int PORT_COUNT = 3;
const bool USE_PORT[PORT_COUNT] = {true, true, true};
ColorSensor    colorSensor[PORT_COUNT]    = {ColorSensor(PORT_A), ColorSensor(PORT_B), ColorSensor(PORT_C)};
DistanceSensor distanceSensor[PORT_COUNT] = {DistanceSensor(PORT_A), DistanceSensor(PORT_B), DistanceSensor(PORT_C)};
DLightSensor   dLight[PORT_COUNT]         = {DLightSensor(PORT_A), DLightSensor(PORT_B), DLightSensor(PORT_C)};
ReflectiveIRSensor reflectiveIR(PORT_A);   // in Port A if PORT_A_UNIT says so
LightUnitSensor lightUnit(PORT_A);         // in Port A if PORT_A_UNIT says so
KeySensor key(PORT_C);                     // assumed in Port C when no I2C sensor answers
// the microphone, where MIC_PORT says (MIC_INDEX: its port's number, or -1 for none)
#if MIC_PORT == 'B'
MicSensor mic(PORT_B);
const int MIC_INDEX = 1;
#elif MIC_PORT == 'C'
MicSensor mic(PORT_C);
const int MIC_INDEX = 2;
#elif MIC_PORT == 'A'
MicSensor mic(PORT_A);
const int MIC_INDEX = 0;
#else
MicSensor mic(PORT_A);                     // no microphone: made, but never used
const int MIC_INDEX = -1;
#endif
const int PORT_A_INDEX = 0;
const int PORT_C_INDEX = 2;

// One wire per port. wires[i].sensor points at whichever sensor is in port i (or nothing).
Connection wires[PORT_COUNT];
const Connection::NeuronPlace PORT_NEURON[PORT_COUNT] = {PORT_A_NEURON, PORT_B_NEURON, PORT_C_NEURON};
const float PORT_THRESHOLD[PORT_COUNT] = {PORT_A_THRESHOLD, PORT_B_THRESHOLD, PORT_C_THRESHOLD};

// What each port was last set up with. A sensor of a different kind counts as new.
struct PortRecord {
  char type = 0;                      // 0 = never set up, else the sensor's typeCode()
  float weight = 1;
  long low = 0;
  long high = 0;
  uint8_t channel = 0;                // a Color Unit: what it feels (ColorSensor::Channel)
  // the wire's nerve cell, as set on the cell screens (NEURONS_IN_SETUP)
  bool neuronSet = false;
  uint8_t place = 0;
  float threshold = 0.5f;
  float gain = 1;
  float self = 0;
};
PortRecord record[PORT_COUNT];

// Which kinds of wire this module has (only wires that are set up and active).
// (Up here, before any function: the Arduino IDE writes a declaration for every
// function above the first one, and they need this type to exist already.)
enum Wiring { NO_WIRES, EXCITATORY_ONLY, INHIBITORY_ONLY, MIXED };

SetupMode setupMode(leds, servo);
Preferences saved;

unsigned long lastActivityMs = 0;
unsigned long lastSearchMs = 0;
unsigned long lastPrintMs = 0;
bool greetingDone = false;
bool surprisePending = false;         // a new sensor was found; setup starts after the surprise
unsigned long surpriseStartMs = 0;
Face::Expression lastPrinted = Face::TALKING;
bool showingSpikes = false;           // the matrix shows spikes, not the face
unsigned long lastMovingMs = 0;
bool inMoment = false;                // a face shown for a few seconds during a run
unsigned long momentEndsMs = 0;
// What this run has been like, for reading its emotion
float peakFeeling = 0;                // strongest feeling since it last moved on
float speedAtPeak = 0;
unsigned long chargingSinceMs = 0;    // 0 = not charging
bool canCharge = true;                // false after Angry, until the feeling drops

// Functions defined further down
void saveSetup();
void printWiring();
bool isSetUp(int i);

// =====================================================================
//  The wiring: add up what every wire delivers to the motor
// =====================================================================
// Each wire delivers weight x sensor value:
//   excitatory (+1): more stimulus -> more speed
//   inhibitory (-1): more stimulus -> less speed
// If there are only inhibitory wires, the motor needs something to slow down
// FROM, so it starts at full speed (bias = 1). Otherwise it starts at 0.
// The key is different: it is a bumper, and drives the wheel itself (see below).
float sumWires() {
  bool anyExcitatory = false;
  bool anyInhibitory = false;
  float total = 0;

  for (int i = 0; i < PORT_COUNT; i++) {
    if (!isSetUp(i) || !wires[i].isActive()) {
      continue;                        // a new sensor does nothing until it has been set up
    }
    if (wires[i].sensor == &key) {
      // + wire: forwards (+1) until pressed, then backwards (-1). - wire: the opposite.
      float pressed = wires[i].sensor->value();
      total += wires[i].weight * (1 - 2 * pressed);
      continue;                        // not counted for the bias
    }
    total += wires[i].output();
    if (wires[i].weight > 0) {
      anyExcitatory = true;
    }
    if (wires[i].weight < 0) {
      anyInhibitory = true;
    }
  }

  float bias = 0;
  if (anyInhibitory && !anyExcitatory) {
    bias = 1;
  }
  return bias + total;
}

// =====================================================================
//  Finding sensors
// =====================================================================
// A wire set up before on the cell screens: give it back its nerve cell
void restoreNeuron(int i) {
  if (!NEURONS_IN_SETUP || !record[i].neuronSet) {
    return;
  }
  wires[i].place = (Connection::NeuronPlace)record[i].place;
  wires[i].neuron.threshold = record[i].threshold;
  wires[i].neuron.gain = record[i].gain;
  wires[i].neuron.selfWeight = record[i].self;
}

// A Color Unit set up before in port i: give it back the channel it had
void restoreChannel(int i) {
  if (wires[i].sensor == &colorSensor[i]) {
    colorSensor[i].setChannel((ColorSensor::Channel)record[i].channel);
  }
}

// Look in port i for a sensor of either kind. Returns true if one was found.
// If the port was set up before with the same kind of sensor, its wiring and
// calibration come back; otherwise it will need setting up.
bool detectPort(int i) {
  wires[i].sensor = nullptr;
  if (!USE_PORT[i]) {
    return false;
  }
  if (colorSensor[i].begin()) {
    wires[i].sensor = &colorSensor[i];
  } else if (distanceSensor[i].begin()) {
    wires[i].sensor = &distanceSensor[i];
  } else if (dLight[i].begin()) {
    wires[i].sensor = &dLight[i];
  } else if (i == MIC_INDEX && mic.begin()) {
    wires[i].sensor = &mic;             // nothing answered: the microphone the settings name
  } else if (i == PORT_A_INDEX && PORT_A_UNIT == IR_UNIT && reflectiveIR.begin()) {
    wires[i].sensor = &reflectiveIR;    // nothing answered: the reflective IR the settings name
  } else if (i == PORT_A_INDEX && PORT_A_UNIT == LIGHT_UNIT && lightUnit.begin()) {
    wires[i].sensor = &lightUnit;       // nothing answered: the Light Unit the settings name
  } else if (i == PORT_C_INDEX && ASSUME_KEY_ON_PORT_C && key.begin()) {
    wires[i].sensor = &key;             // nothing answered: assume the key
  } else {
    return false;
  }
  if (record[i].type == wires[i].sensor->typeCode()) {
    restoreChannel(i);
    restoreNeuron(i);
    wires[i].weight = record[i].weight;
    wires[i].sensor->setCalibration(record[i].low, record[i].high);
  } else {
    wires[i].weight = 1;               // new here: starts as + until set up
  }
  return true;
}

bool isPlugged(int i) {
  return wires[i].sensor != nullptr && wires[i].sensor->isConnected();
}

bool isSetUp(int i) {
  return isPlugged(i) && record[i].type == wires[i].sensor->typeCode();
}

bool anyWireSetUp() {
  for (int i = 0; i < PORT_COUNT; i++) {
    if (isSetUp(i)) {
      return true;
    }
  }
  return false;
}

bool anyWireNeedsSetup() {
  for (int i = 0; i < PORT_COUNT; i++) {
    if (isPlugged(i) && !isSetUp(i)) {
      return true;
    }
  }
  return false;
}

// Is port i holding a unit Val only assumed (and might really be empty)?
// A key that has been pressed has proved it is there.
// (A microphone is never assumed: it proved it is there by sending sound, and if it
// goes quiet in a way only an empty port can, it says it has stopped answering.)
bool isAssumedUnit(int i) {
  if (wires[i].sensor == &reflectiveIR || wires[i].sensor == &lightUnit) {
    return true;
  }
  return wires[i].sensor == &key && !key.pinsKnown();
}

// An assumed unit's port might get an I2C sensor plugged in: if one answers, use it
void lookForI2CInstead(int i) {
  Sensor* found = nullptr;
  if (colorSensor[i].begin()) {
    found = &colorSensor[i];
  } else if (distanceSensor[i].begin()) {
    found = &distanceSensor[i];
  } else if (dLight[i].begin()) {
    found = &dLight[i];
  }
  if (found == nullptr) {
    if (wires[i].sensor == &reflectiveIR) {
      reflectiveIR.reclaimPins();       // the search borrowed the pins: give them back
    } else if (wires[i].sensor == &lightUnit) {
      lightUnit.reclaimPins();
    } else {
      key.reclaimPins();
    }
    return;
  }
  wires[i].sensor = found;
  wires[i].weight = 1;                  // new here: starts as + until set up
  if (record[i].type == found->typeCode()) {
    restoreChannel(i);
    restoreNeuron(i);
    wires[i].weight = record[i].weight;
    found->setCalibration(record[i].low, record[i].high);
  }
}

// Every 5 seconds, look in ports that have nothing working in them (or only an
// assumed unit, in case an I2C sensor has been plugged in instead)
void searchForSensors() {
  if (millis() - lastSearchMs < 5000) {
    return;
  }
  lastSearchMs = millis();
  for (int i = 0; i < PORT_COUNT; i++) {
    if (!isPlugged(i)) {
      detectPort(i);
    } else if (isAssumedUnit(i)) {
      lookForI2CInstead(i);
    }
  }
}

// A key wire drives backwards too, so the wheel must be allowed to reverse
bool reverseAllowed() {
  if (ALLOW_REVERSE) {
    return true;
  }
  for (int i = 0; i < PORT_COUNT; i++) {
    if (wires[i].sensor == &key && isSetUp(i) && wires[i].isActive()) {
      return true;
    }
  }
  return false;
}

// The key's LED shows its wire: green +, red -, off when not connected
void updateKeyLed() {
  if (wires[PORT_C_INDEX].sensor != &key) {
    return;
  }
  float w = wires[PORT_C_INDEX].weight;
  if (w > 0) {
    key.showColour(&Palette::GREEN);
  } else if (w < 0) {
    key.showColour(&Palette::RED);
  } else {
    key.showColour(nullptr);
  }
}

// =====================================================================
//  Setup screens
// =====================================================================
// full = true:  mount, then every plugged-in wire
// full = false: only the wires that have not been set up (new sensors)
void startSetup(bool full) {
  surprisePending = false;
  showingSpikes = false;               // setup owns the matrix now
  inMoment = false;
  Connection* toSetUp[PORT_COUNT];
  int count = 0;
  for (int i = 0; i < PORT_COUNT; i++) {
    if (!isPlugged(i)) {
      continue;
    }
    if (full || !isSetUp(i)) {
      toSetUp[count] = &wires[i];
      count++;
    }
  }
  if (full) {
    Serial.printf("Full setup: %d sensor(s)\n", count);
    if (count == 0) {
      Serial.println("No sensor found. Is it plugged in? A Light Unit, Reflective IR, Key or microphone can't say what it is: switch it on with PORT_A_UNIT, ASSUME_KEY_ON_PORT_C or MIC_PORT at the top of this sketch (Light Unit and Reflective IR: Port A only).");
    }
  } else {
    Serial.printf("Setup for %d new sensor(s)\n", count);
  }
  setupMode.start(toSetUp, count, full);
}

// A new sensor appeared: look surprised first, then set up just that wire
void reactToNewSensor() {
  surprisePending = true;
  surpriseStartMs = millis();
  lastActivityMs = millis();
  face.surprised();
  Serial.println("New sensor found!");
}

void finishSetup() {
  for (int i = 0; i < PORT_COUNT; i++) {
    if (isPlugged(i)) {
      record[i].type = wires[i].sensor->typeCode();
      record[i].weight = wires[i].weight;
      record[i].low = wires[i].sensor->lowPoint();
      record[i].high = wires[i].sensor->highPoint();
      record[i].channel = 0;
      if (wires[i].sensor == &colorSensor[i]) {
        record[i].channel = (uint8_t)colorSensor[i].channel();
      }
      record[i].neuronSet = NEURONS_IN_SETUP;
      record[i].place = (uint8_t)wires[i].place;
      record[i].threshold = wires[i].neuron.threshold;
      record[i].gain = wires[i].neuron.gain;
      record[i].self = wires[i].neuron.selfWeight;
    }
  }
  saveSetup();
  printWiring();
  face.tuneIn(Face::HAPPY);          // static settles into the face
  lastActivityMs = millis();
}

// The servo mount that means "the servo is on Val's left": the wheel faces left, unless
// the servo faces inward (its wheel in the middle), when it faces right.
MotionServo::Mount servoOnLeftMount() {
  if (SERVO_FACES_INWARD) {
    return MotionServo::RIGHT;
  }
  return MotionServo::LEFT;
}

void printWiring() {
  // the side the servo is on (what the mount screen's dot shows)
  const char* side = "right";
  if (setupMode.servoOnLeft()) {
    side = "left";
  }
  Serial.printf("Mount: %s\n", side);
  for (int i = 0; i < PORT_COUNT; i++) {
    if (!isPlugged(i)) {
      continue;
    }
    Serial.printf("  %s: %s, weight %+.0f, low %ld, high %ld\n", wires[i].sensor->portName(),
                  wires[i].sensor->typeName(), wires[i].weight,
                  wires[i].sensor->lowPoint(), wires[i].sensor->highPoint());
    if (wires[i].place != Connection::NO_NEURON) {
      Serial.printf("    %s: threshold %.2f, gain %.0f, self %.2f\n", Connection::placeName(wires[i].place),
                    wires[i].neuron.threshold, wires[i].neuron.gain, wires[i].neuron.selfWeight);
    }
  }
}

// =====================================================================
//  Saving (only when SAVE_SETUP is true)
// =====================================================================
void saveSetup() {
  if (!SAVE_SETUP) {
    return;
  }
  saved.begin("val", false);
  saved.putUChar("mount", (uint8_t)servo.mount());
  for (int i = 0; i < PORT_COUNT; i++) {
    if (record[i].type == 0) {
      continue;
    }
    char key[8];
    snprintf(key, sizeof(key), "t%d", i);
    saved.putUChar(key, (uint8_t)record[i].type);
    snprintf(key, sizeof(key), "w%d", i);
    saved.putFloat(key, record[i].weight);
    snprintf(key, sizeof(key), "l%d", i);
    saved.putLong(key, record[i].low);
    snprintf(key, sizeof(key), "h%d", i);
    saved.putLong(key, record[i].high);
    snprintf(key, sizeof(key), "c%d", i);
    saved.putUChar(key, record[i].channel);
    snprintf(key, sizeof(key), "n%d", i);
    uint8_t neuronSet = 0;                     // saved as a number: 1 = a neuron is set up
    if (record[i].neuronSet) {
      neuronSet = 1;
    }
    saved.putUChar(key, neuronSet);
    snprintf(key, sizeof(key), "np%d", i);
    saved.putUChar(key, record[i].place);
    snprintf(key, sizeof(key), "nt%d", i);
    saved.putFloat(key, record[i].threshold);
    snprintf(key, sizeof(key), "ng%d", i);
    saved.putFloat(key, record[i].gain);
    snprintf(key, sizeof(key), "ns%d", i);
    saved.putFloat(key, record[i].self);
  }
  saved.end();
}

void loadSetup() {
  if (!SAVE_SETUP) {
    return;
  }
  saved.begin("val", true);
  servo.setMount((MotionServo::Mount)saved.getUChar("mount", servoOnLeftMount()));
  for (int i = 0; i < PORT_COUNT; i++) {
    char key[8];
    snprintf(key, sizeof(key), "t%d", i);
    if (!saved.isKey(key)) {
      continue;
    }
    record[i].type = (char)saved.getUChar(key, 0);
    snprintf(key, sizeof(key), "w%d", i);
    record[i].weight = saved.getFloat(key, 1.0f);
    snprintf(key, sizeof(key), "l%d", i);
    record[i].low = saved.getLong(key, 0);
    snprintf(key, sizeof(key), "h%d", i);
    record[i].high = saved.getLong(key, 0);
    snprintf(key, sizeof(key), "c%d", i);
    record[i].channel = saved.getUChar(key, 0);
    snprintf(key, sizeof(key), "n%d", i);
    record[i].neuronSet = saved.getUChar(key, 0) != 0;
    snprintf(key, sizeof(key), "np%d", i);
    record[i].place = saved.getUChar(key, 0);
    snprintf(key, sizeof(key), "nt%d", i);
    record[i].threshold = saved.getFloat(key, 0.5f);
    snprintf(key, sizeof(key), "ng%d", i);
    record[i].gain = saved.getFloat(key, 1);
    snprintf(key, sizeof(key), "ns%d", i);
    record[i].self = saved.getFloat(key, 0);
  }
  saved.end();
}

// =====================================================================
//  Face: activity and idle
// =====================================================================
void noteActivity(const char* source) {
  lastActivityMs = millis();
  if (face.isTalking() || setupMode.active() || surprisePending) {
    return;
  }
  Face::Expression e = face.expression();
  if (e == Face::UNSURE || e == Face::ASLEEP) {
    if (esp_random() & 1) {                      // coin flip
      face.happy();
    } else {
      face.neutral();
    }
    Serial.printf("Activity (%s) -> woke up\n", source);
  }
}

void updateIdle() {
  if (face.isTalking() || showingSpikes || inMoment) {
    lastActivityMs = millis();
    return;
  }
  unsigned long idle = millis() - lastActivityMs;
  Face::Expression e = face.expression();
  if (idle >= ASLEEP_AFTER_MS) {
    if (e != Face::ASLEEP) {
      face.asleep();
    }
  } else if (idle >= UNSURE_AFTER_MS) {
    if (e != Face::UNSURE && e != Face::ASLEEP) {
      face.unsure();
    }
  }
}

// =====================================================================
//  The matrix: face or spikes
// =====================================================================
// Which kinds of wire this module has
Wiring wiringKind() {
  bool anyExcitatory = false;
  bool anyInhibitory = false;
  for (int i = 0; i < PORT_COUNT; i++) {
    if (!isSetUp(i) || !wires[i].isActive()) {
      continue;
    }
    if (wires[i].weight > 0) {
      anyExcitatory = true;
    }
    if (wires[i].weight < 0) {
      anyInhibitory = true;
    }
  }
  if (anyExcitatory && anyInhibitory) {
    return MIXED;
  }
  if (anyExcitatory) {
    return EXCITATORY_ONLY;
  }
  if (anyInhibitory) {
    return INHIBITORY_ONLY;
  }
  return NO_WIRES;
}

// How strongly this module feels its stimulus right now: its strongest wire, 0..1
float feeling() {
  float strongest = 0;
  for (int i = 0; i < PORT_COUNT; i++) {
    if (!isSetUp(i) || !wires[i].isActive()) {
      continue;
    }
    strongest = max(strongest, wires[i].sensor->value());
  }
  return strongest;
}

// The face that ends a run (when the wheel has been still for a moment).
// One module only knows the signs of its own wires, not whether they are crossed:
//   only + wires, stopped: nothing left to drive it, it got away -> Scared
//     (Vehicle 1 and Vehicle 2a end like this)
//   only - wires, stopped: it slowed right down next to what it feels -> Love
//   both, stopped: nothing to tell -> Neutral
Face::Expression restingFace() {
  Wiring w = wiringKind();
  if (w == EXCITATORY_ONLY) {
    return Face::SCARED;
  }
  if (w == INHIBITORY_ONLY) {
    return Face::LOVE;
  }
  return Face::NEUTRAL;
}

// A new run starts: forget what the last one was like
void startRunMemory(float feel, float speed) {
  peakFeeling = feel;
  speedAtPeak = speed;
  chargingSinceMs = 0;
  canCharge = true;
}

// Is the run showing an emotion right now? Returns the face, or NEUTRAL for "not yet".
//   + wires: feeling it strongly at full speed for a second -> charging at it -> Angry
//   - wires: felt it, then it faded while the wheel sped up  -> moving on -> Curious
Face::Expression emotionDuringRun(float feel, float speed, unsigned long now) {
  Wiring w = wiringKind();
  if (w == EXCITATORY_ONLY) {
    if (feel < 0.5f) {
      canCharge = true;                // it backed off: it can charge again
    }
    if (feel >= CHARGE_FEELING && speed >= CHARGE_SPEED) {
      if (chargingSinceMs == 0) {
        chargingSinceMs = now;
      }
      if (canCharge && now - chargingSinceMs >= CHARGE_MS) {
        canCharge = false;
        return Face::ANGRY;
      }
    } else {
      chargingSinceMs = 0;
    }
  }
  if (w == INHIBITORY_ONLY) {
    if (feel > peakFeeling) {
      peakFeeling = feel;
      speedAtPeak = speed;
    }
    bool fadedAway = feel <= peakFeeling - FADE_BY;
    bool spedUp = speed >= speedAtPeak + SPEED_UP_BY;
    if (peakFeeling >= NOTICE_FEELING && fadedAway && spedUp) {
      peakFeeling = feel;              // start watching for the next thing
      speedAtPeak = speed;
      return Face::CURIOUS;
    }
  }
  return Face::NEUTRAL;
}

// Hand the spikes what every set-up wire feels, and how fast the wheel goes
void feedSpikes(float sum) {
  int lane = 0;
  for (int i = 0; i < PORT_COUNT; i++) {
    if (!isSetUp(i) || !wires[i].isActive()) {
      continue;
    }
    spikes.setLane(lane, wires[i].sensor->value(), wires[i].weight);
    lane++;
  }
  spikes.setLanes(lane);
  float speed = sum;
  if (reverseAllowed() && speed < 0) {
    speed = -speed;                    // backwards still fires the wheel
  }
  spikes.setWheel(speed);
}

// Spikes while the wheel turns; the face for everything else
void updateDisplay(float sum) {
  bool talkingToPeople = face.isTalking() || surprisePending || !greetingDone;
  float speed = sum;
  if (reverseAllowed()) {
    speed = fabsf(sum);
  }
  bool moving = speed > MOVING_SPEED;
  float feel = feeling();
  unsigned long now = millis();

  if (talkingToPeople) {
    if (showingSpikes || inMoment) {
      showingSpikes = false;
      inMoment = false;
      Serial.println("Matrix: face");
    }
    face.update();
    return;
  }

  // A face shown during a run: when its time is up, back to spikes (or, if the
  // wheel has stopped meanwhile, the face that ends the run)
  if (inMoment && now >= momentEndsMs) {
    inMoment = false;
    if (moving) {
      showingSpikes = true;
      spikes.start();
      Serial.println("Matrix: spikes");
    } else {
      face.tuneIn(restingFace());
      Serial.println("Matrix: face");
    }
  }

  if (moving) {
    lastMovingMs = now;
    if (!showingSpikes && !inMoment) {
      showingSpikes = true;            // a new run
      spikes.start();
      startRunMemory(feel, speed);
      Serial.println("Matrix: spikes");
    }
  }

  if (showingSpikes) {
    Face::Expression e = emotionDuringRun(feel, speed, now);
    if (e != Face::NEUTRAL) {
      showingSpikes = false;
      inMoment = true;
      momentEndsMs = now + MOMENT_MS;
      face.tuneIn(e);
      Serial.printf("Matrix: face (%s, during the run)\n", Face::name(e));
    } else if (now - lastMovingMs >= REST_AFTER_MS) {
      showingSpikes = false;           // the run is over: static settles into its face
      face.tuneIn(restingFace());
      Serial.println("Matrix: face");
    }
  }

  if (showingSpikes || inMoment) {
    lastActivityMs = now;              // driving counts as activity
  }
  if (showingSpikes) {
    feedSpikes(sum);
    spikes.update();
  } else {
    face.update();
  }
}

void printStatus(float sum) {
  if (millis() - lastPrintMs < 500) {
    return;
  }
  lastPrintMs = millis();
  for (int i = 0; i < PORT_COUNT; i++) {
    if (isPlugged(i)) {
      Sensor* s = wires[i].sensor;
      if (wires[i].place != Connection::NO_NEURON) {
        // a wire with a neuron: what the sensor feels, how hard the neuron fires,
        // what gets through to the motor
        Serial.printf("%s %c %5ld (%.2f neuron %.2f -> %.2f x %+.0f)  ", s->portName(), s->typeCode(),
                      s->raw(), s->value(), wires[i].neuron.output(), wires[i].passed(),
                      wires[i].weight);
        continue;
      }
      Serial.printf("%s %c %5ld (%.2f x %+.0f)  ", s->portName(), s->typeCode(), s->raw(),
                    s->value(), wires[i].weight);
    }
  }
  const char* showing = Face::name(face.expression());   // what the matrix shows
  if (showingSpikes) {
    showing = "Spikes";
  }
  if (pulse.enabled()) {
    const char* beat = "wait";
    if (pulse.inBeat()) {
      beat = "BEAT";
    }
    Serial.printf("| sum %+.2f %s -> servo %d deg | %s\n", sum, beat, servo.angle(), showing);
    return;
  }
  Serial.printf("| sum %+.2f -> servo %d deg | %s\n", sum, servo.angle(), showing);
}

// =====================================================================
//  Setup / loop
// =====================================================================
void setup() {
  Serial.begin(115200);
  delay(200);
  button.begin();
  FastLED.addLeds<WS2812, 27, GRB>(leds, 25);
  FastLED.setBrightness(LED_BRIGHTNESS);
  FastLED.clear(true);

  servo.begin();
  servo.setAllowReverse(ALLOW_REVERSE);
  pulse.setEnabled(PULSE_DRIVE);
  pulse.setBeatsAtFull(PULSE_BEATS_AT_FULL);
  pulse.setShape(PULSE_SHAPE);
  if (pulse.enabled()) {
    Serial.printf("Pulse drive ON: %.1f beats a second at full, %s\n", PULSE_BEATS_AT_FULL,
                  PulseDrive::shapeName(PULSE_SHAPE));
  }

  ColorSensor::setHues(MAGENTA_HUE, YELLOW_HUE, CYAN_HUE, HUE_WIDTH);
  setupMode.setNeuronScreens(NEURONS_IN_SETUP);
  setupMode.setServoFacesInward(SERVO_FACES_INWARD);
  servo.setMount(servoOnLeftMount());  // to begin with: the servo on Val's left
  loadSetup();
  for (int i = 0; i < PORT_COUNT; i++) {
    wires[i].place = PORT_NEURON[i];   // Vehicles 4 and 5: each wire's neuron, from the settings
    wires[i].neuron.threshold = PORT_THRESHOLD[i];
    wires[i].neuron.gain = NEURON_GAIN;
    wires[i].neuron.timeMs = NEURON_TIME_MS;
    wires[i].neuron.selfWeight = NEURON_SELF;
    wires[i].against = AGAINST_STRENGTH;
    detectPort(i);
  }
  lastSearchMs = millis();

  face.sayHello();
  lastActivityMs = millis();
}

// ---------- Speed steps (the measuring mode, SPEED_STEPS 1) ----------
const float SPEED_STEPS_LIST[] = {0.05f, 0.10f, 0.15f, 0.20f, 0.30f, 0.40f, 0.50f, 0.70f, 1.00f};
const int SPEED_STEP_COUNT = sizeof(SPEED_STEPS_LIST) / sizeof(SPEED_STEPS_LIST[0]);
const unsigned long SPEED_STEP_WAIT_MS = 1000;   // after the press: time to take your hand away
const unsigned long SPEED_STEP_MS = 3000;        // how long each speed runs

int speedStep = 0;                 // which step runs next (0 = the first)
bool speedStepRunning = false;     // true from the press until the step has finished
unsigned long speedStepPressMs = 0;
bool speedStepsGreeted = false;    // the hello has finished
bool speedStepShownAmber = false;  // the dots have turned amber for this step
const CRGB STEP_WAITING = CRGB(180, 180, 200);   // Palette's white: the next step, waiting
const CRGB STEP_DRIVING = CRGB(255, 110, 0);     // Palette's amber: driving

// One dot per step, in reading order: step 3 = three dots
void drawSpeedStep(int step, const CRGB& colour) {
  FastLED.clear(false);             // all off (shown below)
  for (int n = 0; n <= step; n++) {
    leds[n] = colour;
  }
  FastLED.show();
}

void speedStepsLoop() {
  // ---- SENSE: the button ----
  Button::Event press = button.update(false);

  // ---- PROCESS and ACT ----
  if (!speedStepsGreeted) {
    face.update();                 // let Val say hello first
    if (!face.isTalking()) {
      speedStepsGreeted = true;
      Serial.printf("Speed steps: %d steps of %lu ms. Short press: run the next step. Long press: back to step 1.\n",
                    SPEED_STEP_COUNT, SPEED_STEP_MS);
      drawSpeedStep(speedStep, STEP_WAITING);
    }
  } else if (!speedStepRunning) {
    if (press == Button::LONG_PRESS) {
      speedStep = 0;
      Serial.println("Back to step 1");
      drawSpeedStep(speedStep, STEP_WAITING);
    } else if (press == Button::SHORT_PRESS) {
      speedStepRunning = true;
      speedStepShownAmber = false;
      speedStepPressMs = millis();
    }
  } else {
    unsigned long since = millis() - speedStepPressMs;
    float amount = SPEED_STEPS_LIST[speedStep];
    if (since < SPEED_STEP_WAIT_MS) {
      servo.drive(0);              // waiting for your hand to move away
    } else if (since < SPEED_STEP_WAIT_MS + SPEED_STEP_MS) {
      if (!speedStepShownAmber) {
        drawSpeedStep(speedStep, STEP_DRIVING);
        speedStepShownAmber = true;
      }
      servo.drive(amount);
    } else {
      servo.drive(0);
      Serial.printf("step %d of %d: %.0f%% for %lu ms, servo at %d deg\n", speedStep + 1, SPEED_STEP_COUNT,
                    amount * 100, SPEED_STEP_MS, servo.angle());
      speedStepRunning = false;
      speedStep = speedStep + 1;
      if (speedStep >= SPEED_STEP_COUNT) {
        speedStep = 0;             // all done: start again
        Serial.println("All steps done. The next press runs step 1.");
      }
      drawSpeedStep(speedStep, STEP_WAITING);
    }
  }
  servo.update();                  // the servo eases towards its speed, as in a normal run
}

// Every pass through loop() does three things, like every robot:
//   SENSE   read the sensors and the button
//   PROCESS decide what to do
//   ACT     drive the wheels, show it on the matrix, print to Serial
void loop() {
#if SPEED_STEPS
  speedStepsLoop();                // the measuring mode replaces everything below
  return;
#endif
  // ---- SENSE: every sensor, then the button ----
  // Sensors keep reading all the time, so the setup meter is live
  for (int i = 0; i < PORT_COUNT; i++) {
    if (wires[i].sensor != nullptr) {
      wires[i].sensor->update();
      if (wires[i].sensor->takeChange()) {
        noteActivity(wires[i].sensor->typeName());
      }
    }
  }

  Button::Event press = button.update(!setupMode.active() && greetingDone);

  if (setupMode.active()) {
    // ---- Setup screens own the matrix and the servo ----
    setupMode.handle(press);
    setupMode.update();
    if (setupMode.takeFinished()) {
      finishSetup();
    }
  } else {
    // ---- Normal running ----
    if (!greetingDone && !face.isTalking()) {
      greetingDone = true;
      if (!anyWireSetUp()) {
        startSetup(true);              // first time: full setup
      } else if (anyWireNeedsSetup()) {
        reactToNewSensor();            // saved setup, plus a new sensor
      }
    }

    if (press == Button::HOLD) {
      startSetup(true);
    } else if (press == Button::SHORT_PRESS || press == Button::LONG_PRESS) {
      noteActivity("button");
    }

    if (greetingDone && !setupMode.active()) {
      if (surprisePending) {
        if (millis() - surpriseStartMs >= SURPRISE_MS) {
          startSetup(false);           // just the new sensor's wire
        }
      } else {
        searchForSensors();
        if (anyWireNeedsSetup()) {
          reactToNewSensor();          // a new sensor was plugged in
        }
      }
    }

    // ---- PROCESS: add up what the wires ask for ----
    float sum = 0;
    if (greetingDone && !setupMode.active()) {
      sum = sumWires();
      // ---- ACT: drive the wheel ----
      servo.setAllowReverse(reverseAllowed());
      pulse.step(sum);                 // the pulse drive (if on) turns the speed into beats
      servo.drive(pulse.apply(sum));
    } else if (!setupMode.active()) {
      servo.drive(0);                  // stay stopped during the greeting
    }

    // ---- ACT: the face, then Serial ----
    updateDisplay(sum);
    updateIdle();
    printStatus(sum);

    if (!showingSpikes && face.expression() != lastPrinted) {
      lastPrinted = face.expression();
      Serial.printf("Face: %s\n", Face::name(lastPrinted));
    }
  }

  // ---- ACT, every pass: the key's light; the servo eases towards its new speed ----
  updateKeyLed();
  servo.update();
}
