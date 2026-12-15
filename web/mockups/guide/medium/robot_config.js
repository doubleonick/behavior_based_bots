// robot_config.js - numbers the real Val and the digital Val share.
//
// MADE BY tools/gen_config.py FROM config/robot_config.json. Don't edit this file:
// change the JSON, then run  python tools/gen_config.py

const ROBOT = Object.freeze({
  // ---- Drive ----
  // How often each wheel's speed takes one step towards the speed it was asked for.
  // Unit: ms. Source: chosen in MotionServo (firmware), not measured.
  SERVO_UPDATE_MS: 20,
  // Each step closes this much of the gap between the wheel's speed and the speed asked
  // for: 0 never moves, 1 jumps at once. With 20 ms steps it is most of the way in
  // about 0.3 s.
  // Unit: share of the gap, each step. Source: chosen in MotionServo. Corrected
  // 2026-12-15: on its own this eases from 10% to 90% in about 0.27 s, but the ruler
  // clip IMG_2287 shows about 0.6 s on the real Val (the servo and Val's weight add to
  // it; measured with tools/video/ruler_speed.py).
  SERVO_SMOOTHING: 0.15,
  // The angle that tells a continuous servo to stand still; further from it is faster.
  // Unit: degrees. Source: docs/hardware.md, tested on the Atom Motion.
  SERVO_STOP_DEG: 90,
  // Val from the back of the frame to the front of the sensor. The digital Val's size
  // on the habitat floor.
  // Unit: mm. Source: measured by the owner, 2026-12-11.
  VAL_LENGTH_MM: 110,
  // How fast Val goes, regular drive, when the wiring asks for full speed (plus or
  // minus about 15).
  // Unit: mm per second. Source: measured against a ruler, clip IMG_2287, 2026-12-11.
  TOP_SPEED_MM_PER_S: 115,

  // ---- Button ----
  // A press must last this long to count; shorter flickers are the switch bouncing.
  // Unit: ms. Source: chosen in Button (firmware).
  BUTTON_DEBOUNCE_MS: 30,
  // Let go sooner: a short press (change). Hold at least this long: a long press
  // (confirm).
  // Unit: ms. Source: chosen in Button (firmware).
  BUTTON_LONG_MS: 700,
  // Still holding after this long starts setup.
  // Unit: ms. Source: chosen in Button (firmware).
  BUTTON_HOLD_MS: 2000,

  // ---- Face ----
  // How long each mouth shape shows when Val talks, as in its hello.
  // Unit: ms. Source: chosen in Face (firmware).
  FACE_SAY_FRAME_MS: 150,

  // ---- Colours: the matrix's own, from firmware/shared/Palette.h, as [red, green, blue] 0..255 ----
  PALETTE: Object.freeze({
    WHITE: [180, 180, 200],
    GREEN: [0, 255, 60],
    RED: [255, 0, 0],
    GREY: [70, 70, 80],
    BLUE: [0, 150, 255],
    AMBER: [255, 110, 0],
    MOON: [40, 60, 255],
    SUN: [255, 160, 0],
    TEAL: [0, 200, 160],
    PURPLE: [150, 0, 255],
    YELLOW: [255, 200, 0],
    MAGENTA: [255, 0, 200],
    CYAN: [0, 220, 255],
    STATIC: [200, 200, 220],
    EYE: [0, 150, 255],
    MOUTH: [255, 110, 0],
    BROW: [255, 30, 10],
    ANGRY_EYE: [255, 0, 0],
    HEART: [255, 0, 60],
    SLEEP_EYE: [40, 60, 255],
  }),
});
