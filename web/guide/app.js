/* Lays the content (content/opening.js) out as the notebook's pages, using the art in
   art/<style>/ and the look in style/<style>.css. Holds no words of its own (they are
   all in the content) and no colours (they are all in the style).

   One view at a time, named in the address: #cover, #inside, #map, #meet-val, ...
   The explorer's name, cover colour and progress are remembered in this browser only
   (saving that travels between machines is planned: see web/OUTLINE.md, Progress). */
(function () {
  'use strict';
  const G = window.GUIDE;
  const STYLE = 'notebook';
  // the opening's views, then any pages other files add (stop1.js and stop2.js add their waypoints')
  // (waypoint 0 has no build since 2026-12-02: Meet Val and Wake Val up are one spread)
  const VIEWS = ['cover', 'inside', 'map', 'meet-val', 'wake-val'].concat(Object.keys(window.GUIDE_PAGES || {}));
  // pages that were folded into others: an old address or bookmark opens where they went
  const MOVED = { wake: 'wake-val', 'build-v0-1': 'meet-val', 'build-v0-2': 'meet-val' };
  const where = (id) => MOVED[id] || id;
  const MAP_W = 1040, MAP_H = 840;

  // ---------- small helpers ----------
  const $ = (id) => document.getElementById(id);
  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }
  // art is named by path: "val/..." is shared by every style, the rest belongs to this style
  function art(name) {
    return name.startsWith('val/') ? 'art/' + name : 'art/' + STYLE + '/' + name;
  }
  function today() {
    return new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }
  const params = new URLSearchParams(location.search);
  // ?test in the address: for checking the guide, not for explorers. Every place on the
  // map shows its pin, and a list in the corner jumps to any page (2026-12-21).
  const TESTING = params.has('test');

  // ---------- what this browser remembers (it may forget: private windows, cleared data) ----------
  const KEY = 'val-guide';
  let saved = {};
  function load() {
    try {
      if (params.has('reset')) { localStorage.removeItem(KEY); }
      saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    } catch (e) { saved = {}; }
  }
  function save(changes) {
    Object.assign(saved, changes);
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* not remembered: fine */ }
  }

  // ---------- the cover ----------
  function coverColour() {
    const ids = G.cover.colours.map((c) => c.id);
    return ids.includes(saved.cover) ? saved.cover : G.cover.defaultColour;
  }
  function sticker(name, slot) {
    if (name === 'val') {
      return `<div class="sticker val s${slot}"><img src="${art(G.meetVal.valArt)}" alt=""></div>`;
    }
    return `<div class="sticker s${slot}"><img src="${art('stickers/' + name + '.svg')}" alt=""></div>`;
  }
  function renderCover() {
    const v = ['mix', 'stickers', 'picture', 'journal'].includes(params.get('cover')) ? params.get('cover') : G.cover.variant;
    const t = G.title;
    let face = '';
    if (v === 'journal') {
      // a field journal: a printed label pasted on, with a small picture from the
      // prologue; the Ci pressed into the leather below. Stickers are earned later.
      const Lb = G.cover.label;
      if (Lb.scroll) {
        // the ribbon scroll (2026-11-29), with the explorer's name on a slip below it
        face = `<img class="scroll-label" src="${art(Lb.scroll)}" alt="${esc(Lb.scrollAlt)}">
          <div class="name-slip">
            <div class="who">${esc(Lb.explorer)} <span>${esc(saved.name || '')}</span></div>
            <div class="who">${esc(Lb.begun)} <span>${esc(saved.begun || '')}</span></div>
          </div>
          <img class="pressed-ci" src="${art('ci-bold.svg')}" alt="">`;
      } else {
      face = `<div class="journal-label"><div class="in">
          <div class="kicker">${esc(Lb.kicker)}</div>
          <img class="vignette" src="${art(Lb.vignette)}" alt="">
          <div class="title">${esc(t.name.join(' '))}</div>
          <svg class="orn" viewBox="0 0 120 8" aria-hidden="true"><path d="M4 4 H52 M68 4 H116" stroke="currentColor" stroke-width="1"/><path d="M60 0.8 L63.2 4 L60 7.2 L56.8 4 Z" fill="currentColor"/></svg>
          <div class="who">${esc(Lb.explorer)} <span>${esc(saved.name || '')}</span></div>
          <div class="who">${esc(Lb.begun)} <span>${esc(saved.begun || '')}</span></div>
        </div></div>
        <img class="pressed-ci" src="${art('ci-bold.svg')}" alt="">`;
      }
    } else if (v === 'picture') {
      face = `<div class="plate"><div class="pic"><img src="${art(G.cover.picture)}" alt="">
          <img class="val" src="${art(G.meetVal.valArt)}" alt="">
          <div class="words"><div class="kicker">${esc(t.kicker)}</div>
            <span class="t1">${esc(t.name[0])}</span><span class="t2">${esc(t.name[1])}</span>
            <div class="tagline">${esc(t.tagline)}</div></div></div></div>
        <img class="maker-mark" src="${art('ci-bold.svg')}" alt="">`;
    } else {
      face = `<div class="title-sticker"><span class="t1">${esc(t.name[0])}</span><span class="t2">${esc(t.name[1])}</span></div>
        <div class="pill">${esc(t.pill)}</div>`;
      if (v === 'mix') {
        face += `<div class="postcard"><img src="${art(G.cover.picture)}" alt=""></div>`;
      }
      face += G.cover.stickers.map((n, i) => sticker(n, i + 1)).join('');
    }
    const current = coverColour();
    $('cover').innerHTML = `<div class="closed">
      <div class="book" id="book">
        <button class="ribbon" type="button" id="ribbon" aria-label="${esc(G.bookmark.open)}" title="${esc(G.bookmark.open)}"></button>
        <div class="cover" data-variant="${v}" role="img" aria-label="${esc(t.name.join(' '))}: ${esc(t.tagline)}">${face}</div>
        <span class="band" aria-hidden="true"></span>
      </div>
      <div class="colours" role="group" aria-label="${esc(G.cover.chooseColour)}"><span>${esc(G.cover.chooseColour)}</span>
        ${G.cover.colours.map((c) => `<button type="button" data-colour="${c.id}" aria-label="${esc(c.name)}" data-swatch="${c.id}" aria-pressed="${c.id === current}"></button>`).join('')}
      </div>
      <button class="openlink" type="button" id="open">${esc(G.cover.open)} →</button>
    </div>`;
    $('cover').querySelectorAll('[data-colour]').forEach((b) => {
      b.onclick = () => {
        save({ cover: b.dataset.colour });
        document.documentElement.dataset.cover = b.dataset.colour;
        $('cover').querySelectorAll('[data-colour]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      };
    });
    // the notebook opens from the link under it, or from the cover itself, at the inside
    // cover; the ribbon opens it where the bookmark is
    $('ribbon').onclick = (e) => {
      e.stopPropagation();
      $('book').classList.add('opening');
      setTimeout(() => { location.hash = '#' + bookmark(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 480);
    };
    $('book').onclick = () => $('open').click();
    $('book').style.cursor = 'pointer';
    $('open').onclick = () => {
      $('book').classList.add('opening');
      setTimeout(() => { location.hash = '#inside'; }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 480);
    };
  }

  // ---------- inside the cover ----------
  function wordmark() {
    return `<span class="wordmark" role="img" aria-label="Curious Innovations"><img class="c" src="${art('wordmark-gear.svg')}" alt="">urious<img class="i" src="${art('wordmark-bulb.svg')}" alt="">nnovations</span>`;
  }
  function renderInside() {
    const I = G.inside;
    const promises = I.promises.map((p) => {
      const pic = p.art === 'val'
        ? `<img class="val" src="${art(G.meetVal.valArt)}" alt="">`
        : `<img src="${art(p.art)}" alt="">`;
      return `<li>${pic}<span>${esc(p.text)}</span></li>`;
    }).join('');
    $('inside').innerHTML = `<div class="spread">
      <div class="leaf left endpaper">
        <div class="printed"><div class="in">
          <div class="kicker">${esc(I.promisesKicker)}</div>
          <h2>${esc(I.promisesTitle)}</h2>
          <ul class="promises">${promises}</ul>
        </div></div>
        <button class="turn back" type="button" data-go="cover">← ${esc(G.nav.back)}</button>
      </div>
      <div class="leaf right endpaper">
        <div class="printed owner"><div class="in">
          <div class="kicker">${esc(I.belongsTo)}</div>
          <input id="explorer" type="text" autocomplete="off" maxlength="30" aria-label="${esc(I.belongsTo)}" placeholder="${esc(I.namePlaceholder)}" value="${esc(saved.name || '')}">
          <div class="row">${esc(I.begun)} <span id="begun">${esc(saved.begun || '')}</span></div>
          <div class="row">${esc(I.ifFound)} <span></span></div>
        </div></div>
        <button class="turn" type="button" data-go="prologue1">${esc(G.nav.turn)} →</button>
        <div class="makerband">${wordmark()}</div>
      </div>
    </div>`;
    $('explorer').oninput = (e) => {
      const changes = { name: e.target.value.trim() };
      if (changes.name && !saved.begun) {
        changes.begun = today();
        $('begun').textContent = changes.begun;
      }
      save(changes);
    };
  }

  // ---------- the map ----------
  const mapW = () => (G.map.drawing ? G.map.drawing.w : MAP_W);
  const mapH = () => (G.map.drawing ? G.map.drawing.h : MAP_H);
  const u = (n) => (n * 100 / mapW()).toFixed(3) + 'cqw';   // map units -> share of the map's width
  function renderMap() {
    const M = G.map;
    const metVal = !!saved.metVal;
    // a waypoint is done once its Field Entry's questions are answered (2026-12-02): then
    // the route goes on to the next, and past the last one built, a teaser (waypoint.js)
    const stage = window.GuideWaypoint ? window.GuideWaypoint.stage() : 0;
    // waypoint n is reached once the one before it is done (waypoint 1: once Val is met),
    // and can be entered once its pages exist; done once its Field Entry is answered
    const reached = (n) => (n === 1 ? metVal : metVal && stage >= n - 1);
    const built = (n) => !!(window.GUIDE_PAGES && window.GUIDE_PAGES['stop' + n]);
    const fill = (t, n) => t.replace('{n}', n).replace('{place}', (M.places.find((p) => p.id === (M.stops.find((s) => s.n === n) || {}).place) || {}).name || '');
    const nextLabel = (n) => (n === 1 ? M.nextStop : n === 2 ? M.nextStop2 : fill(M.nextStopN, n));
    // Decluttered (owner, 2026-12-07): a place shows only once it has been visited, as a
    // red pin and its name, and the pin opens it. Only the current leg of the route is
    // drawn: the one to the furthest place reached. No Workshop on the map (owner,
    // 2026-12-07: Val is with you; the workshop is wherever you are).
    // The journey (owner's choice, option C of web/mockups/guide/map_journey.html): Val,
    // standing in for the explorer, travels the new leg the first time the map shows it,
    // drawing the route behind it, and waits at the breathing ring. Tapping the ring (or
    // the corner link) drops the pin and writes the place's name, then opens the waypoint:
    // the name is a discovery. Val is drawn in the form it had at the end of the last
    // waypoint finished, so the map shows Val growing.
    const seen = saved.seen || {};
    const visited = (s) => TESTING || !!seen['stop' + s.n] || stage >= s.n;
    const placeOf = (s) => M.places.find((q) => q.id === s.place);
    const pos = (x, y) => `left:${(x * 100 / mapW()).toFixed(2)}%;top:${(y * 100 / mapH()).toFixed(2)}%`;
    const pin = '<svg class="pin" viewBox="0 0 20 30" aria-hidden="true"><path d="M10 29 C10 29 1 16 1 10 A9 9 0 0 1 19 10 C19 16 10 29 10 29 Z"/><circle cx="10" cy="10" r="3.4"/></svg>';
    const wps = M.stops.filter((s) => s.n > 0 && placeOf(s));
    const reachedStops = wps.filter((s) => s.route && reached(s.n));
    const cur = reachedStops[reachedStops.length - 1];         // the furthest place reached
    const arriving = !!cur && !visited(cur);                    // its pin not dropped yet
    const places = wps.filter(visited).map((s) => {
      const p = placeOf(s), open = built(s.n);
      const label = open ? 'button' : 'div';
      return `<${label} class="place visited${open ? ' open' : ''}"${open ? ` data-go="stop${s.n}" type="button"` : ''} style="${pos(p.x, p.y)}">${pin}<span class="name">${esc(p.name)}</span>${s === cur && stage < s.n ? `<span class="tag">${esc(nextLabel(s.n))}</span>` : ''}</${label}>`;
    }).join('');
    let ring = '';
    if (arriving) {
      const p = placeOf(cur);
      ring = built(cur.n) ? `<button class="place next" type="button" id="mapNext" style="${pos(p.x, p.y)}"><span class="tag">${esc(nextLabel(cur.n))}</span></button>`
                          : `<div class="place next soon" style="${pos(p.x, p.y)}" title="${esc(M.notYet)}"><span class="tag soon">${esc(M.soon)}</span></div>`;
    }
    const legPath = cur ? 'M' + cur.route.map((pt) => pt.join(' ')).join(' L') : '';
    // Val's form: the latest one at or before the last waypoint finished
    const form = (M.valForms || []).filter((f) => f.after <= stage).pop();
    const valImg = form && metVal ? `<img class="mapval${form.turns ? '' : ' still'}" id="mapVal" src="${art(form.art)}" alt="${esc(form.alt || '')}">` : '';
    const last = Math.max(...M.stops.map((s) => s.n)), nxt = stage + 1;
    const nextName = (n) => (visited(M.stops.find((s) => s.n === n)) ? fill(M.mapNextN, n) : M.mapGoN.replace('{n}', n));
    const onward = !metVal ? `<button class="turn" type="button" data-go="meet-val">${esc(M.mapStart)} →</button>`
                 : nxt > last ? `<span class="turn soon">${esc(M.mapEnd)}</span>`
                 : built(nxt) ? `<button class="turn" type="button" id="mapOnward" data-stop="${nxt}">${esc(nextName(nxt))} →</button>`
                              : `<span class="turn soon">${esc(fill(M.mapSoonN, nxt))}</span>`;
    $('map').innerHTML = `<p class="slide">${esc(M.slide)}</p>
      <div class="mapscroll"><div class="mapspread" style="aspect-ratio:${mapW()}/${mapH()}">
        <img class="geo" src="${art(M.drawing ? M.drawing.art : 'map.svg')}" alt="${esc(M.drawing ? M.drawing.alt : '')}">
        <svg class="route" viewBox="0 0 ${mapW()} ${mapH()}" aria-hidden="true">
          <defs><mask id="legDrawn" maskUnits="userSpaceOnUse"><path id="legMask" d="${legPath}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/></mask></defs>
          ${cur ? `<path d="${legPath}" mask="url(#legDrawn)"/>` : ''}</svg>
        <div class="maptitle">${esc(M.title)}</div>
        <div class="uncharted">${esc(M.uncharted)}</div>
        ${places}${ring}${valImg}
        <button class="turn back" type="button" data-go="wake-val">← ${esc(G.nav.back)}</button>
        ${onward}
      </div></div>`;
    journey(cur, arriving, placeOf, visited);
  }

  // Val on the map: travelling the new leg once, then waiting at its end; at the last
  // place visited otherwise. Tapping the ring drops the pin and opens the waypoint.
  let journeyFrame = 0, journeyTimer = 0;
  function journey(cur, arriving, placeOf, visited) {
    cancelAnimationFrame(journeyFrame); clearTimeout(journeyTimer);
    const val = $('mapVal'), mask = $('legMask'), ring = $('mapNext');
    const W = mapW(), H = mapH();
    const put = (x, y, heading) => {
      if (!val) { return; }
      val.style.left = (x * 100 / W) + '%'; val.style.top = (y * 100 / H) + '%';
      val.style.transform = `translate(-50%,-50%)${val.classList.contains('still') ? '' : ` rotate(${heading + 90}deg)`}`;
    };
    const ringOn = (on) => { if (ring) { ring.style.visibility = on ? 'visible' : 'hidden'; } };
    const arrive = (n) => {
      if (!ring) { location.hash = '#stop' + n; return; }
      const s = G.map.stops.find((t) => t.n === n), p = placeOf(s);
      ring.outerHTML = `<div class="place visited drop" style="left:${(p.x * 100 / W).toFixed(2)}%;top:${(p.y * 100 / H).toFixed(2)}%"><svg class="pin" viewBox="0 0 20 30" aria-hidden="true"><path d="M10 29 C10 29 1 16 1 10 A9 9 0 0 1 19 10 C19 16 10 29 10 29 Z"/><circle cx="10" cy="10" r="3.4"/></svg><span class="name inking">${esc(p.name)}</span></div>`;
      const seen = saved.seen || {}; seen['stop' + n] = 1; save({ seen });
      journeyTimer = setTimeout(() => { location.hash = '#stop' + n; }, reduceMotion() ? 300 : 1500);
    };
    if (ring) { ring.onclick = () => arrive(cur.n); }
    const onward = $('mapOnward');
    if (onward) { onward.onclick = () => arrive(+onward.dataset.stop); }
    if (!cur) { if (val) { val.hidden = true; } return; }
    const len = mask.getTotalLength();
    mask.style.strokeDasharray = len;
    const at = (d) => { const a = mask.getPointAtLength(d), b = mask.getPointAtLength(Math.min(len, d + 2)), c = mask.getPointAtLength(Math.max(0, d - 2));
      return [a.x, a.y, Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI]; };
    if (!arriving) {
      // standing at the last place visited, a little to the side of its pin
      mask.style.strokeDashoffset = 0;
      const p = placeOf(cur), [, , h] = at(len);
      put(p.x - 34, p.y - 22, h);
      return;
    }
    const travelled = saved.travelled || {};
    if (travelled[cur.n] || reduceMotion()) {
      mask.style.strokeDashoffset = 0;
      const [x, y, h] = at(len); put(x, y, h); ringOn(true);
      return;
    }
    // the first time: travel the leg (ease in and out), then the ring
    ringOn(false);
    const ms = 1800 + len * 4, t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const frame = (now) => {
      if (!document.body.contains(mask)) { return; }
      const t = Math.min(1, (now - t0) / ms), d = ease(t) * len;
      mask.style.strokeDashoffset = len - d;
      const [x, y, h] = at(d); put(x, y, h);
      if (t < 1) { journeyFrame = requestAnimationFrame(frame); return; }
      travelled[cur.n] = 1; save({ travelled });
      journeyTimer = setTimeout(() => ringOn(true), 200);
    };
    journeyFrame = requestAnimationFrame(frame);
  }
  const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Meet Val (waypoint 0): a short meeting, not a tour (owner, 2026-12-02) ----------
  // Meet Val and wake Val up, one spread (owner, 2026-12-02: no build at waypoint 0).
  // Predict, then switch Val on: its face says hello on the page (face.js), as the real
  // Val does, and the promise and the question appear. Then the map.
  function renderMeetVal() {
    const V = G.meetVal, n = V.split;
    // two spreads (2026-12-09): the owner's longer redraft fills one; waking Val up is the next
    $('meet-val').innerHTML = `<div class="spread">
      <div class="leaf left">
        <h2 class="head"><span>${esc(V.heading)}</span><span class="date">${esc(today())}</span></h2>
        <span class="uline" aria-hidden="true"></span>
        <p class="sub">${esc(V.sub)}</p>
        <div class="placeholder">${esc(V.story)}</div>
        ${V.lines.slice(0, n).map((l) => `<p class="write">${esc(l)}</p>`).join('')}
        <button class="turn back" type="button" data-go="prologue4">← ${esc(G.nav.back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <img class="pro-art valbody" src="${art(V.bodyArt)}" alt="${esc(V.bodyAlt)}">
        ${V.lines.slice(n).map((l) => `<p class="write">${esc(l)}</p>`).join('')}
        <button class="turn" type="button" data-go="wake-val">${esc(V.toWake)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
  }

  // Wake Val up: predict, then switch Val on: its face says hello on the page (face.js), as
  // the real Val does, and the promise and the question appear. Then the map.
  function renderWakeVal() {
    const V = G.meetVal, W = G.wake;
    const woke = !!saved.woke;
    $('wake-val').innerHTML = `<div class="spread">
      <div class="leaf left">
        <p class="runhead">${esc(W.runhead)}</p>
        <label class="fill">${esc(V.predict)} <input id="predict" type="text" maxlength="60" value="${esc(saved.predict || '')}"></label>
        <div class="valstage">
          <div class="atom" id="valface" role="img" aria-label="${esc(woke ? W.faceResting : W.faceOff)}"></div>
          <div class="saybubble" id="saybubble" aria-live="polite"></div>
        </div>
        <div class="tagrow">
          <button class="tag" type="button" id="switchOn"${woke ? ' disabled' : ''}>${esc(woke ? W.isOn : W.switchOn)}</button>
          <button class="tag" type="button" id="sayAgain"${woke ? '' : ' disabled'}>${esc(W.again)}</button>
        </div>
        <button class="turn back" type="button" data-go="meet-val">← ${esc(G.nav.back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <div class="awake${woke ? ' on' : ''}" id="awake">
          ${W.promise.map((l) => `<p class="write">${esc(l)}</p>`).join('')}
          <p class="write big pen">${esc(W.question)}</p>
        </div>
        <button class="turn" type="button" id="toMap">${esc(W.toMap)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
    const face = window.GuideFace ? window.GuideFace.mount($('valface'), {
      bubble: $('saybubble'), words: W.words,
      onTalk: () => { $('valface').setAttribute('aria-label', W.faceTalking); },
      onRest: () => {
        $('valface').setAttribute('aria-label', W.faceResting);
        $('awake').classList.add('on');
        $('sayAgain').disabled = false;
        save({ woke: true });
      }
    }) : null;
    if (face && woke) { face.rest(); }
    $('switchOn').onclick = (e) => {
      e.currentTarget.disabled = true;
      e.currentTarget.textContent = W.isOn;
      if (face) { face.hello(); }
    };
    $('sayAgain').onclick = () => { if (face) { face.hello(); } };
    $('predict').oninput = (e) => save({ predict: e.target.value });
    $('toMap').onclick = () => { save({ metVal: true }); location.hash = '#map'; };
  }

  // ---------- one view at a time ----------
  const RENDER = Object.assign({ cover: renderCover, inside: renderInside, map: renderMap, 'meet-val': renderMeetVal, 'wake-val': renderWakeVal },
                               window.GUIDE_PAGES || {});
  function show() {
    const asked = where(location.hash.slice(1));
    const id = VIEWS.includes(asked) ? asked : 'cover';
    // a page that fails to draw still turns, and says what went wrong, so it can be
    // reported (2026-12-02: a link that did nothing on one device, not seen here)
    try {
      RENDER[id]();
    } catch (err) {
      $(id).insertAdjacentHTML('afterbegin', `<p class="pageerror">${esc(G.nav.broken || 'This page could not be drawn:')} ${esc(err && err.message ? err.message : String(err))}</p>`);
      if (window.console) { console.error(err); }
    }
    paged(id);
    if (id !== 'cover') { ribbonOn(id); }
    markSeen(id);
    if (id !== 'map' && id !== 'cover') { save({ lastPage: id }); }
    skipOn(id);
    VIEWS.forEach((v) => { $(v).hidden = v !== id; });
    window.scrollTo(0, 0);
  }

  // each page's words go in a page body that scrolls inside the leaf, clear of the corner
  // links; a page that redraws itself after a click calls this again (GuideKit.redraw)
  function paged(id) {
    $(id).querySelectorAll('.leaf').forEach((leaf) => {
      const body = document.createElement('div');
      body.className = 'pagebody';
      [...leaf.childNodes].forEach((n) => {
        if (!(n.nodeType === 1 && n.matches('.turn, .pageno, .makerband'))) { body.appendChild(n); }
      });
      leaf.prepend(body);
    });
    numberPages(id);
  }
  // redraw the page on view (after a click), keeping where its pages were scrolled
  function redraw(id) {
    const tops = [...$(id).querySelectorAll('.pagebody')].map((b) => b.scrollTop);
    RENDER[id]();
    paged(id);
    skipOn(id);
    $(id).querySelectorAll('.pagebody').forEach((b, i) => { b.scrollTop = tops[i] || 0; });
  }

  // ---------- the pages seen, and skipping a section (owner, 2026-12-07) ----------
  // Two ways forward: the page arrow turns one page; the section arrow (an arrow with a
  // bar at its tip, ⇥) skips a chunk already seen: the rest of the section this page is
  // in, or, from a section's last page, the whole next section when it is more than one
  // spread (the prologue, a build). So: "I've seen the prologue a dozen times: skip", "I
  // don't need the build again: skip". A section is one step of a waypoint, or a stretch
  // of narration; a section of several spreads names them <name>1, <name>2, ... or
  // <name>-1, <name>-2, ... (the prologue: prologue1..4; a build: build-<name>-1, ...), so
  // anything that grows past one spread later is skipped the same way. The first time
  // through every page is turned: the arrow shows only over pages already seen.
  function markSeen(id) {
    const seen = saved.seen || {};
    if (!seen[id]) { seen[id] = 1; save({ seen }); }
  }
  const sectionOf = (id) => id.replace(/-?\d+$/, '');
  function skipTarget(id) {
    const order = ['inside'].concat(readingOrder()), i = order.indexOf(id);
    if (i < 0 || i + 1 >= order.length) { return null; }
    const seen = saved.seen || {};
    let j = i + 1;
    if (sectionOf(order[j]) === sectionOf(id)) {
      while (j < order.length && sectionOf(order[j]) === sectionOf(id)) { j++; }   // the rest of this section
    } else {
      const next = sectionOf(order[j]);
      let end = j;
      while (end < order.length && sectionOf(order[end]) === next) { end++; }
      if (end - j < 2) { return null; }   // a one-spread step: the page arrow does it, and none is skipped unseen
      j = end;                            // the whole next section
    }
    if (j >= order.length) { return null; }
    for (let k = i + 1; k < j; k++) {
      if (!seen[order[k]]) { return null; }
    }
    return order[j];
  }
  function skipOn(id) {
    const view = $(id), next = view.querySelector('.turn:not(.back):not(.soon):not(.skip)');
    const old = view.querySelector('.turn.skip');
    if (old) { old.remove(); }
    const to = skipTarget(id);
    if (!next || !to) { return; }            // a page that holds its forward arrow back can't be skipped from
    next.insertAdjacentHTML('beforebegin', `<button class="turn skip" type="button" data-go="${to}" title="${esc(G.nav.skipTitle)}">${esc(G.nav.skip)} ⇥</button>`);
  }

  // ---------- page numbers (2026-12-01): counted in reading order, so a spread added
  // anywhere (a build's pages) renumbers everything after it ----------
  function readingOrder() {
    // each waypoint's spreads, in order, as stop1.js and stop2.js give them (waypoint.js)
    const ways = window.GuideWaypoint ? window.GuideWaypoint.order.flat() : [];
    return ['prologue1', 'prologue2', 'prologue3', 'prologue4', 'meet-val', 'wake-val'].concat(ways);
  }
  function numberPages(id) {
    const i = readingOrder().indexOf(id);
    if (i < 0) { return; }
    const l = $(id).querySelector('.leaf.left .pageno'), r = $(id).querySelector('.leaf.right .pageno');
    if (l) { l.textContent = 2 * i + 1; }
    if (r) { r.textContent = 2 * i + 2; }
  }

  // ---------- the ribbon bookmark ----------
  // One ribbon. It starts at the inside cover. On every open page a ribbon hangs from the
  // top edge of the right-hand page: just its end showing when the bookmark is elsewhere
  // (tap it to put the bookmark here), the whole ribbon lying down the page when it is
  // here (tap it to take it out: it goes back to the inside cover).
  const HOME = 'inside';
  function bookmark() {
    const b = where(saved.bookmark);
    return VIEWS.includes(b) && b !== 'cover' ? b : HOME;
  }
  function ribbonOn(id) {
    const holder = $(id).querySelector('.spread, .mapspread');
    if (!holder) { return; }
    const here = bookmark() === id;
    const B = G.bookmark;
    const label = here ? (id === HOME ? B.home : B.here) : B.place;
    const r = document.createElement('button');
    r.type = 'button';
    r.className = 'pagemark' + (here ? ' here' : '');
    r.setAttribute('aria-pressed', here);
    r.setAttribute('aria-label', label);
    r.title = label;
    r.onclick = () => {
      if (bookmark() !== id) { save({ bookmark: id }); }
      else if (id !== HOME) { save({ bookmark: HOME }); }
      ribbonOn(id);
    };
    const old = holder.querySelector('.pagemark');
    if (old) { old.replaceWith(r); } else { holder.appendChild(r); }
    mapRibbonOn(id, holder);
  }
  // The second ribbon (owner, 2026-12-07): it always marks the map, the notebook's table
  // of contents, so the map is one tap away from any page. On the map it lies down the
  // page; tapping it there goes back to the page you came from.
  function mapRibbonOn(id, holder) {
    const B = G.bookmark, onMap = id === 'map';
    const back = where(saved.lastPage);
    const to = onMap ? (VIEWS.includes(back) && back !== 'map' && back !== 'cover' ? back : HOME) : 'map';
    const label = onMap ? B.mapBack : B.map;
    const old = holder.querySelector('.mapmark');
    if (old) { old.remove(); }
    holder.insertAdjacentHTML('beforeend', `<button type="button" class="mapmark${onMap ? ' here' : ''}" data-go="${to}" aria-label="${esc(label)}" title="${esc(label)}"></button>`);
  }
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) { location.hash = '#' + go.dataset.go; }
  });

  // the arrow keys turn the page (2026-12-01): → does what the forward corner link does,
  // ← what the back link does, and only when that link is on the page (so a step the
  // guide holds back can't be skipped). Ignored while typing.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') { return; }
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) { return; }
    if (e.target.closest('input, textarea, select, [contenteditable]')) { return; }
    const view = VIEWS.map($).find((v) => !v.hidden);
    if (!view) { return; }
    let link;
    if (view.id === 'cover') {
      link = e.key === 'ArrowRight' ? $('open') : null;
    } else {
      link = view.querySelector(e.key === 'ArrowRight' ? '.turn:not(.back):not(.skip)' : '.turn.back');
    }
    if (link) { e.preventDefault(); link.click(); }
  });

  // the notebook is one size (1040 wide); on a smaller desk it is shrunk whole, so every
  // spread keeps the same shape and the same words on each page
  function fit() {
    const k = Math.min(1, (document.documentElement.clientWidth - 32) / 1040);
    document.documentElement.style.setProperty('--fit', k.toFixed(4));
  }
  fit();
  window.addEventListener('resize', fit);

  load();
  window.GuideKit = { esc, art, today, save, saved: () => saved, $, redraw };
  document.documentElement.dataset.cover = coverColour();
  window.addEventListener('hashchange', show);
  show();
  if (TESTING) { jumpList(); }

  // the testing list: every page, grouped by waypoint in reading order; the opening pages
  // (in no waypoint) first
  function jumpList() {
    const groups = (window.GuideWaypoint ? window.GuideWaypoint.order : []);
    const inWaypoint = new Set([].concat(...groups));
    const links = (ids) => ids.filter((v) => VIEWS.includes(v)).map((v) => `<a href="#${esc(v)}">${esc(v)}</a>`).join(' ');
    const rows = [`<p><b>${esc(G.nav.opening)}</b> ${links(VIEWS.filter((v) => !inWaypoint.has(v)))}</p>`]
      .concat(groups.map((ids, i) => `<p><b>${esc(G.nav.waypoint)} ${i + 1}</b> ${links(ids)}</p>`));
    document.body.insertAdjacentHTML('beforeend', `<details class="jumplist"><summary>${esc(G.nav.jump)}</summary>${rows.join('')}</details>`);
  }
})();
