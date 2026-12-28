// Host test for the Waypoint 8 sketch (layers, the jawless fish). Story: the ant's body (ToF
// in Port A, DLights in B and C) and a fake motion sensor. Setup has no sign screens: each
// wire's nothing and full. Val waits, unsure, until the notebook sends a stack over the
// cable. A guess, Aggressive over Cruise: nothing about, it cruises; a lamp to the front
// left, it turns toward it. Then the mystery, number 7 (Repulsed, Aggressive, Afraid,
// Explorer): nothing about, Explorer at full speed; the box ahead beats the lamp; the lamp
// beats a bump; with no lamp a bump from the right backs Val away, turning away. STOP.
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1; int servoAngles[4]={-1,-1,-1,-1};
float fakeAccel[3]={0,0,1};
FakeSensor fakeSensors[3] = {{26,32,true,'D',1200},{23,33,true,'L',5},{19,22,true,'L',5}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "sketch_tabs.cpp"
struct Press { float at, len; };
int main(){
  // three wires, each: nothing, full (no sign screen)
  Press presses[] = {{6.0,1.0},{7.5,1.0},{9.0,1.0},{10.5,1.0},{12.0,1.0},{13.5,1.0}};
  setup(); int lastL=-2, lastR=-2; float lastT=-1;
  for(fakeMillis=5; fakeMillis<38000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    long mm=1200, luxL=5, luxR=5;
    if(t>=7.4 && t<8.9){ luxL=1000; }                    // setup: the lamp on the left sensor
    if(t>=10.4 && t<11.9){ mm=100; }                     // setup: the box close to the ToF
    if(t>=13.4 && t<14.9){ luxR=1000; }                  // setup: the lamp on the right sensor
    if(fakeMillis==18000){ Serial.type("GUESS 3 5 0 0\n"); ::printf("   >> t=18s the notebook sends a guess: Aggressive over Cruise\n"); }
    if(t>=22 && t<25){ luxL=600; luxR=200; }             // a lamp to the front left
    if(fakeMillis==25000){ Serial.type("MYSTERY 7\n"); ::printf("   >> t=25s the notebook sends mystery 7\n"); }
    if(t>=28 && t<31){ mm=200; luxL=600; luxR=600; }     // the box ahead, the lamp beyond it
    if(t>=31 && t<35){ luxL=600; luxR=200; }             // the lamp, front left
    fakeAccel[0]=0; fakeAccel[1]=0; fakeAccel[2]=1;
    if((t>=33.0 && t<33.03) || (t>=35.5 && t<35.53)){ fakeAccel[0]=1.2f; }   // bumped from the right
    if(fakeMillis==37500){ Serial.type("STOP\n"); }
    fakeSensors[0].value=mm; fakeSensors[1].value=luxL; fakeSensors[2].value=luxR;
    loop();
    if((servoAngles[0]!=lastL || servoAngles[1]!=lastR) && t-lastT>0.3f){
      ::printf("   >> t=%.2fs S1 %d S2 %d\n", t, servoAngles[0], servoAngles[1]); lastT=t; lastL=servoAngles[0]; lastR=servoAngles[1]; }
  }
}
