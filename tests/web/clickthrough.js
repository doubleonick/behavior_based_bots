// Walks the guide from the cover, through the prologue, Meet Val and the button, to the map, then through stop 1, by clicks only.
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
    ['meet-val', '#meet-val .leaf.right .turn'],
    ['build-v0-1', '#build-v0-1 .leaf.right .turn'],
    ['wake', '#toMap'],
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
    await p.waitForTimeout(800);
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
    ...[1, 2, 3, 4, 5].map((k) => ['build-v1-' + k, '#build-v1-' + k + ' .leaf.right .turn']),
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
