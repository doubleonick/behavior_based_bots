/* w8World.js - a small floor for waypoint 8's digital Val: one Atom, two wheels, a light
   sensor each side, a ToF ahead, and bumps. No drawing. Used by the guide's window
   (web/guide/scenes.js, 'val-layers') and by the study of the mysteries
   (tools/w8_bench/mystery_study.js). What Val decides is w8Layers.js's decide(), the twin of
   W8_Layers.ino; this file is only the world round it.

   Lengths in mm, times in ms, angles in radians clockwise (y down), as the guide's windows.

   WHERE THE NUMBERS COME FROM
     measured: top speed (115 mm/s), Val's length (110 mm): config/robot_config.json
     firmware: the servo easing; 2000 as the ToF's "nothing"
     GUESSES, not measured on Val: everything in BODY and LAMP, and that any touch at more
     than BUMP_SPEED counts as a bump (the real one is a jolt of BUMP_G in the Atom).
   window.W8World (or module.exports, in Node). */
(function (root) {
  'use strict';
  const inNode = typeof module !== 'undefined' && module.exports;
  const L = inNode ? require('./w8Layers.js') : root.W8Layers;
  const DRIVE = { SERVO_UPDATE_MS: 20, SERVO_SMOOTHING: 0.15, TOP_SPEED_MM_PER_S: 115 };   // robot_config's; tests/w8 checks
  const BODY = {
    track: 110,                          // between the wheels
    eyeAhead: 40, eyeAside: 45,          // the light sensors
    tofAhead: 45, tofHalfAngle: 0.22,    // the ToF and half its view (25 degrees across)
    radius: 50                           // Val's outline, as a circle
  };
  const LAMP = { height: 150, dark: 5, full: 1000 };   // a bulb this high; lux in the dark, right under it
  const BUMP_SPEED = 20;                 // touching faster than this is a bump, mm/s
  const BUMP_SETTLES_MS = 300;           // as the sketch's

  function make(o) {
    const w = {
      lamps: o.lamps || [],              // [[x, y], ...]
      boxes: o.boxes || [],              // [[x, y, half its width], ...]
      radius: o.radius || 0,             // a round floor's edge, middle at 0,0 (0: no edge)
      stack: o.stack,
      calibration: Object.assign({ dark: LAMP.dark, bright: LAMP.full, clear: 2000, close: 100 }, o.calibration),
      wobble: o.wobble || 0,             // how unevenly the wheels run (0: perfectly)
      random: o.random || Math.random,
      x: 0, y: 0, h: 0, left: 0, right: 0, now: 0, bump: null, touching: false, driver: 0,
      felt: { left: 0, ahead: 0, right: 0 }, wheelMs: 0
    };
    w.place = (x, y, h) => { w.x = x; w.y = y; w.h = h; w.left = 0; w.right = 0; w.bump = null; w.touching = false; };
    w.step = (ms) => step(w, ms);
    // a hand's knock: side -1 from the left, 0 from ahead, +1 from the right
    w.knock = (side) => { if (!w.bump || w.now - w.bump.at >= BUMP_SETTLES_MS) { w.bump = { at: w.now, side }; } };
    if (o.start) { w.place(o.start[0], o.start[1], o.start[2]); }
    return w;
  }

  // the light on the floor: a bulb's, falling away with distance and slant
  function lux(w, x, y) {
    return w.lamps.reduce((sum, p) => {
      const d = Math.hypot(x - p[0], y - p[1]) / LAMP.height;
      return sum + (LAMP.full - LAMP.dark) / Math.pow(1 + d * d, 1.5);
    }, LAMP.dark);
  }
  // how far the ToF sees: the nearest box in its view, along a few rays. Past about
  // 1200 it sees nothing, which the sketch counts as 2000 (TOF_FARTHEST_MM)
  function range(w) {
    const x = w.x + BODY.tofAhead * Math.cos(w.h), y = w.y + BODY.tofAhead * Math.sin(w.h);
    let near = 1200;
    for (let k = -2; k <= 2; k++) {
      const a = w.h + BODY.tofHalfAngle * k / 2, c = Math.cos(a), s = Math.sin(a);
      w.boxes.forEach((b) => { near = Math.min(near, rayToBox(x, y, c, s, b)); });
    }
    return near < 1200 ? near : 2000;
  }
  function rayToBox(x, y, c, s, b) {
    let t0 = 0, t1 = Infinity;
    for (const [p, v, m] of [[x, c, b[0]], [y, s, b[1]]]) {
      if (Math.abs(v) < 1e-9) { if (Math.abs(p - m) > b[2]) { return Infinity; } continue; }
      const a = (m - b[2] - p) / v, z = (m + b[2] - p) / v;
      t0 = Math.max(t0, Math.min(a, z)); t1 = Math.min(t1, Math.max(a, z));
    }
    return t0 <= t1 ? t0 : Infinity;
  }
  // what Val would touch at (x, y): the way to it, or null
  function touch(w, x, y) {
    for (const b of w.boxes) {
      const qx = Math.max(b[0] - b[2], Math.min(b[0] + b[2], x)), qy = Math.max(b[1] - b[2], Math.min(b[1] + b[2], y));
      if (Math.hypot(qx - x, qy - y) < BODY.radius) { return Math.atan2(qy - y, qx - x); }
    }
    if (w.radius && Math.hypot(x, y) > w.radius - BODY.radius) { return Math.atan2(y, x); }
    return null;
  }

  function step(w, ms) {
    w.now += ms;
    // ---- sense ----
    const c = Math.cos(w.h), s = Math.sin(w.h), cal = w.calibration;
    const ex = w.x + BODY.eyeAhead * c, ey = w.y + BODY.eyeAhead * s;
    w.felt.left = L.feel(lux(w, ex + BODY.eyeAside * s, ey - BODY.eyeAside * c), cal.dark, cal.bright);
    w.felt.right = L.feel(lux(w, ex - BODY.eyeAside * s, ey + BODY.eyeAside * c), cal.dark, cal.bright);
    w.felt.ahead = L.feel(range(w), cal.clear, cal.close);
    // ---- decide: the sketch's twin ----
    const d = L.decide(w.stack, w.felt, w.bump ? { msAgo: w.now - w.bump.at, side: w.bump.side } : null);
    w.driver = d.driver;
    // ---- act: the wheels ease towards the speeds asked for, a step every 20 ms ----
    while (w.now - w.wheelMs >= DRIVE.SERVO_UPDATE_MS) {
      w.wheelMs += DRIVE.SERVO_UPDATE_MS;
      const cut = (v) => Math.max(-1, Math.min(1, v));
      w.left += DRIVE.SERVO_SMOOTHING * (cut(d.left) - w.left);
      w.right += DRIVE.SERVO_SMOOTHING * (cut(d.right) - w.right);
    }
    const top = DRIVE.TOP_SPEED_MM_PER_S, dt = ms / 1000, v = top * (w.left + w.right) / 2;
    w.h += top * (w.left - w.right) / BODY.track * dt;
    if (w.wobble) { w.h += w.wobble * Math.abs(v) / top * (w.random() + w.random() + w.random() - 1.5) * 2 * Math.sqrt(dt); }
    const nx = w.x + Math.cos(w.h) * v * dt, ny = w.y + Math.sin(w.h) * v * dt;
    const way = touch(w, nx, ny);
    const into = way === null ? 0 : v * Math.cos(way - w.h);          // how fast Val runs at it
    if (way === null || into <= 0) { w.x = nx; w.y = ny; w.touching = false; return; }
    if (!w.touching && into > BUMP_SPEED) {
      const aside = Math.sin(way - w.h);                              // + is Val's right
      w.knock(aside > 0.5 ? 1 : aside < -0.5 ? -1 : 0);
    }
    w.touching = true;
  }

  const api = { make, BODY, LAMP, DRIVE };
  if (inNode) { module.exports = api; } else { root.W8World = api; }
})(typeof window !== 'undefined' ? window : this);
