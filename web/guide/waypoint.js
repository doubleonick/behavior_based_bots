/* waypoint.js - the pages every waypoint's loop shares (2026-12-02), so waypoint 1
   (stop1.js) and waypoint 2 (stop2.js) lay out the same way: Watch (a creature in its
   habitat), What is it doing? (rank the cards), Can Val do that? (predict), Try it
   (predict, then mark three runs), Look inside (flip the cards; finish answering), and
   the Field Entry (whose badge opens the checklist). Each is a spread.

   Each page maker takes the page's content (T), its view id, where its answers are kept
   (a name in the notebook's memory), its running head and its corner links. Waypoint 1's
   answers keep their old names, so a notebook already started is not lost.
   Uses app.js's helpers (GuideKit), tray.js's windows and cards.js's cards. No words or
   colours of its own. */
(function () {
  'use strict';
  const K = () => window.GuideKit;
  const NAV = () => window.GUIDE.nav;
  const W = {};

  // ---------- the pictures the windows draw ----------
  let images = null;
  W.images = function () {
    if (!images) {
      images = {};
      const src = {
        val: window.GUIDE.stop1.valArt || window.GUIDE.meetVal.valArt,
        louse: 'creatures/woodlouse.svg', jelly: 'creatures/jelly.svg',
        flatworm: 'creatures/flatworm.svg', hatchling: 'creatures/turtle-hatchling.svg',
        val2: 'build/v2/top2.webp',  // the two modules from above, front up (render_build_v2.sh)
        // waypoints 3 to 8's windows (scenes.js)
        hummingbird: 'creatures/hummingbird.svg', seahare: 'creatures/seahare.svg', toad: 'creatures/toad.svg',
        tick: 'creatures/tick.svg', ant: 'creatures/ant.svg', lamprey: 'creatures/lamprey.svg'
      };
      Object.keys(src).forEach((k) => { images[k] = new Image(); images[k].src = K().art(src[k]); });
    }
    return images;
  };
  // the windows running on the page now; stopped when the page changes
  let trays = [];
  W.stopTrays = function () { trays.forEach((t) => t.pause()); trays = []; };
  W.setTrays = function (list) { W.stopTrays(); trays = list; };
  window.addEventListener('hashchange', W.stopTrays);
  // a window: a creature (who) in its habitat, with any settings (wire, wiring)
  W.tray = function (id, who, settings) {
    // waypoints 1 and 2's trays (tray.js), or a later waypoint's scene (scenes.js)
    const Win = window.Scene && window.Scene.has(who) ? window.Scene : window.Tray;
    const t = new Win(K().$(id), who, W.images());
    if (settings) { Object.assign(t, settings); t.reset(); t.draw(); }
    // a drawing still loading: draw the window again when it arrives, so the creature
    // shows before Play (2026-12-03: the hatchling's window looked empty)
    Object.values(W.images()).forEach((im) => {
      if (!im.complete) { im.addEventListener('load', () => { if (!t.playing) { t.draw(); } }, { once: true }); }
    });
    return t;
  };
  // a Play / Pause tag for the windows on the page
  W.playTag = function (id, T) {
    const btn = K().$(id);
    if (!btn) { return; }
    const show = (on, word) => { btn.textContent = word; btn.setAttribute('aria-pressed', on); };
    // a window run by runs stops itself at each run's end: the button then says Next, and
    // after the last run Play, for a fresh start (owner, 2026-12-21)
    trays.forEach((t) => { t.onWait = (w) => show(false, w === 'last' ? T.play : (T.nextRun || T.play)); });
    btn.onclick = () => {
      const t0 = trays[0];
      if (t0 && t0.waiting) { trays.forEach((t) => t.next()); show(true, T.pause); return; }
      const on = !(t0 && t0.playing);
      trays.forEach((t) => (on ? t.play() : t.pause()));
      show(on, on ? T.pause : T.play);
    };
  };

  // ---------- small pieces ----------
  // a running head in the page's top corner, as in a notebook: "Waypoint 1 · 2 of 7 · ..."
  W.stepBar = function (runhead, steps, n) {
    const e = K().esc;
    return `<p class="runhead">${e(runhead)} · ${n} ${e(window.GUIDE.of || 'of')} ${steps.length} · ${e(steps[n - 1])}</p>`;
  };
  W.head = function (text, dated) {
    const e = K().esc;
    return `<h2 class="head"><span>${e(text)}</span>${dated ? `<span class="date">${e(K().today())}</span>` : ''}</h2><span class="uline" aria-hidden="true"></span>`;
  };
  W.slip = (text) => `<div class="slip">${K().esc(text)}</div>`;
  W.windowHTML = function (id, label) {
    // the caption above the window, at reading size (owner, 2026-12-21: below it, small
    // capitals on the dot grid were hard to read; the window then sits by its Play button)
    return `<figure class="window"><figcaption>${K().esc(label)}</figcaption><canvas id="${id}" aria-label="${K().esc(label)}"></canvas></figure>`;
  };
  // a window with a drawing in it, for a waypoint whose moving window is not made yet
  // (2026-12-03: waypoints 3 to 8 in their basic form)
  W.stillHTML = function (art, label, note) {
    const e = K().esc;
    return `<figure class="window still"><figcaption>${e(label)}</figcaption>${art ? `<img src="${K().art(art)}" alt="${e(label)}">` : ''}</figure>${note ? `<p class="pencilnote center">${e(note)}</p>` : ''}`;
  };
  // a row of answers to tick, kept in the notebook under `key`
  W.ticks = function (key, answers, now) {
    const e = K().esc;
    return `<ul class="choices row">${answers.map((a) => `<li><button type="button" class="choice ${now === a ? 'picked' : ''}" data-key="${key}" data-val="${e(a)}">${e(a)}</button></li>`).join('')}</ul>`;
  };
  W.onTicks = function (view) {
    K().$(view).querySelectorAll('[data-key]').forEach((b) => {
      b.onclick = () => { const c = {}; c[b.dataset.key] = b.dataset.val; K().save(c); K().redraw(view); };
    });
  };
  const back = (to) => `<button class="turn back" type="button" data-go="${to}">← ${K().esc(NAV().back)}</button>`;
  const next = (to, label) => `<button class="turn" type="button" data-go="${to}">${K().esc(label)} →</button>`;
  W.back = back; W.next = next;

  // ---------- arrive: the creature, and the question ----------
  // T: { heading, sub, story, facts: [...], sketch: { art, alt, cls, labels: [[cls, [text, note]], ...] },
  //      kicker, question, ask, toWatch }
  W.arrivePage = function (o) {
    const T = o.T, e = K().esc;
    const n = ([cls, [a, b]]) => `<span class="n ${cls}">${e(a)}${b ? `<br><span class="pencilnote">${e(b)}</span>` : ''}</span>`;
    K().$(o.view).innerHTML = `<div class="spread">
      <div class="leaf left">
        ${o.runhead ? `<p class="runhead">${e(o.runhead)}</p>` : ''}
        ${W.head(T.heading, true)}
        <p class="sub">${e(T.sub)}</p>
        ${T.story ? `<div class="placeholder">${e(T.story)}</div>` : ''}
        ${T.facts.map((j) => `<p class="write">${e(j)}</p>`).join('')}
        ${back(o.back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <div class="sketch ${T.sketch.cls}">
          <img src="${K().art(T.sketch.art)}" alt="${e(T.sketch.alt)}">
          ${T.sketch.labels.map(n).join('')}
        </div>
        <div class="mystery"><div class="kicker">${e(T.kicker)}</div>
          <p class="write big">${e(T.question)}</p><p class="write big pen">${e(T.ask)}</p></div>
        ${next(o.next, T.toWatch)}
        <span class="pageno"></span>
      </div>
    </div>`;
  };

  // ---------- 1 · Watch: one creature, in its habitat ----------
  // o.sim(canvasId) makes the window's creature
  W.watchPage = function (o) {
    const T = o.T, e = K().esc, id = o.view + '-win';
    K().$(o.view).innerHTML = `<div class="spread">
      <div class="leaf left">
        ${o.bar}
        ${W.head(T.heading)}
        <p class="write">${e(T.text)}</p>
        <p class="pencilnote">${e(T.note)}</p>
        ${back(o.back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${o.sim ? `<div class="habitat">${W.windowHTML(id, T.window)}</div>
        <p class="center"><button class="tag" type="button" id="${id}-play" aria-pressed="false">${e(T.play)}</button></p>`
          : `<div class="habitat">${W.stillHTML(o.still, T.window, T.stillNote)}</div>`}
        ${next(o.next, T.next)}
        <span class="pageno"></span>
      </div>
    </div>`;
    if (o.sim) { W.setTrays([o.sim(id)]); W.playTag(id + '-play', T); } else { W.stopTrays(); }
  };

  // ---------- 2 · What is it doing? Rank the cards ----------
  // the ranking is kept (under o.store) as { place: { card: row }, tries, show }; a card not
  // placed is in the hand ("I don't know"). show: '' | 'unranked' | 'nudge' | 'answer'
  const RANKS = {};   // view id -> its store, for the drag handlers below
  const rankNow = (store) => Object.assign({ place: {}, tries: 0, show: '' }, K().saved()[store] || {});
  function saveRank(store, r) { const c = {}; c[store] = r; K().save(c); }
  W.rankPage = function (o) {
    const T = o.T, e = K().esc, C = window.GuideCards, r = rankNow(o.store), view = o.view;
    RANKS[view] = o;
    const inRow = (row) => T.hand.filter((id) => (r.place[id] || 'hand') === row);
    const top = T.nudgeOrder.find((id) => r.place[id] === 'well') || 'none';
    let fb = '';
    if (r.show === 'unranked') {
      fb = `<p>${e(T.unranked)}</p><p class="acts"><button class="linkish" type="button" data-rank="back">${e(T.back)}</button><button class="linkish" type="button" data-rank="go">${e(T.go)}</button></p>`;
    } else if (r.show === 'nudge') {
      fb = `<p>${e(T.nudge[top])}</p><p class="pencilnote">${e(T.again)}</p>`;
    } else if (r.show === 'answer') {
      fb = `<p>${e(T.didYou)} ${e(T.because[top])}?</p><p class="said">${e(T.said)} ${e(T.answer)}</p><p class="pencilnote">${e(T.yours)}</p>`;
    }
    K().$(view).innerHTML = `<div class="spread" data-rankview="${view}">
      <div class="leaf left">
        ${o.bar}
        ${W.head(T.heading)}
        <p class="write">${e(T.text)}</p>
        <div class="hand" data-zone="hand" aria-label="${e(T.handLabel)}">${inRow('hand').map(C.mini).join('') || `<p class="pencilnote">${e(T.allRanked)}</p>`}</div>
        ${fb ? `<div class="feedback" aria-live="polite">${fb}</div>` : `<p class="pencilnote">${e(T.how)}</p>`}
        ${back(o.back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <div class="rows">${T.rows.map((row) => `<div class="rankrow" data-zone="${row.id}"><p class="name">${e(row.name)}</p>
          <div class="slot" aria-label="${e(row.name)}">${inRow(row.id).map(C.mini).join('')}</div></div>`).join('')}</div>
        <p class="right-al"><button class="linkish" type="button" data-rank="submit">${e(T.submit)}</button></p>
        ${r.tries >= 2 ? next(o.next, T.next) : ''}
        <span class="pageno"></span>
      </div>
    </div>`;
    // judge a ranking: the first time a nudge, then the answer
    const judge = () => { const n = rankNow(o.store); n.tries += 1; n.show = n.tries === 1 ? 'nudge' : 'answer'; saveRank(o.store, n); K().redraw(view); };
    K().$(view).querySelectorAll('[data-rank]').forEach((b) => {
      b.onclick = () => {
        const n = rankNow(o.store), act = b.dataset.rank;
        if (act === 'submit') {
          if (T.hand.some((id) => !n.place[id] || n.place[id] === 'hand')) { n.show = 'unranked'; saveRank(o.store, n); K().redraw(view); } else { judge(); }
        } else if (act === 'back') { n.show = ''; saveRank(o.store, n); K().redraw(view); } else { judge(); }
      };
    });
  };
  // moving cards: drag one to a row (or back to the hand), or tap a card and then a row;
  // keys 1, 2, 3 put a focused card in a row, 0 back in the hand. Nothing is redrawn while
  // a card is held (PAW's web builder lost clicks when its lists were rebuilt mid-gesture).
  let held = null, picked = null;
  const rankViewOf = (el) => { const v = el && el.closest && el.closest('[data-rankview]'); return v ? v.dataset.rankview : null; };
  const zoneAt = (view, x, y) => {
    const el = document.elementFromPoint(x, y);
    const z = el && el.closest(`[data-rankview="${view}"] [data-zone]`);
    return z ? z.dataset.zone : null;
  };
  function moveCard(view, id, zone) {
    if (!zone || !RANKS[view]) { return; }
    const store = RANKS[view].store, n = rankNow(store);
    n.place[id] = zone; saveRank(store, n); picked = null; K().redraw(view);
  }
  document.addEventListener('pointerdown', (ev) => {
    const view = rankViewOf(ev.target);
    const m = view && ev.target.closest('.mini');
    if (!m) { return; }
    held = { view, id: m.dataset.mini, el: m, x0: ev.clientX, y0: ev.clientY, ghost: null };
  });
  document.addEventListener('pointermove', (ev) => {
    if (!held) { return; }
    if (!held.ghost && Math.hypot(ev.clientX - held.x0, ev.clientY - held.y0) > 6) {
      const rc = held.el.getBoundingClientRect(); held.dx = ev.clientX - rc.left; held.dy = ev.clientY - rc.top;
      held.ghost = held.el.cloneNode(true); held.ghost.classList.add('ghost');
      held.ghost.style.width = rc.width + 'px'; held.ghost.style.height = rc.height + 'px';
      document.body.appendChild(held.ghost); held.el.classList.add('lifted');
    }
    if (held.ghost) {
      held.ghost.style.left = (ev.clientX - held.dx) + 'px'; held.ghost.style.top = (ev.clientY - held.dy) + 'px';
      document.querySelectorAll('[data-rankview] .over').forEach((x) => x.classList.remove('over'));
      const z = zoneAt(held.view, ev.clientX, ev.clientY);
      if (z) { document.querySelector(`[data-rankview="${held.view}"] [data-zone="${z}"]`).classList.add('over'); }
    }
  });
  document.addEventListener('pointerup', (ev) => {
    if (!held) { return; }
    const h = held; held = null;
    document.querySelectorAll('[data-rankview] .over').forEach((x) => x.classList.remove('over'));
    if (h.ghost) { h.ghost.remove(); h.el.classList.remove('lifted'); moveCard(h.view, h.id, zoneAt(h.view, ev.clientX, ev.clientY)); return; }
    picked = picked === h.id ? null : h.id;
    document.querySelectorAll(`[data-rankview="${h.view}"] .mini`).forEach((x) => x.classList.toggle('sel', x.dataset.mini === picked));
  });
  document.addEventListener('click', (ev) => {
    if (!picked || !ev.target.closest || ev.target.closest('.mini')) { return; }
    const view = rankViewOf(ev.target);
    const z = view && ev.target.closest('[data-zone]');
    if (z) { moveCard(view, picked, z.dataset.zone); }
  });
  document.addEventListener('keydown', (ev) => {
    const view = rankViewOf(ev.target);
    const m = view && ev.target.closest('.mini');
    if (!m) { return; }
    const z = { 1: 'well', 2: 'some', 3: 'not', 0: 'hand' }[ev.key];
    if (z) { moveCard(view, m.dataset.mini, z); }
  });

  // ---------- 3 · Can Val do that? (predict, before building) ----------
  // o.keys: { guess, wire }: where the two answers are kept
  W.canvalPage = function (o) {
    const T = o.T, e = K().esc, sv = K().saved();
    K().$(o.view).innerHTML = `<div class="spread">
      <div class="leaf left">
        ${o.bar}
        ${W.head(T.heading)}
        <p class="write">${e(T.text)}</p>
        <p class="write big">${e(T.ask)}</p>
        ${W.ticks(o.keys.guess, T.answers, sv[o.keys.guess])}
        ${back(o.back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <p class="write">${e(T.wireAsk)}</p>
        ${W.ticks(o.keys.wire, T.wires, sv[o.keys.wire])}
        ${sv[o.keys.guess] && sv[o.keys.wire] ? `<p class="write pen big">${e(T.then)}</p>${next(o.next, T.toBuild)}` : ''}
        <span class="pageno"></span>
      </div>
    </div>`;
    W.onTicks(o.view);
  };

  // ---------- trials: predict, then mark three runs ----------
  // kept under 'trials' by trial id (ids are unique across the guide)
  W.trialHTML = function (t, T) {
    const e = K().esc, r = (K().saved().trials || {})[t.id] || { tally: {} };
    const pick = T.where.map((w) => `<button type="button" class="pick ${r.pred === w ? 'picked' : ''}" data-trial="${t.id}" data-pred="${e(w)}">${e(w)}</button>`).join('');
    const tal = T.where.map((w) => { const k = r.tally[w] || 0; return `<button type="button" class="pick" data-trial="${t.id}" data-tally="${e(w)}" aria-label="${e(T.runLabel || 'add a run where Val stopped')} ${e(w)}">${e(w)} <b class="marks">${'|'.repeat(k) || '·'}</b></button>`; }).join('');
    return `<div class="trial"><p class="write"><b>${e(t.what)}</b> <span class="pencilnote">${e(t.why)}</span></p>
      <div class="row"><span class="lbl">${e(T.cols[1])}</span>${pick}</div>
      <div class="row"><span class="lbl">${e(T.cols[2])}</span>${tal}</div></div>`;
  };
  W.onTrials = function (view) {
    K().$(view).querySelectorAll('[data-trial]').forEach((b) => {
      b.onclick = () => {
        const all = K().saved().trials || {};
        const r = all[b.dataset.trial] || { tally: {} };
        if (b.dataset.pred) { r.pred = b.dataset.pred; }
        if (b.dataset.tally) {
          const total = Object.values(r.tally).reduce((a, n) => a + n, 0);
          if (total < 3) { r.tally[b.dataset.tally] = (r.tally[b.dataset.tally] || 0) + 1; }
        }
        all[b.dataset.trial] = r; K().save({ trials: all }); K().redraw(view);
      };
    });
  };

  // ---------- trials as a table of runs: predict each run, then mark what Val did ----------
  // (owner, 2026-12-21, for waypoint 4's five meetings with one box) A row per run; in each
  // row a scale of bubbles to predict and the same scale to observe. A run's observation
  // opens once it has a prediction. With every run observed, a few words compare the two.
  // Kept under 'trials' by trial id as { pred: { run: value }, obs: { run: value } }.
  W.runsHTML = function (t, T) {
    const e = K().esc, R = T.runs, r = (K().saved().trials || {})[t.id] || {};
    const pred = r.pred || {}, obs = r.obs || {};
    const nums = R.scale.map((v) => `<span>${v}</span>`).join('');
    const bubbles = (run, side, now, off) => R.scale.map((v) => {
      const on = now === v;
      return `<button type="button" class="bubble${on ? ' on' : ''}" data-runs="${t.id}" data-run="${run}" data-side="${side}" data-v="${v}"
        aria-pressed="${on}" aria-label="${e(R.cols[side === 'pred' ? 1 : 2])} ${e(R.runWord)} ${run}: ${v}"${off ? ' disabled' : ''}></button>`;
    }).join('');
    const rows = Array.from({ length: t.runs }, (_, i) => i + 1).map((run) => `<div class="runrow">
        <span class="runno">${run}</span>
        <span class="scale">${bubbles(run, 'pred', pred[run])}</span>
        <span class="scale">${bubbles(run, 'obs', obs[run], pred[run] === undefined)}</span></div>`).join('');
    const all = Array.from({ length: t.runs }, (_, i) => i + 1);
    let said = '';
    if (all.every((n) => obs[n] !== undefined)) {
      const close = all.filter((n) => Math.abs(pred[n] - obs[n]) <= 1).length;
      const less = obs[t.runs] < obs[1];
      said = `<p class="write pen">${e(R.close.replace('{n}', close).replace('{of}', t.runs))}</p>
        <p class="write">${e(less ? R.less : R.notLess)}</p>`;
    }
    return `<div class="trial runs"><p class="write"><b>${e(t.what)}</b> <span class="pencilnote">${e(R.key)}</span></p>
      <div class="runrow head"><span class="runno">${e(R.cols[0])}</span><span class="scale">${e(R.cols[1])}</span><span class="scale">${e(R.cols[2])}</span></div>
      <div class="runrow nums"><span class="runno"></span><span class="scale">${nums}</span><span class="scale">${nums}</span></div>
      ${rows}${said}</div>`;
  };
  W.onRuns = function (view) {
    K().$(view).querySelectorAll('[data-runs]').forEach((b) => {
      b.onclick = () => {
        const all = K().saved().trials || {};
        const r = all[b.dataset.runs] || {};
        const side = b.dataset.side;
        r[side] = r[side] || {};
        r[side][b.dataset.run] = Number(b.dataset.v);
        all[b.dataset.runs] = r; K().save({ trials: all }); K().redraw(view);
      };
    });
  };

  // ---------- 4 · Try it: the main experiment, on the real Val (and a simulated one) ----------
  W.tryPage = function (o) {
    const T = o.T, e = K().esc, id = o.view + '-val';
    K().$(o.view).innerHTML = `<div class="spread">
      <div class="leaf left">
        ${o.bar}
        ${W.head(T.heading)}
        <p class="write">${e(T.text)}</p>
        ${T.list.map((t) => (t.runs ? W.runsHTML(t, T) : W.trialHTML(t, T))).join('')}
        ${back(o.back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${o.sim ? `<p class="pencilnote">${e(T.noVal)}</p>
        <div class="small-window">${W.windowHTML(id, T.valWindow)}</div>
        <p class="center"><button class="tag" type="button" id="${id}-play" aria-pressed="false">${e(T.play)}</button></p>
        <div class="setup" id="${id}-setup" hidden></div>`
          : (T.noSim ? `<p class="pencilnote">${e(T.noSim)}</p>` : '')}
        ${T.realNote ? `<p class="pencilnote">${e(T.realNote)}</p>` : ''}
        ${next(o.next, T.next)}
        <span class="pageno"></span>
      </div>
    </div>`;
    if (o.sim) {
      const sim = o.sim(id);
      W.setTrays([sim]); W.playTag(id + '-play', T);
      // after the first run, the child can set the window up (setup.js, 2026-12-08)
      if (window.SetupWindow) { window.SetupWindow.attach(sim, id, o.view); }
    } else { W.stopTrays(); }
    W.onTrials(o.view); W.onRuns(o.view);
  };

  // ---------- Look inside: flip the cards; finish answering "Can Val do that?" ----------
  // o.keys: { guess (the prediction before building), final }
  W.lookPage = function (o) {
    const T = o.T, e = K().esc, sv = K().saved(), C = window.GuideCards;
    const answer = sv[o.keys.final];
    K().$(o.view).innerHTML = `<div class="spread">
      <div class="leaf left">
        ${o.bar}
        ${W.head(T.heading)}
        <p class="write">${e(T.flip)}</p>
        <div class="lookcards${T.cards.length > 2 ? ' three' : ''}">${T.cards.map((id) => C.card(id, T.found)).join('')}</div>
        ${answer ? W.slip(T.grownUp) : ''}
        ${back(o.back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${sv[o.keys.guess] ? `<p class="pencilnote">${e(T.earlier)} <b class="pen">${e(sv[o.keys.guess])}</b></p>` : ''}
        <p class="write big">${e(T.ask)}</p>
        ${W.ticks(o.keys.final, T.answers, answer)}
        ${answer ? `${T.reveal.map((x) => `<p class="write">${e(x)}</p>`).join('')}
          <p class="write pen"><b>${e(T.moral)}</b></p><p class="write">${e(T.jargon)}</p>
          ${next(o.next, T.next)}` : ''}
        <span class="pageno"></span>
      </div>
    </div>`;
    W.onTicks(o.view);
  };

  // ---------- the Field Entry; its badge opens the checklist ----------
  // kept under o.store as { observed, why, <question id>: answer }
  W.reportPage = function (o) {
    const T = o.T, e = K().esc;
    const rep = K().saved()[o.store] || {};
    const done = T.questions.every((q) => rep[q.id]);
    const keep = (k, v) => { const r = K().saved()[o.store] || {}; r[k] = v; const c = {}; c[o.store] = r; K().save(c); };
    K().$(o.view).innerHTML = `<div class="spread">
      <div class="leaf left">
        ${o.bar}
        ${W.head(T.heading)}
        <p class="sub">${e(T.sub)}</p>
        <p class="write">${e(T.observed)}</p>
        <textarea class="notes" data-note="observed" aria-label="${e(T.observed)}">${e(rep.observed || '')}</textarea>
        <p class="write">${e(T.why)}</p>
        <textarea class="notes" data-note="why" aria-label="${e(T.why)}">${e(rep.why || '')}</textarea>
        ${T.side && o.side ? `<p class="center sidetrail"><button class="tag" type="button" data-go="${o.side}">${e(T.side.link)} →</button></p>` : ''}
        ${back(o.back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${T.questions.map((q) => `<p class="write qline"><b>${e(q.q)}</b></p>${W.ticks('rq_' + q.id, T.answers, rep[q.id])}`).join('')}
        <p class="pencilnote">${e(T.rung)}</p>
        <div class="stickers">${T.badges.map((b) => (done
          ? `<button type="button" class="sticker-spot on" data-go="checklist" title="${e(T.stickerTap)}"><img src="${K().art('stickers/' + b.id + '.svg')}" alt="${e(b.sticker)}"></button>`
          : '<div class="sticker-spot" aria-hidden="true"></div>')).join('')}</div>
        <p class="pencilnote center">${e(done ? T.stickerTap : T.stickerWait)}</p>
        <div class="footnote"><img src="${K().art(T.footnoteArt)}" alt="${e(T.footnoteAlt)}"><p>${e(T.footnote)}</p></div>
        ${next(o.next, T.toMap)}
        <span class="pageno"></span>
      </div>
    </div>`;
    K().$(o.view).querySelectorAll('[data-key]').forEach((b) => {
      b.onclick = () => { keep(b.dataset.key.slice(3), b.dataset.val); K().redraw(o.view); };
    });
    K().$(o.view).querySelectorAll('[data-note]').forEach((t) => {
      t.oninput = () => keep(t.dataset.note, t.value);
    });
  };

  // ---------- how far the expedition has come ----------
  // 0 after Meet Val; then the last waypoint whose Field Entry is answered, in order
  // (waypoint 1's is kept as 'report', the others as 'report2', 'report3', ...)
  const answered = (content, store) => !!(content && content.report && content.report.questions.every((q) => (K().saved()[store] || {})[q.id]));
  W.stage = function () {
    const G = window.GUIDE;
    const entries = [[G.stop1, 'report'], [G.stop2, 'report2']].concat((G.waypoints || []).map((wp) => [wp, 'report' + wp.n]));
    let n = 0;
    while (n < entries.length && answered(entries[n][0], entries[n][1])) { n += 1; }
    return n;
  };

  // the reading order of each waypoint's spreads (for page numbers): stop1.js and stop2.js
  // add theirs, in order
  W.order = [];

  window.GuideWaypoint = W;
})();
