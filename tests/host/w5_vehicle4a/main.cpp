// Host test for the Waypoint 5a sketch (Vehicle 4a, the toad: a nerve cell BESIDE a + wire,
// holding it back: a favourite level). Story: a DLight in Port B. Setup: mount; + wire
// (long press); dark (5 lux); bright (1000 lux); the cell's screen: the lamp at 500 lux
// (felt 0.50; long press), then long press keeps it. Then a lamp brought slowly closer:
// 5 lux to 1000 over 40 s. The wheel should speed up until 500 lux, then slow again.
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
  // mount, +, dark, bright, cell (500), keep
  Press presses[] = {{6.0,1.0},{7.5,1.0},{9.0,1.0},{10.5,1.0},{12.0,1.0},{13.5,1.0}};
  setup();
  for(fakeMillis=5; fakeMillis<60000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    long lux=5;
    if(t<10.1){ lux=5; } else if(t<11.6){ lux=1000; } else if(t<13.2){ lux=500; }
    else if(t<18){ lux=5; }
    else { lux=(long)(5+995*fminf(1.0f,(t-18)/40.0f)); }   // the lamp, brought slowly closer
    fakeSensors[1].value=lux;
    loop();
    if(fakeMillis>=18000 && fakeMillis%4000==0){ ::printf("   >> t=%.0fs lux %ld servo %d\n", t, lux, servoAngle); }
  }
}
