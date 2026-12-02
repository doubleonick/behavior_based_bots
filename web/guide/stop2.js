/* stop2.js - lays out waypoint 2 (Vehicles 2a and 2b) from content/stop2.js
   (2026-12-02). The waypoint structure twice (owner: an explicit 2a and 2b):
     2a, the flatworm:  arrive and the question; 1 Watch; 2 What is it doing? (rank the
                        cards); 3 Can Val do that?; build the two-module Val; 4 Try it
                        (same-side wires); 5 Look inside (flip Afraid);
     2b, the hatchling: arrive and the question; 1 Watch; 2 rank; 3 Can Val do that?
                        (no new parts); cross the cables, set both up again;
                        4 Try it (crossed wires);
                        5 Look inside (flip Afraid and Aggressive);
   then one Field Entry for both, whose badge opens the checklist. The pages are made by
   waypoint.js, as waypoint 1's are. No words or colours of its own. */
(function () {
  'use strict';
  const P = (window.GUIDE_PAGES = window.GUIDE_PAGES || {});
  const S = () => window.GUIDE.stop2;
  const W = () => window.GuideWaypoint;

  // the build: its spreads go between 2a's "Can Val do that?" and 2a's trials
  const BUILD = (window.GuideBuild && S().build) ? window.GuideBuild.register(S().build, 'w2a-canval', 'w2a-try', 'Waypoint 2') : [];
  // 2b's: cross the cables, set both up again; between 2b's "Can Val do that?" and its trials
  const CROSS = (window.GuideBuild && S().buildB) ? window.GuideBuild.register(S().buildB, 'w2b-canval', 'w2b-try', 'Waypoint 2 · 2b') : [];

  // each half: where its views are, where its answers are kept, its window's creature,
  // and the wiring of the simulated Val
  const HALVES = {
    a: { open: 'stop2', p: 'w2a-', who: 'flatworm', wiring: 'same', store: { rank: 'w2aRank', guess: 'w2aGuess', wire: 'w2aWire', final: 'w2aFinal' },
         backOpen: 'map', afterCanval: BUILD[0] || 'w2a-try', beforeTry: BUILD[BUILD.length - 1] || 'w2a-canval', afterLook: 'stop2b' },
    b: { open: 'stop2b', p: 'w2b-', who: 'hatchling', wiring: 'cross', store: { rank: 'w2bRank', guess: 'w2bGuess', wire: 'w2bWire', final: 'w2bFinal' },
         backOpen: 'w2a-look', afterCanval: CROSS[0] || 'w2b-try', beforeTry: CROSS[CROSS.length - 1] || 'w2b-canval', afterLook: 'report2' }
  };
  W().order.push(['stop2', 'w2a-watch', 'w2a-describe', 'w2a-canval'].concat(BUILD,
    ['w2a-try', 'w2a-look', 'stop2b', 'w2b-watch', 'w2b-describe', 'w2b-canval'], CROSS, ['w2b-try', 'w2b-look', 'report2']));

  Object.keys(HALVES).forEach((k) => {
    const H = HALVES[k], T = () => S()[k], v = (name) => H.p + name;
    const bar = (n) => W().stepBar(T().runhead, T().steps, n);
    P[H.open] = () => W().arrivePage({ view: H.open, T: T().intro, back: H.backOpen, next: v('watch') });
    P[v('watch')] = () => W().watchPage({ view: v('watch'), T: T().watch, bar: bar(1), back: H.open, next: v('describe'),
      sim: (id) => W().tray(id, H.who) });
    P[v('describe')] = () => W().rankPage({ view: v('describe'), T: T().describe, store: H.store.rank, bar: bar(2), back: v('watch'), next: v('canval') });
    P[v('canval')] = () => W().canvalPage({ view: v('canval'), T: T().canVal, keys: H.store, bar: bar(3), back: v('describe'), next: H.afterCanval });
    P[v('try')] = () => W().tryPage({ view: v('try'), T: T().trials, bar: bar(4), back: H.beforeTry, next: v('look'),
      sim: (id) => W().tray(id, 'val2', { wiring: H.wiring }) });
    P[v('look')] = () => W().lookPage({ view: v('look'), T: T().inside, keys: H.store, bar: bar(5), back: v('try'), next: H.afterLook });
  });

  // ---------- the Field Entry, for both; its badge opens the checklist ----------
  P.report2 = () => W().reportPage({ view: 'report2', T: S().report, store: 'report2',
    bar: `<p class="runhead">${window.GuideKit.esc(S().runhead)} · ${window.GuideKit.esc(S().report.heading)}</p>`, back: 'w2b-look', next: 'map' });
})();
