// Prints the stack the sketch makes of every mystery number, 1 to 64: "n a b c d"
// (tests/w8/run_w8.py compares it with web/brain/w8Layers.js)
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
  for (int n = 1; n <= 64; n++) {
    useMystery(n);
    fprintf(stderr, "%d %d %d %d %d\n", n, layers[0], layers[1], layers[2], layers[3]);
  }
}
