/*
  robot_config.h - numbers the real Val and the digital Val share.

  MADE BY tools/gen_config.py FROM config/robot_config.json. Don't edit this file:
  change the JSON, then run  python tools/gen_config.py
*/
#pragma once
#include <Arduino.h>

// ---- Drive ----
// How often each wheel's speed takes one step towards the speed it was asked for.
// Unit: ms. Source: chosen in MotionServo (firmware), not measured.
const uint32_t SERVO_UPDATE_MS = 20;

// Each step closes this much of the gap between the wheel's speed and the speed asked
// for: 0 never moves, 1 jumps at once. With 20 ms steps it is most of the way in about
// 0.3 s.
// Unit: share of the gap, each step. Source: chosen in MotionServo. Corrected
// 2026-12-15: on its own this eases from 10% to 90% in about 0.27 s, but the ruler clip
// IMG_2287 shows about 0.6 s on the real Val (the servo and Val's weight add to it;
// measured with tools/video/ruler_speed.py).
const float SERVO_SMOOTHING = 0.15f;

// The angle that tells a continuous servo to stand still; further from it is faster.
// Unit: degrees. Source: docs/hardware.md, tested on the Atom Motion.
const int SERVO_STOP_DEG = 90;

// ---- Button ----
// A press must last this long to count; shorter flickers are the switch bouncing.
// Unit: ms. Source: chosen in Button (firmware).
const uint32_t BUTTON_DEBOUNCE_MS = 30;

// Let go sooner: a short press (change). Hold at least this long: a long press
// (confirm).
// Unit: ms. Source: chosen in Button (firmware).
const uint32_t BUTTON_LONG_MS = 700;

// Still holding after this long starts setup.
// Unit: ms. Source: chosen in Button (firmware).
const uint32_t BUTTON_HOLD_MS = 2000;

// ---- Face ----
// How long each mouth shape shows when Val talks, as in its hello.
// Unit: ms. Source: chosen in Face (firmware).
const uint32_t FACE_SAY_FRAME_MS = 150;
