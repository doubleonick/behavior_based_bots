// Link_Light_Test: the page's blinks shone at a pretend DLight. Each line of input:
// number, room lux, screen lux, noise (a share of the reading), start (ms into the message),
// then how many blinks, and each as light? ms. Prints what Val read, or 0 after three times round.
#include <Arduino.h>
#include <FastLED.h>
#include <Wire.h>
#include <random>
#include "sketch.cpp"
uint32_t fakeMillis = 0; bool fakeButtonDown = false; FakeSerial Serial; FakeFastLED FastLED;
FakeSensor fakeSensors[3] = {{33, 23, true, 'L', 0}, {0, 0, false, 'L', 0}, {0, 0, false, 'L', 0}};
int servoAngle = 0; int servoAngles[4]; TwoWire Wire, Wire1; TwoWire& TwoWire::wireMain() { return Wire; }
int main() {
  setup();
  int n, count; double room, screen, noise, start; std::mt19937 dice(1); std::normal_distribution<double> bell(0, 1);
  while (scanf("%d %lf %lf %lf %lf %d", &n, &room, &screen, &noise, &start, &count) == 6) {
    std::vector<std::pair<int, double>> parts(count); double whole = 0;
    for (auto& p : parts) { if (scanf("%d %lf", &p.first, &p.second) != 2) { return 1; } whole += p.second; }
    auto lit = [&](double t) { t = fmod(t, whole); for (auto& p : parts) { if (t < p.second) { return p.first; } t -= p.second; } return 0; };
    fakeButtonDown = true; loop(); fakeButtonDown = false;
    double from = fakeMillis, sampleAt = 0;
    while (number == 0 && fakeMillis - from < 3 * whole) {
      double t = fakeMillis - from;
      if (t >= sampleAt) {                        // the chip: a new average every 16 to 24 ms, 4 lux steps
        double window = 16 + dice() % 9, sum = 0;
        for (int k = 0; k < 8; k++) { sum += room + (lit(floor((start + t - window * k / 8 + 1000 * whole) / 16.7) * 16.7) ? screen : 0); }
        double lux = sum / 8 * (1 + noise * bell(dice));
        fakeSensors[0].value = (long)(max(0.0, lux) / 4) * 4; sampleAt = t + window;
      }
      loop(); fakeMillis += 9 + dice() % 4;       // a reading, a wait, sometimes drawing
    }
    fprintf(stderr, "%d %d %.1f\n", n, number, (fakeMillis - from) / 1000);
  }
}
