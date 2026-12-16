// =====================================================================
//  Wheel: the jelly's pushes, and turning the wheel
// =====================================================================
// The ESP32 can't make servo pulses itself. The Atom Motion's own chip does, and the
// Atom tells it what to do over I2C (the Wire bus): "servo 1, go to this angle".
// On a continuous servo the angle is a SPEED: 90 = stop, 180 or 0 = full speed.

const int MOTION_ADDRESS = 0x38;     // the Atom Motion on the I2C bus
const int MOTION_SDA = 25;           // the Atom's inside pins to the Motion
const int MOTION_SCL = 21;
const int SERVO_1_REGISTER = 0;      // registers 0, 1, 2, 3 = servos S1, S2, S3, S4

// SERVO_STOP_DEG, SERVO_SMOOTHING and SERVO_UPDATE_MS come from robot_config.h:
// numbers the real Val and the digital Val share (config/robot_config.json).

const float PUSHES_A_SECOND_AT_FULL = 1.6;   // how often Val pushes when the wire asks for full speed

float wheelSpeed = 0;                // the speed the wheel is turning at now, -1 to 1
int lastAngle = -1;                  // the last angle sent (-1 = none yet)
unsigned long lastWheelMs = 0;

float pushClock = 0.999;             // counts up to 1; each time it gets there, Val pushes
float pushAge = -1;                  // seconds since this push began (-1 = between pushes)
unsigned long lastPushMs = 0;

void startWheel() {
  Wire.begin(MOTION_SDA, MOTION_SCL, 100000);   // 100000: talk at 100 kHz
  sendServoAngle(SERVO_STOP_DEG);    // stand still to begin with
  lastPushMs = millis();
}

// The jelly: the speed the wire asks for sets how OFTEN Val pushes, not how hard.
// Every push is the same: a quick push, then a glide. Returns the speed for the wheel now.
float jellyPush(float speed) {
  unsigned long now = millis();
  float seconds = (now - lastPushMs) / 1000.0;
  lastPushMs = now;
  speed = constrain(speed, 0.0, 1.0);

  // The push clock runs faster the more the wire asks for. Each time it comes
  // round, a new push starts.
  float pushLength = 1.0 / PUSHES_A_SECOND_AT_FULL;
  pushClock = pushClock + speed * PUSHES_A_SECOND_AT_FULL * seconds;
  if (pushClock >= 1) {
    pushClock = pushClock - 1;
    if (pushClock >= 1) {
      pushClock = 0;
    }
    pushAge = 0;
  } else if (pushAge >= 0) {
    pushAge = pushAge + seconds;
    if (pushAge >= pushLength) {
      pushAge = -1;                  // the push is over: wait for the next
    }
  }

  if (pushAge < 0 || speed <= 0.001) {
    return 0;                        // between pushes: glide to a stop
  }
  return pushShape(pushAge / pushLength);
}

// How hard Val pushes, a share of the way through a push (0 = its start, 1 = its end):
// a quick rise over the first 15%, then easing off
float pushShape(float share) {
  if (share < 0.15) {
    return share / 0.15;
  }
  return exp(-(share - 0.15) * 3.2);
}

// Ask the wheel for a speed: 0 = stop, 1 = full speed forwards.
// The wheel doesn't jump there: every 20 ms it closes part of the gap.
void turnWheel(float target) {
  if (millis() - lastWheelMs < SERVO_UPDATE_MS) {
    return;
  }
  lastWheelMs = millis();
  target = constrain(target, 0.0, 1.0);   // Vehicle 1 only goes forwards
  wheelSpeed = wheelSpeed + SERVO_SMOOTHING * (target - wheelSpeed);

  int angle = round(SERVO_STOP_DEG + wheelDirection * wheelSpeed * 90);
  angle = constrain(angle, 0, 180);
  if (angle != lastAngle) {
    sendServoAngle(angle);           // only when it changes
  }
}

// Tell the Motion: servo S1, go to this angle
void sendServoAngle(int angle) {
  Wire.beginTransmission(MOTION_ADDRESS);
  Wire.write(SERVO_1_REGISTER);
  Wire.write(angle);
  Wire.endTransmission();
  lastAngle = angle;
}
