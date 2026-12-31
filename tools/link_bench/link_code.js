/* link_code.js - the code the link tests use: a number from 1 to 64 as nine dots, and as
   blinks of light. The twin of numberFrom() and checkFor() in firmware/tools/Link_Picture_Test
   and Link_Light_Test; tests/link/run_link.py checks they agree.
   window.LinkCode (or module.exports, in Node):
     dots(n)          nine true / false: the first six the number, mixed; the last three a check
     blinks(n, beat)  one time round of the light message: [[light?, ms], ...] */
(function (root) {
  'use strict';
  function check(mixed) {
    let left = mixed << 3;
    for (let k = 8; k >= 3; k--) { if (left & (1 << k)) { left ^= 0b1011 << (k - 3); } }
    return left ^ 0b101;
  }
  function code(n) { const mixed = ((n - 1) * 37 + 21) & 63; return (mixed << 3) | check(mixed); }
  function dots(n) { const c = code(n); return Array.from({ length: 9 }, (_, k) => !!(c & (1 << (8 - k)))); }
  function blinks(n, beat) {
    const out = [[false, 3 * beat], [true, 5 * beat], [false, beat]];
    dots(n).forEach((d) => { out.push([true, (d ? 2 : 1) * beat], [false, beat]); });
    return out;
  }
  const api = { dots, blinks };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; } else { root.LinkCode = api; }
})(typeof window !== 'undefined' ? window : this);
