// radio_e2e.js - the real W8_Layers sketch, its Bluetooth included (built for this computer as
// fake_val --radio), talked to by the two pages that use web/brain/valLink.js: the W8 bench and
// the waypoint 8 mock-up. The browser's Web Bluetooth is replaced by one that passes bytes to
// and from fake_val's stdin and stdout, at most 20 at a time.
//   node tests/w8/radio_e2e.js <fake_val> <repo root>
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const [exe, root] = process.argv.slice(2);
let failures = 0;
const check = (ok, what) => { console.log((ok ? 'ok   ' : 'FAIL ') + 'w8 radio: ' + what); if (!ok) { failures++; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const FAKE = () => {
  const from = new EventTarget(); from.startNotifications = async () => {};
  window.__fromVal = (bytes) => { from.value = new DataView(new Uint8Array(bytes).buffer); from.dispatchEvent(new Event('characteristicvaluechanged')); };
  const to = { writeValueWithResponse: async (b) => { if (b.length > 20) { throw new Error('too long'); } await window.__toVal([...b]); } };
  const device = new EventTarget(); device.name = 'Val 3F';
  window.__lose = () => { device.gatt.connected = false; device.dispatchEvent(new Event('gattserverdisconnected')); };
  device.gatt = { connected: false,
    connect: async () => { if (window.__off) { throw new Error('out of range'); } device.gatt.connected = true; await window.__toVal([1]); return { getPrimaryService: async () => ({ getCharacteristic: async (u) => u.startsWith('6e400002') ? to : from }) }; },
    disconnect: () => { window.__toVal([2]); window.__lose(); } };
  Object.defineProperty(navigator, 'bluetooth', { configurable: true, value: { requestDevice: async () => { if (window.__nobody) { const e = new Error('none'); e.name = 'NotFoundError'; throw e; } return device; } } });
};

async function open(browser, file, args) {
  const V = { heard: '', wrote: '' }, page = await browser.newPage(), errors = [];
  V.start = (a) => { const val = spawn(exe, ['--radio'].concat(a || []), { stdio: ['pipe', 'pipe', 'inherit'] }); V.val = val; val.stdin.on('error', () => {});
    val.stdout.on('data', (d) => { V.heard += d; for (let k = 0; k < d.length; k += 20) { page.evaluate((b) => window.__fromVal(b), [...d.subarray(k, k + 20)]).catch(() => {}); } }); };
  V.start(args); page.on('pageerror', (e) => errors.push(e.message));
  await page.exposeFunction('__toVal', (b) => { V.wrote += Buffer.from(b).toString(); V.val.stdin.write(Buffer.from(b)); });
  await page.addInitScript(FAKE); await page.goto('file://' + path.join(root, file));
  V.until = async (f, ms = 5000) => { for (let t = 0; t < ms; t += 50) { if (await f()) { return true; } await sleep(50); } return false; };
  V.sent = (line) => V.until(() => V.wrote.includes('\n' + line + '\n'));
  V.close = async () => { V.val.kill(); await page.close(); };
  return { V, page, errors };
}

async function bench(browser) {
  const { V, page, errors } = await open(browser, 'tools/w8_bench/index.html');
  const log = (t) => V.until(async () => (await page.textContent('#log')).includes(t));
  await page.evaluate(() => { window.__nobody = true; }); await page.click('#find');
  check(await log('No Val chosen'), 'bench: nobody chosen, and it says what to look for');
  await page.evaluate(() => { window.__nobody = false; }); await page.click('#find');
  check(await log('joined Val 3F'), 'bench: joins, and Val answers');
  await page.selectOption('#g0', '7'); await page.selectOption('#g1', '5'); await page.click('#sendGuess');
  check(await log('Val: running a guess: 7 5 0 0'), 'bench: a guess with a new card, In love, runs');
  await page.click('#showFelt');
  check(await log('Felt: left 0.00 ahead 0.00 right 0.00  Driving: card 5'), 'bench: a line longer than 20 letters arrives whole');
  await page.selectOption('#myst', '64'); await page.click('#sendMyst');
  check(await log('Val: running the mystery'), 'bench: mystery 64 runs');
  await sleep(1200); const after = V.heard.slice(V.heard.lastIndexOf('running the mystery'));
  check(after.includes('Felt:') && !after.includes('Driving'), 'bench: by radio too, Val never says which card drives a mystery');
  await page.evaluate(() => window.__lose());
  check(await log('Val has gone'), 'bench: losing Val is noticed');
  await page.click('#again');
  check(await V.until(async () => (await page.textContent('#log')).split('joined Val 3F').length === 3), 'bench: joined again, still running');
  check(errors.length === 0, 'bench: no script errors ' + errors.join('; '));
  await V.close();
}

async function notebook(browser) {
  const { V, page, errors } = await open(browser, 'web/mockups/guide/w8_two_rounds.html', ['--slow']);
  await page.evaluate(() => window.MOCK.go('val-meet'));
  await page.check('[value=real]'); await page.check('[value=hard]'); await page.click('#deal');
  await page.evaluate(() => { window.__nobody = true; }); await page.click('#join');
  check(await V.until(async () => (await page.textContent('#said')).startsWith('No Val chosen')) && !(await page.$('.go[data-to=val-test]')), 'notebook: no Val, so no "joined" and no way on');
  await page.evaluate(() => { window.__nobody = false; }); await page.click('#join');
  check(await V.until(async () => (await page.textContent('.pages')).includes('still learning your room')), 'notebook: Val still in setup, and it says so');
  check(await V.until(async () => !!(await page.$('.go[data-to=val-test]')), 9000), 'notebook: goes on by itself once Val is ready');
  const m = await page.evaluate(() => ({ n: window.MOCK.M.val.number, secret: window.MOCK.M.val.secret }));
  check(await V.sent('MYSTERY ' + m.n) && await V.until(() => V.heard.includes('running the mystery')), 'notebook: the mystery is running on Val');
  await page.click('.go[data-to=val-test]');
  for (let k = 0; k < 2; k++) { await page.click('[data-add]'); await page.fill(`[data-did="${k}"]`, 'a knock'); await page.fill(`[data-log="${k}"]`, 'backed off'); }
  await page.click('.go[data-to=val-guess]');
  for (const c of m.secret) { await page.click(`[data-card="${c}"]`); }
  await page.click('#run');
  check(await V.sent('GUESS ' + m.secret.join(' ')) && await V.until(() => V.heard.includes('running a guess: ' + m.secret.join(' '))), 'notebook: the guess is running on Val');
  V.wrote = '\n'; await page.click('#swap');
  check(await V.sent('MYSTERY ' + m.n), 'notebook: and back to the mystery, to compare');
  await page.evaluate(() => { window.__off = true; window.__lose(); });
  check((await page.textContent('.pages')).includes('I’ve lost Val'), 'notebook: Val lost, and it says so');
  await page.click('#rejoin');
  check(await V.until(async () => (await page.textContent('.pages')).includes('didn’t join')), 'notebook: out of reach, and it says what to try');
  await page.evaluate(() => { window.__off = false; }); V.wrote = '\n'; await page.click('#rejoin');
  check(await V.sent('MYSTERY ' + m.n) && await V.until(async () => (await page.textContent('.pages')).includes('Val is running')), 'notebook: joined again, the mystery sent again, the guess kept');
  check(errors.length === 0, 'notebook: no script errors ' + errors.join('; '));
  await V.close();
}

(async () => {
  const browser = await chromium.launch();
  try { await Promise.all([bench(browser), notebook(browser)]); } catch (e) { check(false, e.message); }
  await browser.close(); process.exit(failures ? 1 : 0);
})();
