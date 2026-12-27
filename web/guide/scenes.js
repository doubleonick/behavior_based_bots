/* scenes.js - the moving windows of waypoints 3 to 8 (2026-12-03), as tray.js makes
   waypoints 1 and 2's: a round window, one creature (or Val) in its habitat, following
   a simple rule. Each scene is { init, step, draw }; Scene runs it with the same play /
   pause / draw as a Tray, so the pages treat both alike (W.tray picks one by name).

   The creatures (Watch):
     roundworm   3a: damp soil, a patch of food; it turns up the smell, slows, and stays
     hummingbird 3b: a meadow, three flowers; it flies to one, hovers, moves on
     earthworm   3c: a bright dry side and a dark damp one; fast and turning away in the
                 light, slow on the damp
     seahare     4:  the sea hare close up; a brush touches beside its gill five times; the
                 gill pulls in less each time (a 0 to 4 chart, as Val's Try it window)
     toad        5a: things of four sizes go past; it snaps at the middle sizes, ignores
                 the smallest, backs off from the biggest
     tick        5b: a grass stem from the side; a deer comes near (the first time not near
                 enough); the tick drops only once the smell passes its threshold
     ant         7a: home pulls, a rock pushes; it goes round (the arrows are drawn)
     ant2        7b: the sun's way home and the landmarks' way home pull equally; it goes
                 between them
     roundworm2  6:  a food patch that runs out; it dwells, keeps dwelling for a while
                 after the food is gone, then roams in long runs, until it finds more
     lamprey     8:  a river bottom from the side; it swims, turns, feeds, and darts away
                 when a shadow passes over
   Val (Try it), from above, the two modules, each side's push from its own sensors:
     val-damp    3c: light + (same side, so it turns away), damp − (slow on blue tape)
     val-habit   4:  a box in its way, the same box each run; crossed − ToF wires, each with
                 a supply that carrying spends and rest refills (as W4_Habituation), so
                 each swerve is smaller (pencil marks again)
     val-orbit   5a: a lamp; crossed wires, each against-the-wire neuron (a favourite
                 level); it circles
     val-thresh  5b: a lamp brought slowly closer; crossed wires through an all-or-none
                 neuron; nothing, then everything (the dashed ring is the threshold)
     val-memory  6:  blue tape for food, a Color Unit down on each half; the nerve cell
                 hears itself a little, so Val keeps slowing a while after, then runs
     val-v5      6, the side trail: the cell holds (Vehicle 5) until the lamp switches it off
     val-field   7a: the lamp pulls, the box pushes; the arrows add
     val-two     7b: two lamps pull equally; it ends up between them
     val-layers  8:  the hidden Val: bump (escape) over box (avoid) over lamp (approach)
                 over wander
   Val's rules mirror firmware/Val_Vehicle (Connection.h, Neuron.h) and Val_Field in
   spirit; numbers were tuned by running the scenes (none are measured on the robot).
   Colours come from the style where the trays' do; habitats are simple shapes in the
   notebook's ink and wash. No words here. */
(function () {
  'use strict';
  const SIZE = 360, R = 168, C = SIZE / 2;
  const rnd = Math.random;
  const TAU = Math.PI * 2;
  function gauss() { return Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(TAU * rnd()); }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const dist = (x, y, p) => Math.hypot(x - p[0], y - p[1]);
  const inside = (x, y, m) => Math.hypot(x - C, y - C) < R - (m || 14);

  // ---------- shared pieces ----------
  // a two-sided body's two sensors: ahead of its middle, one each side (its left, y down)
  function eyes(s, field, ahead, aside) {
    const fx = Math.cos(s.h), fy = Math.sin(s.h), lx = fy, ly = -fx;
    return [field(s.x + ahead * fx + aside * lx, s.y + ahead * fy + aside * ly),
      field(s.x + ahead * fx - aside * lx, s.y + ahead * fy - aside * ly)];
  }
  // two wheels (or two sides): the left pushing harder turns it right (clockwise, y down)
  function wheels(s, pL, pR, dt, spd, axle, wobble) {
    s.h += (pL - pR) * spd / axle * dt + gauss() * wobble * Math.sqrt(dt);
    s.v = spd * (pL + pR) / 2;
    return [s.x + Math.cos(s.h) * s.v * dt, s.y + Math.sin(s.h) * s.v * dt];
  }
  // turn toward an arrow (vx, vy) and go as fast as it is long (a potential field)
  function steer(s, vx, vy, dt, spd, rate) {
    const want = Math.atan2(vy, vx), d = wrap(want - s.h);
    s.h += clamp(d * rate * dt, -3 * dt, 3 * dt);
    s.v = spd * Math.min(1, Math.hypot(vx, vy)) * Math.max(0, Math.cos(d));
    return [s.x + Math.cos(s.h) * s.v * dt, s.y + Math.sin(s.h) * s.v * dt];
  }
  // a little pencil arrow (for the field's pulls and pushes)
  function arrow(g, x, y, vx, vy, len, col, w) {
    const L = Math.hypot(vx, vy);
    if (L < 1e-3) { return; }
    const ux = vx / L, uy = vy / L, ex = x + ux * len, ey = y + uy * len;
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
    g.beginPath(); g.moveTo(ex + ux * 4, ey + uy * 4); g.lineTo(ex - uy * 4 - ux * 3, ey + ux * 4 - uy * 3); g.lineTo(ex + uy * 4 - ux * 3, ey - ux * 4 - uy * 3); g.closePath(); g.fill();
  }
  // a lamp on the floor and its pool of light
  function lamp(s, g, p, reach) {
    const pool = g.createRadialGradient(p[0], p[1], 4, p[0], p[1], reach || 170);
    pool.addColorStop(0, s.col.lit); pool.addColorStop(0.35, 'rgba(255,246,207,.55)'); pool.addColorStop(1, 'rgba(255,246,207,0)');
    g.fillStyle = pool; g.fillRect(0, 0, SIZE, SIZE);
    // (no source symbol here: the cards keep it; in a habitat the light itself shows
    // where the lamp is. Owner, 2026-12-05)
  }
  // a cardboard box from above
  function box(g, x, y, w, h, rim) {
    g.fillStyle = 'rgba(20,20,30,.3)'; g.fillRect(x - w / 2 + 4, y - h / 2 + 5, w, h);
    g.fillStyle = '#c9a877'; g.fillRect(x - w / 2, y - h / 2, w, h);
    g.strokeStyle = rim; g.lineWidth = 2; g.strokeRect(x - w / 2, y - h / 2, w, h);
    g.lineWidth = 1; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.stroke();
  }
  // a drawing, turned to face its heading (the drawings face up)
  function sprite(s, g, name, x, y, h, size, glow) {
    const im = s.img[name];
    if (!im || !im.complete || !im.naturalWidth) { return; }
    g.save(); g.translate(x, y); g.rotate(h + Math.PI / 2);
    if (glow !== false) { g.shadowColor = 'rgba(255,250,235,.95)'; g.shadowBlur = 7; }
    const w = size * im.naturalWidth / im.naturalHeight;
    g.drawImage(im, -w / 2, -size / 2, w, size);
    g.restore();
  }
  const drawVal = (s, g) => sprite(s, g, 'val2', s.x, s.y, s.h, 44);
  // a worm: a soft line along where its head has been, wriggling
  function wormBody(s, len) {
    const b = s.body;
    if (!b.length || Math.hypot(s.x - b[0][0], s.y - b[0][1]) > 1.5) { b.unshift([s.x, s.y]); }
    let L = 0;
    for (let i = 1; i < b.length; i++) {
      L += Math.hypot(b[i][0] - b[i - 1][0], b[i][1] - b[i - 1][1]);
      if (L > len) { b.length = i + 1; break; }
    }
  }
  function drawWorm(s, g, fill, edge, w, wave) {
    const b = s.body;
    if (b.length < 2) { return; }
    const pts = b.map((p, i) => {
      const q = b[Math.min(b.length - 1, i + 1)], r = b[Math.max(0, i - 1)];
      const dx = q[0] - r[0], dy = q[1] - r[1], L = Math.hypot(dx, dy) || 1;
      const off = wave * Math.sin(i * 0.9 - s.t * 9) * Math.min(1, i / 3);
      return [p[0] - dy / L * off, p[1] + dx / L * off];
    });
    g.lineCap = 'round'; g.lineJoin = 'round';
    [[edge, w + 2.4], [fill, w]].forEach(([col, lw]) => {
      g.strokeStyle = col; g.lineWidth = lw; g.beginPath();
      pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
    });
  }
  // pencil marks in a row: how big each response was (the sea hare, Val habituating)
  function tally(g, list, x, y, max, col) {
    g.strokeStyle = col; g.lineCap = 'round';
    g.lineWidth = 1; g.globalAlpha = 0.5; g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x + 10 * 10, y); g.stroke();
    g.globalAlpha = 1; g.lineWidth = 3.2;
    list.forEach((a, i) => { g.beginPath(); g.moveTo(x + i * 10, y); g.lineTo(x + i * 10, y - Math.max(1.5, a * max)); g.stroke(); });
  }
  // soil, sand, grass: a fill and a scatter of specks, the same every time
  function ground(g, base, speck, n, size) {
    g.fillStyle = base; g.fillRect(0, 0, SIZE, SIZE);
    g.fillStyle = speck;
    for (let i = 0; i < n; i++) { g.fillRect((i * 97.3) % SIZE, (i * 61.7 + (i % 7) * 13) % SIZE, size, size); }
  }

  const S = {};

  // ================= 3a · the roundworm: up the smell, slower, and stays =================
  const FOOD = [C - 20, C - 10];
  S.roundworm = {
    trail: true,
    smell: (x, y) => Math.exp(-((x - FOOD[0]) ** 2 + (y - FOOD[1]) ** 2) / (2 * 85 * 85)),
    init(s) {
      const a = rnd() * TAU; s.x = C + 140 * Math.cos(a); s.y = C + 140 * Math.sin(a);
      s.h = Math.atan2(C - s.y, C - s.x) + (rnd() - 0.5) * 1.6; s.body = [];
    },
    step(s, dt) {
      // same-side − wires: the side nearer the food slows more, so it turns toward it
      const [eL, eR] = eyes(s, this.smell, 8, 12);
      const push = (e) => Math.max(0.05, 1 - 1.15 * e * e * e);   // most of the slowing close to the food
      const [nx, ny] = wheels(s, push(eL), push(eR), dt, 42, 4, 0.6);
      if (inside(nx, ny)) { s.x = nx; s.y = ny; } else { s.h += Math.PI * (0.5 + rnd() * 0.5); }
      wormBody(s, 28);
      if (s.t > 28) { s.reset(); }
    },
    draw(s, g) {
      ground(g, '#6d5440', 'rgba(30,20,10,.35)', 420, 2);
      // the food: a pale lawn of bacteria, its smell spreading round it
      const sm = g.createRadialGradient(FOOD[0], FOOD[1], 10, FOOD[0], FOOD[1], 150);
      sm.addColorStop(0, 'rgba(240,228,190,.35)'); sm.addColorStop(1, 'rgba(240,228,190,0)');
      g.fillStyle = sm; g.fillRect(0, 0, SIZE, SIZE);
      g.fillStyle = 'rgba(238,226,186,.85)'; g.beginPath(); g.ellipse(FOOD[0], FOOD[1], 34, 28, 0.3, 0, TAU); g.fill();
      g.strokeStyle = s.col.rim; g.setLineDash([3, 3]); g.lineWidth = 1.2; g.stroke(); g.setLineDash([]);
      s.trailDraw(g, 5);
      drawWorm(s, g, '#efe6d2', 'rgba(40,30,20,.8)', 2.6, 1.6);
    }
  };

  // ================= 3b · the hummingbird: to a flower, hover, on to the next =================
  const FLOWERS = [[C - 80, C - 60, '#d9534f'], [C + 85, C - 30, '#e08ab0'], [C - 10, C + 90, '#e7b93c']];
  S.hummingbird = {
    trail: true,
    init(s) { s.x = C; s.y = C + 150; s.h = -Math.PI / 2; s.goal = Math.floor(rnd() * 3); s.hover = 0; },
    step(s, dt) {
      const f = FLOWERS[s.goal], d = dist(s.x, s.y, f);
      if (s.hover > 0) {
        // at the flower: hovering, drinking, a little jitter
        s.hover -= dt; s.x += gauss() * 6 * dt; s.y += gauss() * 6 * dt;
        if (s.hover <= 0) { let n; do { n = Math.floor(rnd() * 3); } while (n === s.goal); s.goal = n; }
        return;
      }
      // fly to it, slowing as it comes near; at the flower, hover a while
      const want = Math.atan2(f[1] - s.y, f[0] - s.x);
      s.h += clamp(wrap(want - s.h) * 4 * dt, -5 * dt, 5 * dt) + gauss() * 0.4 * Math.sqrt(dt);
      const v = 20 + 90 * Math.min(1, d / 70);
      s.x += Math.cos(s.h) * v * dt; s.y += Math.sin(s.h) * v * dt;
      if (d < 16) { s.hover = 1.4 + rnd() * 0.8; }
    },
    draw(s, g) {
      ground(g, '#a9bd7e', 'rgba(60,90,40,.35)', 520, 2.4);
      FLOWERS.forEach(([x, y, col]) => {
        g.fillStyle = col;
        for (let k = 0; k < 5; k++) { const a = k * TAU / 5; g.beginPath(); g.ellipse(x + 9 * Math.cos(a), y + 9 * Math.sin(a), 8, 5, a, 0, TAU); g.fill(); }
        g.fillStyle = '#f6e29a'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill();
        g.strokeStyle = s.col.rim; g.lineWidth = 1; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.stroke();
      });
      s.trailDraw(g, 5);
      const f = FLOWERS[s.goal];
      // hovering, it faces the flower
      const h = s.hover > 0 ? Math.atan2(f[1] - s.y, f[0] - s.x) : s.h;
      sprite(s, g, 'hummingbird', s.x, s.y, h, 34);
    }
  };

  // ================= 3c · the earthworm: away from the light, slow on the damp =================
  const DAMP = [C + 70, C + 25, 78];
  const earthLight = (x) => 1 / (1 + Math.exp((x - (C - 20)) / 22));
  const earthDamp = (x, y) => clamp(1.4 - Math.hypot(x - DAMP[0], (y - DAMP[1]) * 1.2) / DAMP[2], 0, 1);
  S.earthworm = {
    trail: true,
    init(s) { s.x = C - 90 + rnd() * 40; s.y = C - 60 + rnd() * 120; s.h = rnd() * TAU; s.body = []; },
    step(s, dt) {
      // light: same side, + (the lit side pushes harder, so it turns away); damp slows it
      const [lL, lR] = eyes(s, earthLight, 6, 6), dmp = earthDamp(s.x, s.y);
      const slow = 1 - 0.93 * dmp;
      const [nx, ny] = wheels(s, (0.45 + 1.2 * lL) * slow, (0.45 + 1.2 * lR) * slow, dt, 34, 10, 0.7);
      if (inside(nx, ny)) { s.x = nx; s.y = ny; } else { s.h += Math.PI * (0.5 + rnd() * 0.5); }
      wormBody(s, 40);
      if (s.t > 30) { s.reset(); }
    },
    draw(s, g) {
      ground(g, '#5e4634', 'rgba(20,14,8,.35)', 420, 2);
      // sunlight on the left, dry and pale; a dark damp patch on the right
      const sun = g.createLinearGradient(C - 80, 0, C + 30, 0);
      sun.addColorStop(0, 'rgba(255,240,200,.75)'); sun.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = sun; g.fillRect(0, 0, SIZE, SIZE);
      g.fillStyle = 'rgba(30,40,52,.38)'; g.beginPath(); g.ellipse(DAMP[0], DAMP[1], DAMP[2], DAMP[2] / 1.2, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(160,190,210,.6)'; g.lineWidth = 1.2;
      for (let k = 0; k < 9; k++) { const a = k * 2.1; g.beginPath(); g.arc(DAMP[0] + 40 * Math.cos(a), DAMP[1] + 34 * Math.sin(a), 3, 0, TAU); g.stroke(); }
      s.trailDraw(g, 5);
      drawWorm(s, g, '#c98a7a', 'rgba(60,30,25,.85)', 5, 1.4);
    }
  };

  // ================= 4 · the sea hare: touched beside its gill, again and again =================
  // (2026-12-21, owner: the drip read as falling rocks and the gill as a separate shell) Close
  // up and side on: the gill a frilly plume from a slit in its back, between two flaps. A
  // paintbrush touches the water beside the gill five times, one straight after another;
  // each time the gill pulls in (the flaps close over it), a little less each time. In the
  // window, the same 0 to 4 chart as Val's Try it window, so the two can be compared.
  const HARE_GILL = [185, 186], HARE_BRUSH_X = 232, HARE_EVERY = 3.4, HARE_TOUCHES = 5;
  S.seahare = {
    init(s) { s.hab = 1; s.pull = 0; s.want = 0; s.marks = []; s.next = 1.2; s.brush = -1; s.hold = 0; },
    step(s, dt) {
      // s.hab is the supply (as in firmware/waypoints/W4_Habituation): each touch's pull is
      // the supply; a touch spends 30% of it; resting refills it, slowly
      s.hab += (1 - s.hab) * dt / 150;
      s.want *= Math.exp(-dt / 1.1);                   // after a pull, the gill creeps back out
      s.pull += (s.want - s.pull) * Math.min(1, dt * 9);
      if (s.hold > 0) { s.hold -= dt; if (s.hold <= 0) { this.init(s); } return; }
      if (s.brush >= 0) {
        const was = s.brush; s.brush += dt;
        if (was < 0.5 && s.brush >= 0.5) {             // the brush tip touches the water
          s.want = Math.max(s.want, s.hab); s.marks.push(s.hab); s.hab *= 0.7;
        }
        if (s.brush > 1.4) { s.brush = -1; if (s.marks.length >= HARE_TOUCHES) { s.hold = 7; } }
        return;
      }
      s.next -= dt;
      if (s.next <= 0) { s.brush = 0; s.next = HARE_EVERY - 1.4; }
    },
    draw(s, g) {
      const sea = g.createLinearGradient(0, 0, 0, SIZE); sea.addColorStop(0, '#d7ebe8'); sea.addColorStop(1, '#7fa3ad');
      g.fillStyle = sea; g.fillRect(0, 0, SIZE, SIZE);
      // the rock it sits on, and seaweed
      g.fillStyle = '#9d907d'; g.beginPath(); g.moveTo(0, 270);
      for (let x = 0; x <= SIZE; x += 12) { g.lineTo(x, 262 + 6 * Math.sin(x / 30)); }
      g.lineTo(SIZE, SIZE); g.lineTo(0, SIZE); g.fill();
      g.strokeStyle = '#5e8a5a'; g.lineWidth = 5; g.lineCap = 'round';
      [[40, 262, -1], [60, 264, 1], [320, 262, 1]].forEach(([x, y, d]) => { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 12, y - 40, x - 12, y - 70, x + 6 * d, y - 110); g.stroke(); });
      const ink = s.col.rim, body = '#8a6f86', bodyL = '#a88ba3';
      // the body: a big soft slug, head to the right
      g.lineWidth = 3; g.strokeStyle = ink; g.fillStyle = body;
      g.beginPath(); g.moveTo(60, 258); g.bezierCurveTo(60, 210, 120, 180, 180, 182); g.bezierCurveTo(240, 170, 280, 175, 300, 200);
      g.bezierCurveTo(318, 220, 312, 250, 296, 258); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#e9e1cf';
      [[110, 230], [150, 215], [200, 222], [250, 210], [230, 240], [130, 245], [280, 232]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); });
      // the two "ears" that smell, and the feelers in front
      g.fillStyle = bodyL;
      [[282, 184, 292, 140], [270, 180, 268, 138]].forEach(([x, y, tx, ty]) => { g.beginPath(); g.moveTo(x - 6, y); g.quadraticCurveTo(tx - 8, ty + 20, tx, ty); g.quadraticCurveTo(tx + 6, ty + 22, x + 6, y); g.closePath(); g.fill(); g.stroke(); });
      g.beginPath(); g.moveTo(306, 236); g.lineTo(330, 240); g.moveTo(304, 248); g.lineTo(326, 258); g.stroke();
      // the gill: open, or pulled in
      const open = 1 - s.pull, [gx, gy] = HARE_GILL;
      g.fillStyle = '#e48f7a'; g.lineWidth = 2;
      for (let k = -3; k <= 3; k++) {
        const len = 8 + 46 * open;
        g.save(); g.translate(gx + k * 5, gy); g.rotate(k * 0.22 * open);
        g.beginPath(); g.ellipse(0, -len / 2, 5, len / 2, 0, 0, TAU); g.fill(); g.stroke();
        g.lineWidth = 1;
        for (let j = 1; j < 4; j++) { g.beginPath(); g.moveTo(-4, -len * j / 4); g.lineTo(4, -len * j / 4 - 2); g.stroke(); }
        g.lineWidth = 2; g.restore();
      }
      // the flaps either side of the slit: open wide, or folded up over the gill
      g.fillStyle = body; g.lineWidth = 3;
      const lift = 18 + 26 * s.pull;
      g.beginPath(); g.moveTo(130, 200); g.quadraticCurveTo(150, 186 - lift * 0.6, 178, 190 - lift * 0.3); g.lineTo(180, 198); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(240, 198); g.quadraticCurveTo(220, 184 - lift * 0.6, 192, 190 - lift * 0.3); g.lineTo(190, 198); g.closePath(); g.fill(); g.stroke();
      // the brush: down, a touch beside the gill (a ripple), and up again
      if (s.brush >= 0) {
        const t = s.brush, down = t < 0.5 ? t / 0.5 : t < 0.8 ? 1 : Math.max(0, 1 - (t - 0.8) / 0.6);
        const tx = HARE_BRUSH_X, tipY = 60 + 118 * down;
        g.strokeStyle = '#7a5a2e'; g.lineWidth = 6; g.beginPath(); g.moveTo(tx + 40 + 30 * (1 - down), tipY - 150); g.lineTo(tx + 4, tipY - 18); g.stroke();
        g.fillStyle = '#c9b48a'; g.strokeStyle = ink; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(tx + 8, tipY - 22); g.quadraticCurveTo(tx + 6, tipY - 4, tx - 2, tipY); g.quadraticCurveTo(tx - 2, tipY - 10, tx - 2, tipY - 20); g.closePath(); g.fill(); g.stroke();
        if (t >= 0.5 && t < 1.0) {
          const r = (t - 0.5) * 2;
          g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - r)})`; g.lineWidth = 1.5;
          [8, 16].forEach((q) => { g.beginPath(); g.arc(tx - 2, tipY, q + 14 * r, 0, TAU); g.stroke(); });
        }
      }
      // how far it pulled in, touch by touch, on the same 0 to 4 scale as Val's swerves
      runChart(g, s.marks, C - 42, C + 128, ink);
    }
  };

  // ================= 5a · the toad: likes one size best =================
  const TOAD = [C, C + 70], LANE = C - 5;
  // the passers-by: a fly, a worm, a beetle, a boot (sizes in px, the toad's taste)
  const PASS = [{ kind: 'fly', size: 3 }, { kind: 'worm', size: 18 }, { kind: 'beetle', size: 13 }, { kind: 'boot', size: 80 }];
  const taste = (size) => { const r = size / 15; return r * Math.exp(1 - r); };   // most at 15
  S.toad = {
    init(s) { s.k = 0; s.h = -Math.PI / 2; s.ty = TOAD[1]; s.tongue = 0; s.thing = null; s.wait = 0.6; },
    step(s, dt) {
      s.tongue = Math.max(0, s.tongue - dt * 3);
      s.ty += (TOAD[1] - s.ty) * dt * 0.6;           // after a hop back, it creeps back to its spot
      if (!s.thing) {
        s.wait -= dt;
        if (s.wait <= 0) { const p = PASS[s.k % PASS.length]; s.k++; s.thing = { kind: p.kind, size: p.size, x: -40, y: LANE + (rnd() - 0.5) * 30, gone: false }; }
        s.h += wrap(-Math.PI / 2 - s.h) * dt;
        return;
      }
      const t = s.thing;
      t.x += (t.kind === 'boot' ? 60 : 45) * dt;
      const like = taste(t.size), d = Math.hypot(t.x - C, t.y - s.ty), want = Math.atan2(t.y - s.ty, t.x - C);
      if (!t.gone && like > 0.55 && d < 150) {
        // a taste for it: turn to face it, and snap when it is close and ahead
        s.h += clamp(wrap(want - s.h) * 5 * dt, -4 * dt, 4 * dt);
        if (d < 95 && Math.abs(wrap(want - s.h)) < 0.3) { t.gone = true; s.tongue = 1; s.snap = [t.x, t.y]; }
      } else if (t.kind === 'boot' && d < 140 && s.ty < TOAD[1] + 40) {
        s.ty += 120 * dt;                              // too big: it backs away
      }
      if (t.x > SIZE + 60 || t.gone) { s.thing = null; s.wait = 1.0; }
    },
    draw(s, g) {
      ground(g, '#9cab78', 'rgba(70,80,50,.35)', 520, 2.4);
      g.fillStyle = 'rgba(120,112,100,.8)';
      [[60, 250, 18], [300, 230, 22], [250, 300, 12]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0.4, 0, TAU); g.fill(); });
      const t = s.thing;
      if (t && !t.gone) {
        g.save(); g.translate(t.x, t.y); g.strokeStyle = s.col.rim; g.lineWidth = 1.2;
        if (t.kind === 'fly') {
          g.fillStyle = '#2a2622'; g.beginPath(); g.arc(0, 0, 2.6, 0, TAU); g.fill();
          g.fillStyle = 'rgba(230,240,250,.8)'; g.beginPath(); g.ellipse(-2, -3, 3, 1.6, -0.5, 0, TAU); g.ellipse(2, -3, 3, 1.6, 0.5, 0, TAU); g.fill();
        } else if (t.kind === 'worm') {
          g.strokeStyle = '#a65f58'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath();
          for (let i = 0; i <= 8; i++) { const x = -9 + i * 2.25, y = 2.5 * Math.sin(i * 0.9 + s.t * 8); if (i) { g.lineTo(x, y); } else { g.moveTo(x, y); } }
          g.stroke();
        } else if (t.kind === 'beetle') {
          g.fillStyle = '#3b3a2c'; g.beginPath(); g.ellipse(0, 0, 7, 5, 0, 0, TAU); g.fill(); g.stroke();
          g.beginPath(); g.moveTo(-7, 0); g.lineTo(7, 0); g.stroke();
        } else {
          // a boot's shadow, much bigger than the toad
          g.fillStyle = 'rgba(40,36,34,.75)'; g.beginPath(); g.ellipse(0, 0, 45, 22, 0, 0, TAU); g.fill();
          g.strokeStyle = 'rgba(200,190,170,.5)'; for (let k = -30; k <= 30; k += 10) { g.beginPath(); g.moveTo(k, -14); g.lineTo(k, 14); g.stroke(); }
        }
        g.restore();
      }
      if (s.tongue > 0 && s.snap) {
        const f = Math.sin(Math.PI * s.tongue);
        g.strokeStyle = '#d0707a'; g.lineWidth = 3; g.lineCap = 'round';
        g.beginPath(); g.moveTo(C, s.ty); g.lineTo(C + (s.snap[0] - C) * f, s.ty + (s.snap[1] - s.ty) * f); g.stroke();
      }
      sprite(s, g, 'toad', C, s.ty, s.h, 52);
    }
  };

  // ================= 5b · the tick: nothing, nothing, then all at once =================
  const STEM = [262, 120], GROUND5 = 292, TICK_T = 0.6;
  S.tick = {
    init(s) { s.run = 0; this.start(s); },
    start(s) {
      // the first deer stops short and turns back; the next comes right past the stem
      s.dx = -70; s.dir = 1; s.turn = s.run % 2 ? 999 : 170; s.tx = STEM[0]; s.ty = STEM[1]; s.fall = -1; s.on = false; s.after = 0;
    },
    smell(s) { return Math.exp(-Math.abs(s.dx - STEM[0]) / 75); },
    step(s, dt) {
      s.dx += s.dir * 26 * dt;
      if (s.dx > s.turn) { s.dir = -1; }
      if (s.fall < 0 && this.smell(s) > TICK_T) { s.fall = 0; }              // over its threshold: let go
      if (s.fall >= 0 && !s.on) {
        s.fall += dt; s.ty += 240 * s.fall * dt; s.tx += (s.dx - s.tx) * 0.04;
        if (s.ty > GROUND5 - 66) { s.on = true; }
      }
      if (s.on) { s.tx = s.dx + 4; s.ty = GROUND5 - 68; }
      if (s.dx < -90 || s.dx > SIZE + 90) { s.run++; this.start(s); }
    },
    draw(s, g) {
      const sky = g.createLinearGradient(0, 0, 0, GROUND5); sky.addColorStop(0, '#f1ead6'); sky.addColorStop(1, '#e7e3cc');
      g.fillStyle = sky; g.fillRect(0, 0, SIZE, SIZE);
      g.fillStyle = '#9aa26f'; g.fillRect(0, GROUND5, SIZE, SIZE);
      g.strokeStyle = '#6f7d48'; g.lineWidth = 2;
      for (let x = 10; x < SIZE; x += 14) { g.beginPath(); g.moveTo(x, GROUND5 + 2); g.lineTo(x + 3, GROUND5 - 12 - (x * 7) % 10); g.stroke(); }
      // the deer, simply: body, neck, head, legs walking
      const x = s.dx, y = GROUND5, ph = s.t * 7, f = s.dir;
      g.save(); g.translate(x, 0); g.scale(f, 1);
      g.strokeStyle = '#5a4030'; g.lineWidth = 4; g.lineCap = 'round';
      [-24, -14, 18, 26].forEach((lx, i) => { const a = 0.35 * Math.sin(ph + i * 1.6); g.beginPath(); g.moveTo(lx, y - 46); g.lineTo(lx + 22 * Math.sin(a), y - 2); g.stroke(); });
      g.fillStyle = '#9b6b4a'; g.beginPath(); g.ellipse(0, y - 56, 36, 15, 0, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(26, y - 62); g.lineTo(40, y - 92); g.lineTo(50, y - 88); g.lineTo(36, y - 56); g.fill();
      g.beginPath(); g.ellipse(50, y - 94, 11, 7, 0.3, 0, TAU); g.fill();
      g.strokeStyle = '#5a4030'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(44, y - 100); g.lineTo(38, y - 114); g.moveTo(48, y - 101); g.lineTo(50, y - 116); g.stroke();
      g.restore();
      // the smell coming off it, fading with distance
      g.strokeStyle = 'rgba(150,120,90,.35)'; g.lineWidth = 1.3;
      for (let k = 1; k <= 3; k++) { const r = ((s.t * 30 + k * 30) % 90) + 20; g.globalAlpha = 0.6 * (1 - r / 110); g.beginPath(); g.arc(x, y - 60, r, -1.2, 1.2); g.stroke(); }
      g.globalAlpha = 1;
      // the grass stem, the tick on its tip
      g.strokeStyle = '#6f7d48'; g.lineWidth = 3; g.beginPath(); g.moveTo(STEM[0] + 6, GROUND5); g.quadraticCurveTo(STEM[0] + 14, 200, STEM[0], STEM[1] + 6); g.stroke();
      sprite(s, g, 'tick', s.tx, s.ty, s.fall >= 0 && !s.on ? Math.PI / 2 : -Math.PI / 2, 16);
      // how strong the smell is at the tick, and its threshold (dashed)
      const sm = this.smell(s), gx = 72, top = 104, bot = 236;
      g.strokeStyle = s.col.rim; g.lineWidth = 1.4; g.strokeRect(gx - 5, top, 10, bot - top);
      g.fillStyle = 'rgba(150,110,80,.75)'; g.fillRect(gx - 4, bot - (bot - top) * sm, 8, (bot - top) * sm);
      g.setLineDash([3, 2]); g.beginPath(); g.moveTo(gx - 10, bot - (bot - top) * TICK_T); g.lineTo(gx + 10, bot - (bot - top) * TICK_T); g.stroke(); g.setLineDash([]);
    }
  };

  // ================= 7a · the ant: home pulls, the rock pushes =================
  const NEST = [C, 46], ROCK = [C + 4, C, 30];
  function rockPush(x, y, rock, reach, k) {
    const d = dist(x, y, rock), edge = d - rock[2];
    if (edge > reach || d < 1) { return [0, 0]; }
    const f = k * (1 - Math.max(0, edge) / reach);
    return [f * (x - rock[0]) / d, f * (y - rock[1]) / d];
  }
  function unit(x, y, p) { const d = dist(x, y, p) || 1; return [(p[0] - x) / d, (p[1] - y) / d]; }
  S.ant = {
    trail: true,
    init(s) { s.x = C + (rnd() - 0.5) * 50; s.y = 318; s.h = -Math.PI / 2; s.pull = [0, 0]; s.push = [0, 0]; },
    step(s, dt) {
      s.pull = unit(s.x, s.y, NEST); s.push = rockPush(s.x, s.y, ROCK, 40, 1.6);
      const [nx, ny] = steer(s, s.pull[0] + s.push[0], s.pull[1] + s.push[1], dt, 48, 6);
      s.h += gauss() * 0.3 * Math.sqrt(dt);
      s.x = nx; s.y = ny;
      if (dist(s.x, s.y, NEST) < 10 || !inside(s.x, s.y, 4)) { s.init(); }
    },
    draw(s, g) {
      ground(g, '#e2c991', 'rgba(150,110,60,.35)', 600, 2);
      nestHole(g, NEST, s.col.rim);
      rock(g, ROCK);
      s.trailDraw(g, 4);
      sprite(s, g, 'ant', s.x, s.y, s.h, 28);
      fieldArrows(g, s, [s.pull, s.push]);
    }
  };
  function nestHole(g, p, rim) {
    g.fillStyle = 'rgba(60,40,20,.75)'; g.beginPath(); g.arc(p[0], p[1], 7, 0, TAU); g.fill();
    g.strokeStyle = rim; g.lineWidth = 1; g.beginPath(); g.arc(p[0], p[1], 12, 0, TAU); g.stroke();
  }
  function rock(g, r) {
    g.fillStyle = 'rgba(40,30,20,.3)'; g.beginPath(); g.ellipse(r[0] + 5, r[1] + 6, r[2], r[2] * 0.85, 0, 0, TAU); g.fill();
    g.fillStyle = '#9b8e7c'; g.beginPath(); g.ellipse(r[0], r[1], r[2], r[2] * 0.85, 0.3, 0, TAU); g.fill();
    g.strokeStyle = '#4b3d30'; g.lineWidth = 1.6; g.stroke();
  }
  // the pulls and pushes on it (thin), and what they add up to (bold)
  function fieldArrows(g, s, list, len) {
    const L = len || 22;   // longer for Val, so they show past its body
    let sx = 0, sy = 0;
    list.forEach(([vx, vy]) => { sx += vx; sy += vy; arrow(g, s.x, s.y, vx, vy, L * Math.hypot(vx, vy), 'rgba(43,108,176,.7)', 1.6); });
    arrow(g, s.x, s.y, sx, sy, L * 1.2 * Math.min(1.4, Math.hypot(sx, sy)), '#2b6cb0', 2.8);
  }

  // ================= 7b · the ant between two pulls, as strong as each other =================
  const BY_SUN = [C - 62, 52], BY_MARK = [C + 62, 52], BUSH = [C + 104, 92];
  S.ant2 = {
    trail: true,
    init(s) { s.x = C + (rnd() - 0.5) * 120; s.y = 318; s.h = -Math.PI / 2; s.a = [0, 0]; s.b = [0, 0]; },
    step(s, dt) {
      s.a = unit(s.x, s.y, BY_SUN); s.b = unit(s.x, s.y, BY_MARK);
      const [nx, ny] = steer(s, (s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2, dt, 48, 6);
      s.h += gauss() * 0.3 * Math.sqrt(dt);
      s.x = nx; s.y = ny;
      if (s.y < 60 || !inside(s.x, s.y, 4)) { s.init(); }
    },
    draw(s, g) {
      ground(g, '#e2c991', 'rgba(150,110,60,.35)', 600, 2);
      // where the sun says home is, and where the landmarks say: dashed; the real nest between
      g.strokeStyle = s.col.rim; g.lineWidth = 1.2; g.setLineDash([3, 3]);
      [BY_SUN, BY_MARK].forEach((p) => { g.beginPath(); g.arc(p[0], p[1], 10, 0, TAU); g.stroke(); });
      g.setLineDash([]);
      g.fillStyle = '#f2c879'; g.beginPath(); g.arc(BY_SUN[0] - 26, BY_SUN[1] + 8, 7, 0, TAU); g.fill();
      g.strokeStyle = '#d9a441'; g.lineWidth = 1.2;
      for (let k = 0; k < 8; k++) { const a = k * TAU / 8; g.beginPath(); g.moveTo(BY_SUN[0] - 26 + 9 * Math.cos(a), BY_SUN[1] + 8 + 9 * Math.sin(a)); g.lineTo(BY_SUN[0] - 26 + 12 * Math.cos(a), BY_SUN[1] + 8 + 12 * Math.sin(a)); g.stroke(); }
      g.fillStyle = '#7d8f55'; [[0, 0, 13], [-10, 6, 9], [10, 5, 10]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(BUSH[0] + dx, BUSH[1] + dy, r, 0, TAU); g.fill(); });
      nestHole(g, [C, 52], s.col.rim);
      s.trailDraw(g, 4);
      sprite(s, g, 'ant', s.x, s.y, s.h, 28);
      fieldArrows(g, s, [s.a, s.b].map(([x, y]) => [x / 2, y / 2]));
    }
  };

  // ================= 7 · the roundworm: dwells, keeps dwelling a while, then roams =================
  S.roundworm2 = {
    trail: true,
    init(s) { s.patch = [C + 30, C - 20, 46]; s.food = 1; s.x = C - 120; s.y = C + 60; s.h = -0.4; s.body = []; s.mode = 'roam'; s.since = 99; s.empty = 0; },
    step(s, dt) {
      const on = s.patch && s.food > 0.05 && dist(s.x, s.y, s.patch) < s.patch[2] * Math.sqrt(s.food);
      if (on) { s.food -= dt / 14; s.since = 0; s.mode = 'dwell'; } else { s.since += dt; }
      // persistent: it keeps dwelling for six seconds after the food has gone
      if (s.mode === 'dwell' && s.since > 6) { s.mode = 'roam'; }
      if (s.patch && s.food <= 0.05) { s.empty += dt; if (s.empty > 9) { s.patch = newPatch(s); s.food = 1; s.empty = 0; } }
      const dwell = s.mode === 'dwell';
      const v = dwell ? 9 : 44;
      s.h += gauss() * (dwell ? 3.2 : 0.35) * Math.sqrt(dt);
      const nx = s.x + Math.cos(s.h) * v * dt, ny = s.y + Math.sin(s.h) * v * dt;
      if (inside(nx, ny)) { s.x = nx; s.y = ny; } else { s.h = Math.atan2(C - s.y, C - s.x) + (rnd() - 0.5); }
      wormBody(s, 28);
    },
    draw(s, g) {
      ground(g, '#5b4a35', 'rgba(20,14,8,.35)', 420, 2);
      const leaves = [[70, 90, 0.4, '#8a6a3a'], [280, 110, -0.8, '#7a5a30'], [110, 280, 1.2, '#94713f'], [250, 270, 2.2, '#806034'], [190, 60, 0.1, '#8d6b3c']];
      leaves.forEach(([x, y, a, col]) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 26, 11, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(40,25,10,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-24, 0); g.lineTo(24, 0); g.stroke(); g.restore(); });
      if (s.patch && s.food > 0.05) {
        const r = s.patch[2] * Math.sqrt(s.food);
        g.fillStyle = 'rgba(238,226,186,.8)'; g.beginPath(); g.ellipse(s.patch[0], s.patch[1], r, r * 0.85, 0.3, 0, TAU); g.fill();
        g.strokeStyle = s.col.rim; g.setLineDash([3, 3]); g.lineWidth = 1.2; g.stroke(); g.setLineDash([]);
      }
      s.trailDraw(g, 5);
      drawWorm(s, g, '#efe6d2', 'rgba(40,30,20,.8)', 2.6, 1.6);
    }
  };
  function newPatch(s) {
    let p;
    do { const a = rnd() * TAU, r = 40 + rnd() * 80; p = [C + r * Math.cos(a), C + r * Math.sin(a), 46]; } while (dist(s.x, s.y, p) < 110);
    return p;
  }

  // ================= 8 · the jawless fish: swims, turns, feeds, darts away =================
  const SURF8 = 70, BED = 296;
  S.lamprey = {
    init(s) { s.x = C; s.y = BED - 26; s.dir = 1; s.act = 'swim'; s.left = 3; s.shadow = -200; s.sdir = 1; s.next = 7; s.flip = 0; },
    step(s, dt) {
      s.left -= dt; s.next -= dt;
      if (s.next <= 0) { s.sdir = s.dir > 0 ? -1 : 1; s.shadow = s.sdir < 0 ? SIZE + 80 : -80; s.next = 11 + rnd() * 5; s.scared = false; }
      if (s.shadow > -150 && s.shadow < SIZE + 150) { s.shadow += s.sdir * 110 * dt; }
      // a shadow overhead and close: dart away from it
      if (s.act !== 'dart' && !s.scared && Math.abs(s.shadow - s.x) < 90) { s.scared = true; s.act = 'dart'; s.left = 1.2; s.dir = s.shadow > s.x ? -1 : 1; s.flip = 0.3; }
      if (s.act === 'swim') {
        s.x += s.dir * 34 * dt; s.y += (BED - 28 - s.y) * dt + Math.sin(s.t * 2) * 6 * dt;
        if (s.left <= 0) { s.act = rnd() < 0.6 ? 'feed' : 'turn'; s.left = s.act === 'feed' ? 2.5 + rnd() * 2 : 0.9; }
      } else if (s.act === 'feed') {
        s.y += (BED - 16 - s.y) * dt * 2;
        if (s.left <= 0) { s.act = 'swim'; s.left = 2 + rnd() * 3; }
      } else if (s.act === 'turn') {
        if (s.left <= 0.45 && s.flip === 0) { s.dir *= -1; s.flip = 0.45; }
        if (s.left <= 0) { s.act = 'swim'; s.left = 2 + rnd() * 3; }
      } else {
        s.x += s.dir * 160 * dt; s.y += (BED - 40 - s.y) * dt * 3;
        if (s.left <= 0) { s.act = 'swim'; s.left = 2 + rnd() * 2; }
      }
      s.flip = Math.max(0, s.flip - dt);
      if (s.x < 50) { s.x = 50; s.dir = 1; if (s.act === 'swim') { s.act = 'turn'; s.left = 0.5; } }
      if (s.x > SIZE - 50) { s.x = SIZE - 50; s.dir = -1; if (s.act === 'swim') { s.act = 'turn'; s.left = 0.5; } }
    },
    draw(s, g) {
      const sky = g.createLinearGradient(0, 0, 0, SURF8); sky.addColorStop(0, '#f4ead2'); sky.addColorStop(1, '#fbf3df');
      g.fillStyle = sky; g.fillRect(0, 0, SIZE, SURF8);
      const river = g.createLinearGradient(0, SURF8, 0, BED); river.addColorStop(0, '#c8dccf'); river.addColorStop(1, '#6f8f86');
      g.fillStyle = river; g.fillRect(0, SURF8, SIZE, SIZE);
      g.strokeStyle = s.col.rim; g.lineWidth = 1.8; g.beginPath();
      for (let x = 0; x <= SIZE; x += 4) { const y = SURF8 + 2.2 * Math.sin(x / 12 + s.t); if (x) { g.lineTo(x, y); } else { g.moveTo(x, y); } }
      g.stroke();
      // a heron's shadow passing over: on the water and dimming the river below it
      if (s.shadow > -150 && s.shadow < SIZE + 150) {
        const sh = g.createRadialGradient(s.shadow, C, 10, s.shadow, C, 110);
        sh.addColorStop(0, 'rgba(30,40,45,.45)'); sh.addColorStop(1, 'rgba(30,40,45,0)');
        g.fillStyle = sh; g.fillRect(0, SURF8, SIZE, SIZE);
        g.fillStyle = 'rgba(40,40,45,.8)'; g.beginPath(); g.moveTo(s.shadow - 40, SURF8 - 22); g.quadraticCurveTo(s.shadow, SURF8 - 40, s.shadow + 40, SURF8 - 22); g.quadraticCurveTo(s.shadow, SURF8 - 28, s.shadow - 40, SURF8 - 22); g.fill();
      }
      g.fillStyle = '#a59a83'; g.beginPath(); g.moveTo(0, BED);
      for (let x = 0; x <= SIZE; x += 10) { g.lineTo(x, BED + 4 * Math.sin(x / 25)); }
      g.lineTo(SIZE, SIZE); g.lineTo(0, SIZE); g.fill();
      g.fillStyle = 'rgba(70,60,50,.5)';
      for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((i * 47.3) % SIZE, BED + 8 + (i * 13) % 40, 2 + i % 3, 0, TAU); g.fill(); }
      if (s.act === 'feed') {
        g.fillStyle = 'rgba(165,154,131,.6)';
        for (let k = 0; k < 4; k++) { const a = s.t * 3 + k; g.beginPath(); g.arc(s.x + s.dir * 34 + 6 * Math.sin(a), BED - 6 - 8 * ((s.t + k * 0.3) % 1), 2.5, 0, TAU); g.fill(); }
      }
      const im = s.img.lamprey;
      if (im && im.complete && im.naturalWidth) {
        const w = 78, h = w * im.naturalHeight / im.naturalWidth;
        g.save(); g.translate(s.x, s.y);
        // the drawing faces left; turning, it squeezes through edge-on
        const sx = (s.dir > 0 ? -1 : 1) * (s.flip > 0 ? Math.max(0.15, Math.abs(Math.cos(Math.PI * s.flip / 0.45))) : 1);
        g.scale(sx, 1); if (s.act === 'feed') { g.rotate(-0.25); }
        g.shadowColor = 'rgba(255,250,235,.9)'; g.shadowBlur = 6; g.drawImage(im, -w / 2, -h / 2, w, h);
        g.restore();
      }
    }
  };

  // ================= Val, from above: the Try it windows =================
  // set Val down: where, facing where
  // (where the child put it, once they have set it up: setup.js, 2026-12-08)
  function valAt(s, x, y, h) {
    if (s.place) { x = s.place.x; y = s.place.y; h = s.place.h; }
    s.x = x; s.y = y; s.h = h; s.v = 0; s.still = 0; s.stuck = false;
  }
  // the Val windows' floor: dim, as the trays'
  function floor(s, g) { g.fillStyle = s.col.dark; g.fillRect(0, 0, SIZE, SIZE); }
  const lampLight = (p, r) => (x, y) => 1 / (1 + ((x - p[0]) ** 2 + (y - p[1]) ** 2) / (r * r));
  // The sources a child can move, add or take away are kept on the window, by kind (s.src:
  // lamp, box, tape), so each Val scene reads them from there (2026-12-08). Each scene gives
  // its first setup (sources) and the kinds it takes (kinds; [] = only Val can be placed).
  const lamps = (s) => s.src.lamp || [], boxes = (s) => s.src.box || [], tapes = (s) => s.src.tape || [];
  // the light of all the lamps, added (no more than full)
  const lampsLight = (s, r) => (x, y) => Math.min(1, lamps(s).reduce((L, p) => L + lampLight(p, r)(x, y), 0));
  // the nearest box's nearness
  const boxesNear = (s, reach) => (x, y) => boxes(s).reduce((n, b) => Math.max(n, nearness(x, y, b, reach)), 0);
  const atLamp = (s, x, y, r) => lamps(s).some((p) => dist(x, y, p) < r);
  const atBox = (s, x, y, r) => boxes(s).some((b) => dist(x, y, b) < b[2] + r);
  const mean = (list) => (list.length ? [list.reduce((a, v) => a + v[0], 0) / list.length, list.reduce((a, v) => a + v[1], 0) / list.length] : [0, 0]);
  // a box's nearness as a ToF sees it: 1 touching, 0 beyond `reach`
  function nearness(x, y, b, reach) { const d = Math.max(0, Math.hypot(x - b[0], y - b[1]) - b[2]); return Math.max(0, 1 - d / reach); }
  // Val's move, with the rim and a hand setting it down after it has been still a while
  function move(s, nx, ny, dt, wait) {
    if (s.stuck || !inside(nx, ny)) { s.stuck = true; s.still += dt; } else { s.x = nx; s.y = ny; }
    if (!s.stuck && s.v < 2) { s.still += dt; } else if (!s.stuck) { s.still = 0; }
    return s.still > (s.stuck ? 1.2 : (wait || 1.5));   // at the rim or a lamp: soon; stopped: after `wait`
  }

  // ---------- 3c · light + (same side), damp − ----------
  // a strip of blue tape (damp) is TAPE_W wide and TAPE_H tall, by its middle
  const TAPE_W = 120, TAPE_H = 110;
  const tapeAt = (s) => (x, y) => (tapes(s).some((t) => Math.abs(x - t[0]) < TAPE_W / 2 && Math.abs(y - t[1]) < TAPE_H / 2) ? 1 : 0);
  S['val-damp'] = {
    trail: true,
    kinds: ['lamp', 'tape'],
    sources: () => ({ lamp: [[C - 125, C - 20]], tape: [[C + 100, C + 20]] }),
    init(s) { const L = lamps(s)[0] || [C - 125, C - 20]; valAt(s, L[0] + 60 + rnd() * 30, L[1] + (rnd() - 0.5) * 100, (rnd() - 0.5) * 2.4); },   // by the lamp, facing roughly away
    step(s, dt) {
      const [lL, lR] = eyes(s, lampsLight(s, 80), 16, 10), [dL, dR] = eyes(s, tapeAt(s), 0, 10);
      const push = (l, d) => (0.35 + 1.5 * l) * (1 - 0.95 * d);
      const [nx, ny] = wheels(s, push(lL, dL), push(lR, dR), dt, 60, 22, 0.15);
      if (move(s, nx, ny, dt, 6)) { s.init(); }
    },
    draw(s, g) {
      floor(s, g); lamps(s).forEach((p) => lamp(s, g, p, 200));
      tapes(s).forEach((t) => {
        const x0 = t[0] - TAPE_W / 2, y0 = t[1] - TAPE_H / 2;
        g.fillStyle = 'rgba(70,140,200,.75)'; g.fillRect(x0, y0, TAPE_W, TAPE_H);
        g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1;
        for (let y = y0 + 12; y < y0 + TAPE_H; y += 16) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + TAPE_W, y); g.stroke(); }
      });
      s.trailDraw(g, 8); drawVal(s, g);
    }
  };

  // ---------- 4 · a wire with a supply: the same box, run after run ----------
  // As firmware/waypoints/W4_Habituation: each half's ToF on a crossed − wire, and each
  // wire has a supply (0 to 1). What reaches the wheel is what is felt × the supply;
  // carrying a signal spends it, resting refills it. Val cruises at full speed (the
  // lone − wire's head start) and the far wheel slows as a box nears, so it swerves
  // away; as the supply runs down, it swerves less.
  // the sketch's refill time; spending is slower than the sketch's 0.3 a second because this
  // Val drives slower and so spends longer near the box each meeting (2026-12-21: tuned here
  // only; the sketch's number waits on Val's real speed and the ToF's real reach)
  const HAB_SPENT_PER_SECOND = 0.13, HAB_REFILL_SECONDS = 60, HAB_CARRY_SECONDS = 4;
  const HAB_SPEED = 32;   // slower than the other Val windows, so each swerve can be followed (owner, 2026-12-21)
  // Val's front edge (five points across it, Val drawn 44 across) inside the box, drawn
  // 34 square: so Val stops at the box instead of overlapping it
  const HAB_BOX_HALF = 17;
  function frontTouches(s, x, y) {
    const fx = Math.cos(s.h), fy = Math.sin(s.h);
    return [-20, -10, 0, 10, 20].some((a) => boxes(s).some((b) => Math.abs(x + 20 * fx - a * fy - b[0]) < HAB_BOX_HALF && Math.abs(y + 20 * fy + a * fx - b[1]) < HAB_BOX_HALF));
  }
  const spendAndRefill = (sup, carried, dt) => clamp(sup - HAB_SPENT_PER_SECOND * carried * dt + (1 - sup) * dt / HAB_REFILL_SECONDS, 0, 1);
  S['val-habit'] = {
    trail: false,
    kinds: ['box'],
    sources: () => ({ box: [[C + 26, C - 10, 18]] }),
    init(s) { s.supL = 1; s.supR = 1; s.marks = []; this.start(s); },   // a fresh start: full supplies
    start(s) {
      valAt(s, C + (rnd() - 0.5) * 8, 300, -Math.PI / 2); s.wide = 0;
      s.from = [s.x, s.y, s.h];          // each run is measured from where it starts, along its heading
    },
    step(s, dt) {
      const [nL, nR] = eyes(s, boxesNear(s, 70), 18, 10);
      const cL = nL * s.supL, cR = nR * s.supR;               // what each wire carries
      s.supL = spendAndRefill(s.supL, cL, dt); s.supR = spendAndRefill(s.supR, cR, dt);
      // crossed −: each eye slows the wheel on the other side
      const [nx, ny] = wheels(s, 1 - cR, 1 - cL, dt, HAB_SPEED, 22, 0.02);
      // how far along its first heading, and how far off to the side of it
      const fx = Math.cos(s.from[2]), fy = Math.sin(s.from[2]), dx = s.x - s.from[0], dy = s.y - s.from[1];
      const along = dx * fx + dy * fy;
      s.wide = Math.max(s.wide, Math.abs(dx * fy - dy * fx));
      // Val's front edge touching the box: it bumps and stops there (a Val too used to the
      // box to swerve runs into it), and the run ends
      if (frontTouches(s, nx, ny)) { s.stuck = true; }
      if (move(s, nx, ny, dt, 0.6) || along > 180 || s.wide > 100) {
        // the run is over: Val stays where it ended while the explorer marks the table, and
        // Next carries it back (owner, 2026-12-21: no chart in the window, so the explorer's
        // own marks are the record). Carrying it back takes a few seconds, which refills the
        // supplies a little; the time spent marking does not count (the sim is stopped).
        s.marks.push(Math.min(1, s.wide / 100));
        s.supL = spendAndRefill(s.supL, 0, HAB_CARRY_SECONDS); s.supR = spendAndRefill(s.supR, 0, HAB_CARRY_SECONDS);
        s.waiting = s.marks.length >= 5 ? 'last' : 'next';
      }
    },
    draw(s, g) {
      floor(s, g);
      boxes(s).forEach((b) => box(g, b[0], b[1], 34, 34, s.col.rim));
      // the line each run starts along
      const f = s.from || [s.x, s.y, s.h];
      g.strokeStyle = 'rgba(255,246,207,.35)'; g.setLineDash([4, 5]); g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(f[0], f[1]); g.lineTo(f[0] + Math.cos(f[2]) * 240, f[1] + Math.sin(f[2]) * 240); g.stroke(); g.setLineDash([]);
      drawVal(s, g);
      // which run this is, to match the table's row
      g.fillStyle = s.col.lit; g.font = '24px Georgia, serif'; g.textAlign = 'center';
      g.fillText(`run ${Math.min(5, s.marks.length + (s.waiting ? 0 : 1))} of 5`, C, C - 118);
    }
  };
  // a pencil mark per run, as high as its swerve on the 0 to 4 scale, with faint lines at
  // 2 and 4 and the run's number under it
  function runChart(g, list, x, y, col) {
    const step = 9, gap = 17;
    g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round';
    g.lineWidth = 1; g.globalAlpha = 0.35;
    [0, 2, 4].forEach((v) => { g.beginPath(); g.moveTo(x - 2, y - v * step); g.lineTo(x + 5 * gap, y - v * step); g.stroke(); });
    g.globalAlpha = 0.8; g.font = '11px sans-serif'; g.textAlign = 'right';
    [0, 2, 4].forEach((v) => g.fillText(String(v), x - 6, y - v * step + 4));
    g.globalAlpha = 1; g.lineWidth = 4; g.textAlign = 'center';
    list.forEach((a, i) => {
      const cx = x + 8 + i * gap;
      g.beginPath(); g.moveTo(cx, y); g.lineTo(cx, y - Math.max(1.5, a * 4 * step)); g.stroke();
      g.fillText(String(i + 1), cx, y + 14);
    });
  }

  // ---------- 5a · a favourite level: crossed wires, each against-the-wire ----------
  // Connection.h AGAINST_THE_WIRE: the wire, less `against` x a neuron firing above the level
  const favourite = (felt, level) => felt - 2 * Math.max(0, felt - level);
  S['val-orbit'] = {
    trail: true,
    kinds: ['lamp'],
    sources: () => ({ lamp: [[C, C]] }),
    init(s) { const a = rnd() * TAU; valAt(s, C + 140 * Math.cos(a), C + 140 * Math.sin(a), a + Math.PI + (rnd() < 0.5 ? -1 : 1) * (0.65 + 0.3 * rnd())); s.run = 0; },   // the lamp ahead, a little to one side
    step(s, dt) {
      s.run += dt;
      const [eL, eR] = eyes(s, lampsLight(s, 70), 16, 10);
      const push = (e) => 0.15 + 8 * Math.max(0, favourite(e, 0.4));
      const [nx, ny] = wheels(s, push(eR), push(eL), dt, 20, 22, 0.05);   // crossed
      if (atLamp(s, nx, ny, 18)) { s.stuck = true; }
      if (move(s, nx, ny, dt, 1.2) || s.run > 45) { s.init(); }
    },
    draw(s, g) { floor(s, g); lamps(s).forEach((p) => lamp(s, g, p, 200)); s.trailDraw(g, 8); drawVal(s, g); }
  };

  // ---------- 5b · a threshold: a lamp brought slowly closer ----------
  const T5 = 0.5;
  S['val-thresh'] = {
    trail: true,
    kinds: ['lamp'], max: { lamp: 1 },   // one lamp, brought closer by a hand
    sources: () => ({ lamp: [[52, 70]] }),
    init(s) { valAt(s, C + 60, C + 40, Math.PI + 0.5); s.lamp = lamps(s)[0] ? lamps(s)[0].slice() : null; s.fire = [0, 0]; },
    step(s, dt) {
      if (!s.lamp) { return; }   // no lamp: nothing to feel
      const L = lampLight(s.lamp, 60);
      if (s.fire[0] + s.fire[1] < 0.05) {
        // the hand brings the lamp slowly toward Val
        const u = unit(s.lamp[0], s.lamp[1], [s.x, s.y]); s.lamp[0] += u[0] * 12 * dt; s.lamp[1] += u[1] * 12 * dt;
      }
      // IN_THE_WIRE, all or none (gain 20): nothing below the threshold, full above it
      const [eL, eR] = eyes(s, L, 16, 10);
      const fire = (e) => clamp(20 * (e - T5), 0, 1);
      s.fire = [fire(eR), fire(eL)];
      const [nx, ny] = wheels(s, s.fire[0], s.fire[1], dt, 70, 22, 0.02);   // crossed
      if (dist(nx, ny, s.lamp) < 20) { s.stuck = true; }
      if (s.stuck) { s.still += dt; if (s.still > 1.2) { s.init(); } return; }
      if (inside(nx, ny)) { s.x = nx; s.y = ny; } else { s.init(); }
    },
    draw(s, g) {
      floor(s, g);
      if (!s.lamp) { drawVal(s, g); return; }
      lamp(s, g, s.lamp, 150);
      // the dashed ring: where the light is as strong as the threshold
      g.strokeStyle = 'rgba(255,246,207,.85)'; g.setLineDash([4, 4]); g.lineWidth = 1.3;
      g.beginPath(); g.arc(s.lamp[0], s.lamp[1], 60 * Math.sqrt(1 / T5 - 1) + 16, 0, TAU); g.stroke(); g.setLineDash([]);
      s.trailDraw(g, 8); drawVal(s, g);
    }
  };

  // ---------- 6a · the lamp pulls, the box pushes ----------
  S['val-field'] = {
    trail: true,
    kinds: ['lamp', 'box'],
    sources: () => ({ lamp: [[C, 46]], box: [[C - 4, C, 20]] }),
    init(s) { valAt(s, C + (rnd() - 0.5) * 50, 308, -Math.PI / 2); s.pull = [0, 0]; s.push = [0, 0]; },
    step(s, dt) {
      // the lamps' pulls, shared out (so two lamps pull no harder than one); each box pushes
      s.pull = mean(lamps(s).map((p) => unit(s.x, s.y, p)));
      s.push = boxes(s).reduce((a, b) => { const v = rockPush(s.x, s.y, b, 55, 1.8); return [a[0] + v[0], a[1] + v[1]]; }, [0, 0]);
      const [nx, ny] = steer(s, s.pull[0] + s.push[0], s.pull[1] + s.push[1], dt, 55, 4);
      if (atLamp(s, nx, ny, 20)) { s.stuck = true; }
      if (move(s, nx, ny, dt, 1.2)) { s.init(); }
    },
    draw(s, g) {
      floor(s, g); lamps(s).forEach((p) => lamp(s, g, p, 220)); boxes(s).forEach((b) => box(g, b[0], b[1], 38, 38, s.col.rim));
      s.trailDraw(g, 8); drawVal(s, g); fieldArrows(g, s, [s.pull, s.push], 42);
    }
  };

  // ---------- 6b · two lamps, pulling as hard as each other ----------
  S['val-two'] = {
    trail: true,
    kinds: ['lamp'],
    sources: () => ({ lamp: [[C - 64, 72], [C + 64, 72]] }),
    init(s) { valAt(s, C + (rnd() - 0.5) * 140, 308, -Math.PI / 2 + (rnd() - 0.5) * 0.6); s.pulls = []; },
    step(s, dt) {
      // each lamp pulls as hard as the others: their pulls share one whole
      const n = Math.max(1, lamps(s).length);
      s.pulls = lamps(s).map((p) => unit(s.x, s.y, p).map((v) => v / n));
      const sum = s.pulls.reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
      const [nx, ny] = steer(s, sum[0], sum[1], dt, 55, 4);
      if (atLamp(s, nx, ny, 20)) { s.stuck = true; }
      if (move(s, nx, ny, dt, 2.2)) { s.init(); }
    },
    draw(s, g) { floor(s, g); lamps(s).forEach((p) => lamp(s, g, p, 150)); s.trailDraw(g, 8); drawVal(s, g); fieldArrows(g, s, s.pulls || [], 42); }
  };

  // ---------- 7 · a flash of light, and a neuron that feeds itself ----------
  // ---------- 6 · a fading memory: the nerve cell listens to itself a little ----------
  // (owner, 2026-12-26) Each half's Color Unit looks down; blue tape is the food. Its wire
  // goes through waypoint 5's nerve cell, which now also hears a little of what it said a
  // moment ago, so after the tape it keeps going, each moment a little weaker. The cell
  // slows its own wheel (a − wire, as the roundworm's at 3a): on the tape and for a while
  // after, Val crawls; once the memory has faded, it runs.
  // MEM_SELF: how much the cell hears itself (below 1, so it fades; the closer to 1, the
  // longer); MEM_EASE: how quickly the cell follows (seconds). Fades to a third in about
  // MEM_EASE / (1 - MEM_SELF) = 4 s. Tuned here, not measured on Val.
  const MEM_SELF = 0.96, MEM_EASE = 0.16, MEM_SLOW = 0.75;
  function memoryCell(out, felt, self, dt) {
    const target = clamp(felt + self * out, 0, 1);
    return out + (target - out) * Math.min(1, dt / MEM_EASE);
  }
  // at the rim, turn back in (rather than start again, which would lose the memory)
  function turnBack(s, nx, ny) {
    if (inside(nx, ny, 8)) { s.x = nx; s.y = ny; return; }
    s.h = Math.atan2(C - s.y, C - s.x) + (rnd() - 0.5) * 1.2;
  }
  function drawTapes(s, g) {
    tapes(s).forEach((t) => {
      const x0 = t[0] - TAPE_W / 2, y0 = t[1] - TAPE_H / 2;
      g.fillStyle = 'rgba(70,140,200,.75)'; g.fillRect(x0, y0, TAPE_W, TAPE_H);
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1;
      for (let y = y0 + 12; y < y0 + TAPE_H; y += 16) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + TAPE_W, y); g.stroke(); }
    });
  }
  // each half's memory, drawn as a ring on its side of Val: bright when full, gone when faded
  function drawMemory(s, g) {
    const fx = Math.cos(s.h), fy = Math.sin(s.h), lx = fy, ly = -fx;
    [[s.mL, 1], [s.mR, -1]].forEach(([m, side]) => {
      if (m < 0.03) { return; }
      g.strokeStyle = `rgba(120,200,255,${(0.25 + 0.7 * m).toFixed(2)})`; g.lineWidth = 1 + 2.5 * m;
      g.beginPath(); g.arc(s.x + side * 14 * lx - 4 * fx, s.y + side * 14 * ly - 4 * fy, 5 + 4 * m, 0, TAU); g.stroke();
    });
  }
  S['val-memory'] = {
    trail: true,
    kinds: ['tape'],
    sources: () => ({ tape: [[C + 10, C - 20]] }),
    init(s) { valAt(s, C - 110, C + 100, -0.75); s.mL = 0; s.mR = 0; },
    step(s, dt) {
      const [dL, dR] = eyes(s, tapeAt(s), 0, 10);
      s.mL = memoryCell(s.mL, dL, MEM_SELF, dt); s.mR = memoryCell(s.mR, dR, MEM_SELF, dt);
      const [nx, ny] = wheels(s, 1 - MEM_SLOW * s.mL, 1 - MEM_SLOW * s.mR, dt, 60, 22, 0.2);
      turnBack(s, nx, ny);
    },
    draw(s, g) { floor(s, g); drawTapes(s, g); s.trailDraw(g, 8); drawVal(s, g); drawMemory(s, g); }
  };

  // ---------- 6 · the side trail: Vehicle 5, a memory that holds until switched off ----------
  // The same cell turned up until it holds (it hears itself as strongly as the food), with
  // a threshold so a faded cell stays quiet: once the tape switches it on it stays on. A
  // second sense, the light, switches it off (the 2026-11 design, FUTURE_WORK.md *Memory's
  // off switch*; not yet built for Val): near the lamp, Val forgets and runs again.
  const V5_SELF = 1.2, V5_THRESHOLD = 0.5, V5_GAIN = 2, V5_OFF = 3;
  function holdingCell(out, felt, light, dt) {
    const target = clamp(V5_GAIN * (felt + V5_SELF * out - V5_THRESHOLD) - V5_OFF * light, 0, 1);
    return out + (target - out) * Math.min(1, dt / MEM_EASE);
  }
  S['val-v5'] = {
    trail: true,
    kinds: ['tape', 'lamp'],
    sources: () => ({ tape: [[C - 50, C + 50]], lamp: [[C + 10, C - 95]] }),
    init(s) { valAt(s, C - 60, C + 120, -1.3); s.mL = 0; s.mR = 0; },
    step(s, dt) {
      const [dL, dR] = eyes(s, tapeAt(s), 0, 10), [lL, lR] = eyes(s, lampsLight(s, 70), 16, 10);
      s.mL = holdingCell(s.mL, dL, lL, dt); s.mR = holdingCell(s.mR, dR, lR, dt);
      const [nx, ny] = wheels(s, 1 - MEM_SLOW * s.mL, 1 - MEM_SLOW * s.mR, dt, 60, 22, 0.2);
      if (atLamp(s, nx, ny, 14)) { s.h += Math.PI * (0.7 + 0.6 * rnd()); return; }
      turnBack(s, nx, ny);
    },
    draw(s, g) { floor(s, g); drawTapes(s, g); lamps(s).forEach((p) => lamp(s, g, p, 140)); s.trailDraw(g, 8); drawVal(s, g); drawMemory(s, g); }
  };

  // ---------- 8 · the hidden Val: layers, the top one wins ----------
  S['val-layers'] = {
    trail: true,
    kinds: ['lamp', 'box'],
    sources: () => ({ lamp: [[C - 95, C - 70]], box: [[C + 30, C - 10, 20]] }),
    init(s) { valAt(s, C + 60, C + 110, -Math.PI / 2 - 0.6); s.escape = 0; s.wander = 0; },
    step(s, dt) {
      const fx = Math.cos(s.h), fy = Math.sin(s.h);
      const ax = s.x + 22 * fx, ay = s.y + 22 * fy;
      const bumped = atBox(s, ax, ay, 4) || atLamp(s, ax, ay, 12) || !inside(ax, ay, 6);
      const [nL, nR] = eyes(s, boxesNear(s, 55), 18, 10);
      const [lL, lR] = eyes(s, lampsLight(s, 70), 16, 10);
      let pL, pR;
      if (s.escape > 0 || bumped) {
        // top: a bump. Back off and turn (it suppresses everything below)
        // back up for a moment, then turn on the spot
        if (s.escape <= 0) { s.escape = 1.3; s.spin = rnd() < 0.5 ? 1 : -1; }
        s.escape -= dt;
        if (s.escape > 0.7) { pL = -0.5; pR = -0.5; } else { pL = 0.7 * s.spin; pR = -0.7 * s.spin; }
      } else if (nL + nR > 0.15) {
        // second: the box seen. Turn away from it
        pL = 0.5 + 1.6 * nL; pR = 0.5 + 1.6 * nR;
      } else if (lL + lR > 0.3) {
        // third: the lamp seen. Crossed +, toward it
        pL = 0.3 + 0.9 * lR; pR = 0.3 + 0.9 * lL;
      } else {
        // bottom: wander
        s.wander += gauss() * 0.9 * Math.sqrt(dt); s.wander *= Math.exp(-dt);
        pL = 0.7 + s.wander; pR = 0.7 - s.wander;
      }
      s.h += (pL - pR) * 55 / 22 * dt; s.v = 55 * (pL + pR) / 2;
      const nx = s.x + Math.cos(s.h) * s.v * dt, ny = s.y + Math.sin(s.h) * s.v * dt;
      if (inside(nx, ny, 8)) { s.x = nx; s.y = ny; }
      if (Math.abs(s.v) < 1 && s.escape <= 0) { s.still += dt; if (s.still > 2) { s.init(); } } else { s.still = 0; }
    },
    draw(s, g) { floor(s, g); lamps(s).forEach((p) => lamp(s, g, p, 190)); boxes(s).forEach((b) => box(g, b[0], b[1], 38, 38, s.col.rim)); s.trailDraw(g, 8); drawVal(s, g); }
  };

  // ================= the window =================
  class Scene {
    // canvas: a <canvas>; who: a scene's name; images: loaded <img>s by name
    constructor(canvas, who, images) {
      this.cv = canvas; this.ctx = canvas.getContext('2d'); this.who = who; this.img = images;
      canvas.width = SIZE; canvas.height = SIZE;
      this.def = S[who]; this.playing = false; this.last = 0;
      // what a child can set up after the first run (2026-12-08, setup.js)
      this.place = null;
      this.src = this.defaults();
      const css = getComputedStyle(canvas);
      this.col = {
        dark: css.getPropertyValue('--tray-dark').trim() || '#5c6676',
        lit: css.getPropertyValue('--tray-lit').trim() || '#fff6cf',
        trail: css.getPropertyValue('--tray-trail').trim() || '#E07A2E',
        rim: css.getPropertyValue('--tray-rim').trim() || '#33251a'
      };
      this.reset();
      this.draw();
    }
    kinds() { return this.def.kinds || null; }
    defaults() { return this.def.sources ? this.def.sources() : {}; }
    reset() {
      this.waiting = null;
      this.t = 0; this.heat = new Float32Array(900); this.heatMax = 1; this.body = [];
      this.def.init.call(this.def, this);
    }
    // a scene's init, called as the creature's (so `s.init()` sets it down again)
    init() { this.def.init.call(this.def, this); }
    play() { if (!this.playing) { this.playing = true; this.last = performance.now(); requestAnimationFrame((t) => this.tick(t)); } }
    pause() { this.playing = false; }
    // the Next button: the next run, or after the last, a fresh start with the first
    next() {
      if (this.waiting === 'last') { this.waiting = null; this.reset(); }
      else if (this.waiting) { this.waiting = null; if (this.def.start) { this.def.start.call(this.def, this); } }
      this.play();
    }
    step(dt) {
      if (this.waiting) { return; }
      this.t += dt;
      this.def.step.call(this.def, this, dt);
      // a scene run by runs (val-habit, 2026-12-21) stops itself at the end of each run, with
      // Val where it ended: s.waiting = 'next', or 'last' after the last run
      if (this.waiting) { this.playing = false; if (this.onWait) { this.onWait(this.waiting); } }
      if (this.def.trail) {
        const i = clamp(Math.floor(this.x / 12), 0, 29) + 30 * clamp(Math.floor(this.y / 12), 0, 29);
        this.heat[i] += dt; this.heatMax = Math.max(this.heatMax, this.heat[i]);
      }
    }
    tick(now) {
      if (!this.playing) { return; }
      const dt = Math.max(0, Math.min(0.25, (now - this.last) / 1000)); this.last = now;
      const n = Math.max(1, Math.ceil(dt * 240));
      for (let k = 0; k < n; k++) { this.step(dt / n); }
      this.draw();
      requestAnimationFrame((t) => this.tick(t));
    }
    // where it has spent its time, as the trays show it
    trailDraw(g, dot) {
      g.fillStyle = this.col.trail;
      for (let i = 0; i < 900; i++) {
        if (this.heat[i] > 0) { g.globalAlpha = 0.12 + 0.5 * this.heat[i] / this.heatMax; g.fillRect((i % 30) * 12 + (12 - dot) / 2, Math.floor(i / 30) * 12 + (12 - dot) / 2, dot, dot); }
      }
      g.globalAlpha = 1;
    }
    draw() {
      const g = this.ctx;
      g.clearRect(0, 0, SIZE, SIZE);
      g.save(); g.beginPath(); g.arc(C, C, R, 0, TAU); g.clip();
      this.def.draw.call(this.def, this, g);
      g.restore();
      g.strokeStyle = this.col.rim; g.lineWidth = 6; g.beginPath(); g.arc(C, C, R, 0, TAU); g.stroke();
    }
  }
  Scene.has = (who) => Object.prototype.hasOwnProperty.call(S, who);
  Scene.names = () => Object.keys(S);
  window.Scene = Scene;
})();
