// Host test for Val_Vehicle's speed steps (the measuring mode, SPEED_STEPS 1).
// Story: Val says hello. A short press at 5 s runs step 1 (5%): a second's wait, then
// 3 s driving, then stop. Presses at 10 s and 15 s run steps 2 and 3. A long press at
// 20 s goes back to step 1, and a short press at 23 s runs step 1 again. The test
// prints the servo angle every half second, and what the matrix shows when it changes.
#define SPEED_STEPS 1
#define SERVO_FACES_INWARD 0   // a left-hand wheel: forward is toward 180
#include <Arduino.h>
#include <Wire.h>
#include <FastLED.h>
uint32_t fakeMillis=1; bool fakeButtonDown=false; int servoAngle=-1;
// Nothing answers on I2C in any port.
FakeSensor fakeSensors[3] = {{-9,-9,false,'C',0},{-9,-9,false,'C',0},{-9,-9,false,'D',0}};
FakeSerial Serial; TwoWire Wire, Wire1; FakeFastLED FastLED;
TwoWire& TwoWire::wireMain(){ return Wire; }
#include "Val_Vehicle.ino"
struct Press { float at, len; };
int main(){
  Press presses[] = { {5.0,0.2}, {10.0,0.2}, {15.0,0.2}, {20.0,1.0}, {23.0,0.2} };
  setup();
  int lastDots=-1; bool lastAmber=false;
  for(fakeMillis=5; fakeMillis<28000; fakeMillis+=5){
    float t=fakeMillis/1000.0f; fakeButtonDown=false;
    for(auto&p:presses){ if(t>=p.at && t<p.at+p.len) fakeButtonDown=true; }
    loop();
    if(speedStepsGreeted){
      int dots=0; for(int n=0;n<25;n++){ if(leds[n].r||leds[n].g||leds[n].b) dots++; }
      bool amber = leds[0].r==255 && leds[0].g==110;
      if(dots!=lastDots || amber!=lastAmber){ ::printf("   >> t=%.2fs matrix: %d dot(s), %s\n", t, dots, amber?"amber":"white"); lastDots=dots; lastAmber=amber; }
    }
    if(fakeMillis%500==0 && t>=4.5f){ ::printf("   >> t=%.2fs servo %d deg\n", t, servoAngle); }
  }
}
