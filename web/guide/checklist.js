/* checklist.js - Val's agent checklist (content/checklist.js), one spread (2026-12-02).
   A rung is earned when its waypoint's Field Entry is done: the creature's badge, and a
   pencilled tick for Val. The next rung has a dashed blue circle; later ones are faint.
   No words of its own. */
(function () {
  'use strict';
  const P = (window.GUIDE_PAGES = window.GUIDE_PAGES || {});
  const T = () => window.GUIDE.checklist;
  const K = () => window.GuideKit;
  // how far the expedition has come (waypoint.js): 0 after Meet Val, then the last
  // waypoint whose Field Entry is done
  const stage = () => window.GuideWaypoint.stage();
  function badge(name, earned, next) {
    const e = K().esc;
    if (earned && name === 'val-badge') {
      return `<div class="badge valb"><img src="${K().art('stickers/val-badge.svg')}" alt=""><img class="v" src="${K().art(window.GUIDE.stop1.valArt)}" alt="Val sticker"></div>`;
    }
    // a rung two creatures showed (waypoint 2: the flatworm and the hatchling): both badges
    if (earned && Array.isArray(name)) {
      return `<div class="badge duo${name.length > 2 ? ' trio' : ''}">${name.map((n) => `<img src="${K().art('stickers/' + n + '.svg')}" alt="${e(n)} sticker">`).join('')}</div>`;
    }
    if (earned) { return `<div class="badge">${name ? `<img src="${K().art('stickers/' + name + '.svg')}" alt="${e(name)} sticker">` : '<span class="q">?</span>'}</div>`; }
    return `<div class="badge ${next ? 'next' : 'empty'}"></div>`;
  }
  function strand([title, rungs], st) {
    const e = K().esc;
    return `<div class="strand">${e(title)}</div>` + rungs.map(([t, b, at, where]) => {
      const earned = at <= st, next = at === st + 1;
      return `<div class="rung ${earned ? '' : next ? 'next' : 'locked'}">${badge(b, earned, next)}
        <div class="t">${e(t)}<span class="w">${e(where)}</span></div><div class="box">${earned ? '✓' : ''}</div></div>`;
    }).join('');
  }
  P.checklist = function () {
    const C = T(), e = K().esc, st = stage(), NAV = window.GUIDE.nav;
    const all = C.strands.flatMap((s) => s[1]), done = all.filter((r) => r[2] <= st).length;
    K().$('checklist').innerHTML = `<div class="spread checklist">
      <div class="leaf left">
        <p class="runhead">${e(C.runhead)}</p>
        <h2 class="head"><span>${e(C.heading)}</span></h2><span class="uline" aria-hidden="true"></span>
        <div class="cl-legend"><span><span class="b"></span>${e(C.seen)}</span><span><span class="v">☐</span>${e(C.valCan)}</span></div>
        ${strand(C.strands[0], st)}${strand(C.strands[1], st)}
        <button class="turn back" type="button" data-go="${st >= 2 ? 'report' + st : 'report'}">← ${e(C.back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${strand(C.strands[2], st)}${strand(C.strands[3], st)}
        <div class="last"><div class="w">${e(C.last[1])}</div><div class="rung locked" style="border:none"><div class="badge empty"></div><div class="t">${e(C.last[0])}</div><div class="box"></div></div></div>
        <p class="count">${done} ${e(C.of)} ${all.length + 1} ${e(C.soFar)}</p>
        <button class="turn" type="button" data-go="map">${e(C.toMap)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
  };
})();
