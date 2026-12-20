// Host test for the Waypoint 3a sketch (Vehicle 3a, the roundworm: one half of Val, a
// - wire, plain style, with ValBox and the ToF library faked). Story: the left half, a
// ToF in Port B. Val says hello, then setup starts by itself: mount (long press: the
// left side); the wire starts on - (long press); nothing (the small square: nothing
// near, 1200 mm, long press); full (the big square: a hand at 100 mm, long press).
// Then the box: far away (full speed), coming nearer (slower), at 100 mm (stopped:
// Val stays, facing it), taken away (full speed again).
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1;
FakeSensor fakeSensors[3] = {{-9,-9,false,'C',0},{23,33,true,'D',1200},{-9,-9,false,'D',0}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "sketch_tabs.cpp"
struct Press { float at, len; };
int main(){
  // mount, -, nothing (far), full (near)
  Press presses[] = {{6.0,1.0},{7.5,1.0},{9.0,1.0},{10.5,1.0}};
  setup(); int lastAngle=-2; float lastAngleT=-1;
  for(fakeMillis=5; fakeMillis<30000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    long mm;
    if(t<10.1){ mm=1200; } else if(t<12){ mm=100; }        // setup: nothing near, then a hand
    else if(t<14){ mm=2000; }                              // nothing in sight
    else if(t<20){ mm=(long)(1200 - (t-14)*(1100/6.0f)); } // the box, nearer and nearer
    else if(t<25){ mm=100; }                               // there: Val stays
    else { mm=2000; }                                      // the box taken away
    fakeSensors[1].value=mm;
    loop();
    // the servo's angle, whenever it settles on a new value for a moment
    if(servoAngle!=lastAngle && (t-lastAngleT>0.25f || servoAngle==90)){
      ::printf("   >> t=%.2fs servo %d\n", t, servoAngle); lastAngleT=t; }
    lastAngle=servoAngle;
  }
}
