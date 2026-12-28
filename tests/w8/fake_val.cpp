// A fake Val running the real W8_Layers sketch, for the bench and the notebook to talk to
// over a pretend USB cable: its Serial is this program's stdin and stdout. Setup is done
// first in fast-forward (the button pressed for each sensor's nothing and full), then
// Val runs in real time. Nothing is in front of the sensors, so the stack drives freely.
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
#include <fcntl.h>
#include <unistd.h>
#include <chrono>
#include <string>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1; int servoAngles[4]={-1,-1,-1,-1};
float fakeAccel[3]={0,0,1};
FakeSensor fakeSensors[3] = {{26,32,true,'D',1200},{23,33,true,'L',5},{19,22,true,'L',5}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "sketch_tabs.cpp"
int main(int argc, char** argv){
  setvbuf(stdout, nullptr, _IOLBF, 0);
  setup();
  // --hello: take as long as the real Val's hello (about 3.5 s) before it's ready
  if (argc > 1 && std::string(argv[1]) == "--hello") usleep(3500000);
  // fast-forward through hello and setup: six long presses, the full readings in between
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
  // then real time, with what arrives on stdin typed into Val's Serial
  fcntl(0, F_SETFL, fcntl(0, F_GETFL) | O_NONBLOCK);
  auto start = std::chrono::steady_clock::now(); uint32_t base = fakeMillis;
  std::string waiting, typing;
  while (true) {
    char buf[256]; ssize_t n = read(0, buf, sizeof buf);
    if (n == 0) break;                                   // the cable was pulled
    if (n > 0) waiting.append(buf, n);
    if (Serial.available() == 0 && !waiting.empty()) { typing = waiting; waiting.clear(); Serial.type(typing.c_str()); }
    fakeMillis = base + (uint32_t)std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now() - start).count();
    loop();
    usleep(2000);
  }
}
