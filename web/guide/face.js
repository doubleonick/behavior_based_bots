/* face.js - Val's face on the page: the Atom Matrix's 5x5 lights, playing what the real
   Val shows when it is switched on (2026-12-02). The mouth shapes, their order and their
   timing are firmware/shared/Face.cpp's (TALK_ROWS, HELLO_VAL, 150 ms a shape); after
   hello comes the resting face's blinks and glances (drawNeutral, a 7 s cycle). If the
   firmware's hello changes, change it here too.

   No words or colours of its own: the words come from the caller, the colours from the
   style (--val-eye, --val-mouth, --val-led-off).

   window.GuideFace.mount(grid, { bubble, words, onTalk, onRest }) fills `grid` with 25
   lights and returns { hello(), stop() }. */
(function () {
  'use strict';

  // one row per string, top to bottom: E = eye, M = mouth, . = off (Face.cpp's TALK_ROWS)
  const TALK = [
    ['.....', '.E.E.', '.....', '.MMM.', '.....'],   // 0 closed
    ['.....', '.E.E.', '.....', '.MMM.', '.MMM.'],   // 1 half
    ['.E.E.', '.....', '.MMM.', '.M.M.', '.MMM.'],   // 2 wide
    ['.....', '.E.E.', '.....', 'MMMMM', '.....'],   // 3 stretched
    ['.E.E.', '.....', '..M..', '.M.M.', '..M..'],   // 4 round
    ['.....', '.E.E.', '.....', '..M..', '.....']    // 5 small
  ];
  // "Hello, my name is, Val" (HELLO_VAL): each mouth shape, and which word it belongs to
  const HELLO = [
    [1, 0], [3, 0], [1, 0], [4, 0], [5, 0], [0, 0], [0, 0],   // Hello
    [0, 1], [2, 1], [3, 1],                                   // my
    [1, 2], [3, 2], [3, 2], [0, 2],                           // name
    [3, 3], [1, 3], [0, 3],                                   // is
    [1, 4], [2, 4], [2, 4], [1, 4], [0, 4], [0, 4]            // Val
  ];
  const FRAME_MS = 150;
  const BASE = 0.6;   // the face's normal brightness (Face.cpp)
  const MOUTH_NEUTRAL = ['.....', '.....', '.....', '.MMM.', '.....'];
  const BUBBLE_AFTER_MS = 1800;   // the words stay a moment after Val stops talking

  // ---------- a canvas like Canvas.cpp: 25 pixels, the brighter one wins ----------
  function Canvas() { this.clear(); }
  Canvas.prototype.clear = function () { this.px = Array.from({ length: 25 }, () => ({ c: null, i: 0 })); };
  Canvas.prototype.put = function (r, c, col, i) {
    if (r < 0 || r > 4 || c < 0 || c > 4 || i <= 0) { return; }
    const p = this.px[r * 5 + c];
    if (i > p.i) { p.i = Math.min(1, i); p.c = col; }
  };
  // a light between two pixels, shared between its neighbours (putSoft)
  Canvas.prototype.putSoft = function (row, col, color, i) {
    const r0 = Math.floor(row), c0 = Math.floor(col);
    for (let r = r0; r <= r0 + 1; r++) {
      for (let k = c0; k <= c0 + 1; k++) {
        this.put(r, k, color, i * Math.max(0, 1 - Math.abs(r - row)) * Math.max(0, 1 - Math.abs(k - col)));
      }
    }
  };
  Canvas.prototype.rows = function (rows) {
    rows.forEach((line, r) => [...line].forEach((ch, c) => {
      if (ch === 'E') { this.put(r, c, 'eye', BASE); }
      if (ch === 'M') { this.put(r, c, 'mouth', BASE); }
    }));
  };

  // the resting face: blink, glance left, glance right, double blink (drawNeutral)
  const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const ramp = (x, a, b) => smooth((x - a) / (b - a));
  const blink = (x, times) => times.reduce((o, t) => Math.min(o, smooth(Math.abs(x - t) / 0.14)), 1);
  function neutral(g, t) {
    const x = t % 7;
    const drift = -ramp(x, 2.0, 2.4) + ramp(x, 3.2, 3.6) + ramp(x, 4.2, 4.6) - ramp(x, 5.4, 5.8);
    const lids = blink(x, [1.0, 6.3, 6.65]);
    g.rows(MOUTH_NEUTRAL);
    g.putSoft(1, 1 + drift, 'eye', BASE * lids);
    g.putSoft(1, 3 + drift, 'eye', BASE * lids);
  }

  // '#0096ff' or 'rgb(0, 150, 255)' to [r, g, b]
  function rgb(css, fallback) {
    const s = (css || '').trim();
    if (!s) { return fallback; }
    if (s[0] === '#') {
      const h = s.length === 4 ? s.slice(1).split('').map((d) => d + d).join('') : s.slice(1, 7);
      return [0, 2, 4].map((k) => parseInt(h.slice(k, k + 2), 16));
    }
    const m = s.match(/\d+(\.\d+)?/g);
    return m ? m.slice(0, 3).map(Number) : fallback;
  }

  function mount(grid, opts) {
    const o = opts || {};
    const words = o.words || [];
    // the colours are read when Val is switched on, not when the page is drawn: a page
    // still hidden may not have its style yet (2026-12-03: the owner saw no face at all on
    // their device); the firmware's colours if the style gives none
    let COL = null, OFF = null;
    function colours() {
      const style = getComputedStyle(grid);
      COL = { eye: rgb(style.getPropertyValue('--val-eye'), [0, 150, 255]), mouth: rgb(style.getPropertyValue('--val-mouth'), [255, 110, 0]) };
      OFF = rgb(style.getPropertyValue('--val-led-off'), [58, 60, 64]);
    }
    grid.innerHTML = '';
    const cells = [];
    for (let k = 0; k < 25; k++) { const i = document.createElement('i'); grid.appendChild(i); cells.push(i); }
    const g = new Canvas();
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // a light on the page: off is the cover's grey; lit, its colour with a glow
    function show() {
      if (!COL) { colours(); }
      g.px.forEach((p, k) => {
        if (p.i <= 0.02) { cells[k].style.background = ''; cells[k].style.boxShadow = ''; return; }
        const s = Math.min(1, p.i / BASE), c = COL[p.c];
        const mix = c.map((v, n) => Math.round(OFF[n] + (v - OFF[n]) * s));
        cells[k].style.background = `rgb(${mix.join(',')})`;
        cells[k].style.boxShadow = `0 0 ${6 + 10 * s}px ${2 + 3 * s}px rgba(${c.join(',')},${(0.55 * s).toFixed(2)})`;
      });
    }

    // timers, not animation frames: some browsers hold animation frames back in a page shown
    // inside another (as the guide is when published), and then nothing moved
    let start = 0, timer = 0, rested = false;
    const later = () => { timer = setTimeout(frame, 40); };
    function frame() {
      if (!grid.isConnected) { return; }   // the page was turned and redrawn
      const ms = performance.now() - start;
      const n = Math.floor(ms / FRAME_MS);
      g.clear();
      if (n < HELLO.length) {
        g.rows(TALK[HELLO[n][0]]);
        if (o.bubble) {
          o.bubble.textContent = words.slice(0, HELLO[n][1] + 1).join(' ');
          o.bubble.classList.add('on');
        }
      } else {
        const rest = ms - HELLO.length * FRAME_MS;
        neutral(g, reduce ? 0 : rest / 1000);
        if (!rested) { rested = true; if (o.onRest) { o.onRest(); } }
        if (o.bubble && rest > BUBBLE_AFTER_MS) { o.bubble.classList.remove('on'); }
      }
      show();
      later();
    }
    function hello() {
      clearTimeout(timer);
      colours();
      start = performance.now();
      rested = false;
      if (o.onTalk) { o.onTalk(); }
      frame();   // the first shape at once, on the press
    }
    // the resting face straight away, without hello (a page shown again after hello)
    function rest() {
      clearTimeout(timer);
      start = performance.now() - HELLO.length * FRAME_MS - BUBBLE_AFTER_MS - 1;
      rested = true;
      frame();
    }
    function stop() { clearTimeout(timer); }
    show();
    return { hello, rest, stop };
  }

  window.GuideFace = { mount };
})();
