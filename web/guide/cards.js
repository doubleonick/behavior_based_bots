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
  const STOPS = { '2b': 1, '3a': 1, '1-': 1, decisive: 1, hungry: 1 };

  // the cards from waypoint 4 on (2026-12-03, basic form): their paths are DRAWN to show
  // the behaviour, not simulated from a wiring as the Braitenberg cards' are. Each gives
  // points at equal ticks of time (far apart: fast), in the same 128 square.
  const along = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
  const line = (n, [x0, y0], [x1, y1], ease) => along(n, (t) => { const u = ease ? ease(t) : t; return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u]; });
  const DRAWN = {
    // swerves away from the source less and less, until it goes straight past it
    calm: () => along(84, (t) => { const x = 8 + 104 * t, y = 120 - 92 * t, a = 22 * Math.exp(-3 * t) * Math.sin(t * Math.PI * 5);
      return [x + a * 0.7, y + a * 0.7]; }),
    // drawn in from far, held at one distance: it circles
    choosy: () => along(90, (t) => { const r = 26 + 90 * Math.exp(-6 * t), th = 2.4 - 7.5 * t; return [LX + r * Math.cos(th), LY + r * Math.sin(th)]; }),
    // goes by, ignoring the source, until it is close enough; then turns all at once
    decisive: () => line(34, [8, 120], [64, 52]).concat(line(9, [68, 47], [93, 35]).slice(1)),
    // weaves as pulls from several sides add up
    torn: () => along(70, (t) => [10 + 100 * t + 10 * Math.sin(t * 9), 122 - 108 * t + 8 * Math.sin(t * 6.5 + 1)]),
    // stays near the source a while, turning often; then roams off in a long run
    moody: () => along(46, (t) => [LX - 8 + 9 * Math.sin(17 * t) + 4 * Math.sin(31 * t), LY + 10 + 9 * Math.cos(13 * t)])
      .concat(line(14, [LX - 8, LY + 19], [18, 122]).slice(1)),
    // heading for the source, and a bump sends it backing away fast
    startled: () => line(30, [12, 122], [70, 56]).concat(line(9, [70, 56], [124, 92]).slice(1)),
    // comes close, then keeps its distance, sliding round
    shy: () => line(24, [10, 120], [70, 58]).concat(along(26, (t) => { const th = 2.3 + 1.9 * t; return [LX + 36 * Math.cos(th), LY + 36 * Math.sin(th)]; }).slice(1)),
    // straight for the source, slowing as it gets there
    hungry: () => line(32, [10, 120], [90, 38], (t) => 1 - (1 - t) ** 2),
    // cruises about, paying the source no attention
    bored: () => along(70, (t) => [6 + 116 * t, 108 - 30 * t + 16 * Math.sin(t * 8)])
  };
  const RUNS = {};
  function run(k) {
    if (!RUNS[k]) {
      RUNS[k] = DRAWN[k] ? DRAWN[k]().map(([a, b]) => [+a.toFixed(1), +b.toFixed(1)]) : simulate(k, ...STARTS[k]);
    }
    return RUNS[k];
  }

  // ---------- the drawings ----------
  // the source: a dot giving off rings (generic: light, a colour, a sound, a wall)
  function SOURCE(x, y, s) {
    const rings = [7, 11.5, 16].map((r, i) => `<circle cx="${x}" cy="${y}" r="${r * s}" fill="none" stroke="${INK}" stroke-width="${1.3 * Math.max(s, 0.6)}" opacity="${[0.85, 0.55, 0.3][i]}"/>`).join('');
    return `<circle cx="${x}" cy="${y}" r="${3.6 * s}" fill="${INK}"/>${rings}`;
  }
  let uid = 0;
  function pathSVG(k) {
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
    // a card whose inside is not a plain wire (a nerve cell, layers): drawn later
    if (!/^(one|same|cross)[+-]$/.test(w)) {
      return `<svg viewBox="0 0 112 140" aria-hidden="true">${body}${sensor(26)}${sensor(70)}${wheel(14)}${wheel(88)}<rect x="36" y="48" width="40" height="34" rx="6" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/><text x="56" y="72" font-family="Kalam, cursive" font-size="20" fill="${INK}" text-anchor="middle">?</text></svg>`;
    }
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
