// =====================================================================
//  Wheel: turning Val's two wheels (the ant's: one Atom drives both)
// =====================================================================
// Each wheel is driven by a continuous servo: a motor that turns to an angle, where
// a continuous one turns the angle into a speed. 90 means stop; the further from 90,
// the faster: 180 is full speed one way, 0 full speed the other way.
//
// The Atom can't drive the servos by itself. The Atom Motion's own chip does, and the
// Atom tells it what to do over I2C (see the Senses tab), on its other I2C line,
// "Wire": "servo 1, go to this angle", "servo 2, go to this one".
//
// This tab is the same as the ant's (waypoint 7). Every earlier waypoint sketch turns one
// wheel, on its own half of Val; here one Atom turns both, and a wheel can go
// backwards too. It is otherwise the same as the common Wheel tab
// (firmware/waypoints/common/), without the jelly's pushes.

// =====================================================================
//  THESE MUST MATCH THE HARDWARE
// =====================================================================
const int MOTION_ADDRESS = 0x38;     // the Atom Motion's address
const int MOTION_SDA = 25;           // the Atom's inside pins to the Motion
const int MOTION_SCL = 21;
const int LEFT_SERVO_REGISTER = 0;   // registers 0, 1, 2, 3 = servos S1, S2, S3, S4:
const int RIGHT_SERVO_REGISTER = 1;  // the left wheel's servo in S1, the right's in S2

// Which way is forward for each servo: each faces in, towards the middle of Val (the
// v31 frame), so they turn opposite ways to go forward.
const int LEFT_DIRECTION = -1;
const int RIGHT_DIRECTION = 1;

// SERVO_STOP_DEG, SERVO_SMOOTHING and SERVO_UPDATE_MS come from robot_config.h:
// numbers the real Val and the digital Val in the guide share, so both move alike.

// ---- Remembered while Val runs ----
float leftWheelSpeed = 0;            // the speed each wheel turns at now, -1 to 1
float rightWheelSpeed = 0;           //   (negative: backwards)
int lastLeftAngle = -1;              // the last angle sent to each servo (-1 = none yet)
int lastRightAngle = -1;
unsigned long lastWheelMs = 0;       // when the wheels' speeds last changed, in ms

// Get ready to talk to the Motion, and stand still to begin with
void startWheels() {
  Wire.begin(MOTION_SDA, MOTION_SCL, 100000);   // talk at 100 000 bits a second
  sendServoAngle(LEFT_SERVO_REGISTER, SERVO_STOP_DEG);
  sendServoAngle(RIGHT_SERVO_REGISTER, SERVO_STOP_DEG);
  lastLeftAngle = SERVO_STOP_DEG;
  lastRightAngle = SERVO_STOP_DEG;
}

// Ask the wheels for speeds: 1 = full speed forwards, 0 = stop, -1 = full speed
// backwards. A real wheel can't change speed at once, so every 20 ms this closes part
// of the gap between the speed each has and the speed asked for.
void turnWheels(float leftTarget, float rightTarget) {
  // Not 20 ms yet? "return" ends the function here, and nothing changes.
  if (millis() - lastWheelMs < SERVO_UPDATE_MS) {
    return;
  }
  lastWheelMs = millis();
  leftTarget = constrain(leftTarget, -1.0, 1.0);    // constrain keeps it between -1 and 1
  rightTarget = constrain(rightTarget, -1.0, 1.0);
  leftWheelSpeed = leftWheelSpeed + SERVO_SMOOTHING * (leftTarget - leftWheelSpeed);
  rightWheelSpeed = rightWheelSpeed + SERVO_SMOOTHING * (rightTarget - rightWheelSpeed);

  // Speed to angle: 90 is stop; each servo's direction says which way is forward.
  // round() turns 103.6 into 104: the servo only takes whole angles.
  int leftAngle = round(SERVO_STOP_DEG + LEFT_DIRECTION * leftWheelSpeed * 90);
  int rightAngle = round(SERVO_STOP_DEG + RIGHT_DIRECTION * rightWheelSpeed * 90);
  leftAngle = constrain(leftAngle, 0, 180);
  rightAngle = constrain(rightAngle, 0, 180);
  if (leftAngle != lastLeftAngle) {
    sendServoAngle(LEFT_SERVO_REGISTER, leftAngle);     // only send it when it changes
    lastLeftAngle = leftAngle;
  }
  if (rightAngle != lastRightAngle) {
    sendServoAngle(RIGHT_SERVO_REGISTER, rightAngle);
    lastRightAngle = rightAngle;
  }
}

// Tell the Motion: this servo, go to this angle. One I2C message: the Motion's
// address, then the servo's register, then the angle.
void sendServoAngle(int servoRegister, int angle) {
  Wire.beginTransmission(MOTION_ADDRESS);
  Wire.write(servoRegister);
  Wire.write(angle);
  Wire.endTransmission();
}
