/* stop1.js - lays out waypoint 1 (Vehicle 1) from content/stop1.js, in the waypoint
   structure (owner, 2026-12-02; web/OUTLINE.md): arrive (the jelly and the question);
   1 Watch (one jelly, in its sea); 2 What is it doing? (rank the cards); 3 Can Val do
   that? (predict); then build and set Val up (builds.js); 4 Try it (the main experiment);
   5 What if? (the − wire: predict, set up, run, follow-up); 6 Look inside (flip the
   cards; finish answering); 7 the Field Entry, whose badge opens the checklist. Each a
   spread. The pages it shares with other waypoints are made by waypoint.js; the opening
   and What if? are its own. No words or colours of its own. */
(function () {
  'use strict';
  const P = (window.GUIDE_PAGES = window.GUIDE_PAGES || {});
  const S = () => window.GUIDE.stop1;
  const K = () => window.GuideKit;
  const NAV = () => window.GUIDE.nav;

  const W = () => window.GuideWaypoint;
  const STORE = { rank: 'rank', guess: 'canValGuess', wire: 'canValWire', final: 'canValFinal', report: 'report' };
  const bar = (n) => W().stepBar(S().runhead || 'Waypoint 1', S().steps, n);
  const head = (t, d) => W().head(t, d);
  const windowHTML = (id, label) => W().windowHTML(id, label);

  // the build (content/builds.js, builds.js): its spreads go between "Can Val do that?"
  // and the trials
  const BUILD = (window.GuideBuild && S().build) ? window.GuideBuild.register(S().build, 'canval', 'try', 'Waypoint 1') : [];
  W().order.push(['stop1', 'watch', 'describe', 'canval'].concat(BUILD, ['try', 'whatif', 'look', 'report']));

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
  P.watch = () => W().watchPage({ view: 'watch', T: S().watch, bar: bar(1), back: 'stop1', next: 'describe',
    sim: (id) => W().tray(id, 'jelly') });

  // ---------- 2 · What is it doing? Rank the cards ----------
  P.describe = () => W().rankPage({ view: 'describe', T: S().describe, store: STORE.rank, bar: bar(2), back: 'watch', next: 'canval' });

  // ---------- 3 · Can Val do that? (predict, before building) ----------
  P.canval = () => W().canvalPage({ view: 'canval', T: S().canVal, keys: STORE, bar: bar(3), back: 'describe', next: BUILD[0] || 'try' });

  // ---------- 4 · Try it: the main experiment ----------
  P.try = () => W().tryPage({ view: 'try', T: S().trials, bar: bar(4), back: BUILD[BUILD.length - 1] || 'canval', next: 'whatif',
    sim: (id) => W().tray(id, 'val') });

  // ---------- 5 · What if? the − wire, after the main experiment ----------
  P.whatif = function () {
    const T = S().whatIf, TR = S().trials, e = K().esc, sv = K().saved();
    const r = (sv.trials || {})[T.trial.id] || { tally: {} };
    const runs = Object.values(r.tally).reduce((a, n) => a + n, 0);
    const most = runs ? Object.keys(r.tally).sort((a, b) => r.tally[b] - r.tally[a])[0] : '';
    const open = r.pred && (runs >= 3 || sv.whatifSeen);
    K().$('whatif').innerHTML = `<div class="spread">
      <div class="leaf left">
        ${bar(5)}
        ${head(T.heading)}
        <p class="write">${e(T.saw)} ${sv.canValGuess ? `<b class="pen">${e(T.youSaid[sv.canValGuess] || '')}</b>` : ''}</p>
        <p class="write big">${e(T.ask)}</p>
        ${W().trialHTML(T.trial, TR)}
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
    W().setTrays([W().tray('wVal', 'val', { wire: -1 })].concat(open ? [W().tray('wJ2', 'jelly', { wire: -1 })] : []));
    W().playTag('playF', T);
    W().onTrials('whatif');
    if (K().$('seeF')) { K().$('seeF').onclick = () => { K().save({ whatifSeen: true }); K().redraw('whatif'); }; }
  };

  // ---------- 6 · Look inside: flip the cards; finish answering "Can Val do that?" ----------
  P.look = () => W().lookPage({ view: 'look', T: S().inside, keys: STORE, bar: bar(6), back: 'whatif', next: 'report' });

  // ---------- 7 · the Field Entry; its badge opens the checklist ----------
  P.report = () => W().reportPage({ view: 'report', T: S().report, store: STORE.report, bar: bar(7), back: 'look', next: 'map' });
})();
