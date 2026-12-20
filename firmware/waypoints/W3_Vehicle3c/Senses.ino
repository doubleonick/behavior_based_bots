// =====================================================================
//  Senses: reading two sensors, light and damp
// =====================================================================
// This tab is the earthworm's own. Every other waypoint sketch has the same Senses
// tab, with one sensor; the earthworm has two senses on each half of Val:
//   light   a DLight Unit (or a Light Unit in Port A), looking out
//   damp    a Color Unit pointing down at the ground: damp ground is the cyan or
//           blue tape, so "damp" is how blue the ground looks
// ValBox finds WHICH sensor is in WHICH port. This tab reads each one.
//
// Most sensors talk I2C: the way the Atom talks to its sensors over two wires, a bit
// like a phone line where each chip has its own number, its address. "Wire1" is the
// Atom's I2C line to its sensor ports. Inside a chip, each setting or reading has a
// number too: a register. With two sensors in two ports, Wire1 is pointed at one
// port, then the other, before each is read.
//
// Numbers written like 0x23 are in hexadecimal (base 16), the way chip makers write
// addresses and registers. 0x23 is 35 in ordinary numbers.

// =====================================================================
//  THESE MUST MATCH THE HARDWARE
// =====================================================================
// These come from the chips' data sheets. Changing them stops Val working.

// The DLight Unit (light in lux: the unit for how bright light looks to our eyes)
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
const int COLOR_BLUE_LOW = 0x1A;          // register: the blue reading, low byte first

// The Light Unit doesn't talk I2C: it puts a voltage on a pin (one of the Atom's
// metal connections; the number is its name, G32)
const int LIGHT_UNIT_PIN = 32;            // Port A's pin that can measure a voltage

// ---- Remembered while Val runs ----
int lightKind = NOTHING_FOUND;            // which light sensor ValBox found
char lightPort = PORT_B;                  // and where
bool dampFound = false;                   // is there a Color Unit for damp?
char dampPort = PORT_C;                   // and where
int dlightAddress = DLIGHT_ADDRESS;       // which address the DLight answered at

// Look in Port B, then A, then C, for a light sensor (a DLight) and a damp sensor
// (a Color Unit). "ports" is an array: a row of values under one name. ports[0] is
// the first, PORT_B. "char" is one letter, like 'B'. "for" repeats the steps in
// { }, counting i from 0 to 2.
void findTheSensors() {
  char ports[3] = {PORT_B, PORT_A, PORT_C};
  for (int i = 0; i < 3; i++) {
    int kind = findSensor(ports[i]);       // ValBox: what is in this port?
    if (kind == DLIGHT_UNIT && lightKind == NOTHING_FOUND) {
      lightKind = DLIGHT_UNIT;
      lightPort = ports[i];
    }
    if (kind == COLOR_UNIT && !dampFound) {   // ! means "not"
      dampFound = true;
      dampPort = ports[i];
    }
  }
  // No DLight answered. A Light Unit can't answer, so the setting says whether one
  // is there.
  if (lightKind == NOTHING_FOUND && LIGHT_UNIT_IN_PORT_A) {
    lightKind = LIGHT_UNIT;
    lightPort = PORT_A;
    pinMode(LIGHT_UNIT_PIN, INPUT);        // the pin will be read, not written
  }
  // Tell ValBox, for its setup screens: wire 1 is light, wire 2 is damp
  useSensor(lightKind, lightPort);
  if (dampFound) {
    useSecondSensor(COLOR_BLUE, dampPort);
  } else {
    useSecondSensor(NOTHING_FOUND, dampPort);
  }
  startTheSensors();
}

// Switch the sensors on and tell them how to measure
void startTheSensors() {
  if (lightKind == DLIGHT_UNIT) {
    talkToPort(lightPort);                 // ValBox: point Wire1 at the light sensor's port
    if (!isThere(dlightAddress)) {
      dlightAddress = DLIGHT_OTHER_ADDRESS;
    }
    sendToDLight(DLIGHT_POWER_ON);
    sendToDLight(DLIGHT_MEASURE_AGAIN_AND_AGAIN);
  }
  if (dampFound) {
    talkToPort(dampPort);
    writeColorRegister(COLOR_TIME, 0xC0);   // 64 steps of 2.4 ms: about 154 ms a measurement
    writeColorRegister(COLOR_GAIN, 1);      // amplify 4 times
    writeColorRegister(COLOR_ENABLE, 0x01); // power on
    delay(3);                               // wait 3 ms for it to wake
    writeColorRegister(COLOR_ENABLE, 0x03); // start measuring
  }
}

// How much light: the light sensor's own number (bigger means brighter).
// "return" hands the reading back and ends the function at once. No light sensor:
// the reading is 0.
long readLight() {
  if (lightKind == DLIGHT_UNIT) {
    talkToPort(lightPort);
    return readDLight();
  }
  if (lightKind == LIGHT_UNIT) {
    return analogRead(LIGHT_UNIT_PIN);     // the pin's voltage, as 0 to 4095
  }
  return 0;
}

// How damp: how blue the ground looks, as thousandths of all the light the Color
// Unit sees (blue / clear). Damp ground, the tape, looks bluer than the dry floor.
// Dividing by the clear reading means a brighter or dimmer room doesn't change it
// much. No damp sensor, or no light at all: the reading is 0.
long readDamp() {
  if (!dampFound) {
    return 0;
  }
  talkToPort(dampPort);
  long clear = readColorRegister(COLOR_CLEAR_LOW);
  long blue = readColorRegister(COLOR_BLUE_LOW);
  if (clear == 0) {
    return 0;                              // no light: can't tell a colour
  }
  return blue * 1000 / clear;
}

// DLight: ask for two bytes (whole numbers from 0 to 255; bigger numbers are sent
// as two bytes), the high one first. Together, divided by 1.2, they are the light
// in lux. If the DLight doesn't answer, the reading is 0.
long readDLight() {
  if (Wire1.requestFrom(dlightAddress, 2) != 2) {   // != means "is not"
    return 0;
  }
  int high = Wire1.read();
  int low = Wire1.read();
  return (long)((high * 256 + low) / 1.2 + 0.5);    // + 0.5 rounds to the nearest whole lux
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

// How much Val feels, from 0 to 1, between the two readings from setup: "none"
// (the moon, or the grey block) is 0, "full" (the sun, or the cyan block) is 1,
// with a straight line in between. Less than nothing stays 0; more than full
// stays 1. The values in ( ) are what the function is handed: the earthworm has
// two senses, so it is handed each sense's own reading and setup readings.
float howMuchFelt(long reading, long none, long full) {
  float span = full - none;
  if (span > -1 && span < 1) {             // && means "and"
    return 0;                              // nothing and full the same: nothing to feel
  }
  float felt = (reading - none) / span;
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
