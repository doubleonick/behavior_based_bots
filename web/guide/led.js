/* led.js - how one of Val's lights looks on the page: the guide's one standard for every
   drawing of the Atom Matrix (the face, the setup screens). Chosen by the owner on
   2026-12-26 from web/mockups/guide/setup_screen_styles.html ("C with Val's glow"):

     - the Atom: a light grey case with an ink line round it, a black matrix, rounded-square
       pixels;
     - a lit LED looks brighter than its level (the square root of it), as a real one does;
     - Val's glow, as on the real matrix: a nearly white centre (bigger and whiter the
       brighter the LED), the colour stronger than the code sets round it, fading to a dim
       version of it at the pixel's edges, and a thin glow round the pixel.

   window.GuideLED:
     look(level)             how bright a level looks (0..1)
     css(rgb, level)         { background, opacity, shadow } for a lit pixel drawn as an element
     paint(g, x, y, w, rgb, level)   one pixel on a canvas (top-left x, y; side w), lit or off
     OFF, MATRIX             the off pixel's and the matrix's colours */
(function () {
  'use strict';

  const OFF = '#1c1c1c', MATRIX = '#111111';
  const look = (b) => Math.sqrt(Math.max(0, Math.min(1, b)));
  const mix = (a, b, k) => a.map((x, i) => Math.round(x + (b[i] - x) * k));

  // the glow's colours for a light of colour c that looks b bright
  function glow(c, b) {
    // the colour stronger, but by at most half again, so a grey stays grey, not white
    const top = Math.max(1, ...c), strong = c.map((x) => Math.round(x * Math.min(1.5, 255 / top)));
    const edge = c.map((x) => Math.round(x * (0.45 + 0.35 * b)));
    return {
      core: mix(strong, [255, 255, 255], (0.35 + 0.5 * b) * Math.min(1, top / 200)), strong, mid: mix(strong, edge, 0.5), edge,
      hot: (16 + 24 * b) / 100,   // how far out the white centre reaches
      opacity: Math.min(1, 0.3 + b)
    };
  }

  function css(c, level) {
    const b = look(level), k = glow(c, b), pc = (f) => `${Math.round(f * 100)}%`;
    return {
      background: `radial-gradient(circle at 50% 50%, rgb(${k.core}) 0%, rgb(${k.strong}) ${pc(k.hot)}, rgb(${k.mid}) ${pc(k.hot + 0.25)}, rgb(${k.edge}) 80%)`,
      opacity: k.opacity,
      shadow: b > 0.3 ? `0 0 6px 1px rgba(${c},${(b * 0.8).toFixed(2)})` : ''
    };
  }

  function rounded(g, x, y, w, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + w, r); g.arcTo(x + w, y + w, x, y + w, r);
    g.arcTo(x, y + w, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  function paint(g, x, y, w, c, level) {
    const r = w * 0.22;
    g.save();
    if (!c || level <= 0) {
      g.fillStyle = OFF; rounded(g, x, y, w, r); g.fill(); g.restore(); return;
    }
    const b = look(level), k = glow(c, b), cx = x + w / 2, cy = y + w / 2;
    const grad = g.createRadialGradient(cx, cy, 0, cx, cy, w * Math.SQRT1_2);   // CSS's circle reaches the corners
    grad.addColorStop(0, `rgb(${k.core})`); grad.addColorStop(k.hot, `rgb(${k.strong})`);
    grad.addColorStop(k.hot + 0.25, `rgb(${k.mid})`); grad.addColorStop(0.8, `rgb(${k.edge})`); grad.addColorStop(1, `rgb(${k.edge})`);
    g.globalAlpha = k.opacity;
    if (b > 0.3) { g.shadowColor = `rgba(${c},${b * 0.8})`; g.shadowBlur = w * 0.3; }
    g.fillStyle = grad; rounded(g, x, y, w, r); g.fill();
    g.restore();
  }

  window.GuideLED = { look, css, paint, OFF, MATRIX };
})();
