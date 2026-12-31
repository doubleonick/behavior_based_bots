/* The link bench page, in a browser whose Bluetooth is faked, joined to the real
   Link_BLE_Test sketch built for this computer (argument: the program). */
const { spawn } = require('child_process'), path = require('path'), { chromium } = require('playwright');
(async () => {
  const val = spawn(process.argv[2]), errors = []; let page, rest = '', bad = 0;
  const check = (what, ok) => { console.log(`${ok ? 'ok  ' : 'FAIL'} link page: ${what}`); if (!ok) { bad++; } };
  val.stdout.on('data', (d) => { const l = (rest + d).split('\n'); rest = l.pop(); l.filter((x) => x.startsWith('NOTIFY ')).forEach((x) => page.evaluate((t) => window.fakeNotify(t), x.slice(7))); });
  const browser = await chromium.launch(); page = await browser.newPage(); page.on('pageerror', (e) => errors.push(e.message));
  await page.exposeFunction('toFakeVal', (line) => { val.stdin.write(line + '\n'); });
  await page.addInitScript(() => {
    localStorage.clear();
    const from = new EventTarget(); from.startNotifications = async () => {};
    window.fakeNotify = (t) => { if (window.deaf) { return; } from.value = new DataView(new TextEncoder().encode(t).buffer); from.dispatchEvent(new Event('characteristicvaluechanged')); };
    window.sent = [];
    const to = { writeValueWithResponse: async (b) => { const t = new TextDecoder().decode(b); window.sent.push(t); await window.toFakeVal('WRITE ' + t); } };
    const device = new EventTarget(); device.name = 'Val 3F';
    device.gatt = { connect: async () => { device.gatt.connected = true; await window.toFakeVal('JOIN'); return { getPrimaryService: async () => ({ getCharacteristic: async (u) => u.startsWith('6e400002') ? to : from }) }; },
      disconnect: () => { device.gatt.connected = false; window.toFakeVal('LEAVE'); device.dispatchEvent(new Event('gattserverdisconnected')); } };
    Object.defineProperty(navigator, 'bluetooth', { value: { requestDevice: async () => { if (window.nobody) { const e = new Error('none'); e.name = 'NotFoundError'; throw e; } return device; } } });
  });
  await page.goto('file://' + path.resolve(__dirname, '../../tools/link_bench/index.html'));
  await page.click('[data-way=ble]');
  check('no round before joining', await page.isDisabled('#start'));
  await page.evaluate(() => { window.nobody = true; }); await page.click('#join');
  check('nobody chosen: says so', (await page.textContent('#joined')).startsWith('No Val chosen'));
  await page.evaluate(() => { window.nobody = false; }); await page.click('#join');
  await page.waitForFunction(() => document.getElementById('joined').className === 'ok');
  check('the real sketch answers ASK', (await page.textContent('#joined')).includes('Link_BLE_Test, ready'));
  await page.click('#start'); await page.waitForTimeout(300);
  const n = (await page.evaluate(() => window.sent)).pop().split(' ')[1];
  check('Val got the number', (await page.textContent('#todo')).startsWith('Sent.'));
  check('the page keeps it secret', !(await page.textContent('#round')).includes(n));
  await page.fill('#shown', n); await page.press('#shown', 'Enter');
  check('right', (await page.textContent('#result')).startsWith('Right'));
  await page.click('#leave');
  check('leaving is noticed', (await page.textContent('#joined')).startsWith('Val has gone') && await page.isDisabled('#start'));
  await page.click('[data-way=picture]'); await page.click('#start');
  check('nine dots', await page.locator('#dots i').count() === 9);
  await page.click('#fail');
  await page.click('[data-way=light]'); await page.selectOption('#beat', '200'); await page.click('#start');
  const flips = await page.evaluate(() => new Promise((done) => { let was = null, c = 0; const s = document.getElementById('square'), end = performance.now() + 3000;
    (function f() { const lit = s.className === 'lit'; if (lit && was === false) { c++; } was = lit; performance.now() < end ? requestAnimationFrame(f) : done(c); })(); }));
  check(`blinks, under three a second (${flips} in 3 s)`, flips > 1 && flips < 9);
  await page.click('#fail');
  check('three rows compared', await page.locator('#table tr').count() === 3);
  check('no script errors ' + errors.join('; '), errors.length === 0);
  if (process.argv[3]) { await page.setViewportSize({ width: 900, height: 1000 }); await page.click('[data-way=picture]'); await page.click('#start'); await page.screenshot({ path: process.argv[3], fullPage: true }); }
  await browser.close(); val.kill(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('FAIL link page: ' + e.message); process.exit(1); });
