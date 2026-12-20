// Host test for the Waypoint 2a sketch (Vehicle 2a, the flatworm: one half of Val, plain style, with
// ValBox). Story: the right-hand module, a DLight in Port B. Val says hello, then setup
// starts by itself: mount (a short press for the right side, then a long press); + wire;
// dark (5 lux, long press); bright (1000 lux, long press). Then a steady speed: a
// flashlight (fast), room light (300 lux: slower), dark (stopped).
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1;
FakeSensor fakeSensors[3] = {{-9,-9,false,'C',0},{23,33,true,'L',5},{-9,-9,false,'D',0}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "sketch_tabs.cpp"
struct Press { float at, len; };
int main(){
  // mount: short (the right side), long; then +, dark, bright
  Press presses[] = {{6.0,0.2},{6.5,1.0},{8.0,1.0},{9.5,1.0},{11.0,1.0}};
  setup(); int lastAngle=-2; float lastAngleT=-1;
  for(fakeMillis=5; fakeMillis<24000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    if(t<10.6){ fakeSensors[1].value=5; } else if(t<15){ fakeSensors[1].value=1000; }
    else if(t<19){ fakeSensors[1].value=300; } else { fakeSensors[1].value=5; }
    loop();
    // the servo's angle, whenever it settles on a new value for a moment
    if(servoAngle!=lastAngle && (t-lastAngleT>0.25f || servoAngle==90)){
      ::printf("   >> t=%.2fs servo %d\n", t, servoAngle); lastAngleT=t; }
    lastAngle=servoAngle;
  }
}
