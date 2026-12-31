// Host test for the Waypoint 8 sketch (layers, the jawless fish). Story: the ant's body (ToF
// in Port A, DLights in B and C) and a fake motion sensor. Setup has no sign screens: each
// wire's nothing and full. Val waits, showing its name, until the notebook joins by
// Bluetooth (then happy). A guess by the cable, Aggressive over Cruise: nothing about, it cruises; a lamp to the front
// left, it turns toward it. Then, by Bluetooth, a mystery (Repulsed, Aggressive, Startled,
// Explorer): nothing about, Explorer at full speed; the box ahead beats the lamp; the lamp
// beats a bump; with no lamp a bump from the right backs Val away, turning away. STOP. Then the two new cards, by Bluetooth, each over Cruise, with the lamp to
// the front left: Afraid turns away from it and speeds up; In love turns to it and slows.
// Then the notebook leaves: Val keeps driving.
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
#include <NimBLEDevice.h>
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
  fakeNotified = [](const std::string& t){ static std::string line; line += t; if(line.back()=='\n'){ if(line.compare(0,5,"Felt:")!=0){ ::printf("   radio: %s", line.c_str()); } line.clear(); } };
  setup(); int lastL=-2, lastR=-2; float lastT=-1;
  for(fakeMillis=5; fakeMillis<48000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    long mm=1200, luxL=5, luxR=5;
    if(t>=7.4 && t<8.9){ luxL=1000; }                    // setup: the lamp on the left sensor
    if(t>=10.4 && t<11.9){ mm=100; }                     // setup: the box close to the ToF
    if(t>=13.4 && t<14.9){ luxR=1000; }                  // setup: the lamp on the right sensor
    if(fakeMillis==17000){ fakeJoin(); fakeWrite("\nAS"); fakeWrite("K\n"); ::printf("   >> t=17s the notebook joins, and asks\n"); }
    if(fakeMillis==18000){ Serial.type("GUESS 3 5 0 0\n"); ::printf("   >> t=18s the notebook sends a guess: Aggressive over Cruise\n"); }
    if(t>=22 && t<25){ luxL=600; luxR=200; }             // a lamp to the front left
    if(fakeMillis==25000){ fakeWrite("MYSTERY 58\n"); ::printf("   >> t=25s the notebook sends mystery 58, by radio\n"); }
    if(t>=28 && t<31){ mm=200; luxL=600; luxR=600; }     // the box ahead, the lamp beyond it
    if(t>=31 && t<35){ luxL=600; luxR=200; }             // the lamp, front left
    fakeAccel[0]=0; fakeAccel[1]=0; fakeAccel[2]=1;
    if((t>=33.0 && t<33.03) || (t>=35.5 && t<35.53)){ fakeAccel[0]=1.2f; }   // bumped from the right
    if(fakeMillis==37500){ Serial.type("STOP\n"); }
    if(fakeMillis==38000){ fakeWrite("GUESS 6 5 0 0\n"); }
    if(fakeMillis==42000){ fakeWrite("GUESS 7 5 0 0\n"); }
    if(t>=39 && t<46){ luxL=600; luxR=200; }
    if(fakeMillis==46500){ fakeLeave(); ::printf("   >> t=46.5s the notebook leaves\n"); }
    fakeSensors[0].value=mm; fakeSensors[1].value=luxL; fakeSensors[2].value=luxR;
    loop();
    if((servoAngles[0]!=lastL || servoAngles[1]!=lastR) && t-lastT>0.3f){
      ::printf("   >> t=%.2fs S1 %d S2 %d\n", t, servoAngles[0], servoAngles[1]); lastT=t; lastL=servoAngles[0]; lastR=servoAngles[1]; }
  }
}
