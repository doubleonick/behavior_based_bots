/* builds.js - lays out a build (content/builds.js) as LEGO-style spreads (2026-12-01).

   A build is a list of modules; each module a list of pages; the pages pair into
   spreads in order, after a first page of every part laid out. Each spread is its own
   view (#build-<build>-1, -2, ...), so the address can point at any of them. Steps are
   numbered through the whole build; a sub-assembly's steps number from 1 in its box.
   No words or colours of its own; the drawings are in art/notebook/build/<build>/, the
   setup photos in art/notebook/setup/<build>/.

   window.GuideBuild.views(name) gives a build's view ids, for the pages around it. */
(function () {
  'use strict';
  const P = (window.GUIDE_PAGES = window.GUIDE_PAGES || {});
  const B = () => window.GUIDE.build;
  const K = () => window.GuideKit;

  // the pages of a build: its overview, then each module's pages in turn
  function pagesOf(name) {
    const b = B().builds[name];
    const title = { title: 'build', small: b.title };
    const pages = [];
    b.modules.forEach((m) => {
      B().modules[m].forEach((pg) => {
        // the setup cards begin on a left-hand page, so they fill a spread
        if (pg.some((x) => x.title === 'setup') && pages.length % 2) { pages.push([]); }
        pages.push(pg);
      });
    });
    if (b.overview) { pages.unshift([title, { art: b.overview, w: 440 }]); } else { pages[0] = [title].concat(pages[0]); }
    if (pages.length % 2) { pages.push([]); }
    return pages;
  }
  function views(name) {
    const n = pagesOf(name).length / 2;
    return Array.from({ length: n }, (_, i) => `build-${name}-${i + 1}`);
  }

  // ---------- drawing the blocks ----------
  function img(build, art, w, alt) {
    return `<img src="${K().art('build/' + build + '/' + art + '.webp')}" alt="${K().esc(alt || '')}"${w ? ` style="width:${w}px"` : ''}>`;
  }
  function callout(build, parts) {
    if (!parts.length) { return ''; }
    return `<div class="call">${parts.map(([id, n]) => {
      const pic = id[0] === '@' ? img(build, id.slice(1), 70) : img(build, 'p_' + id, 0, B().parts[id]);
      return `<span>${pic}${n > 1 ? n + '×' : ''}</span>`;
    }).join('')}</div>`;
  }
  const TURN = () => `<div class="turnover" role="img" aria-label="${K().esc(B().turnLabel)}"><svg viewBox="0 0 60 34" width="60" height="34" aria-hidden="true"><rect x="14" y="16" width="32" height="12" rx="2" class="tv-body"/><path d="M10 18 C10 4 50 4 50 14" class="tv-arrow"/><path d="M45 9 l5 5 l5 -6" class="tv-arrow"/></svg></div>`;
  function press(kind) {
    const label = K().esc(B().press[kind]);
    const inner = { short: '<span class="dot"></span>', long: '<span class="bar"></span>', hand: '✋', lamp: '💡' }[kind];
    return `<span class="prs" role="img" aria-label="${label}" title="${label}">${inner}</span>`;
  }
  function block(build, b, counter) {
    const e = K().esc;
    if (b.title) {
      const head = b.title === 'setup' ? B().setupHeading : B().heading;
      return `<h2 class="head"><span>${e(head)}</span>${b.small ? `<span class="date">${e(b.small)}</span>` : ''}</h2><span class="uline" aria-hidden="true"></span>`;
    }
    if (b.turn) { return TURN(); }
    if (b.legend) { return `<div class="legend">${press('short')}<span class="pencilnote">·</span>${press('long')}</div>`; }
    if (b.placeholder) { return `<div class="placeholder">${e(b.placeholder)}</div>`; }
    // a line of words on the page (which module a group of cards is for, and the like)
    if (b.label) { return `<p class="write buildlabel">${e(b.label)}</p>`; }
    // a pointer back to an earlier build: its picture, and a link to its pages
    if (b.ref) {
      return `<div class="buildref">${b.ref.art ? `<img src="${K().art('build/' + b.ref.art + '.webp')}" alt="" style="width:${b.ref.w || 160}px">` : ''}
        <p class="write">${e(b.ref.text)}</p>${b.ref.go ? `<button class="linkish" type="button" data-go="${b.ref.go}">${e(b.ref.link)} →</button>` : ''}</div>`;
    }
    if (b.cards) {
      return `<div class="cards"${b.top ? ` style="margin-top:${b.top}px"` : ''}>${b.cards.map((c) => `<div class="card">
        <img src="${K().art('setup/' + (c.photo.includes('/') ? c.photo : build + '/' + c.photo) + '.webp')}" alt="${e(c.alt)}">
        ${c.press ? `<div>${c.press.map(press).join(' ')}</div>` : ''}</div>`).join('')}</div>`;
    }
    if (b.sub) {
      const results = [].concat(b.result || []);
      return `<div class="subasm">${b.sub.map((s, i) => `<div class="lg"><div class="num">${i + 1}</div><div>${callout(build, s.parts)}</div></div>
          ${s.art ? `<img class="bigart" src="${K().art('build/' + build + '/' + s.art + '.webp')}" alt="" style="width:${s.w}px">` : ''}`).join('')}
        ${results.length ? `<div class="arrow" aria-hidden="true">↓</div><div class="results">${results.map((r) => img(build, r, b.w)).join('')}</div>` : ''}</div>`;
    }
    if (b.step) {
      counter.n += 1;
      return `<div class="lg"><div class="num">${counter.n}</div><div>${callout(build, b.parts)}${b.chip ? `<span class="chip">${e(b.chip)}</span>` : ''}</div>
        <img class="bigart" src="${K().art('build/' + build + '/' + b.step + '.webp')}" alt="" style="width:${b.w}px"></div>`;
    }
    // drawn setup cards (waypoint 5 on): Val's screen as the firmware draws it, live
    if (b.screens) {
      return `<div class="cards drawn${b.small ? ' four' : ''}${b.text ? ' withtext' : ''}">${b.screens.map((c) => `<div class="card">
        ${screen(c.s, false, c.alt)}${c.press ? `<div>${c.press.map(press).join(' ')}</div>` : ''}</div>`).join('')}
        ${b.text ? `<p class="write">${e(b.text)}</p>` : ''}</div>`;
    }
    if (b.cellKey) {
      const k = B().cellKey;
      return `<div class="cellkey">${screen('cell', false, '')}<div class="key">
        <span class="sw cyan"></span><span class="write">${e(k.cell)}</span>
        <span class="sw green"></span><span class="write">${e(k.felt)}</span></div></div>`;
    }
    if (b.cellStep) {
      return `<div class="cellstep">${screen('cell', true, B().cellKey.cell)}<div><p class="write">${e(b.cellStep)}</p>
        <div>${press('lamp')} ${press('long')}</div></div></div>`;
    }
    if (b.lampDemo) {
      const w = B().lampDemo;
      return `<svg class="lampdemo" viewBox="0 0 380 100" aria-hidden="true">
        <rect x="14" y="30" width="48" height="34" rx="5" class="ld-val"/><rect x="62" y="40" width="8" height="14" class="ld-ink"/>
        <text x="12" y="84">${e(w.val)}</text><text class="ld-here" x="150" y="20"></text>
        <line class="ld-dist" x1="74" y1="47" x2="240" y2="47"/>
        <g class="ld-lamp"><g class="ld-rays"><line x1="-24" y1="0" x2="-32" y2="0"/><line x1="-18" y1="-18" x2="-24" y2="-24"/><line x1="-18" y1="18" x2="-24" y2="24"/>
          <line x1="0" y1="-26" x2="0" y2="-34"/><line x1="0" y1="26" x2="0" y2="34"/></g>
          <circle r="16" class="ld-bulb"/><text x="-14" y="50">${e(w.lamp)}</text></g></svg>`;
    }
    if (b.pencil) { return `<p class="pencilnote">${e(b.pencil)}</p>`; }
    if (b.art) { return `<img class="overview" src="${K().art('build/' + build + '/' + b.art + '.webp')}" alt="Every part, laid out" style="width:${b.w}px">`; }
    return '';
  }

  // ---------- Val's screen, drawn (waypoint 5 on) ----------
  // Colours from firmware/shared/Palette.h, pictures from Icons.h, and what each screen
  // shows from ValBox's drawSetup(): the top-middle dot blinks for the wire being set up;
  // the moon and sun have a white meter on the right; the nerve cell's screen a dim cyan
  // block (the cell, asleep) and the meter in the wire's colour, its top light cyan.
  const PAL = { white: [180, 180, 200], green: [0, 255, 60], blue: [0, 150, 255], amber: [255, 110, 0],
    moon: [40, 60, 255], sun: [255, 160, 0], cyan: [0, 220, 255] };
  const ICON = { plus: ['.....', '.....', '..#..', '.###.', '..#..'], moon: ['.....', '.##..', '#....', '#....', '.##..'],
    sun: ['.....', '#..#.', '.##..', '.##..', '#..#.'], check: ['.....', '....#', '...#.', '#.#..', '.#...'] };
  const ARROW = [[0, 2], [1, 1], [1, 2], [1, 3], [2, 0], [2, 2], [2, 4], [3, 2], [4, 2]];
  function screen(kind, big, alt) {
    return `<span class="screen${big ? ' big' : ''}"><canvas width="200" height="200" data-screen="${kind}" role="img" aria-label="${K().esc(alt || '')}"></canvas></span>`;
  }
  // one LED: a solid, hard-edged dot (dark when off), and when lit a thin halo round it
  // (owner, 2026-12-23: a light glow, so each LED can be counted)
  function led(g, r, c, col, b) {
    const s = 40, x = c * s + s / 2, y = r * s + s / 2, core = s * 0.3;
    g.fillStyle = '#262626'; g.beginPath(); g.arc(x, y, core, 0, Math.PI * 2); g.fill();
    if (!col || b <= 0) { return; }
    const rgb = col.join(',');
    const halo = g.createRadialGradient(x, y, core, x, y, s * 0.46);
    halo.addColorStop(0, `rgba(${rgb},${0.45 * b})`); halo.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = halo; g.beginPath(); g.arc(x, y, s * 0.46, 0, Math.PI * 2); g.fill();
    g.fillStyle = `rgba(${rgb},${Math.min(1, 0.15 + b)})`; g.beginPath(); g.arc(x, y, core, 0, Math.PI * 2); g.fill();
  }
  // the lamp comes nearer, waits about half way (the long press), comes nearer still, goes away
  function lampFar(t) {
    const p = (t % 12) / 12;
    if (p < 0.4) { return 1 - p / 0.4 * 0.5; }
    if (p < 0.6) { return 0.5; }
    if (p < 0.8) { return 0.5 - (p - 0.6) / 0.2 * 0.35; }
    return 0.15 + (p - 0.8) / 0.2 * 0.85;
  }
  function drawScreen(cv, kind, t) {
    const g = cv.getContext('2d'), pulse = 0.6 + 0.3 * Math.sin(t * Math.PI * 2);
    const buf = {};
    const put = (r, c, col, b) => { buf[r * 5 + c] = [col, b]; };
    const icon = (rows, col) => rows.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '#') { put(r, c, col, pulse); } }));
    const meter = (level, col) => { for (let k = 0; k < 4; k++) { put(4 - k, 4, col, (col === PAL.white ? 0.15 : 0.12) + (col === PAL.white ? 0.75 : 0.78) * Math.max(0, Math.min(1, level * 4 - k))); } };
    const dot = (col) => put(0, 2, col || PAL.white, col ? 0.7 : (Math.sin(t * Math.PI * 3) > -0.3 ? 0.9 : 0.15));
    if (kind === 'mount') { ARROW.forEach(([r, c]) => put(r, c, PAL.blue, 0.35 + 0.55 * (0.5 + 0.5 * Math.sin((r + t * 4) * 1.6)))); put(4, 0, PAL.amber, 0.9); }
    if (kind === 'plus') { dot(); icon(ICON.plus, PAL.green); }
    if (kind === 'moon') { dot(); icon(ICON.moon, PAL.moon); meter(0.08 + 0.06 * Math.sin(t * 2), PAL.white); }
    if (kind === 'sun') { dot(); icon(ICON.sun, PAL.sun); meter(0.92 + 0.06 * Math.sin(t * 2), PAL.white); }
    if (kind === 'check') { dot(PAL.green); icon(ICON.check, PAL.green); for (const k in buf) { buf[k][1] = 0.9; } }
    if (kind === 'cell') {
      dot();
      const cell = 0.1 + 0.2 * (0.5 + 0.5 * Math.sin(t * Math.PI));
      for (let r = 1; r <= 3; r++) { for (let c = 0; c <= 2; c++) { put(r, c, PAL.cyan, cell); } }
      const felt = 1 - lampFar(t);
      meter(felt, PAL.green);
      put(4 - Math.max(0, Math.min(3, Math.ceil(felt * 4) - 1)), 4, PAL.cyan, 0.95);
    }
    g.clearRect(0, 0, 200, 200);
    for (let i = 0; i < 25; i++) { const v = buf[i]; led(g, Math.floor(i / 5), i % 5, v && v[0], v ? v[1] : 0); }
  }
  function drawLamp(svg, t) {
    const far = lampFar(t), p = (t % 12) / 12;
    svg.querySelector('.ld-lamp').setAttribute('transform', `translate(${100 + far * 260} 47)`);
    svg.querySelector('.ld-dist').setAttribute('x2', 84 + far * 260);
    svg.querySelector('.ld-here').textContent = p >= 0.4 && p < 0.6 ? B().lampDemo.here : '';
  }
  // one loop for every drawn screen on the page being shown
  let looping = false;
  function loop(now) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = still ? 5.5 : now / 1000;
    const view = document.querySelector('main > .view:not([hidden])');
    if (view) {
      view.querySelectorAll('canvas[data-screen]').forEach((cv) => drawScreen(cv, cv.dataset.screen, t));
      view.querySelectorAll('.lampdemo').forEach((svg) => drawLamp(svg, t));
    }
    requestAnimationFrame(loop);
  }
  function startScreens() { if (!looping) { looping = true; requestAnimationFrame(loop); } }

  // a build's own pages as one spread's left and right page (waypoint 5's setting-up pages,
  // shown on the waypoint's build page); null if the build has no pages yet
  function spread(name) {
    const b = B().builds && B().builds[name];
    if (!b) { return null; }
    const pages = [];
    b.modules.forEach((m) => { B().modules[m].forEach((pg) => pages.push(pg)); });
    const counter = { n: 0 };
    startScreens();
    return [0, 1].map((k) => (pages[k] || []).map((x) => block(b.art, x, counter)).join(''));
  }

  // ---------- the spreads ----------
  // before / after: where the first spread's back link and the last one's forward link go;
  // where: the running head's place (e.g. 'Waypoint 1')
  function register(name, before, after, where) {
    const pages = pagesOf(name);
    const ids = views(name);
    const b = B().builds[name];
    const setupFrom = pages.findIndex((pg) => pg.some((x) => x.title === 'setup'));
    const main = document.querySelector('main');
    ids.forEach((id, k) => {
      if (!document.getElementById(id)) {
        const sec = document.createElement('section');
        sec.className = 'view'; sec.id = id; sec.hidden = true;
        sec.setAttribute('aria-label', `${b.title}: ${B().heading}, ${k + 1}`);
        main.appendChild(sec);
      }
      P[id] = function () {
        // steps are numbered through the build: count the steps on the pages before this spread
        const counter = { n: 0 };
        pages.slice(0, 2 * k).forEach((pg) => pg.forEach((x) => { if (x.step) { counter.n += 1; } }));
        const left = pages[2 * k], right = pages[2 * k + 1];
        const isSetup = setupFrom >= 0 && 2 * k >= setupFrom;
        const run = `<p class="runhead">${K().esc(where)} · ${K().esc(isSetup ? B().runheadSetup : B().runhead)}</p>`;
        const back = k === 0 ? before : ids[k - 1], next = k === ids.length - 1 ? after : ids[k + 1];
        const e = K().esc, NAV = window.GUIDE.nav;
        K().$(id).innerHTML = `<div class="spread build">
          <div class="leaf left">${run}${left.map((x) => block(b.art, x, counter)).join('')}
            <button class="turn back" type="button" data-go="${back}">← ${e(NAV.back)}</button><span class="pageno"></span></div>
          <div class="leaf right">${right.map((x) => block(b.art, x, counter)).join('')}
            <button class="turn" type="button" data-go="${next}">${e(NAV.turn)} →</button><span class="pageno"></span></div>
        </div>`;
      };
    });
    return ids;
  }

  window.GuideBuild = { views, register, spread };
})();
