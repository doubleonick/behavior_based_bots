// Walks the guide from the cover, through the prologue and Meet Val (Val wakes up), to the map, then through waypoints 1 and 2, by clicks only.
// Run: node tests/web/clickthrough.js [width]   (Playwright with Chromium; default 1100, try 390 too)
// Walk the guide by clicking only, as a reader would; fail if any step can't be clicked.
const { chromium } = require('playwright');
(async () => {
  const path = require('path');
  const dir = path.resolve(__dirname, '../../web/guide');
  const width = +process.argv[2] || 1100;
  const b = await chromium.launch(); const errs = [];
  const p = await b.newPage({ viewport: { width, height: 900 } });
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + dir + '/index.html?reset'); await p.waitForTimeout(1200);
  const steps = [
    ['cover', '#open'],
    ['inside', '#inside [data-go="prologue1"]'],
    ['prologue1', '#prologue1 [data-go="prologue2"]'],
    ['prologue2', '#prologue2 [data-go="prologue3"]'],
    ['prologue3', '#prologue3 [data-go="meet-val"]'],
    // switch Val on: its face says hello (3.45 s), then the promise appears
    ['meet-val', '#switchOn'],
    ['meet-val', '#toMap'],
  ];
  for (const [view, sel] of steps) {
    const shown = await p.evaluate(v => !document.getElementById(v).hidden, view);
    if (!shown) { errs.push('not on ' + view); break; }
    try {
      await p.locator(sel).first().click({ timeout: 3000 });   // a real click: fails if covered
    } catch (e) {
      errs.push('could not click ' + sel + ' on ' + view);
      break;
    }
    await p.waitForTimeout(sel === '#switchOn' ? 4200 : 800);
    if (sel === '#switchOn') {
      // Val's face is lit (eyes and mouth), and the promise has appeared
      const face = await p.evaluate(() => ({
        lit: [...document.querySelectorAll('#valface i')].filter((i) => i.style.background).length,
        awake: document.getElementById('awake').classList.contains('on')
      }));
      if (face.lit < 5 || !face.awake) { errs.push('Val did not wake up: ' + JSON.stringify(face)); }
    }
  }
  const route = await p.evaluate(() => document.querySelectorAll('#map svg.route path').length);
  // then on through waypoint 1, by clicks: its opening, Watch, rank the cards, Can Val do that?, the build, Try it, What if?, Look inside, the Field Entry, the checklist
  const stop1 = [
    ['map', '#map .place.next'], ['stop1', '#stop1 .leaf.right .turn'], ['watch', '#watch .leaf.right .turn'],
    // rank the cards: tap a card, then a row; Submit (cards left over: Continue), twice
    ['describe', '[data-mini="restless"]'], ['describe', '#describe [data-zone="well"] .slot'],
    ['describe', '[data-rank="submit"]'], ['describe', '[data-rank="go"]'],
    ['describe', '[data-rank="submit"]'], ['describe', '[data-rank="go"]'], ['describe', '#describe .leaf.right .turn'],
    ['canval', '[data-key="canValGuess"]'], ['canval', '[data-key="canValWire"]'], ['canval', '#canval .leaf.right .turn'],
    // the build's spreads (content/builds.js), each turned by its corner link
    ...[1, 2, 3, 4, 5, 6].map((k) => ['build-v1-' + k, '#build-v1-' + k + ' .leaf.right .turn']),
    ['try', '[data-pred="in the dark"]'], ['try', '#try .leaf.right .turn'],
    // What if? predict the − wire, skip the runs, see the follow-up
    ['whatif', '[data-trial="t2"][data-pred="in the light"]'], ['whatif', '#seeF'], ['whatif', '#whatif .leaf.right .turn'],
    ['look', '.bcard'], ['look', '[data-key="canValFinal"]'], ['look', '#look .leaf.right .turn'],
    ['report', '[data-key="rq_jelly"]'], ['report', '[data-key="rq_canval"]'], ['report', '[data-key="rq_val"]'],
    // the badge opens the checklist
    ['report', '#report .sticker-spot'], ['checklist', '#checklist .leaf.right .turn'],
  ];
  for (const [view, sel] of stop1) {
    const shown = await p.evaluate(v => !document.getElementById(v).hidden, view);
    if (!shown) { errs.push('not on ' + view); break; }
    try {
      await p.locator(sel).first().click({ timeout: 3000 });
    } catch (e) {
      errs.push('could not click ' + sel + ' on ' + view);
      break;
    }
    await p.waitForTimeout(500);
  }
  // then waypoint 2 (2026-12-02): 2a the flatworm, the build, 2b the hatchling, one Field Entry
  const half = (h, pred) => [
    [`w2${h}-watch`, `#w2${h}-watch .leaf.right .turn`],
    [`w2${h}-describe`, `#w2${h}-describe .mini`], [`w2${h}-describe`, `#w2${h}-describe [data-zone="well"] .slot`],
    [`w2${h}-describe`, `#w2${h}-describe [data-rank="submit"]`], [`w2${h}-describe`, `#w2${h}-describe [data-rank="go"]`],
    [`w2${h}-describe`, `#w2${h}-describe [data-rank="submit"]`], [`w2${h}-describe`, `#w2${h}-describe [data-rank="go"]`],
    [`w2${h}-describe`, `#w2${h}-describe .leaf.right .turn`],
    [`w2${h}-canval`, `#w2${h}-canval [data-key="w2${h}Guess"]`], [`w2${h}-canval`, `#w2${h}-canval [data-key="w2${h}Wire"]`],
    [`w2${h}-canval`, `#w2${h}-canval .leaf.right .turn`]];
  const stop2 = [
    ['map', '#map .place.next'], ['stop2', '#stop2 .leaf.right .turn'],
    ...half('a'),
    ...[1, 2, 3].map((k) => ['build-v2-' + k, '#build-v2-' + k + ' .leaf.right .turn']),
    ['w2a-try', '#w2a-try [data-trial="a1"][data-pred="turned away"]'], ['w2a-try', '#w2a-try .leaf.right .turn'],
    ['w2a-look', '#w2a-look .bcard'], ['w2a-look', '#w2a-look [data-key="w2aFinal"]'], ['w2a-look', '#w2a-look .leaf.right .turn'],
    ['stop2b', '#stop2b .leaf.right .turn'],
    ...half('b'),
    ...[1].map((k) => ['build-v2b-' + k, '#build-v2b-' + k + ' .leaf.right .turn']),
    ['w2b-try', '#w2b-try [data-trial="b1"][data-pred="turned toward"]'], ['w2b-try', '#w2b-try .leaf.right .turn'],
    ['w2b-look', '#w2b-look .bcard'], ['w2b-look', '#w2b-look [data-key="w2bFinal"]'], ['w2b-look', '#w2b-look .leaf.right .turn'],
    ['report2', '#report2 [data-key="rq_flatworm"]'], ['report2', '#report2 [data-key="rq_hatchling"]'], ['report2', '#report2 [data-key="rq_canval"]'], ['report2', '#report2 [data-key="rq_val"]'],
    ['report2', '#report2 .sticker-spot'], ['checklist', '#checklist .leaf.right .turn'],
  ];
  if (!errs.length) {
    for (const [view, sel] of stop2) {
      const shown = await p.evaluate(v => !document.getElementById(v).hidden, view);
      if (!shown) { errs.push('not on ' + view); break; }
      try {
        await p.locator(sel).first().click({ timeout: 3000 });
      } catch (e) {
        errs.push('could not click ' + sel + ' on ' + view);
        break;
      }
      await p.waitForTimeout(400);
    }
  }
  const route2 = await p.evaluate(() => document.querySelectorAll('#map svg.route path').length);
  const kept2 = await p.evaluate(() => { const v = JSON.parse(localStorage.getItem('val-guide') || '{}'); return !!(v.report2 && v.report2.val && v.trials.a1 && v.trials.b1 && v.w2aRank && v.w2aRank.tries === 2 && v.w2bRank.tries === 2); });
  if (!kept2) { errs.push('waypoint 2 answers were not kept'); }
  if (route2 !== 3) { errs.push('route legs after waypoint 2: ' + route2); }
  // the Field Entry remembers the answer; Try it kept the prediction
  const kept = await p.evaluate(() => { const v = JSON.parse(localStorage.getItem('val-guide') || '{}'); return !!(v.report && v.report.val && v.trials && v.trials.t1 && v.trials.t1.pred && v.trials.t2 && v.rank && v.rank.tries === 2); });
  if (!kept) { errs.push('the trial prediction or the report answer was not kept'); }
  await p.waitForTimeout(400);
  const end = await p.evaluate(() => location.hash);
  const ok = errs.length === 0 && end === '#map' && route === 1;   // the checklist's corner link ends on the map; the route to waypoint 1 is drawn
  console.log((ok ? 'PASS' : 'FAIL') + ' at ' + width + 'px: ended on ' + end + ', route legs ' + route + (errs.length ? ', ' + errs.join('; ') : ''));
  await b.close();
  process.exit(ok ? 0 : 1);
})();
