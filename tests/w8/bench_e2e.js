// bench_e2e.js - the W8 bench page talking to the real W8_Layers sketch (built for this
// computer as fake_val) over a pretend USB cable: the browser's Web Serial is replaced by
// one that passes bytes to and from fake_val's stdin and stdout.
//   node tests/w8/bench_e2e.js <fake_val> <repo root>
// Two stories: Val already running when the port opens; and Val restarting as the port
// opens (as many ESP32 boards do), with a mystery sent before it's ready.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const [exe, root] = process.argv.slice(2);
let failures = 0;
function check(ok, what) { console.log((ok ? 'ok   ' : 'FAIL ') + 'w8 cable: ' + what); if (!ok) failures++; }
const sleep = ms => new Promise(r => setTimeout(r, ms));

// a static server for the repo, so the bench loads ../../web/brain/w8Layers.js as it will on the laptop
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': file.endsWith('.js') ? 'text/javascript' : 'text/html' }); res.end(fs.readFileSync(file));
});

// what the fake browser serial looks like inside the page
const FAKE_SERIAL = () => {
  let controller = null;
  window.__fromVal = text => { if (controller) controller.enqueue(new TextEncoder().encode(text)); };
  const port = {
    readable: null, writable: null,
    async open() { await window.__openPort();
      this.readable = new ReadableStream({ start(c) { controller = c; } });
      this.writable = new WritableStream({ write(chunk) { return window.__toVal(new TextDecoder().decode(chunk)); } }); },
    async setSignals() {}, async close() { controller = null; }
  };
  Object.defineProperty(navigator, 'serial', { configurable: true, value: { requestPort: async () => port } });
};

async function story(name, restartOnOpen) {
  let val = null, heard = '';
  const page = await browser.newPage();
  const start = (hello) => { val = spawn(exe, hello ? ['--hello'] : [], { stdio: ['pipe', 'pipe', 'inherit'] });
    val.stdout.on('data', d => { const t = d.toString(); heard += t; page.evaluate(t => window.__fromVal && window.__fromVal(t), t).catch(() => {}); }); };
  start();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.exposeFunction('__toVal', text => { val.stdin.write(text); });
  await page.exposeFunction('__openPort', async () => { if (restartOnOpen) { val.kill(); await sleep(100); heard = ''; start(true); } });
  await page.addInitScript(FAKE_SERIAL);
  await page.goto(`http://localhost:${server.address().port}/tools/w8_bench/index.html`);
  for (let i = 0; i < 50 && !heard.includes('ready for a stack'); i++) { await sleep(100); }   // Val boots
  const log = () => page.$eval('#log', e => e.textContent);
  const waitFor = async (text, ms = 4000) => { for (let t = 0; t < ms; t += 100) { if ((await log()).includes(text)) return true; await sleep(100); } return false; };

  await page.click('#connect');
  if (restartOnOpen) {
    // send the mystery as soon as the port is open, before Val is ready again: the bench must hold it
    check(await waitFor('port open', 3000), `${name}: the port opens`);
    await page.selectOption('#myst', '7'); await page.click('#sendMyst');
    check(await waitFor('queued until Val is ready: MYSTERY 7', 2000), `${name}: a stack sent before Val is ready is held`);
    check(await waitFor('Val restarted (just after the port opened)'), `${name}: the restart is seen and said`);
    check(await waitFor('Val: running the mystery', 8000), `${name}: the held mystery goes once Val is ready`);
    const text = await log();
    check(text.indexOf('ready for a stack') < text.indexOf('>> MYSTERY 7'), `${name}: ...and not before`);
  } else {
    check(await waitFor('Val: W8_Layers, ready for a stack'), `${name}: ASK on connect, Val answers ready`);
    await page.selectOption('#g0', '3'); await page.selectOption('#g1', '5');
    check(!(await page.$eval('#sendGuess', b => b.disabled)), `${name}: Aggressive over Cruise is allowed`);
    await page.click('#sendGuess');
    check(await waitFor('Val: running a guess: 3 5 0 0'), `${name}: the guess runs`);
    await page.click('#showFelt');
    check(await waitFor('Driving: card 5'), `${name}: with nothing about, Cruise drives the guess`);
    await page.selectOption('#g0', '5'); await page.selectOption('#g1', '3');
    check(await page.$eval('#sendGuess', b => b.disabled), `${name}: Cruise above Aggressive isn't allowed by the notebook`);
    await page.selectOption('#g0', '3'); await page.selectOption('#g1', '6'); await page.selectOption('#g2', '5');
    check(await page.$eval('#sendGuess', b => b.disabled), `${name}: nor two cards for the lamp`);
    await page.fill('#raw', 'GUESS 9 0 0 0'); await page.click('#sendLine');
    check(await waitFor("Val: that guess has a card I don't know"), `${name}: Val refuses a card it doesn't know, and keeps its stack`);
    await page.fill('#raw', 'HELLO'); await page.click('#sendLine');
    check(await waitFor("Val: I don't know that"), `${name}: Val answers a line it doesn't know`);
    await page.selectOption('#myst', '7'); await page.click('#sendMyst');
    check(await waitFor('Val: running the mystery'), `${name}: the mystery runs`);
    const mark = heard.length; await sleep(1500);
    const after = heard.slice(heard.lastIndexOf('running the mystery'));
    check(after.includes('Felt:') && !after.includes('Driving'), `${name}: during the mystery Val never says which layer drives`);
    check(!after.includes('3 2 1') && !/MYSTERY|stack:/.test(after.replace('running the mystery', '')), `${name}: nor its stack`);
    await page.click('#ask');
    check(await waitFor('Val: W8_Layers, running a stack'), `${name}: ASK says only "running a stack"`);
    await page.click('#stop');
    check(await waitFor('Val: stopped'), `${name}: STOP`);
    void mark;
  }
  if (process.env.W8_DEBUG) { console.log(await page.$$eval('#log div', ds => ds.map(d => d.textContent).join('\n'))); }
  check(errors.length === 0, `${name}: no script errors${errors.length ? ': ' + errors.join('; ') : ''}`);
  val.kill(); await page.close();
}

let browser;
(async () => {
  await new Promise(r => server.listen(0, r));
  browser = await chromium.launch();
  try {
    await story('Val already running', false);
    await story('Val restarts as the port opens', true);
  } finally { await browser.close(); server.close(); }
  process.exit(failures ? 1 : 0);
})();
