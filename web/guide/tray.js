/* tray.js - an observation window: a round tray with one half lit, and one creature in
   it, following Vehicle 1's rule (what it feels sets how much it moves, never where).
     Val:       one wheel, so it goes straight; the pulse drive (push and glide) turns
                what it feels into beats. It stops where it feels nothing, or at the rim,
                and a hand sets it down again facing the other half.
     woodlouse: wanders (it turns at random and at the rim), faster where it feels more.
     jelly:     seen from the side, in its own habitat (2026-12-02, owner: habitats, not
                trays): a column of sea, light from the surface, dim below, sand and weed
                on the floor. It pulses its bell, more often where it feels more (and a
                little in the dark); each pulse pushes it the way its bell faces; it turns
                at random, stays a little upright, and sinks a little between pulses.
   Two eyes, two sides (waypoint 2, 2026-12-02): each eye feels the light on its own side,
   and each side's push is a little plus a + wire from one eye, from the eye on the same
   side ('same': turns away) or the other side ('cross': turns toward), as Vehicles 2a
   and 2b. Speeds and turning were tuned by running the rule (tests in the commit notes):
     flatworm:  a stream bed from above, a sunbeam on one side, a flat stone shading the
                other; same-side wires; it ends up in the shade, about 90% of its time.
     hatchling: the beach at night from above, the dunes at the top, the brighter sea at
                the bottom; crossed wires; from the nest it reaches the surf in about 5
                to 8 seconds, then a new hatchling digs out of the nest.
     val2:      Val's two modules side by side in the tray, a lamp at the left edge; same
                or crossed (the wiring to set); it runs to the rim (same) or into the lamp
                (crossed), and a hand sets it down again facing the lamp.
   Colours come from the style (CSS custom properties on the canvas); no words here.
   A simulation, standing in until Val's real runs are filmed from above. */
(function () {
  'use strict';
  const SIZE = 360, R = 168, C = SIZE / 2;
  const SURF = 82, SAND = 318;   // the sea, seen from the side: the surface and the sand
  const rnd = Math.random;
  // the two-eyed creatures: base push b, + wire gain k, speed (px/s), axle (smaller turns
  // harder), the eyes' place (ahead, aside), a random wobble
  const TWO = {
    flatworm: { wiring: 'same', b: 0.12, k: 1.0, spd: 55, axle: 14, eye: [8, 6], wobble: 0.7 },
    hatchling: { wiring: 'cross', b: 0.4, k: 1.2, spd: 55, axle: 4, eye: [8, 8], wobble: 0.3 },
    val2: { wiring: 'same', b: 0.15, k: 1.6, spd: 60, axle: 22, eye: [16, 10], wobble: 0.05 }
  };
  const BEAM = [C + 70, C - 55], STONE = [C - 75, C + 70, 48], LAMP = [C - 115, C], NEST_Y = 95, SURF_Y = 300;
  function gauss() { return Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd()); }

  class Tray {
    // canvas: a <canvas>; who: 'val', 'louse', 'jelly', 'flatworm', 'hatchling' or 'val2';
    // images: { val, val2, louse, jelly, flatworm, hatchling } (loaded <img>s)
    constructor(canvas, who, images) {
      this.cv = canvas; this.ctx = canvas.getContext('2d'); this.who = who; this.img = images;
      canvas.width = SIZE; canvas.height = SIZE;
      this.wire = 1;          // +1: more light, more movement; -1: less
      this.side = 1;          // +1: the right half is lit; -1: the left
      this.two = TWO[who] || null;                         // two eyes, two sides
      this.wiring = this.two ? this.two.wiring : null;     // 'same' or 'cross'
      this.playing = false; this.last = 0;
      // what a child can set up after the first run (2026-12-08, setup.js): where Val starts
      // (place: null = the hand's usual way), and the sources, by kind
      this.place = null;
      this.src = this.defaults();
      this.reset();
      const css = getComputedStyle(canvas);
      this.col = {
        dark: css.getPropertyValue('--tray-dark').trim() || '#5c6676',
        lit: css.getPropertyValue('--tray-lit').trim() || '#fff6cf',
        trail: css.getPropertyValue('--tray-trail').trim() || '#E07A2E',
        rim: css.getPropertyValue('--tray-rim').trim() || '#33251a'
      };
      this.draw();
    }
    // the sources a child may move, add or take away (2026-12-08): Val's lamp tray only;
    // in waypoint 1's tray only Val can be placed (the lit half stays)
    kinds() { return this.who === 'val2' ? ['lamp'] : this.who === 'val' ? [] : null; }
    defaults() { return this.who === 'val2' ? { lamp: [LAMP.slice()] } : {}; }
    // light: across the tray (a lit half), or, in the sea, down from the surface
    light(x, y) {
      if (this.who === 'jelly') { return Math.exp(-Math.max(0, y - SURF) / 80); }
      if (this.who === 'flatworm') {
        // a sunbeam through the leaves, and the shade under the flat stone
        let L = 0.06 + 0.94 * Math.exp(-((x - BEAM[0]) ** 2 + (y - BEAM[1]) ** 2) / (2 * 75 * 75));
        if (Math.hypot(x - STONE[0], y - STONE[1]) < STONE[2]) { L *= 0.35; }
        return L;
      }
      if (this.who === 'hatchling') {
        // at night the sky over the sea is brighter than the dunes behind
        const u = Math.min(1, Math.max(0, (y - 40) / 260));
        return 0.1 + 0.9 * u * u;
      }
      if (this.who === 'val2') {
        // each lamp's light, added (no more than full)
        let L = 0;
        this.src.lamp.forEach((p) => { L += 1 / (1 + ((x - p[0]) ** 2 + (y - p[1]) ** 2) / (60 * 60)); });
        return Math.min(1, L);
      }
      return 1 / (1 + Math.exp(-(x - C) * this.side / 16));
    }
    feel(x, y) { const L = this.light(x, y); return this.wire > 0 ? L : 1 - L; }
    inside(x, y) { return Math.hypot(x - C, y - C) < R - 14; }

    reset() {
      this.heat = new Float32Array(30 * 30); this.heatMax = 1;
      this.timeLit = 0; this.timeAll = 0;
      this.setDown();
    }
    // A hand sets the creature down: Val on the side where it moves, facing the other half
    setDown() {
      if (this.place) {
        // where the child put it (setup.js)
        this.x = this.place.x; this.y = this.place.y; this.h = this.place.h;
        this.v = 0; this.phase = 0.999; this.beat = -1; this.still = 0; this.stuck = false;
        return;
      }
      const moves = this.wire > 0 ? this.side : -this.side;   // the half where it feels a lot
      if (this.who === 'val') {
        this.x = C + moves * (40 + 50 * rnd()); this.y = C + (rnd() - 0.5) * 120;
      } else if (this.who === 'val2') {
        // on the far side from the lamp, facing it, a little to one side
        this.x = C + 60 + 40 * rnd(); this.y = C + (rnd() - 0.5) * 60;
      } else if (this.who === 'hatchling') {
        // out of the nest, in the dunes
        this.x = C + (rnd() - 0.5) * 120; this.y = NEST_Y;
      } else {
        // the woodlouse is let go anywhere in the tray; the jelly anywhere in the water
        const a = rnd() * Math.PI * 2, r = (R - 30) * Math.sqrt(rnd());
        this.x = C + r * Math.cos(a); this.y = C + r * Math.sin(a);
        if (this.who === 'jelly') { this.y = SURF + 30 + rnd() * (SAND - SURF - 60); this.x = C + (rnd() - 0.5) * 160; }
      }
      this.h = this.who === 'val' ? (moves > 0 ? Math.PI : 0) + (rnd() - 0.5) * 1.0
        : this.who === 'val2' ? Math.PI + (rnd() < 0.5 ? -1 : 1) * (0.35 + 0.35 * rnd())   // the lamp ahead, a little to one side
        : this.who === 'jelly' ? -Math.PI / 2
        // a hatchling comes out facing roughly down the beach, up to 75° off either way, so
        // the turn toward the sea shows; facing any way, 4 in 10 first crawled into the
        // dunes, which reads as lost (2026-12-03)
        : this.who === 'hatchling' ? Math.PI / 2 + (rnd() - 0.5) * 2.6
        : rnd() * Math.PI * 2;
      this.v = 0; this.phase = 0.999; this.beat = -1; this.still = 0; this.stuck = false;
    }

    play() { if (!this.playing) { this.playing = true; this.last = performance.now(); requestAnimationFrame((t) => this.tick(t)); } }
    pause() { this.playing = false; }

    step(dt) {
      const f = this.feel(this.x, this.y);
      if (this.two) {
        this.stepTwo(dt);
      } else if (this.who === 'val') {
        // the pulse drive: beats at up to 1.6 a second; each a quick push, then easing off
        const beats = 1.6, D = 1 / beats;
        this.phase += f * beats * dt;
        if (this.phase >= 1) { this.phase -= 1; this.beat = 0; }
        let push = 0;
        if (this.beat >= 0) {
          const s = this.beat / D;
          push = s < 0.15 ? s / 0.15 : Math.exp(-(s - 0.15) * 3.2);
          this.beat += dt; if (this.beat >= D) { this.beat = -1; }
        }
        this.v = this.stuck ? 0 : 95 * push;
        this.h += 0.02 * dt;                       // a slight drift, no steering
        const nx = this.x + Math.cos(this.h) * this.v * dt, ny = this.y + Math.sin(this.h) * this.v * dt;
        if (this.inside(nx, ny)) { this.x = nx; this.y = ny; } else { this.stuck = true; }
        // stopped (nothing felt) or at the rim: after a while a hand sets Val down again
        if (this.stuck || f < 0.03) { this.still += dt; } else { this.still = 0; }
        if (this.still > 2.2) { this.setDown(); }
      } else if (this.who === 'jelly') {
        // the jelly: a beat of its bell, more often where it feels more; each beat a
        // push the way its bell faces, dying away; it turns at random, a little upright,
        // and sinks a little; the surface, the sand and the frame turn it back
        this.phase += (0.2 + 1.8 * f) * dt;
        if (this.phase >= 1) { this.phase -= 1; this.v += 45; this.beat = 0; }
        if (this.beat >= 0) { this.beat += dt; if (this.beat > 0.35) { this.beat = -1; } }
        this.v *= Math.exp(-2.2 * dt);
        this.h += gauss() * 0.9 * Math.sqrt(dt) + (-Math.PI / 2 - this.h) * 0.15 * dt;
        let nx = this.x + Math.cos(this.h) * this.v * dt, ny = this.y + Math.sin(this.h) * this.v * dt + 3.5 * dt;
        if (ny < SURF + 14) { ny = SURF + 14; this.h = Math.PI / 2 + (rnd() - 0.5); }
        if (ny > SAND - 14) { ny = SAND - 14; this.h = -Math.PI / 2 + (rnd() - 0.5); }
        if (!this.inside(nx, ny)) { this.h = Math.atan2(C - this.y, C - this.x) + (rnd() - 0.5); nx = this.x; ny = this.y; }
        this.x = nx; this.y = ny;
      } else {
        // the woodlouse: faster where it feels more; it turns at random as it goes
        this.v = 8 + 100 * f;
        this.h += gauss() * 0.8 * Math.sqrt(dt);   // fairly straight stretches, as a woodlouse walks
        const nx = this.x + Math.cos(this.h) * this.v * dt, ny = this.y + Math.sin(this.h) * this.v * dt;
        if (this.inside(nx, ny)) { this.x = nx; this.y = ny; } else { this.h = Math.atan2(C - this.y, C - this.x) + (rnd() - 0.5) * 1.6; }
      }
      // where it spends its time
      const i = Math.min(29, Math.max(0, Math.floor(this.x / 12))) + 30 * Math.min(29, Math.max(0, Math.floor(this.y / 12)));
      this.heat[i] += dt; this.heatMax = Math.max(this.heatMax, this.heat[i]);
      this.timeAll += dt; if (this.light(this.x, this.y) > 0.5) { this.timeLit += dt; }
    }
    // two eyes, two sides: each side's push from one eye (Vehicles 2a and 2b)
    stepTwo(dt) {
      const p = this.two, [ahead, aside] = p.eye;
      const fx = Math.cos(this.h), fy = Math.sin(this.h), lx = fy, ly = -fx;   // its left, y down
      const eL = this.light(this.x + ahead * fx + aside * lx, this.y + ahead * fy + aside * ly);
      const eR = this.light(this.x + ahead * fx - aside * lx, this.y + ahead * fy - aside * ly);
      const cross = this.wiring === 'cross';
      // + wires: more light, more push. − wires (waypoint 3, 2026-12-03): more light, less
      // push, down to none, so Val slows and stops near the lamp
      const push = (eye) => (this.wire > 0 ? p.b + p.k * eye : Math.max(0, 0.7 - 1.0 * eye));
      const pushL = push(cross ? eR : eL), pushR = push(cross ? eL : eR);
      if (this.stuck) {
        // Val at the rim or the lamp: after a moment a hand sets it down again
        this.still += dt; if (this.still > 1.2) { this.setDown(); }
        return;
      }
      // the left side pushing harder turns it to the right (clockwise, y down)
      this.h += (pushL - pushR) * p.spd / p.axle * dt + gauss() * p.wobble * Math.sqrt(dt);
      this.v = p.spd * (pushL + pushR) / 2;
      // stopped by its − wires: after a while a hand sets it down again
      if (this.wire < 0 && this.v < 3) {
        this.still += dt;
        if (this.still > 2.5) { this.setDown(); }
        return;
      }
      const nx = this.x + fx * this.v * dt, ny = this.y + fy * this.v * dt;
      if (this.who === 'hatchling' && ny > SURF_Y) { this.setDown(); return; }    // into the surf: the next one
      if (this.who === 'val2' && this.src.lamp.some((p) => Math.hypot(nx - p[0], ny - p[1]) < 18)) { this.stuck = true; return; }
      if (!this.inside(nx, ny)) {
        if (this.who === 'val2') { this.stuck = true; } else { this.h = Math.atan2(C - this.y, C - this.x) + (rnd() - 0.5); }
        return;
      }
      this.x = nx; this.y = ny;
    }
    tick(now) {
      if (!this.playing) { return; }
      // follow real time (up to a quarter second a frame), in small steps, so a slow
      // browser still runs the same number of seconds
      const dt = Math.max(0, Math.min(0.25, (now - this.last) / 1000)); this.last = now;
      const n = Math.max(1, Math.ceil(dt * 240));
      for (let k = 0; k < n; k++) { this.step(dt / n); }
      this.draw();
      requestAnimationFrame((t) => this.tick(t));
    }
    // share of time in the lit half since the last reset (0..1)
    litShare() { return this.timeAll ? this.timeLit / this.timeAll : 0; }

    draw() {
      const g = this.ctx;
      g.clearRect(0, 0, SIZE, SIZE);
      g.save(); g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.clip();
      if (this.who === 'jelly') {
        this.drawSea(g);
      } else if (this.who === 'flatworm') {
        this.drawStream(g);
      } else if (this.who === 'hatchling') {
        this.drawBeach(g);
      } else if (this.who === 'val2') {
        this.drawLamp(g);
      } else {
        // a soft edge: blend by drawing dark, then the lit half with a gradient mask
        g.fillStyle = this.col.dark; g.fillRect(0, 0, SIZE, SIZE);
        const lg = g.createLinearGradient(C - 30 * this.side, 0, C + 30 * this.side, 0);
        lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(1, this.col.lit);
        g.fillStyle = this.col.lit; g.globalAlpha = 1;
        if (this.side > 0) { g.fillRect(C + 30, 0, SIZE, SIZE); } else { g.fillRect(0, 0, C - 30, SIZE); }
        g.fillStyle = lg; g.fillRect(C - 30, 0, 60, SIZE);
      }
      // the time trail
      g.fillStyle = this.col.trail;
      const dot = ['jelly', 'flatworm', 'hatchling'].includes(this.who) ? 5 : 8;   // in a habitat, smaller, so the habitat shows
      for (let i = 0; i < 900; i++) {
        if (this.heat[i] > 0) { g.globalAlpha = 0.15 + 0.6 * this.heat[i] / this.heatMax; g.fillRect((i % 30) * 12 + (12 - dot) / 2, Math.floor(i / 30) * 12 + (12 - dot) / 2, dot, dot); }
      }
      g.globalAlpha = 1;
      // the creature
      g.save(); g.translate(this.x, this.y); g.rotate(this.h + Math.PI / 2); g.imageSmoothingEnabled = true;   // the drawings are ink and wash now, not pixel art
      const im = this.img[this.who];
      if (this.who === 'val2' && im && im.complete) {
        // the two modules side by side, from above (drawn from the build's CAD), 44 long
        g.shadowColor = 'rgba(255,250,235,.95)'; g.shadowBlur = 7;
        const w = 44 * (im.naturalWidth || 50) / (im.naturalHeight || 44);
        g.drawImage(im, -w / 2, -22, w, 44);
        g.restore(); g.restore();
        g.strokeStyle = this.col.rim; g.lineWidth = 6; g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.stroke();
        return;
      }
      // a pale glow round the creature, so a dark drawing shows on the dim floor (2026-12-02:
      // the woodlouse, brown on slate, could not be seen)
      g.shadowColor = 'rgba(255,250,235,.95)'; g.shadowBlur = 7;
      if (im && im.complete) {
        if (this.who === 'val') {
          // Val in its own shape, 46 long
          const w = 46 * (im.naturalWidth || 34) / (im.naturalHeight || 44);
          g.drawImage(im, -w / 2, -23, w, 46);
        } else if (this.who === 'flatworm') {
          // drawn head up, as the tray turns it
          g.drawImage(im, -18, -18, 36, 36);
        } else if (this.who === 'hatchling') {
          g.drawImage(im, -17, -17, 34, 34);
        } else if (this.who === 'jelly') {
          // the bell squeezes on each beat
          const sq = this.beat >= 0 ? Math.sin(Math.PI * this.beat / 0.35) : 0;
          g.scale(1 - 0.22 * sq, 1 + 0.12 * sq);
          g.drawImage(im, -22, -22, 44, 44);
        } else {
          g.drawImage(im, -17, -17, 34, 34);
        }
      }
      g.restore();
      g.restore();
      g.strokeStyle = this.col.rim; g.lineWidth = 6; g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.stroke();
    }
    // the sea from the side: a little sky and sun, light coming down through the water, the
    // dim deep, sand and weed (simple shapes in the notebook's ink and wash)
    drawSea(g) {
      const sky = g.createLinearGradient(0, 0, 0, SURF); sky.addColorStop(0, '#f4ead2'); sky.addColorStop(1, '#fbf3df');
      g.fillStyle = sky; g.fillRect(0, 0, SIZE, SURF);
      g.fillStyle = '#f2c879'; g.beginPath(); g.arc(250, 44, 15, 0, Math.PI * 2); g.fill();
      const sea = g.createLinearGradient(0, SURF, 0, SAND); sea.addColorStop(0, '#cfe6e4'); sea.addColorStop(0.45, '#7fa6b3'); sea.addColorStop(1, '#3f5c6e');
      g.fillStyle = sea; g.fillRect(0, SURF, SIZE, SIZE - SURF);
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 7; i++) {
        const x = 30 + i * 48, lg = g.createLinearGradient(0, SURF, 0, SURF + 170);
        lg.addColorStop(0, 'rgba(255,248,220,.12)'); lg.addColorStop(1, 'rgba(255,248,220,0)');
        g.fillStyle = lg; g.beginPath(); g.moveTo(x, SURF); g.lineTo(x + 16, SURF); g.lineTo(x + 50, SURF + 170); g.lineTo(x + 26, SURF + 170); g.closePath(); g.fill();
      }
      g.restore();
      g.strokeStyle = this.col.rim; g.lineWidth = 1.8; g.beginPath();
      for (let x = 0; x <= SIZE; x += 4) { const y = SURF + 2.4 * Math.sin(x / 12); if (x) { g.lineTo(x, y); } else { g.moveTo(x, y); } }
      g.stroke();
      g.fillStyle = '#c9b48a'; g.beginPath(); g.moveTo(0, SAND + 8);
      for (let x = 0; x <= SIZE; x += 10) { g.lineTo(x, SAND + 7 * Math.sin(x / 40)); }
      g.lineTo(SIZE, SIZE); g.lineTo(0, SIZE); g.fill();
      g.strokeStyle = '#4f6b45'; g.lineWidth = 2.6; g.lineCap = 'round';
      [[70, 1], [86, -1], [272, 1], [290, 1]].forEach(([x, s]) => {
        g.beginPath(); g.moveTo(x, SAND + 4); g.bezierCurveTo(x + 9 * s, SAND - 16, x - 9 * s, SAND - 30, x + 5 * s, SAND - 46); g.stroke();
      });
    }
  }
  // ---------- the waypoint 2 habitats (simple shapes in the notebook's ink and wash) ----------
  Tray.prototype.drawStream = function (g) {
    // a stream bed from above: water over gravel, the sunbeam, the flat stone and its shade
    g.fillStyle = '#7d9a94'; g.fillRect(0, 0, SIZE, SIZE);
    g.fillStyle = 'rgba(60,70,60,.35)';
    for (let i = 0; i < 160; i++) { const a = (i * 137.5) % 360, r = (i * 53) % 170; g.beginPath(); g.arc(C + r * Math.cos(a), C + r * Math.sin(a), 2 + (i % 3), 0, Math.PI * 2); g.fill(); }
    const beam = g.createRadialGradient(BEAM[0], BEAM[1], 6, BEAM[0], BEAM[1], 150);
    beam.addColorStop(0, 'rgba(255,246,207,.95)'); beam.addColorStop(0.5, 'rgba(255,246,207,.45)'); beam.addColorStop(1, 'rgba(255,246,207,0)');
    g.fillStyle = beam; g.fillRect(0, 0, SIZE, SIZE);
    // the stone: its shade, then the stone itself, drawn see-through so the worm shows under it
    g.fillStyle = 'rgba(30,38,36,.45)'; g.beginPath(); g.ellipse(STONE[0] - 6, STONE[1] + 8, STONE[2] + 6, STONE[2] - 4, -0.3, 0, Math.PI * 2); g.fill();
    g.strokeStyle = this.col.rim; g.lineWidth = 2; g.setLineDash([5, 4]);
    g.beginPath(); g.ellipse(STONE[0], STONE[1], STONE[2], STONE[2] - 10, -0.3, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
    // a leaf or two, and the water's ripples
    g.fillStyle = 'rgba(90,110,60,.7)';
    [[C + 40, C + 110, 0.6], [C - 120, C - 60, -0.8]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2); g.fill(); g.restore(); });
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.4;
    for (let k = 0; k < 6; k++) { g.beginPath(); for (let x = 0; x <= SIZE; x += 6) { const y = 40 + k * 55 + 4 * Math.sin(x / 18 + k); if (x) { g.lineTo(x, y); } else { g.moveTo(x, y); } } g.stroke(); }
  };
  Tray.prototype.drawBeach = function (g) {
    // the beach at night from above: dunes and grass at the top, sand, the brighter sea
    const sand = g.createLinearGradient(0, 40, 0, SURF_Y);
    sand.addColorStop(0, '#3d4152'); sand.addColorStop(1, '#8b8a95');
    g.fillStyle = sand; g.fillRect(0, 0, SIZE, SIZE);
    g.fillStyle = '#2c3040'; g.beginPath(); g.moveTo(0, 70);
    for (let x = 0; x <= SIZE; x += 12) { g.lineTo(x, 66 + 10 * Math.sin(x / 33)); }
    g.lineTo(SIZE, 0); g.lineTo(0, 0); g.fill();
    g.strokeStyle = '#5b6b4a'; g.lineWidth = 2; g.lineCap = 'round';
    for (let x = 30; x < SIZE; x += 38) { g.beginPath(); g.moveTo(x, 60); g.lineTo(x - 5, 44); g.moveTo(x, 60); g.lineTo(x + 4, 42); g.stroke(); }
    // the sand's grain: pale specks, the same every time
    g.fillStyle = 'rgba(230,226,240,.16)';
    for (let i = 0; i < 260; i++) { const x = (i * 97.3) % SIZE, y = 70 + ((i * 61.7) % (SURF_Y - 70)); g.fillRect(x, y, 1.6, 1.6); }
    // the nest: a little hollow in the sand, with broken egg shells (2026-12-03)
    g.fillStyle = 'rgba(20,20,30,.25)'; g.beginPath(); g.ellipse(C, NEST_Y, 26, 10, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(20,20,30,.6)'; g.lineWidth = 2; g.beginPath(); g.ellipse(C, NEST_Y, 26, 10, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(245,242,232,.85)'; g.lineWidth = 1.8;
    [[-12, 1, 0.3], [4, -2, -0.4], [14, 3, 0.2], [-2, 4, 2.9]].forEach(([dx, dy, a]) => { g.beginPath(); g.arc(C + dx, NEST_Y + dy, 4, a, a + 2.4); g.stroke(); });
    const sea = g.createLinearGradient(0, SURF_Y, 0, SIZE);
    sea.addColorStop(0, '#b9cbd8'); sea.addColorStop(1, '#e6edf0');
    g.fillStyle = sea; g.beginPath(); g.moveTo(0, SURF_Y);
    for (let x = 0; x <= SIZE; x += 8) { g.lineTo(x, SURF_Y + 4 * Math.sin(x / 20)); }
    g.lineTo(SIZE, SIZE); g.lineTo(0, SIZE); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.6;
    for (let k = 1; k < 3; k++) { g.beginPath(); for (let x = 0; x <= SIZE; x += 6) { const y = SURF_Y + k * 16 + 3 * Math.sin(x / 15 + k); if (x) { g.lineTo(x, y); } else { g.moveTo(x, y); } } g.stroke(); }
    // the moon's path on the water: short bright dashes, widening toward the horizon
    g.strokeStyle = 'rgba(255,252,236,.9)'; g.lineWidth = 2; g.lineCap = 'round';
    for (let k = 0; k < 7; k++) {
      const y = SURF_Y + 10 + k * 7, w = 6 + k * 3, x = C + 30 + ((k * 37) % 13) - 6;
      g.beginPath(); g.moveTo(x - w, y); g.lineTo(x + w, y); g.stroke();
    }
  };
  Tray.prototype.drawLamp = function (g) {
    // the floor, dim, with the lamp's pool of light at the left edge
    g.fillStyle = this.col.dark; g.fillRect(0, 0, SIZE, SIZE);
    this.src.lamp.forEach((p) => {
      const pool = g.createRadialGradient(p[0], p[1], 4, p[0], p[1], 190);
      pool.addColorStop(0, this.col.lit); pool.addColorStop(0.35, 'rgba(255,246,207,.55)'); pool.addColorStop(1, 'rgba(255,246,207,0)');
      g.fillStyle = pool; g.fillRect(0, 0, SIZE, SIZE);
    });
    // (no source symbol: the cards keep it; here the pool of light shows the lamp. Owner, 2026-12-05)
  };
  window.Tray = Tray;
})();
