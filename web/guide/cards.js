/* cards.js - draws the behaviour cards (content/cards.js) (2026-12-02).
   window.GuideCards: front(id), back(id, found), card(id, found) (a two-sided card that
   flips), mini(id) (a small front, for ranking), key() (the source and what it means).

   Each front shows the vehicle's path round a source, SIMULATED from its wiring as in
   Braitenberg (+ more stimulus, faster; - slower; crossed or not), with a dot at every
   equal tick of time: far apart is fast, close together slow; an open circle where it
   starts; an arrow if it keeps going, a big dot if it stops. The same simulation makes the
   mock-up's cards (web/mockups/guide/make_vehicle_cards.py). No words of its own. */
(function () {
  'use strict';
  const T = () => window.GUIDE.cards;
  const esc = (s) => window.GuideKit.esc(s);
  const INK = '#33251a';

  // ---------- the paths ----------
  const LX = 96, LY = 32;                       // the source, in a 128 square
  const light = (x, y, s) => 1 / (1 + ((x - LX) ** 2 + (y - LY) ** 2) / ((s || 34) ** 2));
  function simulate(kind, x, y, h) {
    const pts = [];
    for (let i = 0; i < 900; i++) {
      pts.push([x, y]);
      const fx = Math.cos(h), fy = Math.sin(h), lx = fy, ly = -fx;   // Val's left, y down the page
      const sl = light(x + 6 * fx + 4 * lx, y + 6 * fy + 4 * ly), sr = light(x + 6 * fx - 4 * lx, y + 6 * fy - 4 * ly);
      let vl, vr, wobble = 0;
      if (kind === '1') {                       // one sensor, + to both: faster near the source
        vl = vr = 0.35 + 6.0 * light(x, y, 22); wobble = 0.03 * Math.sin(i * 0.25);
      } else if (kind === '1-') {               // one sensor, - to both: slower near it, stops
        vl = vr = Math.max(0, 1.5 - 2.1 * light(x, y, 22)); wobble = 0.03 * Math.sin(i * 0.25);
      } else if (kind === '2a') {               // + same side: turns away
        vl = 0.5 + 6 * sl; vr = 0.5 + 6 * sr;
      } else if (kind === '2b') {               // + crossed: turns toward
        vl = 0.5 + 6 * sr; vr = 0.5 + 6 * sl;
      } else if (kind === '3a') {               // - same side: turns toward, slows, stops
        vl = Math.max(0, 2.0 - 2.6 * sl); vr = Math.max(0, 2.0 - 2.6 * sr);
      } else {                                  // 3b, - crossed: slows near, turns away
        vl = Math.max(0, 2.0 - 2.6 * sr); vr = Math.max(0, 2.0 - 2.6 * sl);
      }
      const v = (vl + vr) / 2, w = (vr - vl) / 8;
      h += -w * 0.25 + wobble;
      x += v * fx * 0.25; y += v * fy * 0.25;
      if (!(x > -4 && x < 132 && y > -4 && y < 132)) { break; }
      if (kind === '3b' && y > 108 && i > 50) { break; }
      if (kind === '2b' && (x - LX) ** 2 + (y - LY) ** 2 < 121) { pts.push([x, y]); break; }
    }
    while (pts.length > 2 && Math.hypot(pts[pts.length - 1][0] - pts[pts.length - 2][0], pts[pts.length - 1][1] - pts[pts.length - 2][1]) < 0.02) { pts.pop(); }
    return pts.filter((_, i) => i % 3 === 0).map(([a, b]) => [+a.toFixed(1), +b.toFixed(1)]);
  }
  const STARTS = { '1': [4, 110, -0.70], '1-': [4, 116, -0.80], '2a': [10, 120, -0.84], '2b': [8, 118, -0.5], '3a': [8, 120, -0.45], '3b': [8, 118, -0.74] };
  const STOPS = { '2b': 1, '3a': 1, '1-': 1 };
  const RUNS = {};
  function run(k) { if (!RUNS[k]) { RUNS[k] = simulate(k, ...STARTS[k]); } return RUNS[k]; }

  // ---------- the cards beyond Braitenberg (owner, 2026-12-03) ----------
  // "The front shows the behavior. The back shows the mechanism." Their fronts are
  // hand-drawn cartoons of the behaviour (as the Braitenberg cards were simplified to),
  // not simulated; their backs draw the mechanism. Mock-up and decisions:
  // web/mockups/guide/behaviour_cards_v2.html, FUTURE_WORK.md *Behaviour cards beyond Braitenberg*.
  const PLUS = '#1F8A4C', PEN = '#1f5fa8';
  let gid = 0;
  const src = (x, y, s, faded) => {
    s = s || 1;
    const dash = faded ? ' stroke-dasharray="2 2.5"' : '';
    const rings = [7, 11.5, 16].map((r, i) => `<circle cx="${x}" cy="${y}" r="${r * s}" fill="none" stroke="${INK}" stroke-width="${1.3 * Math.max(s, 0.6)}" opacity="${[0.85, 0.55, 0.3][i]}"${dash}/>`).join('');
    return `<circle cx="${x}" cy="${y}" r="${3.6 * s}" fill="${faded ? 'none' : INK}" stroke="${INK}" stroke-width="1.2"${faded ? ' stroke-dasharray="1.5 1.5"' : ''}/>${rings}`;
  };
  const glow = (x, y, r) => { const id = 'cg' + (gid += 1); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#f6e3b0" stop-opacity=".9"/><stop offset="1" stop-color="#f6e3b0" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r || 32}" fill="url(#${id})"/>`; };
  // a path: points at equal ticks of time; an open circle at the start; an arrow, or a dot where it stops
  function drawn(pts, stops) {
    const d = 'M' + pts.map((q) => q.join(' ')).join(' L');
    const dots = pts.slice(1, -1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.1" fill="${INK}"/>`).join('');
    const [x0, y0] = pts[0], [x1, y1] = pts[pts.length - 1], [xa, ya] = pts[pts.length - 2];
    const ang = Math.atan2(y1 - ya, x1 - xa) * 180 / Math.PI;
    const end = stops ? `<circle cx="${x1}" cy="${y1}" r="3.6" fill="${INK}"/>` : `<path d="M0 0 L-8 -4.5 L-6 0 L-8 4.5 Z" fill="${INK}" transform="translate(${x1} ${y1}) rotate(${ang.toFixed(1)})"/>`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>${dots}<circle cx="${x0}" cy="${y0}" r="3" fill="#fbf7ec" stroke="${INK}" stroke-width="1.4"/>${end}`;
  }
  const seg = (n, [a, b], [c, d]) => Array.from({ length: n }, (_, i) => [+(a + (c - a) * i / (n - 1)).toFixed(1), +(b + (d - b) * i / (n - 1)).toFixed(1)]);
  const arc = (n, cx, cy, r, t0, t1) => Array.from({ length: n }, (_, i) => { const t = t0 + (t1 - t0) * i / (n - 1); return [+(cx + r * Math.cos(t)).toFixed(1), +(cy + r * Math.sin(t)).toFixed(1)]; });
  const note = (x, y, t, anchor) => `<text x="${x}" y="${y}" font-family="Kalam, cursive" font-size="11" fill="#5d5148" text-anchor="${anchor || 'start'}">${t}</text>`;
  // the fronts: the behaviour, in the 128 square
  const FRONTS = {
    // waits, still, until the source is strong enough; then goes for it at once
    patient: () => glow(LX, LY) + src(LX, LY) + `<g stroke="${INK}" fill="none" stroke-width="1.2"><circle cx="22" cy="108" r="7"/><path d="M22 103 V108 L26 110"/></g>` + note(34, 122, 'waits…') + drawn(seg(6, [24, 96], [90, 38]), true),
    // drawn in from far, then circles at the distance it likes best
    picky: () => glow(LX, LY) + src(LX, LY) + drawn([...seg(8, [10, 118], [62, 58]), ...arc(22, LX, LY, 30, 2.4, 2.4 - 2 * Math.PI * 0.92).slice(1)]),
    // the same source, put back in its way again and again: a wide berth, then narrower
    cautious: () => glow(80, 58, 26) + src(80, 58, 0.9) + [44, 26, 9].map((a, k) => {
      const x = 66 + 10 * k;
      return drawn([[x, 124], [x - a * 0.3, 104], [x - a, 78], [x - a * 1.05, 58], [x - a, 38], [x - a * 0.35, 14], [x, 2]]) + note(x - a - 3, 34, String(k + 1), 'end');
    }).join(''),
    // pulled toward the source, straight there, and stays
    attracted: () => glow(LX, LY) + src(LX, LY) + drawn([[12, 120], [26, 104], [40, 88], [54, 72], [66, 58], [76, 47], [84, 40], [89, 36]], true),
    // pushed away from the source: bends round it and keeps going
    repulsed: () => glow(64, 56, 26) + src(64, 56, 0.9) + drawn([[18, 124], [24, 106], [30, 90], [34, 76], [32, 62], [26, 48], [24, 34], [28, 20], [36, 6]]),
    // pulled by two sources equally: it goes between them
    equal: () => glow(26, 30, 26) + src(26, 30, 0.8) + glow(102, 30, 26) + src(102, 30, 0.8) + drawn([[60, 122], [62, 104], [66, 86], [63, 68], [64, 52]]),
    // after the source has gone (dashed), it keeps at it where it was; then it roams
    persistent: () => src(LX, LY, 1, true) + drawn([[88, 46], [100, 40], [104, 28], [92, 22], [84, 34], [96, 46], [106, 36], [98, 24], [86, 30], [90, 42], [80, 62], [62, 86], [44, 108], [26, 126]]) + note(64, 22, 'gone', 'end')
  };
  // the backs: the mechanism, in a 120 x 150 box
  const mBody = `<rect x="18" y="30" width="84" height="108" rx="9" fill="#fbf7ec" stroke="${INK}" stroke-width="1.8"/>`;
  const mSensor = (x) => `<rect x="${x}" y="22" width="16" height="12" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
  const mWheel = (x) => `<rect x="${x}" y="100" width="10" height="30" rx="3" fill="${INK}"/>`;
  const one = mBody + mSensor(52) + mWheel(55);
  const wireIn = `<path d="M60 34 V46" stroke="${PLUS}" stroke-width="3"/>`, wireOut = `<path d="M60 86 V100" stroke="${PLUS}" stroke-width="3"/>`;
  const cell = (curve) => `<rect x="34" y="46" width="52" height="40" rx="5" fill="#fff" stroke="${INK}" stroke-width="1.4"/><path d="M40 80 H80 M40 80 V52" stroke="${INK}" stroke-width=".9" opacity=".6"/><path d="${curve}" fill="none" stroke="${PEN}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  const head = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${PEN}"/></marker></defs>`;
  const MECH = {
    threshold: () => one + wireIn + cell('M41 79 H62 V54 H80') + wireOut + note(60, 148, 'nothing, then all', 'middle'),
    level: () => one + wireIn + cell('M41 79 C52 79 54 54 60 54 C66 54 68 79 80 79') + wireOut + note(60, 148, 'most at one level', 'middle'),
    supply: () => { const id = 'cf' + (gid += 1); return one + `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PLUS}"/><stop offset="1" stop-color="${PLUS}" stop-opacity=".35"/></linearGradient></defs><path d="M54 34 L66 34 L61.2 100 L58.8 100 Z" fill="url(#${id})"/>` + note(60, 148, 'weaker each time', 'middle'); },
    pull: () => { const id = 'ca' + (gid += 1); return mBody + mSensor(24) + mSensor(80) + mWheel(12) + mWheel(98) + head(id) + src(98, 6, 0.4) + `<path d="M60 92 L84 26" stroke="${PEN}" stroke-width="3" marker-end="url(#${id})"/>` + note(60, 148, 'a pull toward it', 'middle'); },
    push: () => { const id = 'ca' + (gid += 1); return mBody + mSensor(24) + mSensor(80) + mWheel(12) + mWheel(98) + head(id) + src(98, 6, 0.4) + `<path d="M84 40 L56 104" stroke="${PEN}" stroke-width="3" marker-end="url(#${id})"/>` + note(60, 148, 'a push away from it', 'middle'); },
    field: () => { const id = 'ca' + (gid += 1); return mBody + mSensor(24) + mSensor(80) + mWheel(12) + mWheel(98) + head(id) + `<g stroke="${PEN}" stroke-width="2.2" marker-end="url(#${id})"><path d="M60 92 L38 58"/><path d="M60 92 L82 58"/></g><path d="M60 92 V52" stroke="${INK}" stroke-width="3" marker-end="url(#${id})"/>` + note(60, 148, 'pulls add', 'middle'); },
    memory: () => one + wireIn + `<circle cx="60" cy="66" r="15" fill="#fff" stroke="${INK}" stroke-width="1.6"/><path d="M74 72 C92 80 92 52 74 60" fill="none" stroke="${PLUS}" stroke-width="2.4"/><path d="M72 58 l5 -2 l-1 5" fill="none" stroke="${PLUS}" stroke-width="2"/><path d="M60 81 V100" stroke="${PLUS}" stroke-width="3"/>` + note(60, 148, 'feeds itself', 'middle')
  };

  // ---------- the drawings ----------
  // the source: a dot giving off rings (generic: light, a colour, a sound, a wall)
  function SOURCE(x, y, s) {
    const rings = [7, 11.5, 16].map((r, i) => `<circle cx="${x}" cy="${y}" r="${r * s}" fill="none" stroke="${INK}" stroke-width="${1.3 * Math.max(s, 0.6)}" opacity="${[0.85, 0.55, 0.3][i]}"/>`).join('');
    return `<circle cx="${x}" cy="${y}" r="${3.6 * s}" fill="${INK}"/>${rings}`;
  }
  let uid = 0;
  function pathSVG(k) {
    if (FRONTS[k]) { return `<svg viewBox="0 0 128 128" aria-hidden="true">${FRONTS[k]()}</svg>`; }
    const p = run(k), n = p.length, id = 'fg' + (uid += 1);
    const d = 'M' + p.map(([x, y]) => `${x} ${y}`).join(' L');
    const ticks = p.filter((_, i) => i % 7 === 0 && i > 0).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.1" fill="${INK}"/>`).join('');
    const [x0, y0] = p[0], [x1, y1] = p[n - 1], [xa, ya] = p[Math.max(0, n - 3)];
    const ang = Math.atan2(y1 - ya, x1 - xa) * 180 / Math.PI;
    const end = STOPS[k] ? `<circle cx="${x1}" cy="${y1}" r="3.6" fill="${INK}"/>`
      : `<path d="M0 0 L-8 -4.5 L-6 0 L-8 4.5 Z" fill="${INK}" transform="translate(${x1} ${y1}) rotate(${ang.toFixed(1)})"/>`;
    return `<svg viewBox="0 0 128 128" aria-hidden="true"><defs><radialGradient id="${id}"><stop offset="0" stop-color="#f6e3b0" stop-opacity=".9"/><stop offset="1" stop-color="#f6e3b0" stop-opacity="0"/></radialGradient></defs>` +
      `<circle cx="${LX}" cy="${LY}" r="32" fill="url(#${id})"/>${SOURCE(LX, LY, 1)}` +
      `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>${ticks}` +
      `<circle cx="${x0}" cy="${y0}" r="3" fill="#fbf7ec" stroke="${INK}" stroke-width="1.4"/>${end}</svg>`;
  }
  // Val from above: sensor(s) at the front, wheel(s), the wire(s); + green, - red
  function wiring(w) {
    const body = `<rect x="22" y="26" width="68" height="96" rx="8" fill="#fbf7ec" stroke="${INK}" stroke-width="1.8"/>`;
    const sensor = (x) => `<rect x="${x}" y="18" width="16" height="12" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    const wheel = (x) => `<rect x="${x}" y="82" width="10" height="30" rx="3" fill="${INK}"/>`;
    // a card beyond Braitenberg: its mechanism
    if (MECH[w]) { return `<svg viewBox="0 0 120 150" aria-hidden="true">${MECH[w]()}</svg>`; }
    const plus = w.endsWith('+'), c = plus ? '#1F8A4C' : '#C2364A';
    const sign = (x, y) => `<text x="${x}" y="${y}" font-family="Kalam, cursive" font-size="20" font-weight="700" fill="${c}" text-anchor="middle">${plus ? '+' : '−'}</text>`;
    if (w.startsWith('one')) {
      return `<svg viewBox="0 0 112 140" aria-hidden="true">${body}${sensor(48)}${wheel(51)}<path d="M56 30 L56 82" stroke="${c}" stroke-width="3"/>${sign(68, 60)}</svg>`;
    }
    const wires = w.startsWith('cross') ? `<path d="M34 30 C40 60 72 60 84 84 M78 30 C72 60 40 60 28 84" fill="none" stroke="${c}" stroke-width="3"/>`
      : `<path d="M34 30 C34 55 26 65 26 84 M78 30 C78 55 86 65 86 84" fill="none" stroke="${c}" stroke-width="3"/>`;
    return `<svg viewBox="0 0 112 140" aria-hidden="true">${body}${sensor(26)}${sensor(70)}${wheel(14)}${wheel(88)}${wires}${sign(56, 112)}</svg>`;
  }
  const PIP = () => `<svg viewBox="-10 -10 20 20" aria-hidden="true">${SOURCE(0, 0, 0.55)}</svg>`;

  // ---------- the cards ----------
  function front(id) {
    const c = T().list[id];
    return `<div class="face front"><div class="frame"></div><div class="corner tl">${PIP()}</div><div class="corner br">${PIP()}</div>
      <div><div class="word">${esc(c.word)}</div><div class="q">${esc(c.q)}</div></div>${pathSVG(c.run)}</div>`;
  }
  function back(id, found) {
    const c = T().list[id];
    return `<div class="face back"><div class="frame"></div>${wiring(c.wire)}
      <div><div class="does">${esc(c.does)}</div><div class="how">${esc(c.how)}</div>
      <div class="found">${esc(T().found)}<span>${esc(found || '')}</span></div></div></div>`;
  }
  function card(id, found, flipped) {
    const c = T().list[id];
    return `<button type="button" class="bcard${flipped ? ' flipped' : ''}" data-card="${id}" aria-pressed="${!!flipped}" aria-label="${esc(c.word)}: ${esc(T().flip)}">
      <span class="in">${front(id)}${back(id, found)}</span></button>`;
  }
  function mini(id) {
    const c = T().list[id];
    return `<div class="mini" tabindex="0" role="button" data-mini="${id}" aria-label="${esc(c.word)}, ${esc(c.q)}"><div><div class="w">${esc(c.word)}</div><div class="q">${esc(c.q)}</div></div>${pathSVG(c.run)}</div>`;
  }
  function key() {
    return `<div class="cardkey"><svg viewBox="0 0 44 44" aria-hidden="true">${SOURCE(22, 22, 1.25)}</svg><span>${esc(T().key)}</span></div>`;
  }
  // flip any card on the page when it is pressed
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.bcard');
    if (b) { b.classList.toggle('flipped'); b.setAttribute('aria-pressed', b.classList.contains('flipped')); }
  });
  window.GuideCards = { front, back, card, mini, key };
})();
