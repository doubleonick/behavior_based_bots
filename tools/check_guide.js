// Checks every page of the guide (2026-12-26): opens web/guide/index.html?test, visits each
// page in the testing list, and reports script errors, files that failed to load, broken
// pictures, page-turn buttons that go nowhere, and pages whose words don't fit (the page
// would need a scrollbar). Run it after changing the guide:
//
//   node tools/check_guide.js                 three screen sizes: 1366x768, 1200x820, 1024x700
//   node tools/check_guide.js 390x844         one size (a phone stacks the pages, so no scrolling check)
//
// Needs Node and Playwright with Chromium (preinstalled in the cloud sessions; on your own
// computer: npm install playwright, then npx playwright install chromium).
const path = require('path');
const { chromium } = require('playwright');

const sizes = (process.argv.slice(2).length ? process.argv.slice(2) : ['1366x768', '1200x820', '1024x700'])
  .map((s) => s.split('x').map(Number));
const url = 'file://' + path.resolve(__dirname, '..', 'web', 'guide', 'index.html') + '?test';

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const [w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    let errs = [];
    page.on('pageerror', (e) => errs.push('script error: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') { errs.push('console: ' + m.text()); } });
    page.on('requestfailed', (r) => errs.push('did not load: ' + r.url().replace(/.*web\/guide\//, '')));
    await page.goto(url);
    await page.waitForTimeout(600);
    const ids = await page.$$eval('.jumplist a', (as) => as.map((a) => a.getAttribute('href').slice(1)));
    const report = [];
    let turns = 0;
    for (const id of ids) {
      errs = [];
      await page.evaluate((v) => { location.hash = v; }, id);
      await page.waitForTimeout(300);
      const r = await page.evaluate(() => {
        const out = [];
        const view = document.querySelector('main > .view:not([hidden])');
        if (!view) { return { out: ['no page shown'], turns: 0 }; }
        if (!view.innerText.trim() && !view.querySelector('canvas,img,svg')) { out.push('empty'); }
        view.querySelectorAll('.pagebody').forEach((pb) => {
          const over = pb.scrollHeight - pb.clientHeight;
          if (over > 2) { out.push(`${pb.closest('.right') ? 'right' : 'left'} page needs scrolling (${over}px too tall)`); }
        });
        view.querySelectorAll('img').forEach((im) => { if (im.complete && !im.naturalWidth) { out.push('broken picture ' + im.getAttribute('src')); } });
        const go = view.querySelectorAll('[data-go]');
        go.forEach((b) => { const to = b.dataset.go; if (to && !document.getElementById(to)) { out.push('button to a missing page: ' + to); } });
        return { out, turns: go.length };
      });
      turns += r.turns;
      const all = r.out.concat([...new Set(errs)]);
      if (all.length) { report.push(`  ${id}: ${all.join('; ')}`); }
    }
    console.log(`${w}x${h}: ${ids.length} pages, ${turns} page-turn buttons: ${report.length ? report.length + ' with problems' : 'no problems'}`);
    if (report.length) { console.log(report.join('\n')); }
    problems += report.length;
    await page.close();
  }
  await browser.close();
  process.exit(problems ? 1 : 0);
})();
