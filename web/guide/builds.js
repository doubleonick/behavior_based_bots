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
    if (b.art) { return `<img class="overview" src="${K().art('build/' + build + '/' + b.art + '.webp')}" alt="Every part, laid out" style="width:${b.w}px">`; }
    return '';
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

  window.GuideBuild = { views, register };
})();
