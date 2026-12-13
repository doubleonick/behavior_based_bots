/*
  Mic_Test - the Mini PDM Unit (microphone) on one port, with Val's own servos running.

  For finding out what Val can hear over its own wheels: which pitches the servos
  make, how loud, whether a filter can take them away, and what is left to build
  behaviours on (loudness, sudden sounds, one pitch).

  Matrix: one of four views. A SHORT press changes view:
    1 BANDS  five columns, low pitches on the left: 125, 300, 700, 1600, 4000 Hz.
             Each column's height is how loud that band is (-70 dB empty, -20 dB full).
             Blue = as heard; green = after taking away the learned servo noise.
    2 LEVEL  the loudness below LOWPASS_HZ (Val_Vehicle's MicSensor hears this), as a
             bar filling from the bottom.
    3 ONSET  flashes white on a sudden sound (a clap, a tap): loud for its moment
             compared with the last second or so. Steady noise (the servos) does not
             count, because the "last second" gets used to it.
    4 TONE   how much of the sound is one pitch, TONE_HZ (a whistle, a buzzer), as a
             bar. Full = the sound is nearly all that pitch.

  LONG press: the wheels' speed steps 0 -> 0.3 -> 0.6 -> 1.0 -> 0 (S1 and S2 together).
  HOLD 2 s: learn the noise at this speed (keep quiet for 2 s while the bar sweeps).
     Each speed keeps its own noise print; the BANDS view then takes away the print
     for whatever speed the wheels are running at. That is how a cricket hears over
     its own chirping: the part of its brain that tells the legs to move also tells
     the ears what is coming ("efference copy").

  Serial (115200) commands:
     s   sweep: each speed for 4 s, learn the noise print at each, print a table.
         Keep the room quiet; prop Val up so the wheels spin freely, or let it drive.
     n   learn the noise print at the current speed
     0-9 set the speed (0 = stop, 9 = full)
  Serial Plotter: every band, the level, onset and tone, as name:value.

  Pick the port by uncommenting ONE block below. Uses no shared files.
  Not yet tried on Val (2026-12-07): the pins, and whether ONLY_RIGHT is the channel
  the microphone answers on, are from M5Stack's example for their Core.

  Needs: FastLED. The I2S driver comes with the M5Stack board package.
*/
#include <Wire.h>
#include <FastLED.h>
#include <driver/i2s.h>
#include <math.h>

// PORT A
const int DATA_PIN = 26;
const int CLOCK_PIN = 32;
// PORT B (wired the other way round: yellow on G33)
// const int DATA_PIN = 33;
// const int CLOCK_PIN = 23;
// PORT C
// const int DATA_PIN = 19;
// const int CLOCK_PIN = 22;

const float LOWPASS_HZ = 400;         // the LEVEL and ONSET views hear below this
const float TONE_HZ = 2000;           // the TONE view listens for this pitch
const int SAMPLE_RATE = 22050;
const int BLOCK = 512;                // samples per look: about 23 ms
const float EMPTY_DB = -70;           // a bar is empty here...
const float FULL_DB = -20;            // ...and full here

const int BUTTON_PIN = 39;
const int MATRIX_PIN = 27;
const int LED_BRIGHTNESS = 20;        // 0 to 255; keep low: the matrix is very bright and gets warm
// uint8_t is a whole number from 0 to 255: 8 bits, no minus sign ("u" = unsigned).
// Its cousins work the same way: int16_t is -32768 to 32767, uint32_t is 0 to about 4 billion.
const uint8_t MOTION_ADDRESS = 0x38;  // the Atom Motion: servo angle registers 0..3
const int BAND_COUNT = 5;
const float BAND_HZ[BAND_COUNT] = {125, 300, 700, 1600, 4000};
const int SPEED_COUNT = 4;
const float SPEEDS[SPEED_COUNT] = {0, 0.3f, 0.6f, 1.0f};

CRGB leds[25];

// ---------- filters ----------
// A "biquad" is a small filter with two samples of memory. One recipe makes it a
// low-pass, another a band-pass (only pitches near one frequency get through).
struct Biquad {
  float b0 = 1, b1 = 0, b2 = 0, a1 = 0, a2 = 0;
  float in1 = 0, in2 = 0, out1 = 0, out2 = 0;

  void lowPass(float hz, float q) {
    float w = 2 * PI * hz / SAMPLE_RATE;
    float alpha = sin(w) / (2 * q);
    float a0 = 1 + alpha;
    b0 = (1 - cos(w)) / 2 / a0;
    b1 = (1 - cos(w)) / a0;
    b2 = b0;
    a1 = -2 * cos(w) / a0;
    a2 = (1 - alpha) / a0;
  }

  void bandPass(float hz, float q) {
    float w = 2 * PI * hz / SAMPLE_RATE;
    float alpha = sin(w) / (2 * q);
    float a0 = 1 + alpha;
    b0 = alpha / a0;
    b1 = 0;
    b2 = -alpha / a0;
    a1 = -2 * cos(w) / a0;
    a2 = (1 - alpha) / a0;
  }

  float step(float x) {
    float y = b0 * x + b1 * in1 + b2 * in2 - a1 * out1 - a2 * out2;
    in2 = in1;
    in1 = x;
    out2 = out1;
    out1 = y;
    return y;
  }
};

Biquad bands[BAND_COUNT];
Biquad levelFilter;

// ---------- what was heard ----------
float bandPower[BAND_COUNT];                    // mean square in each band, this block
float noisePrint[SPEED_COUNT][BAND_COUNT];      // learned servo noise, per speed (0 = not learned)
float levelDb = -90;                            // below LOWPASS_HZ
float slowPower = 0;                            // the "last second or so", for onsets
bool onset = false;
uint32_t onsetUntilMs = 0;
int onsetCount = 0;
float toneShare = 0;                            // 0..1: how much of the sound is TONE_HZ

int view = 0;                                   // 0 bands, 1 level, 2 onset, 3 tone
int speedIndex = 0;
bool learning = false;
uint32_t learnStartMs = 0;
float learnSum[BAND_COUNT];
int learnBlocks = 0;

float toDb(float power) {
  if (power < 1) {
    power = 1;
  }
  return 10 * log10(power / (32768.0f * 32768.0f));
}

// ---------- the wheels ----------
void setServo(uint8_t servo, int angle) {
  Wire.beginTransmission(MOTION_ADDRESS);
  Wire.write(servo);
  Wire.write((uint8_t)constrain(angle, 0, 180));
  Wire.endTransmission();
}

void setSpeed(int index) {
  speedIndex = index;
  float s = SPEEDS[index];
  setServo(0, 90 + (int)(s * 90));              // S1 one way...
  setServo(1, 90 - (int)(s * 90));              // ...S2 the other: both forwards on Val
  Serial.printf("# speed %.1f\n", s);
}

void setSpeedFraction(float s) {
  // from the Serial digits: the nearest of the four learned speeds
  int best = 0;
  for (int i = 1; i < SPEED_COUNT; i++) {
    if (fabs(SPEEDS[i] - s) < fabs(SPEEDS[best] - s)) {
      best = i;
    }
  }
  setSpeed(best);
}

// ---------- the microphone ----------
void startMicrophone() {
  i2s_config_t config = {};
  config.mode = (i2s_mode_t)(I2S_MODE_MASTER | I2S_MODE_RX | I2S_MODE_PDM);
  config.sample_rate = SAMPLE_RATE;
  config.bits_per_sample = I2S_BITS_PER_SAMPLE_16BIT;
  config.channel_format = I2S_CHANNEL_FMT_ONLY_RIGHT;
  config.communication_format = I2S_COMM_FORMAT_STAND_I2S;
  config.intr_alloc_flags = ESP_INTR_FLAG_LEVEL1;
  config.dma_buf_count = 4;
  config.dma_buf_len = 256;
  i2s_driver_install(I2S_NUM_0, &config, 0, NULL);
  i2s_pin_config_t pins = {};
#if ESP_IDF_VERSION >= ESP_IDF_VERSION_VAL(4, 4, 0)
  pins.mck_io_num = I2S_PIN_NO_CHANGE;
#endif
  pins.bck_io_num = I2S_PIN_NO_CHANGE;
  pins.ws_io_num = CLOCK_PIN;
  pins.data_out_num = I2S_PIN_NO_CHANGE;
  pins.data_in_num = DATA_PIN;
  i2s_set_pin(I2S_NUM_0, &pins);
}

// Listen to one block and work out everything the views need
void listen() {
  static int16_t samples[BLOCK];
  size_t bytesRead = 0;
  i2s_read(I2S_NUM_0, samples, sizeof(samples), &bytesRead, portMAX_DELAY);
  int n = bytesRead / 2;
  if (n == 0) {
    return;
  }
  float average = 0;
  for (int k = 0; k < n; k++) {
    average += samples[k];
  }
  average /= n;

  float levelSum = 0;
  float totalSum = 0;
  float bandSum[BAND_COUNT] = {0, 0, 0, 0, 0};
  // Goertzel: a quick way to measure ONE pitch (it is one slot of a Fourier transform)
  float coeff = 2 * cos(2 * PI * TONE_HZ / SAMPLE_RATE);
  float g1 = 0, g2 = 0;
  for (int k = 0; k < n; k++) {
    float x = samples[k] - average;
    totalSum += x * x;
    for (int b = 0; b < BAND_COUNT; b++) {
      float y = bands[b].step(x);
      bandSum[b] += y * y;
    }
    float low = levelFilter.step(x);
    levelSum += low * low;
    float g = x + coeff * g1 - g2;
    g2 = g1;
    g1 = g;
  }
  for (int b = 0; b < BAND_COUNT; b++) {
    bandPower[b] = bandSum[b] / n;
  }
  float levelPower = levelSum / n;
  levelDb = toDb(levelPower);

  // the tone: its power compared with all the power (a pure tone gives about 1)
  float tonePower = (g1 * g1 + g2 * g2 - coeff * g1 * g2) * 2 / ((float)n * n);
  toneShare = constrain(tonePower / max(totalSum / n, 1.0f), 0.0f, 1.0f);

  // onset: this block much louder (x4, i.e. +6 dB) than the slow average, and not tiny
  if (slowPower <= 0) {
    slowPower = levelPower;
  }
  onset = (levelPower > 4 * slowPower) && (levelDb > EMPTY_DB);
  if (onset) {
    onsetUntilMs = millis() + 150;
    onsetCount++;
    Serial.printf("# onset %d (%.1f dB over %.1f dB)\n", onsetCount, levelDb, toDb(slowPower));
  }
  slowPower += (levelPower - slowPower) * 0.03f;  // about 0.8 s to catch up

  if (learning) {
    for (int b = 0; b < BAND_COUNT; b++) {
      learnSum[b] += bandPower[b];
    }
    learnBlocks++;
  }
}

// a band after taking away the learned noise for the current speed
float cleanPower(int b) {
  float noise = noisePrint[speedIndex][b];
  return max(bandPower[b] - noise, 1.0f);
}

bool haveNoisePrint() {
  return noisePrint[speedIndex][0] > 0;
}

void startLearning() {
  learning = true;
  learnStartMs = millis();
  learnBlocks = 0;
  for (int b = 0; b < BAND_COUNT; b++) {
    learnSum[b] = 0;
  }
  Serial.printf("# learning the noise at speed %.1f: keep quiet for 2 s\n", SPEEDS[speedIndex]);
}

void finishLearningIfDone() {
  if (!learning || millis() - learnStartMs < 2000 || learnBlocks == 0) {
    return;
  }
  learning = false;
  Serial.printf("# noise print at speed %.1f:", SPEEDS[speedIndex]);
  for (int b = 0; b < BAND_COUNT; b++) {
    noisePrint[speedIndex][b] = learnSum[b] / learnBlocks;
    Serial.printf("  %.0fHz %.1fdB", BAND_HZ[b], toDb(noisePrint[speedIndex][b]));
  }
  Serial.println();
}

// ---------- the matrix ----------
// rows from the bottom: how many of a column's 5 LEDs a loudness lights
int barHeight(float db) {
  float f = (db - EMPTY_DB) / (FULL_DB - EMPTY_DB);
  return constrain((int)(f * 5 + 0.5f), 0, 5);
}

void fillColumn(int col, int height, CRGB colour) {
  for (int row = 0; row < 5; row++) {
    if (4 - row < height) {
      leds[row * 5 + col] = colour;
    } else {
      leds[row * 5 + col] = CRGB(0, 0, 0);
    }
  }
}

void fillBar(float fraction, CRGB colour) {
  int count = constrain((int)(fraction * 25 + 0.5f), 0, 25);
  for (int k = 0; k < 25; k++) {
    int row = 4 - k / 5;
    if (k < count) {
      leds[row * 5 + k % 5] = colour;
    } else {
      leds[row * 5 + k % 5] = CRGB(0, 0, 0);
    }
  }
}

void draw() {
  if (learning) {
    // a sweep across the matrix while the noise is learned
    float f = (millis() - learnStartMs) / 2000.0f;
    fillBar(f, CRGB(150, 0, 255));
  } else if (view == 0) {
    for (int b = 0; b < BAND_COUNT; b++) {
      if (haveNoisePrint()) {
        fillColumn(b, barHeight(toDb(cleanPower(b))), CRGB(0, 255, 60));
      } else {
        fillColumn(b, barHeight(toDb(bandPower[b])), CRGB(0, 150, 255));
      }
    }
  } else if (view == 1) {
    fillBar((levelDb - EMPTY_DB) / (FULL_DB - EMPTY_DB), CRGB(255, 160, 0));
  } else if (view == 2) {
    if (millis() < onsetUntilMs) {
      fillBar(1, CRGB(200, 200, 220));
    } else {
      fillBar(0, CRGB(0, 0, 0));
      leds[12] = CRGB(40, 40, 50);              // a dim dot: listening
    }
  } else {
    fillBar(toneShare, CRGB(0, 220, 255));
  }
  // the wheels' speed: the top-left LEDs, amber, one per step
  for (int i = 0; i < speedIndex; i++) {
    leds[i] = CRGB(255, 110, 0);
  }
  FastLED.show();
}

// ---------- the sweep ('s') ----------
void sweep() {
  Serial.println("# sweep: keep quiet. Each speed: 2 s to settle, 2 s to learn");
  for (int i = 0; i < SPEED_COUNT; i++) {
    setSpeed(i);
    uint32_t start = millis();
    while (millis() - start < 2000) {
      listen();
      draw();
    }
    startLearning();
    while (learning) {
      listen();
      finishLearningIfDone();
      draw();
    }
  }
  setSpeed(0);
  Serial.println("# speed   125Hz   300Hz   700Hz  1600Hz  4000Hz   (dB)");
  for (int i = 0; i < SPEED_COUNT; i++) {
    Serial.printf("#  %.1f ", SPEEDS[i]);
    for (int b = 0; b < BAND_COUNT; b++) {
      Serial.printf("  %6.1f", toDb(noisePrint[i][b]));
    }
    Serial.println();
  }
  Serial.println("# Where the servos are loud, Val hears them; set LOWPASS_HZ below that.");
}

// ---------- the button ----------
bool wasDown = false;
uint32_t downSinceMs = 0;
bool holdDone = false;

void checkButton() {
  bool down = (digitalRead(BUTTON_PIN) == LOW);
  if (down && !wasDown) {
    downSinceMs = millis();
    holdDone = false;
  }
  if (down && !holdDone && millis() - downSinceMs >= 2000) {
    holdDone = true;
    startLearning();                            // HOLD 2 s
  }
  if (!down && wasDown && !holdDone) {
    uint32_t held = millis() - downSinceMs;
    if (held < 500) {
      view = (view + 1) % 4;                    // SHORT: next view
      const char* names[4] = {"bands", "level", "onset", "tone"};
      Serial.printf("# view: %s\n", names[view]);
    } else {
      setSpeed((speedIndex + 1) % SPEED_COUNT); // LONG: next speed
    }
  }
  wasDown = down;
}

void setup() {
  Serial.begin(115200);
  pinMode(BUTTON_PIN, INPUT);
  Wire.begin(25, 21);                           // the Atom's inside I2C, to the Motion
  FastLED.addLeds<WS2812, MATRIX_PIN, GRB>(leds, 25);
  FastLED.setBrightness(LED_BRIGHTNESS);
  for (int b = 0; b < BAND_COUNT; b++) {
    bands[b].bandPass(BAND_HZ[b], 1.4f);        // Q 1.4: about an octave wide
  }
  levelFilter.lowPass(LOWPASS_HZ, 0.7071f);
  startMicrophone();
  setSpeed(0);
  Serial.printf("# Mic_Test: data G%d, clock G%d. Short: view. Long: speed. Hold 2 s: learn noise.\n",
                DATA_PIN, CLOCK_PIN);
}

void loop() {
  listen();
  finishLearningIfDone();
  checkButton();
  while (Serial.available()) {
    char c = Serial.read();
    if (c == 's') {
      sweep();
    } else if (c == 'n') {
      startLearning();
    } else if (c >= '0' && c <= '9') {
      setSpeedFraction((c - '0') / 9.0f);
    }
  }
  draw();

  // for the Serial Plotter, every 4th block (about 10 a second)
  static int blocks = 0;
  blocks++;
  if (blocks % 4 == 0) {
    for (int b = 0; b < BAND_COUNT; b++) {
      Serial.printf("b%.0f:%.1f,", BAND_HZ[b], toDb(bandPower[b]));
    }
    int onsetMark = -70;            // low on the plotter: no sudden sound
    if (onset) {
      onsetMark = -20;              // high on the plotter: a sudden sound
    }
    Serial.printf("level:%.1f,onset:%d,tone:%.2f\n", levelDb, onsetMark, toneShare);
  }
}
