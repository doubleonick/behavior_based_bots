/* The Try window a child sets up (2026-12-08).

   After the window's first run (the usual setup, as the waypoint's words describe it), a
   "set it up yourself" tag appears under the window. Then the child can:
     - drag Val to where it starts, and drag the little ring on the dotted line in front of
       Val to turn it;
     - drag the window's sources (lamps, boxes, strips of damp tape) about;
     - add one ("+ a lamp") or take one away (drag it out of the window);
     - put Val back where they set it, or go back to the first setup.
   Only the kinds of source the waypoint has can be added (each window's kinds(): a Tray's or
   a scene's), and the wiring stays the waypoint's. These runs are not counted in any tally.
   Once a window is unlocked it stays so (saved.sandbox[view]).

   Works with both kinds of window (tray.js's Tray and scenes.js's Scene): each keeps where
   Val starts in `place` (null = the usual way) and its sources in `src`, by kind. */
(function () {
  const SIZE = 360, R = 168, C = SIZE / 2;
  const LIMIT = { lamp: 3, box: 3, tape: 2 };     // the most of each, unless a scene says
  const TURN = 46;                                // the turn ring, this far in front of Val
  const K = () => window.GuideKit, T = () => window.GUIDE.setup;
  const dist = (x, y, p) => Math.hypot(x - p[0], y - p[1]);

  function attach(sim, id, view) {
    const kinds = sim.kinds ? sim.kinds() : null;
    if (!kinds) { return; }                       // a creature's window: watch only
    const cv = sim.cv, row = K().$(id + '-setup');
    const playBtn = K().$(id + '-play'), playWord = playBtn ? playBtn.textContent : '';
    if (!row) { return; }
    const st = { editing: false, atSetup: true, drag: null, played: 0, last: null, lastXY: null, full: false };
    let unlocked = !!(K().saved().sandbox || {})[view];
    const most = (k) => (sim.def && sim.def.max && sim.def.max[k]) || LIMIT[k];

    // ---- unlock after the first run: Val set down again (it jumps), or 20 s played ----
    function unlock() {
      if (unlocked) { return; }
      unlocked = true;
      const sb = Object.assign({}, K().saved().sandbox || {}); sb[view] = 1; K().save({ sandbox: sb });
      render();
    }
    function watch() {
      if (!sim.playing) { st.last = null; st.lastXY = null; return; }
      const now = performance.now();
      if (st.last) { st.played += (now - st.last) / 1000; }
      st.last = now;
      if (st.lastXY && st.played > 1 && Math.hypot(sim.x - st.lastXY[0], sim.y - st.lastXY[1]) > 40) { unlock(); }
      st.lastXY = [sim.x, sim.y];
      if (st.played > 20) { unlock(); }
    }

    // ---- the window, with the handles drawn over it while setting up ----
    const draw0 = sim.draw.bind(sim);
    sim.draw = function () {
      draw0(); watch();
      if (st.editing && !sim.playing && st.atSetup) { overlay(sim.ctx); }
    };
    const play0 = sim.play.bind(sim);
    sim.play = function () { st.atSetup = false; play0(); };

    function overlay(g) {
      g.save();
      g.strokeStyle = '#fff6cf'; g.lineWidth = 2; g.setLineDash([5, 4]);
      kinds.forEach((k) => (sim.src[k] || []).forEach((p) => {
        g.beginPath();
        if (k === 'tape') { g.rect(p[0] - 64, p[1] - 59, 128, 118); }
        else if (k === 'box') { g.arc(p[0], p[1], p[2] + 16, 0, Math.PI * 2); }
        else { g.arc(p[0], p[1], 22, 0, Math.PI * 2); }
        g.stroke();
      }));
      // Val's ring, and the turn ring on a dotted line in front of it
      g.beginPath(); g.arc(sim.x, sim.y, 28, 0, Math.PI * 2); g.stroke();
      const tx = sim.x + Math.cos(sim.h) * TURN, ty = sim.y + Math.sin(sim.h) * TURN;
      g.setLineDash([2, 4]); g.beginPath(); g.moveTo(sim.x + Math.cos(sim.h) * 28, sim.y + Math.sin(sim.h) * 28); g.lineTo(tx, ty); g.stroke();
      g.setLineDash([]); g.lineWidth = 3; g.beginPath(); g.arc(tx, ty, 9, 0, Math.PI * 2); g.stroke();
      g.fillStyle = 'rgba(255,246,207,.35)'; g.fill();
      g.restore();
    }

    // ---- set it up: back to the setup, where the child put things ----
    function toSetup() {
      sim.pause();
      if (playBtn) { playBtn.textContent = playWord; playBtn.setAttribute('aria-pressed', 'false'); }
      sim.reset(); st.atSetup = true; sim.draw();
    }
    // the first time anything is moved, Val's start is kept where it is now
    function keepPlace() { if (!sim.place) { sim.place = { x: sim.x, y: sim.y, h: sim.h }; } }

    function hit(x, y) {
      const tx = sim.x + Math.cos(sim.h) * TURN, ty = sim.y + Math.sin(sim.h) * TURN;
      if (Math.hypot(x - tx, y - ty) < 16) { return { what: 'turn' }; }
      if (Math.hypot(x - sim.x, y - sim.y) < 26) { return { what: 'val', dx: sim.x - x, dy: sim.y - y }; }
      for (let j = kinds.length - 1; j >= 0; j--) {
        const k = kinds[j], list = sim.src[k] || [];
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          const on = k === 'tape' ? (Math.abs(x - p[0]) < 64 && Math.abs(y - p[1]) < 59)
            : k === 'box' ? dist(x, y, p) < p[2] + 14 : dist(x, y, p) < 22;
          if (on) { return { what: k, i, dx: p[0] - x, dy: p[1] - y }; }
        }
      }
      return null;
    }
    const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * SIZE / r.width, (e.clientY - r.top) * SIZE / r.height]; };
    // keep a point inside the window's rim
    function within(x, y, edge) {
      const d = Math.hypot(x - C, y - C), m = R - edge;
      return d <= m ? [x, y] : [C + (x - C) * m / d, C + (y - C) * m / d];
    }

    cv.addEventListener('pointerdown', (e) => {
      if (!st.editing || sim.playing) { return; }
      if (!st.atSetup) { toSetup(); }
      const [x, y] = at(e), h = hit(x, y);
      if (!h) { return; }
      e.preventDefault(); keepPlace();
      st.drag = h; cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener('pointermove', (e) => {
      if (!st.drag) { return; }
      const [x, y] = at(e), d = st.drag;
      if (d.what === 'turn') {
        sim.place.h = Math.atan2(y - sim.place.y, x - sim.place.x);
      } else if (d.what === 'val') {
        const [vx, vy] = within(x + d.dx, y + d.dy, 26); sim.place.x = vx; sim.place.y = vy;
      } else {
        // a source may be dragged past the rim: let go there and it is taken away
        const p = sim.src[d.what][d.i]; p[0] = x + d.dx; p[1] = y + d.dy;
      }
      sim.reset(); sim.draw();
    });
    function drop(e) {
      const d = st.drag; if (!d) { return; }
      st.drag = null;
      if (d.what !== 'turn' && d.what !== 'val') {
        const p = sim.src[d.what][d.i];
        if (Math.hypot(p[0] - C, p[1] - C) > R) { sim.src[d.what].splice(d.i, 1); }   // out of the window: gone
        else { const q = within(p[0], p[1], 12); p[0] = q[0]; p[1] = q[1]; }
      }
      st.full = false; sim.reset(); sim.draw(); render();
      try { cv.releasePointerCapture(e.pointerId); } catch (err) { /* already let go */ }
    }
    cv.addEventListener('pointerup', drop);
    cv.addEventListener('pointercancel', drop);
    cv.style.touchAction = 'none';

    // a new source: in the open, as far as can be from Val and the others
    function add(k) {
      const list = sim.src[k] = sim.src[k] || [];
      if (list.length >= most(k)) { st.full = true; render(); return; }
      if (!st.atSetup) { toSetup(); }
      keepPlace();
      const others = [[sim.x, sim.y]];
      kinds.forEach((j) => (sim.src[j] || []).forEach((p) => others.push(p)));
      let best = [C, C], far = -1;
      for (let a = 0; a < 12; a++) {
        const p = [C + 100 * Math.cos(a * Math.PI / 6), C + 100 * Math.sin(a * Math.PI / 6)];
        const near = Math.min(...others.map((o) => dist(p[0], p[1], o)));
        if (near > far) { far = near; best = p; }
      }
      const like = (sim.defaults()[k] || [])[0];
      const p = k === 'box' ? [best[0], best[1], like ? like[2] : 20] : best;
      p.added = true;                  // the child's own: the − takes it away again
      list.push(p);
      sim.reset(); sim.draw(); render();
    }
    // take away the last one the child added (owner, 2026-12-08: anything added can be removed)
    const addedOf = (k) => (sim.src[k] || []).filter((p) => p.added).length;
    function remove(k) {
      const list = sim.src[k] || [];
      for (let i = list.length - 1; i >= 0; i--) {
        if (list[i].added) { list.splice(i, 1); break; }
      }
      if (!st.atSetup) { toSetup(); }
      st.full = false; sim.reset(); sim.draw(); render();
    }

    // ---- the tags under the window ----
    function hintText() {
      const S = T(), src = kinds.map((k) => S.names[k]);
      if (!src.length) { return S.hintVal; }
      return S.hint.replace('{things}', src.map((n) => n[0]).join(' ' + S.or + ' '))
        .replace('{thing}', src.map((n) => n[0]).join(' ' + S.or + ' '));
    }
    function render() {
      const S = T(), e = K().esc;
      row.hidden = !unlocked;
      const leaf = row.closest('.leaf');
      if (leaf) { leaf.classList.toggle('setting', st.editing); }
      if (!unlocked) { row.innerHTML = ''; return; }
      if (!st.editing) {
        row.innerHTML = `<p class="center"><button class="tag" type="button" data-s="open">${e(S.open)}</button></p>`;
      } else {
        row.innerHTML = `<p class="pencilnote">${e(hintText())} ${e(S.notTallied)}</p>
          <div class="tagrow">
            ${kinds.map((k) => `<span class="tag pair">
              <button type="button" data-s="remove" data-k="${k}" aria-label="${e(S.less[k])}"${addedOf(k) ? '' : ' disabled'}>−</button>
              <span>${e(S.names[k][0])}</span>
              <button type="button" data-s="add" data-k="${k}" aria-label="${e(S.more[k])}"${(sim.src[k] || []).length >= most(k) ? ' disabled' : ''}>+</button>
            </span>`).join('')}
            <button class="tag" type="button" data-s="again">${e(S.again)}</button>
            <button class="tag" type="button" data-s="first">${e(S.first)}</button>
            <button class="tag" type="button" data-s="done">${e(S.done)}</button>
          </div>
          ${st.full ? `<p class="pencilnote center">${e(S.full)}</p>` : ''}`;
      }
      row.querySelectorAll('[data-s]').forEach((b) => {
        b.onclick = () => {
          const what = b.dataset.s;
          if (what === 'open') { st.editing = true; toSetup(); }
          else if (what === 'done') { st.editing = false; toSetup(); }
          else if (what === 'again') { toSetup(); }
          else if (what === 'first') { sim.place = null; sim.src = sim.defaults(); st.full = false; toSetup(); }
          else if (what === 'add') { add(b.dataset.k); return; }
          else if (what === 'remove') { remove(b.dataset.k); return; }
          render();
        };
      });
    }
    render();
  }
  window.SetupWindow = { attach };
})();
