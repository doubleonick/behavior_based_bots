// =====================================================================
//  Senses: reading the light sensor
// =====================================================================
// ValBox finds WHICH sensor is plugged in, and where. Reading it is here: each kind
// of sensor is asked for its light in its own way, over I2C (the Wire1 bus) or, for
// the Light Unit, as a voltage on a pin.

const int DLIGHT_ADDRESS = 0x23;          // the DLight's usual I2C address...
const int DLIGHT_OTHER_ADDRESS = 0x5C;    // ...and the one some boards use
const int DLIGHT_POWER_ON = 0x01;
const int DLIGHT_MEASURE_AGAIN_AND_AGAIN = 0x10;   // a new reading every ~120 ms

const int COLOR_ADDRESS = 0x29;
const int COLOR_COMMAND = 0x80;           // every register number is sent with this added
const int COLOR_ENABLE = 0x00;            // register: switch on, start measuring
const int COLOR_TIME = 0x01;              // register: how long each measurement takes
const int COLOR_GAIN = 0x0F;              // register: how strongly it amplifies
const int COLOR_CLEAR_LOW = 0x14;         // register: the "clear" (all colours) reading, low byte

const int LIGHT_UNIT_PIN = 32;            // Port A's analog pin

int sensorKind = NOTHING_FOUND;           // which kind ValBox found
int dlightAddress = DLIGHT_ADDRESS;

// Look in Port B, then A, then C, for something that feels light
void findLightSensor() {
  char ports[3] = {PORT_B, PORT_A, PORT_C};
  for (int i = 0; i < 3; i++) {
    int kind = findSensor(ports[i]);
    if (kind == DLIGHT_UNIT || kind == COLOR_UNIT) {
      sensorKind = kind;
      useSensor(kind, ports[i]);
      startLightSensor();
      return;
    }
  }
  if (LIGHT_UNIT_IN_PORT_A) {
    sensorKind = LIGHT_UNIT;
    useSensor(LIGHT_UNIT, PORT_A);
    pinMode(LIGHT_UNIT_PIN, INPUT);
    return;
  }
  useSensor(NOTHING_FOUND, PORT_B);
}

// Switch the sensor on and tell it how to measure
void startLightSensor() {
  if (sensorKind == DLIGHT_UNIT) {
    if (!isThere(dlightAddress)) {
      dlightAddress = DLIGHT_OTHER_ADDRESS;
    }
    sendToDLight(DLIGHT_POWER_ON);
    sendToDLight(DLIGHT_MEASURE_AGAIN_AND_AGAIN);
  }
  if (sensorKind == COLOR_UNIT) {
    writeColorRegister(COLOR_TIME, 0xC0);   // 64 steps of 2.4 ms: about 154 ms a measurement
    writeColorRegister(COLOR_GAIN, 1);      // 4 times
    writeColorRegister(COLOR_ENABLE, 0x01); // power on
    delay(3);
    writeColorRegister(COLOR_ENABLE, 0x03); // start measuring
  }
}

// The sensor's own number for how bright it is (bigger = brighter)
long readLight() {
  if (sensorKind == DLIGHT_UNIT) {
    return readDLight();
  }
  if (sensorKind == COLOR_UNIT) {
    return readColorLight();
  }
  if (sensorKind == LIGHT_UNIT) {
    return analogRead(LIGHT_UNIT_PIN);     // 0 to 4095
  }
  return 0;
}

// DLight: two bytes, the high one first. Divided by 1.2 that is the light in lux.
long readDLight() {
  if (Wire1.requestFrom(dlightAddress, 2) != 2) {
    return 0;
  }
  int high = Wire1.read();
  int low = Wire1.read();
  return (long)((high * 256 + low) / 1.2 + 0.5);
}

// Color Unit: its "clear" filter sees every colour, so it says how bright it is
long readColorLight() {
  Wire1.beginTransmission(COLOR_ADDRESS);
  Wire1.write(COLOR_COMMAND + 0x20 + COLOR_CLEAR_LOW);   // 0x20: read the next bytes in a row
  if (Wire1.endTransmission() != 0) {
    return 0;
  }
  if (Wire1.requestFrom(COLOR_ADDRESS, 2) != 2) {
    return 0;
  }
  int low = Wire1.read();
  int high = Wire1.read();
  return high * 256 + low;                // 0 to 65535
}

// How much light Val feels, from 0 to 1: a straight line from setup's dark reading
// (0) to its bright reading (1)
float howMuchLight(long reading) {
  float span = brightReading - darkReading;
  if (span > -1 && span < 1) {
    return 0;                             // dark and bright the same: nothing to feel
  }
  float felt = (reading - darkReading) / span;
  if (felt < 0) {
    felt = 0;
  }
  if (felt > 1) {
    felt = 1;
  }
  return felt;
}

// ---- Small helpers for talking over I2C ----
bool isThere(int address) {
  Wire1.beginTransmission(address);
  return Wire1.endTransmission() == 0;
}

void sendToDLight(int command) {
  Wire1.beginTransmission(dlightAddress);
  Wire1.write(command);
  Wire1.endTransmission();
}

void writeColorRegister(int reg, int value) {
  Wire1.beginTransmission(COLOR_ADDRESS);
  Wire1.write(COLOR_COMMAND + reg);
  Wire1.write(value);
  Wire1.endTransmission();
}
