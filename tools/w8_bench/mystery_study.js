/* mystery_study.js - can waypoint 8's stacks be told apart by watching? In simulation.

     node tools/w8_bench/mystery_study.js

   Digital Val (web/brain/w8World.js, deciding with w8Layers.js) runs each stack through
   tests a child could set up, 8 times each from slightly different starts. Two stacks
   count as told apart by a test when their paths differ by clearly more than one stack's
   own runs differ from each other. Compared only within a level: easy with easy, hard
   with hard (the explorer knows which they chose).

   What it can say: stacks that look alike HERE will almost surely look alike on the floor.
   It can't say the others will be easy on the real Val: the light, Val's shape and what
   counts as a bump are guesses (see w8World.js). */
'use strict';
const L = require('../../web/brain/w8Layers.js'), W = require('../../web/brain/w8World.js');
const RUNS = 8, SECONDS = 12, EVERY = 500, STEP = 5;
const CLEARLY_MM = 40;                    // and at least this far apart, on average

function dice(seed) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
const name = (s) => s.map((c) => L.CARDS[c].word).join(' > ');

// The tests. knock: [when Val..., side]; 'lit' = once it feels the lamp, 'box' = once it feels the box
const TESTS = {
  'nothing about':          {},
  'a lamp, to one side':    { lamps: [[420, -150]] },
  'a box ahead':            { boxes: [[450, 0, 60]] },
  'a knock from the side':  { knock: ['after 3 s', 1] },
  'a knock near the lamp':  { lamps: [[420, -150]], knock: ['lit', 1] },
  'a side knock near the box': { boxes: [[450, 0, 60]], knock: ['box', 1] },
  'a front knock near the box': { boxes: [[450, 0, 60]], knock: ['box', 0] },
  'a lamp beside the box':  { lamps: [[330, -130]], boxes: [[450, 0, 60]] },
  // set down where Val feels both at once
  'set down by the lamp, facing the box': { lamps: [[80, -150]], boxes: [[300, 0, 60]] },
  'set down by the lamp, then a knock':   { lamps: [[80, -150]], knock: ['lit', -1] },
  // right at the lamp: tells In love (which stays) from cards that leave
  'set down right at the lamp, facing the box': { lamps: [[45, -15]], boxes: [[260, 0, 60]] },
  'set down right at the lamp, then a knock':   { lamps: [[45, -15]], knock: ['after 1.5 s', -1] }
};

function run(stack, test, clear, seed, seconds) {
  const r = dice(seed * 7919 + 17), off = (a) => (r() - 0.5) * 2 * a;
  const w = W.make({ stack, lamps: test.lamps, boxes: test.boxes, calibration: { clear }, wobble: 0.05, random: r,
    start: [off(10), off(10), off(0.06)] });
  const path = []; let knocked = false, since = null; const drove = new Set();
  for (let t = STEP; t <= (seconds || SECONDS) * 1000; t += STEP) {
    w.step(STEP); drove.add(w.driver);
    if (test.knock && !knocked) {
      const [when, side] = test.knock;
      const now = when === 'lit' ? Math.max(w.felt.left, w.felt.right) > 0.25 : when === 'box' ? w.felt.ahead > 0.25 : t >= (when === 'after 1.5 s' ? 1000 : 3000);
      if (now && since === null) { since = t; }
      if (since !== null && t - since >= 500) { w.knock(side); knocked = true; }
    }
    if (t % EVERY === 0) { path.push([w.x, w.y]); }
  }
  return { path, drove, x: w.x, y: w.y, ahead: w.felt.ahead, speed: Math.abs(w.left + w.right) / 2 };
}
const apart = (a, b) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;
const middle = (v) => v.sort((a, b) => a - b)[Math.floor(v.length / 2)];
const high = (v) => v.sort((a, b) => a - b)[Math.floor(v.length * 0.9)];

function study(clear) {
  console.log(`\n==== "Nothing near" set up at ${clear} mm (Repulsed drives nearer than ${Math.round(clear - 0.2 * (clear - 100))} mm, stops at ${Math.round(clear - (0.25 / 0.6) * (clear - 100))}) ====`);
  // how far from the box Val ends, with Repulsed in charge
  const end = run([L.REPULSED, L.CRUISE], { boxes: [[1500, 0, 60]] }, clear, 1, 40);
  console.log(`Repulsed > Cruise, driven at a box from 1.4 m: after 40 s Val is ${Math.round(1440 - end.x - 45)} mm from it, at ${Math.round(115 * end.speed)} mm/s`);
  const never = [], best = {};
  for (const level of [3, 4]) {
    const stacks = L.mysteries(level).map(L.stackOf);
    const paths = {};
    for (const t in TESTS) {
      paths[t] = stacks.map((s) => { const rs = []; for (let k = 0; k < RUNS; k++) { rs.push(run(s, TESTS[t], clear, k).path); }
        const own = []; rs.forEach((a, i) => rs.forEach((b, j) => { if (j > i) { own.push(apart(a, b)); } }));
        return { rs, own: high(own) }; });
    }
    const helped = {}; let pairs = 0, told = 0;
    for (let i = 0; i < stacks.length; i++) { for (let j = i + 1; j < stacks.length; j++) {
      pairs++; const by = [];
      for (const t in TESTS) {
        const A = paths[t][i], B = paths[t][j], d = [];
        A.rs.forEach((a) => B.rs.forEach((b) => d.push(apart(a, b))));
        if (middle(d) > CLEARLY_MM && middle(d) > 1.5 * Math.max(A.own, B.own)) { by.push(t); helped[t] = (helped[t] || 0) + 1; }
      }
      if (by.length) { told++; if (by.length === 1) { best[by[0]] = (best[by[0]] || 0) + 1; } } else { never.push([name(stacks[i]), name(stacks[j])]); }
    } }
    console.log(`${level === 3 ? 'Easy' : 'Hard'}: ${told} of ${pairs} pairs told apart. Pairs each test settles:`);
    for (const t in TESTS) { console.log(`   ${String(helped[t] || 0).padStart(3)}  ${t}`); }
  }
  console.log(`Pairs only one test settles: ${JSON.stringify(best)}`);
  if (never.length) { console.log('Never told apart:'); never.forEach(([a, b]) => console.log(`   ${a}   |   ${b}`)); }
}
module.exports = { run, TESTS };
if (require.main === module) {
  // node mystery_study.js [clear]: one distance, or all three at once
  if (process.argv[2]) { study(+process.argv[2]); } else {
    const { execFile } = require('child_process');
    [2000, 1200, 400].map((c) => new Promise((done) => execFile(process.execPath, [__filename, c], (e, out) => done(out || String(e)))))
      .reduce((before, one) => before.then(() => one).then((out) => process.stdout.write(out)), Promise.resolve());
  }
}
