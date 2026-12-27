// Host test for the Waypoint 7 sketch (a potential field, the desert ant: one Atom, two
// wheels, three senses). Story: a ToF in Port A (ahead), DLights in Port B (left) and C
// (right). Setup, no screen for the servo's side: wire 1 (left) + pull, dark 5 lux, lamp
// 1000; wire 2 (ahead) - push, nothing near 1200 mm, the box 100 mm; wire 3 (right) as the
// left. Then: nothing felt (Val creeps forward); a lamp to the front left (it turns left);
// the box close ahead, the lamp evenly on both (pushed back); the box ahead, the lamp to
// the right (it backs off and turns right).
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1; int servoAngles[4]={-1,-1,-1,-1};
FakeSensor fakeSensors[3] = {{26,32,true,'D',1200},{23,33,true,'L',5},{19,22,true,'L',5}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "sketch_tabs.cpp"
struct Press { float at, len; };
int main(){
  // three wires, each: sign, nothing, full
  Press presses[] = {{6.0,1.0},{7.5,1.0},{9.0,1.0},{10.5,1.0},{12.0,1.0},{13.5,1.0},{15.0,1.0},{16.5,1.0},{18.0,1.0}};
  setup(); int lastL=-2, lastR=-2; float lastT=-1;
  for(fakeMillis=5; fakeMillis<38000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    long mm=1200, luxL=5, luxR=5;
    if(t>=8.9 && t<10.4){ luxL=1000; }                   // setup: the lamp on the left sensor
    if(t>=13.4 && t<14.9){ mm=100; }                     // setup: the box close to the ToF
    if(t>=17.9 && t<19.4){ luxR=1000; }                  // setup: the lamp on the right sensor
    if(t>=26 && t<30){ luxL=600; luxR=200; }             // a lamp to the front left
    if(t>=30 && t<34){ mm=200; luxL=500; luxR=500; }     // the box close ahead, lit evenly
    if(t>=34){ mm=250; luxL=200; luxR=700; }             // the box ahead, the lamp to the right
    fakeSensors[0].value=mm; fakeSensors[1].value=luxL; fakeSensors[2].value=luxR;
    loop();
    // both servos' angles (S1 left, S2 right), whenever they settle on new values
    if((servoAngles[0]!=lastL || servoAngles[1]!=lastR) && t-lastT>0.5f){
      ::printf("   >> t=%.2fs S1 %d S2 %d\n", t, servoAngles[0], servoAngles[1]); lastT=t; lastL=servoAngles[0]; lastR=servoAngles[1]; }
  }
}
