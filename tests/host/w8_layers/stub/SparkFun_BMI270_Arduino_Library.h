#pragma once
#include <Wire.h>
// Stand-in for SparkFun's BMI270 library: answers, and reads the test's fake acceleration (in g)
#define BMI2_OK 0
extern float fakeAccel[3];
struct BMI270Data { float accelX=0, accelY=0, accelZ=1; };
class BMI270 { public: BMI270Data data;
  int beginI2C(int, TwoWire&){ return BMI2_OK; }
  int getSensorData(){ data.accelX=fakeAccel[0]; data.accelY=fakeAccel[1]; data.accelZ=fakeAccel[2]; return BMI2_OK; } };
