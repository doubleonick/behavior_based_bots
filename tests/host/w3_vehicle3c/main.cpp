// Host test for the Waypoint 3c sketch (Vehicle 3c, the earthworm: one half of Val,
// two senses, two wires into one wheel). Story: the left half, a DLight in Port B and a
// Color Unit looking down in Port C. Setup: mount; the light wire (+, dark 5 lux, bright
// 1000); the damp wire (-, the dry floor 250 thousandths blue, the tape 500). Then:
// lamp on, dry floor (full speed); lamp on, over the tape (stopped: the damp cancels the
// light); half on the tape (slow); room light, dry (slower); dark, dry (resting).
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1;
FakeSensor fakeSensors[3] = {{-9,-9,false,'C',0,0},{23,33,true,'L',5,0},{19,22,true,'C',4000,1000}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "sketch_tabs.cpp"
struct Press { float at, len; };
int main(){
  // mount; light: +, moon, sun; damp: -, grey (dry), cyan (tape)
  Press presses[] = {{6.0,1.0},{7.5,1.0},{9.0,1.0},{10.5,1.0},{12.0,1.0},{13.5,1.0},{15.0,1.0}};
  setup(); int lastAngle=-2; float lastAngleT=-1;
  for(fakeMillis=5; fakeMillis<34000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    long lux=1000, clear=4000, blue=1000;                 // lamp on, dry floor (250 thousandths)
    if(t<10.1){ lux=5; }                                   // setup: covered
    if(t>=14.6 && t<17){ clear=3000; blue=1500; }          // setup: over the tape (500)
    if(t>=20 && t<23){ clear=3000; blue=1500; }            // over the tape
    if(t>=23 && t<26){ clear=3500; blue=1300; }            // half on it (about 371)
    if(t>=26 && t<29){ lux=300; }                          // room light
    if(t>=29){ lux=5; }                                    // dark
    fakeSensors[1].value=lux; fakeSensors[2].value=clear; fakeSensors[2].blue=blue;
    loop();
    // the servo's angle, whenever it settles on a new value for a moment
    if(servoAngle!=lastAngle && (t-lastAngleT>0.25f || servoAngle==90)){
      ::printf("   >> t=%.2fs servo %d\n", t, servoAngle); lastAngleT=t; }
    lastAngle=servoAngle;
  }
}
