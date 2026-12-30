// What the sketch's real loop() decides, for many moments: prints, for each, the stack's
// number, what Val feels, the bump, and the speed each wheel was asked for.
// (tests/w8/run_w8.py compares them with web/brain/w8Layers.js's decide())
// The speed asked for is read back from one 20 ms step of the wheels from standing still:
// a wheel's speed is then SERVO_SMOOTHING of what was asked.
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1; int servoAngles[4]={-1,-1,-1,-1};
float fakeAccel[3]={0,0,1};
FakeSensor fakeSensors[3] = {{26,32,true,'D',1200},{23,33,true,'L',5},{19,22,true,'L',5}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "sketch_tabs.cpp"
int main(){
  setup();
  // hello and setup in fast-forward, as fake_val.cpp
  float presses[] = {6.0, 7.5, 9.0, 10.5, 12.0, 13.5};
  for (fakeMillis = 5; fakeMillis < 16500; fakeMillis += 5) {
    float t = fakeMillis / 1000.0f; fakeButtonDown = false;
    for (float p : presses) { if (t >= p && t < p + 1.0f) fakeButtonDown = true; }
    long mm = 1200, luxL = 5, luxR = 5;
    if (t >= 7.4 && t < 8.9) luxL = 1000;
    if (t >= 10.4 && t < 11.9) mm = 100;
    if (t >= 13.4 && t < 14.9) luxR = 1000;
    fakeSensors[0].value = mm; fakeSensors[1].value = luxL; fakeSensors[2].value = luxR;
    loop();
  }
  long lights[] = {5, 150, 260, 900}, boxes[] = {1200, 1050, 900, 150};
  struct { long ago; int side; } bumps[] = {{-1,0},{100,-1},{100,0},{100,1},{1190,1},{1210,1}};
  for (int n = 1; n <= 24; n++) for (long l : lights) for (long a : boxes) for (long r : lights) for (auto b : bumps) {
    useMystery(n);
    fakeMillis += 3000;
    fakeSensors[0].value = a; fakeSensors[1].value = l; fakeSensors[2].value = r;
    lastBumpMs = b.ago < 0 ? 0 : fakeMillis - b.ago; bumpSide = b.side;
    leftWheelSpeed = 0; rightWheelSpeed = 0;
    loop();
    fprintf(stderr, "%d %.6f %.6f %.6f %ld %d %.6f %.6f\n", n,
            howMuchFelt(readSensor(LEFT), noneReading, fullReading), howMuchFelt(readSensor(AHEAD), noneReading2, fullReading2),
            howMuchFelt(readSensor(RIGHT), noneReading3, fullReading3), b.ago, b.side,
            leftWheelSpeed / SERVO_SMOOTHING, rightWheelSpeed / SERVO_SMOOTHING);
  }
}
