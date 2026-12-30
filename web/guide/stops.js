/* stops.js - lays out waypoints 3 to 8 from content/waypoints.js (2026-12-03), in their
   basic form, with waypoint.js's pages as waypoints 1 and 2 are laid out.

   Each waypoint is one or more parts (3a, 3b, 3c), each with its own steps (its `flow`;
   by default Watch, What is it doing?, Can Val do that?, Try it, Look inside), then one
   Field Entry. Its views are made here, as builds.js makes the build's:
     stop{n}            the first part's arrival      w{n}{k}-{step}   a step of part k
     stop{n}{k}         a later part's arrival        w{n}{k}-build    the build (a placeholder)
     report{n}          the Field Entry
   Waypoint 8 uses the ethology variant (web/OUTLINE.md): Watch and count (an ethogram,
   and the time budget it adds up to), then What's inside this Val? (the cards in layers),
   Try it, Look inside.

   A part's watch window shows a still drawing until its moving window is made; its Try
   window runs the two-module Val when the part gives its wiring (val). No words or colours
   of its own. */
(function () {
  'use strict';
  const P = (window.GUIDE_PAGES = window.GUIDE_PAGES || {});
  const K = () => window.GuideKit;
  const W = () => window.GuideWaypoint;
  const SH = () => window.GUIDE.waypointShared;
  const FLOW = ['watch', 'describe', 'canval', 'try', 'look'];
  const main = document.querySelector('main');

  // a view's section, made once
  function section(id, label) {
    if (document.getElementById(id)) { return; }
    const sec = document.createElement('section');
    sec.className = 'view'; sec.id = id; sec.hidden = true;
    sec.setAttribute('aria-label', label);
    main.appendChild(sec);
  }
  // "Waypoint 3 · 3b · the hummingbird" -> "3b · the hummingbird"
  const title = (part) => part.intro.sub.split(' · ').slice(1).join(' · ');

  (window.GUIDE.waypoints || []).forEach((wp) => {
    const n = wp.n, report = 'report' + n;
    const open = (part) => (part === wp.parts[0] ? 'stop' + n : 'stop' + n + part.k);
    const v = (part, step) => `w${n}${part.k}-${step}`;

    // each part's views, in reading order
    const order = [];
    const views = wp.parts.map((part) => {
      const flow = part.flow || FLOW;
      const list = [open(part)];
      flow.forEach((step) => {
        list.push(v(part, step));
        // (waypoint 8 has no canval step: its content says which step the build follows)
        if (step === (part.buildAfter || 'canval') && part.build) { list.push(v(part, 'build')); }
      });
      order.push(...list);
      return list;
    });
    order.push(report);
    W().order.push(order);

    wp.parts.forEach((part, pi) => {
      const S = SH(), flow = part.flow || FLOW, list = views[pi];
      const store = { rank: `w${n}${part.k}Rank`, guess: `w${n}${part.k}Guess`, wire: `w${n}${part.k}Wire`, final: `w${n}${part.k}Final` };
      const runhead = part.runhead || wp.runhead;
      const names = flow.map((step) => S.steps[step]);
      const bar = (step) => W().stepBar(runhead, names, flow.indexOf(step) + 1);
      const heading = (step) => `${flow.indexOf(step) + 1} · ${S.steps[step]}`;
      // the page before and after each view
      const prev = (id) => { const i = list.indexOf(id); return i > 0 ? list[i - 1] : (pi > 0 ? views[pi - 1][views[pi - 1].length - 1] : 'map'); };
      const after = (id) => { const i = list.indexOf(id); return i < list.length - 1 ? list[i + 1] : (pi < wp.parts.length - 1 ? views[pi + 1][0] : report); };
      // the label on a page's "next" link: the next step, the next part, or the Field Entry
      const nextLabel = (id) => {
        const to = after(id);
        if (to === report) { return S.toReport; }
        if (pi < wp.parts.length - 1 && to === views[pi + 1][0]) { return `${S.nextTo} ${title(wp.parts[pi + 1])}`; }
        const step = to.split('-').pop();
        return step === 'build' ? `${S.nextTo} ${part.canVal.toBuild}` : `${S.nextTo} ${heading(step)}`;
      };
      // the Try window: the two-module Val in a tray (part.val), or a scene (part.valScene)
      const sim = part.val ? (id) => W().tray(id, 'val2', { wiring: part.val.wiring, wire: part.val.wire })
        : part.valScene ? (id) => W().tray(id, part.valScene) : null;
      // the Watch window: the creature's scene (part.who), or its still drawing
      const watchSim = part.who && window.Scene && window.Scene.has(part.who) ? (id) => W().tray(id, part.who) : null;

      section(open(part), `Waypoint ${n}${wp.parts.length > 1 ? part.k : ''}: ${title(part)}`);
      list.slice(1).forEach((id) => section(id, `Waypoint ${n}${part.k}: ${id.split('-').pop()}`));
      section(report, `Waypoint ${n}: Field Entry`);

      // arrive: the creature and the question
      P[open(part)] = () => W().arrivePage({ view: open(part),
        T: Object.assign({ kicker: S.kicker, toWatch: S.toWatch }, part.intro), back: prev(open(part)), next: list[1] });

      // 1 · Watch (a still drawing until the moving window is made)
      if (flow.includes('watch')) {
        const id = v(part, 'watch');
        P[id] = () => W().watchPage({ view: id, bar: bar('watch'), back: prev(id), next: after(id), still: part.still, sim: watchSim,
          T: Object.assign({ heading: heading('watch'), note: S.watchNote, stillNote: S.stillNote, play: S.play, pause: S.pause, next: nextLabel(id) }, part.watch) });
      }
      // 2 · What is it doing? rank the cards
      if (flow.includes('describe')) {
        const id = v(part, 'describe');
        P[id] = () => W().rankPage({ view: id, store: store.rank, bar: bar('describe'), back: prev(id), next: after(id),
          T: Object.assign({}, S.describe, { heading: heading('describe'), next: nextLabel(id) }, part.describe) });
      }
      // 3 · Can Val do that?
      if (flow.includes('canval')) {
        const id = v(part, 'canval');
        P[id] = () => W().canvalPage({ view: id, keys: store, bar: bar('canval'), back: prev(id), next: after(id),
          T: Object.assign({ heading: heading('canval'), answers: S.answers }, part.canVal) });
      }
      // the build: a placeholder spread until its steps are drawn (content/builds.js)
      if (list.includes(v(part, 'build'))) {
        const id = v(part, 'build');
        P[id] = () => buildPage(id, runhead, part, prev(id), after(id), nextLabel(id));
      }
      // Watch and count (the ethology variant): an ethogram and its time budget
      if (flow.includes('ethogram')) {
        const id = v(part, 'ethogram');
        P[id] = () => ethogramPage(id, part, `w${n}${part.k}Etho`, bar('ethogram'), heading('ethogram'), prev(id), after(id), nextLabel(id), watchSim, sim);
      }
      // What's inside this Val? the cards in layers (the rank page, its rows the layers)
      if (flow.includes('layers')) {
        const id = v(part, 'layers');
        P[id] = () => W().rankPage({ view: id, store: store.rank, bar: bar('layers'), back: prev(id), next: after(id),
          T: Object.assign({}, S.describe, { heading: heading('layers'), next: nextLabel(id) }, part.layers) });
      }
      // Try it
      if (flow.includes('try')) {
        const id = v(part, 'try');
        P[id] = () => W().tryPage({ view: id, bar: bar('try'), back: prev(id), next: after(id), sim,
          T: Object.assign({}, S.trials, { heading: heading('try'), play: S.play, pause: S.pause, nextRun: S.nextRun, next: nextLabel(id), valWindow: '' }, part.trials) });
      }
      // Look inside: flip the cards; finish answering
      if (flow.includes('look')) {
        const id = v(part, 'look');
        P[id] = () => W().lookPage({ view: id, keys: store, bar: bar('look'), back: prev(id), next: after(id),
          T: Object.assign({}, S.look, { heading: heading('look'), answers: S.answers, found: `waypoint ${n}`, next: nextLabel(id) }, part.inside) });
      }
    });

    // the Field Entry, for the whole waypoint; its badges open the checklist
    const last = views[views.length - 1];
    P[report] = () => W().reportPage({ view: report, store: report, back: last[last.length - 1], next: 'map',
      bar: `<p class="runhead">${K().esc(wp.runhead)} · ${K().esc(SH().report.heading)}</p>`,
      T: Object.assign({}, SH().report, { answers: SH().answers }, wp.report), side: wp.report.side ? 'side' + n : null });

    // an optional side trail beside the Field Entry (waypoint 6: Vehicle 5), opened from it
    if (wp.report.side) {
      const id = 'side' + n;
      section(id, `Waypoint ${n}: a side trail`);
      P[id] = () => sidePage(id, wp.report.side, report);
    }
  });

  // ---------- a side trail: words and a Val window; back to the Field Entry ----------
  function sidePage(id, T, report) {
    const e = K().esc, S = SH(), win = id + '-val';
    K().$(id).innerHTML = `<div class="spread">
      <div class="leaf left">
        <p class="runhead">${e(T.runhead)}</p>
        ${W().head(T.heading)}
        ${T.text.map((x) => `<p class="write">${e(x)}</p>`).join('')}
        <p class="write pen">${e(T.try)}</p>
        <p class="write">${e(T.ask)}</p>
        <textarea class="notes" data-side="${id}" aria-label="${e(T.ask)}">${e((K().saved().sides || {})[id] || '')}</textarea>
        <button class="turn back" type="button" data-go="${report}">← ${e(T.back)}</button>
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <div class="small-window">${W().windowHTML(win, T.valWindow)}</div>
        <p class="center"><button class="tag" type="button" id="${win}-play" aria-pressed="false">${e(S.play)}</button></p>
        <p class="pencilnote">${e(T.note)}</p>
        ${W().slip(T.grownUp)}
        ${W().next('map', S.report.toMap)}
        <span class="pageno"></span>
      </div>
    </div>`;
    W().setTrays([W().tray(win, T.scene)]);
    W().playTag(win + '-play', { play: S.play, pause: S.pause });
    const box = K().$(id).querySelector('[data-side]');
    box.oninput = () => { const all = K().saved().sides || {}; all[id] = box.value; K().save({ sides: all }); };
  }

  // ---------- the build: its own pages, or a placeholder until its steps are drawn ----------
  function buildPage(id, runhead, part, back, next, label) {
    const e = K().esc, B = window.GUIDE.build || {};
    // a build with its own pages (waypoint 5: setting the nerve cell) shows them here
    const own = window.GuideBuild && window.GuideBuild.spread(part.build);
    if (own) {
      K().$(id).innerHTML = `<div class="spread build">
        <div class="leaf left"><p class="runhead">${e(runhead)} · ${e(B.runheadSetup || 'Set Val up')}</p>${own[0]}
          ${W().back(back)}<span class="pageno"></span></div>
        <div class="leaf right">${own[1]}
          ${W().next(next, label)}<span class="pageno"></span></div>
      </div>`;
      return;
    }
    K().$(id).innerHTML = `<div class="spread build">
      <div class="leaf left">
        <p class="runhead">${e(runhead)} · ${e(B.runhead || 'Build Val')}</p>
        ${W().head(B.heading || 'Build Val')}
        <p class="write pen big">${e(part.canVal.then)}</p>
        <div class="placeholder">[The steps for this build come later (content/builds.js: '${e(part.build)}').]</div>
        ${W().back(back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <p class="write">${e(part.canVal.text)}</p>
        ${W().next(next, label)}
        <span class="pageno"></span>
      </div>
    </div>`;
  }

  // ---------- Watch and count: an ethogram (tally each act), and its time budget ----------
  // kept under `store` as { fish: { act: n }, val: { act: n }, most, before }
  const MAX = 12;
  // the ethogram's window lives on while the page redraws for each tally mark
  let etho = { view: null, tray: null, col: 'fish', canvas: null };
  function ethogramPage(id, part, store, bar, heading, back, next, label, fishSim, valSim) {
    const e = K().esc, S = SH(), T = part.ethogram, E = S.ethogram;
    const r = Object.assign({ fish: {}, val: {} }, K().saved()[store] || {});
    const keep = (x) => { const c = {}; c[store] = x; K().save(c); K().redraw(id); };
    const who = [['fish', T.window], ['val', T.valColumn || 'Val']];
    const total = (col) => T.acts.reduce((a, act) => a + (r[col][act] || 0), 0);
    // the time budget: each act's share of everything tallied, as one bar
    const SHADES = ['#c9dbe4', '#e8d3a2', '#cfe0c0', '#e6b9a8', '#d9cce6'];
    const budget = (col) => {
      const t = total(col);
      if (!t) { return '<div class="budget empty"></div>'; }
      return `<div class="budget">${T.acts.map((act, i) => { const k = r[col][act] || 0;
        return k ? `<span style="flex:${k};background:${SHADES[i % SHADES.length]}" title="${e(act)}: ${Math.round(100 * k / t)}%">${Math.round(100 * k / t)}%</span>` : ''; }).join('')}</div>`;
    };
    K().$(id).innerHTML = `<div class="spread">
      <div class="leaf left">
        ${bar}
        ${W().head(heading)}
        <p class="write">${e(T.text)}</p>
        ${fishSim ? `<p class="center whichwin">${who.map(([col, name], i) => `<button class="tag${i === 0 ? ' on' : ''}" type="button" data-win="${col}" aria-pressed="${i === 0}">${e(name)}</button>`).join(' ')}
          <button class="tag" type="button" id="${id}-win-play" aria-pressed="false">${e(S.play)}</button></p>
        <div class="habitat">${W().windowHTML(id + '-win', T.window)}</div>`
          : `<div class="habitat">${W().stillHTML(part.still, T.window, S.stillNote)}</div>`}
        ${W().back(back)}
        <span class="pageno"></span>
      </div>
      <div class="leaf right">
        <table class="ethogram"><thead><tr><th></th>${who.map(([, name]) => `<th>${e(name)}</th>`).join('')}</tr></thead>
          <tbody>${T.acts.map((act) => `<tr><th scope="row">${e(act)}</th>${who.map(([col]) => {
            const k = r[col][act] || 0;
            return `<td><button type="button" class="pick" data-col="${col}" data-act="${e(act)}" aria-label="${e(E.tallyLabel)}: ${e(act)}"><b class="marks">${'|'.repeat(k) || '·'}</b></button></td>`;
          }).join('')}</tr>`).join('')}
          <tr class="budgetrow"><th scope="row">${e(T.budget || 'time budget')}</th>${who.map(([col]) => `<td>${budget(col)}</td>`).join('')}</tr></tbody></table>
        <p class="write"><b>${e(E.before)}</b></p>
        ${W().ticks(store + '.before', T.before, r.before)}
        ${r.before && total('fish') ? W().next(next, label) : ''}
        <span class="pageno"></span>
      </div>
    </div>`;
    // the window: the fish, or the hidden Val (one at a time, in the same window)
    if (fishSim) {
      const show = (col) => {
        const w = id + '-win';
        K().$(w).setAttribute('aria-label', col === 'fish' ? T.window : (T.valColumn || 'Val'));
        K().$(w).parentNode.querySelector('figcaption').textContent = col === 'fish' ? T.window : (T.valColumn || 'Val');
        const t = (col === 'fish' || !valSim ? fishSim : valSim)(w);
        W().setTrays([t]);
        etho = { view: id, tray: t, col, canvas: K().$(w) };
        const btn = K().$(w + '-play'); btn.textContent = S.play; btn.setAttribute('aria-pressed', 'false');
        K().$(id).querySelectorAll('[data-win]').forEach((b) => { const on = b.dataset.win === col; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      };
      if (etho.view === id && etho.canvas) {
        // a redraw (a tally mark): put the running window back, as it was
        K().$(id + '-win').replaceWith(etho.canvas);
        K().$(id).querySelectorAll('[data-win]').forEach((b) => { const on = b.dataset.win === etho.col; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        K().$(id + '-win').parentNode.querySelector('figcaption').textContent = etho.col === 'fish' ? T.window : (T.valColumn || 'Val');
        const was = etho.tray.playing;
        W().setTrays([etho.tray]);   // (this pauses it: start it again if it was playing)
        if (was) { etho.tray.play(); }
        const btn = K().$(id + '-win-play'); btn.textContent = etho.tray.playing ? S.pause : S.play; btn.setAttribute('aria-pressed', etho.tray.playing);
      } else {
        show('fish');
      }
      W().playTag(id + '-win-play', S);
      K().$(id).querySelectorAll('[data-win]').forEach((b) => { b.onclick = () => show(b.dataset.win); });
    }
    K().$(id).querySelectorAll('[data-act]').forEach((b) => {
      b.onclick = () => {
        const col = r[b.dataset.col], act = b.dataset.act;
        col[act] = ((col[act] || 0) + 1) % (MAX + 1);   // past MAX it starts again
        keep(r);
      };
    });
    K().$(id).querySelectorAll('[data-key]').forEach((b) => {
      b.onclick = () => { r.before = b.dataset.val; keep(r); };
    });
  }
})();
