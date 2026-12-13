/*
  Example 8: listen with the Mini PDM Unit and draw how loud it is
  ================================================================

  The M5 Mini PDM Unit is a tiny microphone (an SPM1423). "PDM" is how it talks:
  the Atom sends it a fast clock (about 1.4 million ticks a second) on one wire,
  and on the other wire the microphone answers each tick with a single bit, 1 or 0.
  When the air is pushed one way, more of the bits are 1; the other way, more are 0.
  The ESP32 has hardware (its "I2S" unit) that counts those bits and turns them into
  ordinary sound samples: here, 22050 numbers a second, each from -32768 to 32767.

  How LOUD is the size of the wobble, not the numbers themselves: we take the
  "RMS" (square each sample, average them, take the square root) over a short time,
  and turn it into decibels (dB). 0 dB is the loudest the microphone can measure;
  every 20 dB down is ten times smaller a wobble. A quiet room is roughly -60 dB.

  HIGH AND LOW SOUNDS
  A low-pass filter lets only the low sounds through. Val's servos whine at high
  pitches, so a filter can hear a clap, a voice or a hum while ignoring most of the
  whine. Try LOW_PASS_HZ = 0 (hear everything) and 400 (only below 400 Hz), with a
  servo running nearby, and compare.

  HOOK UP
  Any port. It is not I2C: the yellow wire is the microphone's data, the white is
  the clock.  (Not yet tried on Val: if you hear nothing, swap the two pins.)

      port      yellow (data)   white (clock)
      Port A    G26             G32
      Port B    G33             G23        (Port B is wired the other way round)
      Port C    G19             G22

  Only ONE PDM microphone per Atom: only the ESP32's first I2S unit can read PDM.

  WHAT YOU SEE
    The matrix fills from the bottom (green, then yellow, then red) as it gets louder.
    Serial (115200) prints the loudness in dB. Open the Serial Plotter to see it as a
    line.

  Needs: FastLED. Uses the ESP32's own I2S driver (comes with the M5Stack board package).
*/
#include <FastLED.h>
#include <driver/i2s.h>
#include <math.h>

// PORT A
const int DATA_PIN = 26;
const int CLOCK_PIN = 32;

// PORT B
// const int DATA_PIN = 33;
// const int CLOCK_PIN = 23;

// PORT C
// const int DATA_PIN = 19;
// const int CLOCK_PIN = 22;

const float LOW_PASS_HZ = 0;          // 0 = hear everything; e.g. 400 = only the low sounds
const int SAMPLE_RATE = 22050;        // sound samples a second
const float QUIET_DB = -70;           // the bar is empty at this loudness...
const float LOUD_DB = -20;            // ...and full at this one

const int MATRIX_PIN = 27;
const int LED_BRIGHTNESS = 20;        // 0 to 255; keep low: the matrix is very bright and gets warm
CRGB leds[25];

// ---- the low-pass filter: a "biquad", a standard recipe for a smooth filter ----
float b0 = 1, b1 = 0, b2 = 0, a1 = 0, a2 = 0;   // the recipe's numbers
float in1 = 0, in2 = 0, out1 = 0, out2 = 0;     // the last two samples in and out

void setUpLowPass(float hz) {
  float w = 2 * PI * hz / SAMPLE_RATE;
  float alpha = sin(w) / (2 * 0.7071);          // 0.7071: as flat as possible, no bump
  float a0 = 1 + alpha;
  b0 = (1 - cos(w)) / 2 / a0;
  b1 = (1 - cos(w)) / a0;
  b2 = b0;
  a1 = -2 * cos(w) / a0;
  a2 = (1 - alpha) / a0;
}

float lowPass(float x) {
  float y = b0 * x + b1 * in1 + b2 * in2 - a1 * out1 - a2 * out2;
  in2 = in1;
  in1 = x;
  out2 = out1;
  out1 = y;
  return y;
}

// ---- starting the microphone ----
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
  pins.ws_io_num = CLOCK_PIN;         // in PDM mode the clock comes out of the "WS" pin
  pins.data_out_num = I2S_PIN_NO_CHANGE;
  pins.data_in_num = DATA_PIN;
  i2s_set_pin(I2S_NUM_0, &pins);
}

// Light `count` of the 25 LEDs, bottom row first: green, then yellow, then red
void drawBar(int count) {
  for (int k = 0; k < 25; k++) {
    int row = 4 - k / 5;              // k = 0..4 is the bottom row
    int col = k % 5;
    CRGB colour = CRGB(0, 0, 0);
    if (k < count) {
      if (row >= 2) {
        colour = CRGB(0, 255, 60);
      } else if (row == 1) {
        colour = CRGB(255, 200, 0);
      } else {
        colour = CRGB(255, 0, 0);
      }
    }
    leds[row * 5 + col] = colour;
  }
  FastLED.show();
}

void setup() {
  Serial.begin(115200);
  FastLED.addLeds<WS2812, MATRIX_PIN, GRB>(leds, 25);
  FastLED.setBrightness(LED_BRIGHTNESS);
  if (LOW_PASS_HZ > 0) {
    setUpLowPass(LOW_PASS_HZ);
  }
  startMicrophone();
}

void loop() {
  // Read 1024 samples (about 1/20 of a second). This waits until they have arrived.
  // uint8_t is a whole number from 0 to 255: 8 bits, no minus sign ("u" = unsigned).
  // Its cousins work the same way: int16_t is -32768 to 32767, uint32_t is 0 to about 4 billion.
  static int16_t samples[1024];
  size_t bytesRead = 0;
  i2s_read(I2S_NUM_0, samples, sizeof(samples), &bytesRead, portMAX_DELAY);
  int count = bytesRead / 2;

  // Take away the average (a microphone's numbers sit a little off zero), then
  // filter, then add up the squares.
  float average = 0;
  for (int k = 0; k < count; k++) {
    average += samples[k];
  }
  average /= count;
  float sumOfSquares = 0;
  for (int k = 0; k < count; k++) {
    float s = samples[k] - average;
    if (LOW_PASS_HZ > 0) {
      s = lowPass(s);
    }
    sumOfSquares += s * s;
  }
  float rms = sqrt(sumOfSquares / count);
  if (rms < 1) {
    rms = 1;                          // the log of 0 has no answer
  }
  float db = 20 * log10(rms / 32768);  // 0 = loudest; about -90 = silent

  Serial.printf("dB:%.1f\n", db);     // "name:value" so the Serial Plotter can draw it

  float fraction = (db - QUIET_DB) / (LOUD_DB - QUIET_DB);
  fraction = constrain(fraction, 0.0f, 1.0f);
  drawBar((int)(fraction * 25));
}
