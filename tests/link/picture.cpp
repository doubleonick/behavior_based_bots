// Link_Picture_Test: copy each of the 64 pictures (read as "number dots", dots as 0 / 1),
// then again with each single dot copied wrong.
#include <Arduino.h>
#include <FastLED.h>
#include "sketch.cpp"
uint32_t fakeMillis = 5000; bool fakeButtonDown = false; FakeSerial Serial; FakeFastLED FastLED;
void run(int ms) { for (int t = 0; t < ms; t += 10) { loop(); fakeMillis += 10; } }
void press(int ms) { fakeButtonDown = true; run(ms); fakeButtonDown = false; run(200); }
int copy(const char* dots, int wrong) {
  press(2200);                                    // start again
  for (int k = 0; k < 9; k++) {
    bool on = (dots[k] == '1') != (k == wrong);
    if (PRESSES_AS_IN_SETUP) { if (on) { press(150); } press(900); } else { press(on ? 900 : 150); }
  }
  return number;
}
int main() {
  setup();
  int n, right = 0, total = 0, missed = 0; char dots[16];
  while (scanf("%d %15s", &n, dots) == 2) {
    total++; right += copy(dots, -1) == n;
    for (int w = 0; w < 9; w++) { missed += copy(dots, w) != 0; }
  }
  fprintf(stderr, "%d %d %d\n", total, right, missed);
}
