#include "MicSensor.h"
#include "I2CBus.h"
#include <math.h>

#if defined(ARDUINO_ARCH_ESP32)
// ---------- on the robot: the ESP32's I2S unit, in PDM mode ----------
#include <driver/i2s.h>
#include <driver/gpio.h>
#include <esp_idf_version.h>

static void setMicPins(int clock, int data) {
  i2s_pin_config_t pins = {};
#if ESP_IDF_VERSION >= ESP_IDF_VERSION_VAL(4, 4, 0)
  pins.mck_io_num = I2S_PIN_NO_CHANGE;        // no master clock: a PDM microphone doesn't use one
#endif
  pins.bck_io_num = I2S_PIN_NO_CHANGE;
  pins.ws_io_num = clock;                     // in PDM mode the clock goes out on the "WS" pin
  pins.data_out_num = I2S_PIN_NO_CHANGE;
  pins.data_in_num = data;
  i2s_set_pin(I2S_NUM_0, &pins);
  // with nothing plugged in, the data pin reads 0 rather than picking up noise
  gpio_pulldown_en((gpio_num_t)data);
}

bool MicSensor::startHardware() {
  if (_started) {
    return true;
  }
  i2s_config_t config = {};
  config.mode = (i2s_mode_t)(I2S_MODE_MASTER | I2S_MODE_RX | I2S_MODE_PDM);
  config.sample_rate = SAMPLE_RATE;
  config.bits_per_sample = I2S_BITS_PER_SAMPLE_16BIT;
  config.channel_format = I2S_CHANNEL_FMT_ONLY_RIGHT;   // as M5Stack's own example
  config.communication_format = I2S_COMM_FORMAT_STAND_I2S;
  config.intr_alloc_flags = ESP_INTR_FLAG_LEVEL1;
  config.dma_buf_count = 4;                   // 4 x 256 samples: about 46 ms of sound waiting
  config.dma_buf_len = 256;
  if (i2s_driver_install(I2S_NUM_0, &config, 0, NULL) != ESP_OK) {
    return false;
  }
  setMicPins(clockPin(), dataPin());
  i2s_set_clk(I2S_NUM_0, SAMPLE_RATE, I2S_BITS_PER_SAMPLE_16BIT, I2S_CHANNEL_MONO);
  _started = true;
  return true;
}

int MicSensor::readSamples(int16_t* buf, int maxCount) {
  size_t got = 0;
  i2s_read(I2S_NUM_0, buf, maxCount * sizeof(int16_t), &got, 0);   // 0: don't wait
  return (int)(got / sizeof(int16_t));
}

void MicSensor::reclaimPins() {
  I2CBus::releaseIfUsing(dataPin());          // the I2C search may have borrowed them
  I2CBus::releaseIfUsing(clockPin());
  if (_started) {
    setMicPins(clockPin(), dataPin());
  }
}

#else
// ---------- in the host tests: a pretend microphone ----------
// A test sets these: is a microphone plugged in, and how loud (0..1 of the loudest)
// a tone it hears, and at what pitch.
bool  fakeMicPlugged = false;
float fakeMicAmplitude = 0;
float fakeMicHz = 200;
static double fakePhase = 0;
static uint32_t fakeLastMs = 0;

bool MicSensor::startHardware() {
  _started = true;
  return true;
}

int MicSensor::readSamples(int16_t* buf, int maxCount) {
  // as many samples as the time since last asked (as the real one), or one burst at first
  uint32_t now = millis();
  int n = (int)((now - fakeLastMs) * SAMPLE_RATE / 1000);
  fakeLastMs = now;
  if (n <= 0 || n > maxCount) {
    n = maxCount;
  }
  for (int k = 0; k < n; k++) {
    float s = 0;
    if (fakeMicPlugged) {
      s = fakeMicAmplitude * 32767.0f * (float)sin(fakePhase);
      s += (float)((k * 7919) % 13 - 6);         // a little hiss, so it is never perfectly still
      fakePhase += 2 * M_PI * fakeMicHz / SAMPLE_RATE;
    }
    buf[k] = (int16_t)s;
  }
  return n;
}

void MicSensor::reclaimPins() {
  I2CBus::releaseIfUsing(dataPin());
  I2CBus::releaseIfUsing(clockPin());
}
#endif

// ---------- the same on the robot and in the tests ----------

// The yellow wire is data, the white is clock (Port B is wired the other way round
// from A and C, so its yellow wire is on G33).
int MicSensor::yellowPin() const {
  if (_port.pin1 == 23) {
    return 33;                                 // Port B: the yellow wire lands on G33
  }
  return _port.pin1;
}

int MicSensor::whitePin() const {
  if (_port.pin1 == 23) {
    return 23;
  }
  return _port.pin2;
}

int MicSensor::dataPin() const {
  if (MIC_WIRES_SWAPPED) {
    return whitePin();
  }
  return yellowPin();
}

int MicSensor::clockPin() const {
  if (MIC_WIRES_SWAPPED) {
    return yellowPin();
  }
  return whitePin();
}

bool MicSensor::begin() {
  if (_port.channel != NO_HUB) {
    _connected = false;
    return false;                             // a microphone can't go on a PaHub
  }
  I2CBus::releaseIfUsing(dataPin());
  I2CBus::releaseIfUsing(clockPin());
  if (!startHardware()) {
    Serial.println("Microphone: the ESP32's I2S unit would not start");
    _connected = false;
    return false;
  }
  reclaimPins();

  // the low-pass filter (a standard "biquad" recipe, Q = 0.707: no bump at the cut-off)
  if (MIC_LOWPASS_HZ > 0) {
    float w = 2 * PI * MIC_LOWPASS_HZ / SAMPLE_RATE;
    float alpha = sinf(w) / (2 * 0.7071f);
    float a0 = 1 + alpha;
    _b0 = (1 - cosf(w)) / 2 / a0;
    _b1 = (1 - cosf(w)) / a0;
    _b2 = _b0;
    _a1 = -2 * cosf(w) / a0;
    _a2 = (1 - alpha) / a0;
  }

  // Is anything really there? Listen for about a tenth of a second: a microphone's
  // samples always wobble (even in a quiet room); an empty port gives the same
  // number every time.
  int16_t buf[256];
  int lowest = 32767, highest = -32768, heard = 0;
  for (int tries = 0; tries < 20 && heard < 1500; tries++) {
    delay(5);
    int n = readSamples(buf, 256);
    for (int k = 0; k < n; k++) {
      lowest = min(lowest, (int)buf[k]);
      highest = max(highest, (int)buf[k]);
    }
    heard += n;
  }
  if (heard == 0 || highest - lowest < 4) {
    Serial.printf("No microphone heard on %s (data G%d, clock G%d). Plugged in? Try MIC_WIRES_SWAPPED 1.\n",
                  _port.name, dataPin(), clockPin());
    _connected = false;
    return false;
  }
  _connected = true;
  _stillReads = 0;
  Serial.printf("Microphone on %s (data G%d, clock G%d), hearing below %.0f Hz\n",
                _port.name, dataPin(), clockPin(), (float)MIC_LOWPASS_HZ);
  return true;
}

float MicSensor::filter(float x) {
  // take away the steady offset (a high-pass at about 20 Hz)
  float y = x - _dcIn + 0.995f * _dcOut;
  _dcIn = x;
  _dcOut = y;
  if (MIC_LOWPASS_HZ <= 0) {
    return y;
  }
  // then the high pitches
  float z = _b0 * y + _b1 * _x1 + _b2 * _x2 - _a1 * _y1 - _a2 * _y2;
  _x2 = _x1;
  _x1 = y;
  _y2 = _y1;
  _y1 = z;
  return z;
}

bool MicSensor::readRaw(long& out) {
  // everything that has arrived since last time: how loud was it, on average?
  int16_t buf[256];
  double sum = 0;
  long count = 0;
  int lowest = 32767, highest = -32768;
  for (int rounds = 0; rounds < 16; rounds++) {
    int n = readSamples(buf, 256);
    if (n <= 0) {
      break;
    }
    for (int k = 0; k < n; k++) {
      lowest = min(lowest, (int)buf[k]);
      highest = max(highest, (int)buf[k]);
      float s = filter((float)buf[k]);
      sum += (double)s * s;
    }
    count += n;
  }
  // Unplugged? A real microphone's samples always wobble a little. If they have
  // stayed exactly still for about half a second, say the microphone has gone,
  // so the sketch looks in the port again.
  if (count > 100) {
    if (highest - lowest < 4) {
      _stillReads++;
    } else {
      _stillReads = 0;
    }
    if (_stillReads >= 20) {
      _stillReads = 0;
      return false;
    }
  }
  if (count > 0) {
    float rms = sqrtf((float)(sum / count));
    float db = 20 * log10f(max(rms, 1.0f) / 32768.0f);   // 0 = loudest, about -90 = silence
    if (db > _db) {
      _db = db;                               // a sound starting: at once
    } else {
      _db += (db - _db) * 0.3f;               // a sound ending: over a few readings
    }
  }
  out = constrain((long)((_db + 90) * 10), 0L, 900L);
  return true;
}

float MicSensor::meterLevel() const {
  return constrain((float)raw() / fullScale(), 0.0f, 1.0f);   // the raw reading, so the
                                                              // meter moves before calibration
}
