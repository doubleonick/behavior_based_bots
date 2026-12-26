/* prologue.js - lays out the prologue (content/prologue.js) as its spreads, between
   the inside cover and Meet Val: #prologue1 to #prologue4 (four since 2026-12-09). No words
   or colours of its own. In the words, **bold** and __vocabulary__ (underlined) are marked. */
(function () {
  'use strict';
  const P = (window.GUIDE_PAGES = window.GUIDE_PAGES || {});
  const K = () => window.GuideKit;

  // the words, with **bold** and __underlined__ (a word to learn) marked
  function words(text) {
    return K().esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<u>$1</u>');
  }
  function block(b) {
    const e = K().esc;
    if (b.big) { return `<p class="write big">${words(b.big)}</p>`; }
    if (b.p) { return `<p class="write">${words(b.p)}</p>`; }
    if (b.art) { return `<img class="pro-art${b.small ? ' small' : ''}${b.wide ? ' wide' : ''}" src="${K().art(b.art)}" alt="${e(b.alt)}">`; }
    // a picture with words lettered on it (x, y, w: percentages of the picture). It is as
    // wide as the page, or as the tallest the page allows (ratio: width / height)
    if (b.fig) {
      return `<figure class="pro-fig" style="--ratio:${b.ratio}${b.h ? `;--figh:${b.h}px` : ''}"><img src="${K().art(b.fig)}" alt="${e(b.alt)}">${b.labels.map((l) =>
        `<span class="pro-label${l.say ? ' say' : ''}" style="left:${l.x}%;top:${l.y}%;width:${l.w}%" aria-hidden="true">${e(l.t)}</span>`).join('')}</figure>`;
    }
    // CRASH!, in big letters of cracked rock, on a line of its own (owner, 2026-12-09)
    if (b.crash) { return `<img class="pro-crash" src="${K().art(b.crash)}" alt="${e(b.alt)}">`; }
    // a page with nothing on it but the way on (the prologue's last page)
    if (b.onward) { return `<p class="pro-onward"><button class="turn" type="button" data-go="meet-val">${e(window.GUIDE.prologue.toVal)} →</button></p>`; }
    if (b.cell) {
      return `<div class="cellsay"><img class="pro-art" src="${K().art(b.cell)}" alt="${e(b.alt)}"><p class="write pen">${words(b.say)}</p></div>`;
    }
    if (b.checks) { return `<ul class="checks">${b.checks.map((c) => `<li>${e(c)}</li>`).join('')}</ul>`; }
    return '';
  }

  function spread(n) {
    const T = window.GUIDE.prologue, S = T.spreads[n - 1], e = K().esc;
    const back = n === 1 ? 'inside' : 'prologue' + (n - 1);
    // the prologue ends on Val, the explorer: Meet Val follows it (2026-11-30)
    const next = n === T.spreads.length ? 'meet-val' : 'prologue' + (n + 1);
    const nextLabel = n === T.spreads.length ? T.toVal : T.turn;
    K().$('prologue' + n).innerHTML = `<div class="spread">
      <div class="leaf left">${S.left.map(block).join('')}
        <button class="turn back" type="button" data-go="${back}">← ${e(window.GUIDE.nav.back)}</button>
        <span class="pageno">${n * 2 - 1}</span></div>
      <div class="leaf right">${S.right.map(block).join('')}
        ${S.right.some((b) => b.onward) ? '' : `<button class="turn" type="button" data-go="${next}">${e(nextLabel)} →</button>`}
        <span class="pageno">${n * 2}</span></div>
    </div>`;
  }
  P.prologue1 = () => spread(1);
  P.prologue2 = () => spread(2);
  P.prologue3 = () => spread(3);
  P.prologue4 = () => spread(4);
})();
