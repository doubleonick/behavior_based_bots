/* stop1.js - lays out waypoint 1 (Vehicle 1) from content/stop1.js, in the loop every
   waypoint shares (owner, 2026-12-02): arrive (the jellies and the mystery); 1 Watch
   (two jellies, + and −, and the woodlouse); 2 What are they doing?; 3 Can Val do that?
   (predict); then build and set Val up (builds.js, content/builds.js); 4 Try it (trials
   on the real Val); 5 Look inside (kinesis); 6 the Creature Report (is it an agent? can
   Val do that? is Val an agent?). Each a spread. Uses app.js's helpers (GuideKit) and
   tray.js's observation windows. No words or colours of its own. */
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

  // ---------- 1 · Watch: two jellies and the woodlouse ----------
  P.watch = function () {
    const T = S().watch, e = K().esc;
    K().$('watch').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(1)}
        ${head(T.heading)}
        <p class="write">${e(T.text)}</p>
        <div class="pair">${windowHTML('wJp', T.jellyPlus)}${windowHTML('wJm', T.jellyMinus)}</div>
        <p><button class="tag" type="button" id="playW" aria-pressed="false">${e(T.play)}</button></p>
        <button class="turn back" type="button" data-go="stop1">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${windowHTML('wLouse', T.louseWindow)}
        <p class="pencilnote">${e(T.woodlouse)}</p>
        <p class="write">${e(T.note)}</p>
        <button class="turn" type="button" data-go="describe">${e(T.next)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
    stopTrays();
    const im = trayImages();
    const jp = new window.Tray(K().$('wJp'), 'jelly', im), jm = new window.Tray(K().$('wJm'), 'jelly', im);
    jm.wire = -1; jm.reset(); jm.draw();
    trays = [jp, jm, new window.Tray(K().$('wLouse'), 'louse', im)];
    playTag('playW', T);
  };

  // ---------- 2 · What are they doing? ----------
  P.describe = function () {
    const T = S().describe, e = K().esc;
    const tries = K().saved().tries || [];
    const done = tries.length >= 2 || tries.includes('light');
    const last = T.choices.find((c) => c.id === tries[tries.length - 1]);
    const buttons = T.choices.map((c) => {
      const tried = tries.includes(c.id);
      const cls = c === last ? 'picked' : tried ? 'tried' : done ? 'spent' : '';
      return `<li><button type="button" class="choice ${cls}" data-choice="${c.id}" ${done || tried ? 'disabled' : ''}>${e(c.label)}</button></li>`;
    }).join('');
    K().$('describe').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(2)}
        ${head(T.heading)}
        <p class="write">${e(T.text)}</p>
        <ul class="choices">${buttons}</ul>
        <button class="turn back" type="button" data-go="watch">← ${e(NAV().back)}</button>
        <span class="pageno">15</span>
      </div>
      <div class="leaf right">
        ${last ? `<p class="write pen"><b>${e(T.picked)} ${e(last.label)}</b></p><p class="write">${e(last.resp)}</p>` : ''}
        ${last && !done ? `<p class="pencilnote">${e(T.tryAgain)}</p>` : ''}
        ${slip(T.grownUp)}
        ${done ? `<button class="turn" type="button" data-go="canval">${e(T.next)} →</button>` : ''}
        <span class="pageno">16</span>
      </div>
    </div>`;
    K().$('describe').querySelectorAll('[data-choice]').forEach((b) => {
      b.onclick = () => { K().save({ tries: tries.concat([b.dataset.choice]), word: b.dataset.choice }); P.describe(); };
    });
  };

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
    onTicks('canval', P.canval);
  };

  // ---------- 4 · Try it: trials on the real Val ----------
  P.try = function () {
    const T = S().trials, e = K().esc;
    const tr = K().saved().trials || {};
    // each trial: what changes; a row to predict; a row to mark the three runs
    const trial = (t) => {
      const r = tr[t.id] || { tally: {} };
      const pick = T.where.map((w) => `<button type="button" class="pick ${r.pred === w ? 'picked' : ''}" data-trial="${t.id}" data-pred="${e(w)}">${e(w)}</button>`).join('');
      const tal = T.where.map((w) => { const k = r.tally[w] || 0; return `<button type="button" class="pick" data-trial="${t.id}" data-tally="${e(w)}" aria-label="add a run where Val stopped ${e(w)}">${e(w)} <b class="marks">${'|'.repeat(k) || '·'}</b></button>`; }).join('');
      return `<div class="trial"><p class="write"><b>${e(t.what)}</b> <span class="pencilnote">${e(t.why)}</span></p>
        <div class="row"><span class="lbl">${e(T.cols[1])}</span>${pick}</div>
        <div class="row"><span class="lbl">${e(T.cols[2])}</span>${tal}</div></div>`;
    };
    K().$('try').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(4)}
        ${head(T.heading)}
        <p class="write">${e(T.text)}</p>
        ${T.list.slice(0, 2).map(trial).join('')}
        <button class="turn back" type="button" data-go="${BUILD[BUILD.length - 1] || 'canval'}">← ${e(NAV().back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        ${T.list.slice(2).map(trial).join('')}
        <p class="pencilnote">${e(T.noVal)}</p>
        <div class="small-window">${windowHTML('tVal', T.valWindow)}</div>
        <p><button class="tag" type="button" id="playT" aria-pressed="false">${e(T.play)}</button></p>
        <button class="turn" type="button" data-go="look">${e(T.next)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
    stopTrays();
    trays = [new window.Tray(K().$('tVal'), 'val', trayImages())];
    playTag('playT', T);
    K().$('try').querySelectorAll('[data-trial]').forEach((b) => {
      b.onclick = () => {
        const all = K().saved().trials || {};
        const r = all[b.dataset.trial] || { tally: {} };
        if (b.dataset.pred) { r.pred = b.dataset.pred; }
        if (b.dataset.tally) {
          const total = Object.values(r.tally).reduce((a, n) => a + n, 0);
          if (total < 3) { r.tally[b.dataset.tally] = (r.tally[b.dataset.tally] || 0) + 1; }
        }
        all[b.dataset.trial] = r; K().save({ trials: all }); P.try();
      };
    });
  };

  // ---------- 5 · Look inside ----------
  P.look = function () {
    const T = S().inside, e = K().esc;
    const word = S().describe.choices.find((c) => c.id === K().saved().word) || S().describe.choices[0];
    const answer = K().saved().lookAnswer;
    K().$('look').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(5)}
        ${head(T.heading)}
        <p class="write">${e(T.ask[0])} <b class="pen">${e(word.phrase)}</b> ${e(T.ask[1])}</p>
        <svg class="wiring" viewBox="0 0 320 120" role="img" aria-label="${e(T.sensor)} joined by a plus wire to the ${e(T.wheel)}">
          <rect x="10" y="40" width="80" height="44" rx="6" class="part"/><text x="50" y="104" class="lbl">${e(T.sensor)}</text>
          <path d="M92 62 C150 30 180 94 236 62" class="wire"/><text x="160" y="44" class="plus">+</text>
          <circle cx="266" cy="62" r="28" class="part"/><circle cx="266" cy="62" r="6" class="hub"/><text x="266" y="110" class="lbl">${e(T.wheel)}</text>
        </svg>
        <p class="yesno"><button type="button" class="choice" data-answer="yes">${e(T.yes)}</button><button type="button" class="choice" data-answer="no">${e(T.no)}</button></p>
        ${answer ? `<p class="sub">${e(answer === 'yes' ? T.answerYes : T.answerNo)}</p><p class="write pen"><b>${e(T.moral)}</b></p>${slip(T.grownUp)}` : ''}
        <button class="turn back" type="button" data-go="try">← ${e(NAV().back)}</button>
        <span class="pageno">17</span>
      </div>
      <div class="leaf right">
        ${answer ? `${T.reveal.map((r) => `<p class="write">${e(r)}</p>`).join('')}
          <p class="sub">${e(T.jellyHeading)}</p>
          <div class="jellies">${T.jellies.map((j) => `<p class="write"><img src="${K().art('creatures/jelly.svg')}" alt="">${e(j)}</p>`).join('')}</div>
          <button class="turn" type="button" data-go="report">${e(T.next)} →</button>` : ''}
        <span class="pageno">18</span>
      </div>
    </div>`;
    K().$('look').querySelectorAll('[data-answer]').forEach((b) => {
      b.onclick = () => { K().save({ lookAnswer: b.dataset.answer }); P.look(); };
    });
  };

  // ---------- 6 · the Creature Report ----------
  P.report = function () {
    const T = S().report, e = K().esc;
    const rep = K().saved().report || {};
    const done = T.questions.every((q) => rep[q.id]);
    K().$('report').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${stepBar(6)}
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
        <div class="sticker-spot ${done ? 'on' : ''}">${done ? `<img src="${K().art('stickers/jelly.svg')}" alt="${e(T.sticker)}">` : e(T.stickerWait)}</div>
        <button class="turn" type="button" data-go="map">${e(T.toMap)} →</button>
        <span class="pageno"></span>
      </div>
    </div>`;
    K().$('report').querySelectorAll('[data-key]').forEach((b) => {
      b.onclick = () => { const r = K().saved().report || {}; r[b.dataset.key.slice(3)] = b.dataset.val; K().save({ report: r }); P.report(); };
    });
    K().$('report').querySelectorAll('[data-note]').forEach((t) => {
      t.oninput = () => { const r = K().saved().report || {}; r[t.dataset.note] = t.value; K().save({ report: r }); };
    });
  };
})();
