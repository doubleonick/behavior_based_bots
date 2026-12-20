// =====================================================================
//  Wheel: turning the wheel (and the jelly's pushes, if switched on)
// =====================================================================
// Val's wheel is driven by a continuous servo: a motor that turns to an angle,
// where a continuous one turns the angle into a speed. 90 means stop; the further
// from 90, the faster: 180 is full speed one way, 0 full speed the other way.
//
// The Atom can't drive the servo by itself. The Atom Motion's own chip does, and the
// Atom tells it what to do over I2C (see the Senses tab), on its other I2C line,
// "Wire": "servo 1, go to this angle".
//
// This tab is the same in every waypoint sketch: each half of Val turns its wheel
// the same way. Its original is in firmware/waypoints/common/.

// =====================================================================
//  THESE MUST MATCH THE HARDWARE
// =====================================================================
const int MOTION_ADDRESS = 0x38;     // the Atom Motion's address
const int MOTION_SDA = 25;           // the Atom's inside pins to the Motion
const int MOTION_SCL = 21;
const int SERVO_1_REGISTER = 0;      // registers 0, 1, 2, 3 = servos S1, S2, S3, S4

// SERVO_STOP_DEG, SERVO_SMOOTHING and SERVO_UPDATE_MS come from robot_config.h:
// numbers the real Val and the digital Val in the guide share, so both move alike.

// =====================================================================
//  CHANGE THESE AND SEE
// =====================================================================
// The jelly's pushes (waypoint 1), used only when PULSE_DRIVE is true:
// how many pushes a second when the wire asks for full speed.
const float PUSHES_A_SECOND_AT_FULL = 1.6;

// ---- Remembered while Val runs ----
float wheelSpeed = 0;                // the speed the wheel is turning at now, 0 to 1
int lastAngle = -1;                  // the last angle sent to the servo (-1 = none yet)
unsigned long lastWheelMs = 0;       // when the wheel's speed last changed, in ms

float pushClock = 0.999;             // counts up to 1; each time it gets there, Val pushes
float pushAge = -1;                  // seconds since this push began (-1 = between pushes)
unsigned long lastPushMs = 0;        // when jellyPush() last ran, in ms

// Get ready to talk to the Motion, and stand still to begin with
void startWheel() {
  Wire.begin(MOTION_SDA, MOTION_SCL, 100000);   // talk at 100 000 bits a second
  sendServoAngle(SERVO_STOP_DEG);
  lastPushMs = millis();
}

// The jelly. The speed the wire asks for sets how OFTEN Val pushes, not how hard:
// every push is the same, a quick push and then a glide. A jelly that feels more
// pulses more often.
// Hands back the speed for the wheel right now.
float jellyPush(float speed) {
  // How long since last time, in seconds
  unsigned long now = millis();
  float seconds = (now - lastPushMs) / 1000.0;
  lastPushMs = now;
  speed = constrain(speed, 0.0, 1.0);        // constrain keeps speed between 0 and 1

  // The push clock runs faster the more the wire asks for. Each time it comes
  // round to 1, a new push starts.
  float pushLength = 1.0 / PUSHES_A_SECOND_AT_FULL;   // how long one push lasts, in seconds
  pushClock = pushClock + speed * PUSHES_A_SECOND_AT_FULL * seconds;
  if (pushClock >= 1) {
    pushClock = pushClock - 1;               // start counting round again
    if (pushClock >= 1) {
      pushClock = 0;                         // (after a long pause, start afresh)
    }
    pushAge = 0;                             // a new push begins
  } else if (pushAge >= 0) {
    pushAge = pushAge + seconds;             // the push goes on
    if (pushAge >= pushLength) {
      pushAge = -1;                          // the push is over: wait for the next
    }
  }

  // Between pushes, or asked for no speed at all: nothing, so Val glides to a stop.
  // "||" means "or".
  if (pushAge < 0 || speed <= 0.001) {
    return 0;
  }
  return pushShape(pushAge / pushLength);
}

// How hard Val pushes at one moment in a push. "share" is how far through the
// push it is: 0 at its start, 1 at its end. A quick rise over the first 15%, then
// it eases off, like a jelly's bell squeezing and then relaxing.
// exp() is a curve that falls fast at first, then more slowly.
float pushShape(float share) {
  if (share < 0.15) {
    return share / 0.15;
  }
  return exp(-(share - 0.15) * 3.2);
}

// Ask the wheel for a speed: 0 = stop, 1 = full speed forwards.
// A real wheel can't change speed at once, so every 20 ms this closes part of the
// gap between the speed it has and the speed asked for.
void turnWheel(float target) {
  // Not 20 ms yet? "return" ends the function here, and nothing changes.
  if (millis() - lastWheelMs < SERVO_UPDATE_MS) {
    return;
  }
  lastWheelMs = millis();
  target = constrain(target, 0.0, 1.0);      // Vehicle 1 only goes forwards
  wheelSpeed = wheelSpeed + SERVO_SMOOTHING * (target - wheelSpeed);

  // Speed to angle: 90 is stop; wheelDirection says which way is forward.
  // round() turns 103.6 into 104: the servo only takes whole angles.
  int angle = round(SERVO_STOP_DEG + wheelDirection * wheelSpeed * 90);
  angle = constrain(angle, 0, 180);
  if (angle != lastAngle) {
    sendServoAngle(angle);                   // only send it when it changes
  }
}

// Tell the Motion: servo S1, go to this angle. One I2C message: the Motion's
// address, then the register for S1, then the angle.
void sendServoAngle(int angle) {
  Wire.beginTransmission(MOTION_ADDRESS);
  Wire.write(SERVO_1_REGISTER);
  Wire.write(angle);
  Wire.endTransmission();
  lastAngle = angle;
}
