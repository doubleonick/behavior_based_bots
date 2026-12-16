// Host test for the Waypoint 1 sketch (Vehicle 1, plain style, with ValBox).
// Story: a DLight in Port B. Val says hello, then setup starts by itself: mount
// (long press); + wire; dark (5 lux, long press); bright (1000 lux, long press). Then:
// a flashlight (pushes often), room light (300 lux: fewer pushes), dark (no pushes).
// Then hold 2 s: setup again, a - wire: under the flashlight Val stands still, in the
// dark it pushes as often as it can.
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
  // mount, +, dark, bright; later: hold (setup again), mount, short (-), long, dark, bright
  Press presses[] = {{6.0,1.0},{7.5,1.0},{9.0,1.0},{10.5,1.0},
                     {24.0,2.5},{27.5,1.0},{29.0,0.2},{29.5,1.0},{31.0,1.0},{32.5,1.0}};
  setup(); int lastAngle=-2; float lastAngleT=-1;
  for(fakeMillis=5; fakeMillis<40000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    if(t<10.1){ fakeSensors[1].value=5; } else if(t<14){ fakeSensors[1].value=1000; }
    else if(t<18){ fakeSensors[1].value=300; } else if(t<33.4){ fakeSensors[1].value=5; }
    else if(t<36.5){ fakeSensors[1].value=1000; } else { fakeSensors[1].value=5; }
    loop();
    // the servo's angle, whenever it settles on a new value for a moment
    if(servoAngle!=lastAngle && (t-lastAngleT>0.25f || servoAngle==90)){
      ::printf("   >> t=%.2fs servo %d\n", t, servoAngle); lastAngleT=t; }
    lastAngle=servoAngle;
  }
}
