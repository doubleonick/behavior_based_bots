// Host test for Val_Vehicle's microphone (Mini PDM Unit) in Port A.
// Story: the settings say a microphone is in Port A (MIC_PORT 'A'); nothing answers on
// I2C there, and the pretend microphone sends sound, so Val uses it. Full setup:
// mount; microphone + ; low in a quiet room, high with a loud low hum (200 Hz).
// From 14 s a medium hum (half speed); from 18 s an equally loud HIGH whine (4000 Hz,
// like a servo), which the low-pass filter mostly takes away (the wheel nearly stops);
// from 22 s the loud hum again (full speed). At 26 s the microphone is unplugged
// (Val says it stopped answering) and at 30 s plugged back in (found again, its
// setup remembered).
#define MIC_PORT 'A'
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1;
// Nothing answers on I2C in any port.
FakeSensor fakeSensors[3] = {{-9,-9,false,'C',0},{-9,-9,false,'C',0},{-9,-9,false,'D',0}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "Val_Vehicle.ino"
extern bool fakeMicPlugged; extern float fakeMicAmplitude; extern float fakeMicHz;
struct Press { float at, len; };
int main(){
  Press presses[] = {
    {6.0,1.0},{7.5,1.0},{9.0,1.0},{10.5,1.0} };          // mount, mic +, low (quiet), high (loud)
  fakeMicPlugged = true; fakeMicAmplitude = 0.0005f; fakeMicHz = 200;
  setup(); bool lastSetup=false;
  for(fakeMillis=5; fakeMillis<36000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    // quiet for "low", loud hum for "high", then quiet, medium hum, loud whine, loud hum
    fakeMicHz = 200;
    if(t>10.1 && t<11.6){ fakeMicAmplitude=0.05f; }
    else if(t<14){ fakeMicAmplitude=0.0005f; }
    else if(t<18){ fakeMicAmplitude=0.008f; }
    else if(t<22){ fakeMicAmplitude=0.05f; fakeMicHz=4000; }
    else { fakeMicAmplitude=0.05f; }
    fakeMicPlugged = !(t>=26 && t<30);
    loop();
    if(setupMode.active()!=lastSetup){ lastSetup=setupMode.active(); ::printf("   >> t=%.2fs setup %s\n", t, lastSetup?"STARTS":"ends"); }
  }
}
