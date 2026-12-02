/* stop1.js - lays out waypoint 1 (Vehicle 1) from content/stop1.js, in the waypoint
   structure (owner, 2026-12-02; web/OUTLINE.md): arrive (the jelly and the question);
   1 Watch (one jelly, in its sea); 2 What is it doing? (rank the cards); 3 Can Val do
   that? (predict); then build and set Val up (builds.js); 4 Try it (the main experiment);
   5 What if? (the − wire: predict, set up, run, follow-up); 6 Look inside (flip the
   cards; finish answering); 7 the Field Entry, whose badge opens the checklist. Each a
   spread. Uses app.js's helpers (GuideKit), tray.js's windows and cards.js's cards. No
   words or colours of its own. */
(function () {
  'use strict';
  const P = (window.GUIDE_PAGES = window.GUIDE_PAGES || {});
  const S = () => window.GUIDE.stop1;
  const K = () => window.GuideKit;
  const NAV = () => window.GUIDE.nav;

  // the images the trays draw
  let images = null;
  function trayImages() {
    if (!images) {
      images = { val: new Image(), louse: new Image(), jelly: new Image() };
      images.val.src = K().art(S().valArt || window.GUIDE.meetVal.valArt);   // this waypoint's own Val
      images.louse.src = K().art('creatures/woodlouse.svg');
      images.jelly.src = K().art('creatures/jelly.svg');
    }
    return images;
  }
  // trays running on the page now; stopped when the page changes
  let trays = [];
  function stopTrays() { trays.forEach((t) => t.pause()); trays = []; }
  window.addEventListener('hashchange', stopTrays);

  // a running head in the page's top corner, as in a notebook
  function stepBar(current) {
    return `<p class="runhead">${K().esc(S().runhead || 'Waypoint 1')} · ${current} ${K().esc(S().of || 'of')} ${S().steps.length} · ${K().esc(S().steps[current - 1])}</p>`;
  }
  function head(text, dated) {
    const e = K().esc;
    return `<h2 class="head"><span>${e(text)}</span>${dated ? `<span class="date">${e(K().today())}</span>` : ''}</h2><span class="uline" aria-hidden="true"></span>`;
  }
  function slip(text) { return `<div class="slip">${K().esc(text)}</div>`; }
  function windowHTML(id, label) {
    return `<figure class="window"><canvas id="${id}" aria-label="${K().esc(label)}"></canvas><figcaption>${K().esc(label)}</figcaption></figure>`;
  }
  // a row of answers to tick, kept in the notebook under `key`
  function ticks(key, answers, now) {
    return `<ul class="choices row">${answers.map((a) => `<li><button type="button" class="choice ${now === a ? 'picked' : ''}" data-key="${key}" data-val="${K().esc(a)}">${K().esc(a)}</button></li>`).join('')}</ul>`;
  }
  function onTicks(view, redraw) {
    K().$(view).querySelectorAll('[data-key]').forEach((b) => {
      b.onclick = () => { const c = {}; c[b.dataset.key] = b.dataset.val; K().save(c); redraw(); };
    });
  }
  // a Play / Pause tag for some trays
  function playTag(id, T) {
    const btn = K().$(id);
    btn.onclick = () => {
      const on = !trays[0].playing;
      trays.forEach((t) => (on ? t.play() : t.pause()));
      btn.textContent = on ? T.pause : T.play;
      btn.setAttribute('aria-pressed', on);
    };
  }

  // the build (content/builds.js, builds.js): its spreads go between "Can Val do that?"
  // and the trials
  const BUILD = (window.GuideBuild && S().build) ? window.GuideBuild.register(S().build, 'canval', 'try', 'Waypoint 1') : [];

  // ---------- arrive: the Jelly Shallows, the jellies, the mystery ----------
  P.stop1 = function () {
    const T = S().intro, e = K().esc, L = T.jellyLabels;
    const n = (cls, [a, b]) => `<span class="n ${cls}">${e(a)}${b ? `<br><span class="pencilnote">${e(b)}</span>` : ''}</span>`;
    K().$('stop1').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${head(T.heading, true)}
        <p class="sub">${e(T.sub)}</p>
        <div class="placeholder">${e(T.story)}</div>
        ${T.jellies.map((j) => `<p class="write">${e(j)}</p>`).join('')}
        <button class="turn back" type="button" data-go="map">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <div class="sketch jellysketch">
          <img src="${K().art('creatures/jelly.svg')}" alt="A jellyfish: a round bell with tentacles below">
          ${n('bell', L.bell)}${n('net', L.net)}${n('round', L.round)}
        </div>
        <div class="mystery"><div class="kicker">${e(T.mysteryKicker)}</div>
          <p class="write big">${e(T.mystery)}</p><p class="write big pen">${e(T.mysteryAsk)}</p></div>
        <button class="turn" type="button" data-go="watch">${e(T.toWatch)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
  };

  // ---------- 1 · Watch: one jelly, in its sea ----------
  P.watch = function () {
    const T = S().watch, e = K().esc;
    K().$('watch').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(1)}
        ${head(T.heading)}
        <p class="write">${e(T.text)}</p>
        <p class="pencilnote">${e(T.note)}</p>
        <button class="turn back" type="button" data-go="stop1">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <div class="habitat">${windowHTML('wJ', T.window)}</div>
        <p class="center"><button class="tag" type="button" id="playW" aria-pressed="false">${e(T.play)}</button></p>
        <button class="turn" type="button" data-go="describe">${e(T.next)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
    stopTrays();
    trays = [new window.Tray(K().$('wJ'), 'jelly', trayImages())];
    playTag('playW', T);
  };

  // ---------- 2 · What is it doing? Rank the cards ----------
  // the ranking is kept as { place: { card: row }, tries, show }; a card not placed is in
  // the hand ("I don't know"). show: '' | 'unranked' | 'nudge' | 'answer'
  const rankNow = () => Object.assign({ place: {}, tries: 0, show: '' }, K().saved().rank || {});
  function saveRank(r) { K().save({ rank: r }); }
  P.describe = function () {
    const T = S().describe, e = K().esc, C = window.GuideCards, r = rankNow();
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
    K().$('describe').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(2)}
        ${head(T.heading)}
        <p class="write">${e(T.text)}</p>
        <div class="hand" data-zone="hand" aria-label="${e(T.handLabel)}">${inRow('hand').map(C.mini).join('') || `<p class="pencilnote">${e(T.allRanked)}</p>`}</div>
        ${fb ? `<div class="feedback" aria-live="polite">${fb}</div>` : `<p class="pencilnote">${e(T.how)}</p>`}
        <button class="turn back" type="button" data-go="watch">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <div class="rows">${T.rows.map((row) => `<div class="rankrow" data-zone="${row.id}"><p class="name">${e(row.name)}</p>
          <div class="slot" aria-label="${e(row.name)}">${inRow(row.id).map(C.mini).join('')}</div></div>`).join('')}</div>
        <p class="right-al"><button class="linkish" type="button" data-rank="submit">${e(T.submit)}</button></p>
        ${r.tries >= 2 ? `<button class="turn" type="button" data-go="canval">${e(T.next)} →</button>` : ''}
        <span class="pageno"></span>
      </div>
    </div>`;
    const view = K().$('describe');
    // judge a ranking: the first time a nudge, then the answer
    const judge = () => { const n = rankNow(); n.tries += 1; n.show = n.tries === 1 ? 'nudge' : 'answer'; saveRank(n); K().redraw('describe'); };
    view.querySelectorAll('[data-rank]').forEach((b) => {
      b.onclick = () => {
        const n = rankNow(), act = b.dataset.rank;
        if (act === 'submit') {
          if (T.hand.some((id) => !n.place[id] || n.place[id] === 'hand')) { n.show = 'unranked'; saveRank(n); K().redraw('describe'); } else { judge(); }
        } else if (act === 'back') { n.show = ''; saveRank(n); K().redraw('describe'); } else { judge(); }
      };
    });
  };
  // moving cards: drag one to a row (or back to the hand), or tap a card and then a row;
  // keys 1, 2, 3 put a focused card in a row, 0 back in the hand. Nothing is redrawn while
  // a card is held (PAW's web builder lost clicks when its lists were rebuilt mid-gesture).
  let held = null, picked = null;
  const zoneAt = (x, y) => { const el = document.elementFromPoint(x, y); const z = el && el.closest('#describe [data-zone]'); return z ? z.dataset.zone : null; };
  function moveCard(id, zone) {
    if (!zone) { return; }
    const n = rankNow(); n.place[id] = zone; saveRank(n); picked = null; K().redraw('describe');
  }
  document.addEventListener('pointerdown', (ev) => {
    const m = ev.target.closest && ev.target.closest('#describe .mini'); if (!m) { return; }
    held = { id: m.dataset.mini, el: m, x0: ev.clientX, y0: ev.clientY, ghost: null };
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
      document.querySelectorAll('#describe .over').forEach((x) => x.classList.remove('over'));
      const z = zoneAt(ev.clientX, ev.clientY); if (z) { document.querySelector(`#describe [data-zone="${z}"]`).classList.add('over'); }
    }
  });
  document.addEventListener('pointerup', (ev) => {
    if (!held) { return; }
    const h = held; held = null;
    document.querySelectorAll('#describe .over').forEach((x) => x.classList.remove('over'));
    if (h.ghost) { h.ghost.remove(); h.el.classList.remove('lifted'); moveCard(h.id, zoneAt(ev.clientX, ev.clientY)); return; }
    picked = picked === h.id ? null : h.id;
    document.querySelectorAll('#describe .mini').forEach((x) => x.classList.toggle('sel', x.dataset.mini === picked));
  });
  document.addEventListener('click', (ev) => {
    if (!picked || !ev.target.closest || ev.target.closest('.mini')) { return; }
    const z = ev.target.closest('#describe [data-zone]'); if (z) { moveCard(picked, z.dataset.zone); }
  });
  document.addEventListener('keydown', (ev) => {
    const m = ev.target.closest && ev.target.closest('#describe .mini'); if (!m) { return; }
    const z = { 1: 'well', 2: 'some', 3: 'not', 0: 'hand' }[ev.key]; if (z) { moveCard(m.dataset.mini, z); }
  });

  // ---------- 3 · Can Val do that? (predict, before building) ----------
  P.canval = function () {
    const T = S().canVal, e = K().esc, sv = K().saved();
    K().$('canval').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(3)}
        ${head(T.heading)}
        <p class="write">${e(T.text)}</p>
        <p class="write big">${e(T.ask)}</p>
        ${ticks('canValGuess', T.answers, sv.canValGuess)}
        <button class="turn back" type="button" data-go="describe">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <p class="write">${e(T.wireAsk)}</p>
        ${ticks('canValWire', T.wires, sv.canValWire)}
        ${sv.canValGuess && sv.canValWire ? `<p class="write pen big">${e(T.then)}</p>
          <button class="turn" type="button" data-go="${BUILD[0] || 'try'}">${e(T.toBuild)} →</button>` : ''}
        <span class="pageno"></span>
      </div>
    </div>`;
    onTicks('canval', () => K().redraw('canval'));
  };

  // ---------- trials: predict, then mark three runs (Try it, What if?) ----------
  function trialHTML(t, T) {
    const e = K().esc, r = (K().saved().trials || {})[t.id] || { tally: {} };
    const pick = T.where.map((w) => `<button type="button" class="pick ${r.pred === w ? 'picked' : ''}" data-trial="${t.id}" data-pred="${e(w)}">${e(w)}</button>`).join('');
    const tal = T.where.map((w) => { const k = r.tally[w] || 0; return `<button type="button" class="pick" data-trial="${t.id}" data-tally="${e(w)}" aria-label="add a run where Val stopped ${e(w)}">${e(w)} <b class="marks">${'|'.repeat(k) || '·'}</b></button>`; }).join('');
    return `<div class="trial"><p class="write"><b>${e(t.what)}</b> <span class="pencilnote">${e(t.why)}</span></p>
      <div class="row"><span class="lbl">${e(T.cols[1])}</span>${pick}</div>
      <div class="row"><span class="lbl">${e(T.cols[2])}</span>${tal}</div></div>`;
  }
  function onTrials(view, redraw) {
    K().$(view).querySelectorAll('[data-trial]').forEach((b) => {
      b.onclick = () => {
        const all = K().saved().trials || {};
        const r = all[b.dataset.trial] || { tally: {} };
        if (b.dataset.pred) { r.pred = b.dataset.pred; }
        if (b.dataset.tally) {
          const total = Object.values(r.tally).reduce((a, n) => a + n, 0);
          if (total < 3) { r.tally[b.dataset.tally] = (r.tally[b.dataset.tally] || 0) + 1; }
        }
        all[b.dataset.trial] = r; K().save({ trials: all }); redraw();
      };
    });
  }

  // ---------- 4 · Try it: the main experiment ----------
  P.try = function () {
    const T = S().trials, e = K().esc;
    K().$('try').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(4)}
        ${head(T.heading)}
        <p class="write">${e(T.text)}</p>
        ${T.list.map((t) => trialHTML(t, T)).join('')}
        <button class="turn back" type="button" data-go="${BUILD[BUILD.length - 1] || 'canval'}">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <p class="pencilnote">${e(T.noVal)}</p>
        <div class="small-window">${windowHTML('tVal', T.valWindow)}</div>
        <p class="center"><button class="tag" type="button" id="playT" aria-pressed="false">${e(T.play)}</button></p>
        <button class="turn" type="button" data-go="whatif">${e(T.next)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
    stopTrays();
    trays = [new window.Tray(K().$('tVal'), 'val', trayImages())];
    playTag('playT', T);
    onTrials('try', () => K().redraw('try'));
  };

  // ---------- 5 · What if? the − wire, after the main experiment ----------
  P.whatif = function () {
    const T = S().whatIf, TR = S().trials, e = K().esc, sv = K().saved();
    const r = (sv.trials || {})[T.trial.id] || { tally: {} };
    const runs = Object.values(r.tally).reduce((a, n) => a + n, 0);
    const most = runs ? Object.keys(r.tally).sort((a, b) => r.tally[b] - r.tally[a])[0] : '';
    const open = r.pred && (runs >= 3 || sv.whatifSeen);
    K().$('whatif').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(5)}
        ${head(T.heading)}
        <p class="write">${e(T.saw)} ${sv.canValGuess ? `<b class="pen">${e(T.youSaid[sv.canValGuess] || '')}</b>` : ''}</p>
        <p class="write big">${e(T.ask)}</p>
        ${trialHTML(T.trial, TR)}
        <p class="pencilnote">${e(T.setup)}</p>
        <button class="turn back" type="button" data-go="try">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <div class="pair compact">${windowHTML('wVal', T.valWindow)}${open ? windowHTML('wJ2', T.jellyWindow) : ''}</div>
        <p class="center"><button class="tag" type="button" id="playF" aria-pressed="false">${e(T.play)}</button>
          ${r.pred && !open ? `<button class="linkish" type="button" id="seeF">${e(T.see)}</button>` : ''}</p>
        ${open ? `<p class="write"><span class="pencilnote">${e(T.youPredicted)}</span> <b class="pen">${e(r.pred)}</b> · <span class="pencilnote">${e(T.valStopped)}</span> <b>${e(most || T.notRun)}</b></p>
          <p class="write">${e(T.follow)}</p><p class="write">${e(T.jelly)}</p>
          <div class="cardline"><span class="pencilnote">${e(T.card)}</span>${window.GuideCards.mini('lazy')}</div>
          <button class="turn" type="button" data-go="look">${e(T.next)} →</button>` : ''}
        <span class="pageno"></span>
      </div>
    </div>`;
    stopTrays();
    const v = new window.Tray(K().$('wVal'), 'val', trayImages()); v.wire = -1; v.reset(); v.draw();
    trays = [v];
    if (open) { const j = new window.Tray(K().$('wJ2'), 'jelly', trayImages()); j.wire = -1; j.reset(); j.draw(); trays.push(j); }
    playTag('playF', T);
    onTrials('whatif', () => K().redraw('whatif'));
    if (K().$('seeF')) { K().$('seeF').onclick = () => { K().save({ whatifSeen: true }); K().redraw('whatif'); }; }
  };

  // ---------- 6 · Look inside: flip the cards; finish answering "Can Val do that?" ----------
  P.look = function () {
    const T = S().inside, e = K().esc, sv = K().saved(), C = window.GuideCards;
    const answer = sv.canValFinal;
    K().$('look').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(6)}
        ${head(T.heading)}
        <p class="write">${e(T.flip)}</p>
        <div class="lookcards">${T.cards.map((id) => C.card(id, T.found)).join('')}</div>
        ${answer ? slip(T.grownUp) : ''}
        <button class="turn back" type="button" data-go="whatif">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${sv.canValGuess ? `<p class="pencilnote">${e(T.earlier)} <b class="pen">${e(sv.canValGuess)}</b></p>` : ''}
        <p class="write big">${e(T.ask)}</p>
        ${ticks('canValFinal', T.answers, answer)}
        ${answer ? `${T.reveal.map((x) => `<p class="write">${e(x)}</p>`).join('')}
          <p class="write pen"><b>${e(T.moral)}</b></p><p class="write">${e(T.jargon)}</p>
          <button class="turn" type="button" data-go="report">${e(T.next)} →</button>` : ''}
        <span class="pageno"></span>
      </div>
    </div>`;
    onTicks('look', () => K().redraw('look'));
  };

  // ---------- 7 · the Field Entry; its badge opens the checklist ----------
  P.report = function () {
    const T = S().report, e = K().esc;
    const rep = K().saved().report || {};
    const done = T.questions.every((q) => rep[q.id]);
    K().$('report').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(7)}
        ${head(T.heading)}
        <p class="sub">${e(T.sub)}</p>
        <p class="write">${e(T.observed)}</p>
        <textarea class="notes" data-note="observed" aria-label="${e(T.observed)}">${e(rep.observed || '')}</textarea>
        <p class="write">${e(T.why)}</p>
        <textarea class="notes" data-note="why" aria-label="${e(T.why)}">${e(rep.why || '')}</textarea>
        <button class="turn back" type="button" data-go="look">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${T.questions.map((q) => `<p class="write qline"><b>${e(q.q)}</b></p>${ticks('rq_' + q.id, T.answers, rep[q.id])}`).join('')}
        <p class="pencilnote">${e(T.rung)}</p>
        ${done ? `<button type="button" class="sticker-spot on" data-go="checklist" title="${e(T.stickerTap)}"><img src="${K().art('stickers/jelly.svg')}" alt="${e(T.sticker)}"></button><p class="pencilnote center">${e(T.stickerTap)}</p>`
          : `<div class="sticker-spot">${e(T.stickerWait)}</div>`}
        <div class="footnote"><img src="${K().art('creatures/woodlouse.svg')}" alt="${e(T.footnoteAlt)}"><p>${e(T.footnote)}</p></div>
        <button class="turn" type="button" data-go="map">${e(T.toMap)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
    K().$('report').querySelectorAll('[data-key]').forEach((b) => {
      b.onclick = () => { const r = K().saved().report || {}; r[b.dataset.key.slice(3)] = b.dataset.val; K().save({ report: r }); K().redraw('report'); };
    });
    K().$('report').querySelectorAll('[data-note]').forEach((t) => {
      t.oninput = () => { const r = K().saved().report || {}; r[t.dataset.note] = t.value; K().save({ report: r }); };
    });
  };
})();
