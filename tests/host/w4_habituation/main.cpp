// Host test for the Waypoint 4 sketch (habituation, the sea hare: one half of Val, a ToF
// on a crossed - wire whose supply runs down with use). Story: the left half, a ToF in
// Port B. Setup: mount; the wire starts on - (long press); nothing near (1200 mm); the box
// close (150 mm). Then the box is put in Val's way five times, 8 s apart: each time it
// comes near over 1.5 s, stays 1 s, and is taken away. Val should slow (swerve) less each
// time. Then a minute's rest, and the box once more: much of the swerve is back.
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
  float meetings[] = {14, 22, 30, 38, 46, 110};    // when the box is put in Val's way
  setup();
  int meeting=-1, slowest=0;                        // the servo angle nearest 90 in this meeting
  for(fakeMillis=5; fakeMillis<122000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    long mm=2000;                                  // nothing in sight
    if(t<10.1){ mm=1200; } else if(t<12){ mm=150; } // setup: nothing near, then the box close
    for(int m=0; m<6; m++){
      float s=t-meetings[m];
      if(s>=0 && s<1.5f){ mm=(long)(1200-s*(1050/1.5f)); }   // coming near
      else if(s>=1.5f && s<2.5f){ mm=150; }                    // right in the way
    }
    fakeSensors[1].value=mm;
    loop();
    for(int m=0; m<6; m++){
      if(fabsf(t-meetings[m])<0.001f){ meeting=m; slowest=0; }
    }
    if(meeting>=0 && servoAngle>slowest){ slowest=servoAngle; }
    if(meeting>=0 && fabsf(t-(meetings[meeting]+4))<0.001f){
      ::printf("   >> meeting %d: slowest the wheel went: angle %d (90 = stopped, 0 = full); supply %.2f\n",
               meeting+1, slowest, supply);
      meeting=-1;
    }
  }
}
