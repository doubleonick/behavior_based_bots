// Host test for the Waypoint 6 sketch (a fading memory, the roundworm: a Color Unit looking
// down, a - wire through a nerve cell that listens to itself). Story: the left half, a
// Color Unit in Port C. Setup: mount; - wire (long press keeps it); the floor (250
// thousandths blue); the tape (500); the listening screen left on "a little". Then: the
// floor (full speed); onto the tape (slow, not stopped); off it (still slow for a couple of
// seconds, then faster and faster, back to full speed). Then setup again (held 2 s), the
// listening screen changed to "a lot"; onto the tape and off: now Val stays slow for good.
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1;
FakeSensor fakeSensors[3] = {{-9,-9,false,'C',0,0},{-9,-9,false,'C',0,0},{19,22,true,'C',4000,1000}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "sketch_tabs.cpp"
struct Press { float at, len; };
int main(){
  // mount, -, floor, tape, listening (a little); then hold for setup; mount, -, floor,
  // tape, listening: a short press (a lot), then a long one
  Press presses[] = {{6.0,1.0},{7.5,1.0},{9.0,1.0},{10.5,1.0},{12.0,1.0},
                     {34.0,2.5},{38.0,1.0},{39.5,1.0},{41.0,1.0},{42.5,1.0},{44.0,0.2},{45.0,1.0}};
  setup(); int lastAngle=-2; float lastAngleT=-1;
  for(fakeMillis=5; fakeMillis<64000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    long clear=4000, blue=1000;                            // the floor (250 thousandths)
    bool onTape = (t>=10.1 && t<12) || (t>=20 && t<23) || (t>=42.1 && t<44) || (t>=50 && t<53);
    if(onTape){ clear=3000; blue=1500; }                   // the tape (500)
    fakeSensors[2].value=clear; fakeSensors[2].blue=blue;
    loop();
    // the servo's angle, whenever it settles on a new value for a moment
    if(servoAngle!=lastAngle && (t-lastAngleT>0.25f || servoAngle==90)){
      ::printf("   >> t=%.2fs servo %d\n", t, servoAngle); lastAngleT=t; }
    lastAngle=servoAngle;
  }
}
