/* w8Layers.js - waypoint 8's layers, the notebook's half: the cards, the mystery number
   turned into its stack, and the rules a stack must keep. The twin of the same parts of
   firmware/waypoints/W8_Layers/W8_Layers.ino (the card numbers, useMystery(), and what
   loop() decides); keep the two in step. tests/w8/run_w8.py checks both give the same
   stacks and the same wheel speeds.

   window.W8Layers (or module.exports, in Node):
     CARDS                   card number -> { word, what }, the sketch's numbers
     AFRAID ... CRUISE       the numbers by name
     stackOf(n)              the mystery's stack, top first, for n = 1..24
     problem(stack)          why a stack can't be run, or '' if it can
     feel(reading, none, full)      how much a sense feels, 0 to 1 (howMuchFelt())
     decide(stack, felt, bump)      which card drives, and each wheel's speed (loop()):
                             felt = { left, ahead, right }, bump = { msAgo, side } or null
     SETTINGS                the numbers decide() uses, the sketch's names
     line(stack) / mysteryLine(n)   what the notebook sends Val over the cable
     sketchLine(stack) / sketchMysteryLine(n)   the line pasted into the sketch instead */
(function (root) {
  'use strict';
  const NO_LAYER = 0, AFRAID = 1, REPULSED = 2, AGGRESSIVE = 3, EXPLORER = 4, CRUISE = 5;
  const CARDS = {
    1: { word: 'Afraid', what: 'of a bump' },
    2: { word: 'Repulsed', what: 'by the box' },
    3: { word: 'Aggressive', what: 'toward the lamp' },
    4: { word: 'Explorer', what: 'away from light' },
    5: { word: 'Cruise', what: 'straight ahead' }
  };
  const ALWAYS = [EXPLORER, CRUISE];      // always want the wheels: only at the bottom
  // The six ways to put three cards in order: the sketch's ORDERS, in the same order
  const ORDERS = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]];

  // useMystery(): mixed = ((n - 1) * 11) % 24; odd -> Cruise at the bottom, even -> Explorer;
  // mixed / 2 below 6 -> two cards (easy), else three (hard)
  function stackOf(n) {
    if (!(n >= 1 && n <= 24)) { return null; }
    const mixed = ((n - 1) * 11) % 24;
    const bottom = mixed % 2 === 1 ? CRUISE : EXPLORER;
    const which = Math.floor(mixed / 2);
    const cards = which < 6 ? 2 : 3;
    return ORDERS[which % 6].slice(0, cards).concat([bottom]);
  }

  // ---- What Val decides: the PROCESS part of the sketch's loop(), step by step ----
  const SETTINGS = {
    WANTS_THE_WHEELS_AT: 0.2,
    BACK_AWAY_MS: 1200, BACK_AWAY_SPEED: 0.5, BACK_AWAY_TURN: 0.2,
    ANT_CRUISE: 0.25, ANT_FORWARD_GAIN: 0.6,
    CRUISE_SPEED: 0.5
  };

  // How much Val feels between the two setup readings (howMuchFelt(), Senses tab)
  function feel(reading, none, full) {
    const span = full - none;
    if (span > -1 && span < 1) { return 0; }
    return Math.max(0, Math.min(1, (reading - none) / span));
  }

  function wantsTheWheels(card, felt, bump) {
    if (card === AFRAID) { return !!bump && bump.msAgo < SETTINGS.BACK_AWAY_MS; }
    if (card === REPULSED) { return felt.ahead > SETTINGS.WANTS_THE_WHEELS_AT; }
    if (card === AGGRESSIVE) { return felt.left > SETTINGS.WANTS_THE_WHEELS_AT || felt.right > SETTINGS.WANTS_THE_WHEELS_AT; }
    return card === EXPLORER || card === CRUISE;
  }

  // The first card from the top that wants the wheels drives them. Speeds are what the
  // sketch hands turnWheels(), which then keeps them between -1 and 1.
  function decide(stack, felt, bump) {
    let driver = NO_LAYER, left = 0, right = 0;
    for (const card of stack) {
      if (card !== NO_LAYER && wantsTheWheels(card, felt, bump)) { driver = card; break; }
    }
    if (driver === AFRAID) {
      left = -SETTINGS.BACK_AWAY_SPEED - SETTINGS.BACK_AWAY_TURN * bump.side;
      right = -SETTINGS.BACK_AWAY_SPEED + SETTINGS.BACK_AWAY_TURN * bump.side;
    }
    if (driver === REPULSED) { left = SETTINGS.ANT_CRUISE - SETTINGS.ANT_FORWARD_GAIN * felt.ahead; right = left; }
    if (driver === AGGRESSIVE) { left = felt.right; right = felt.left; }
    if (driver === EXPLORER) { left = 1 - felt.right; right = 1 - felt.left; }
    if (driver === CRUISE) { left = SETTINGS.CRUISE_SPEED; right = SETTINGS.CRUISE_SPEED; }
    return { driver, left, right };
  }

  function problem(stack) {
    if (!stack || !stack.length) { return 'no layers'; }
    if (stack.length > 4) { return 'more than four layers'; }
    for (const c of stack) { if (!CARDS[c]) { return 'a card that isn\'t one'; } }
    if (new Set(stack).size !== stack.length) { return 'a card twice'; }
    if (!ALWAYS.includes(stack[stack.length - 1])) { return 'the bottom must be Explorer or Cruise'; }
    if (stack.slice(0, -1).some(c => ALWAYS.includes(c))) { return 'Explorer or Cruise above another layer'; }
    return '';
  }

  function padded(stack) { const g = stack.slice(); while (g.length < 4) { g.push(NO_LAYER); } return g; }
  const line = stack => 'GUESS ' + padded(stack).join(' ');
  const mysteryLine = n => 'MYSTERY ' + n;
  const sketchLine = stack => 'const int GUESS[4] = {' + padded(stack).join(', ') + '};';
  const sketchMysteryLine = n => 'const int MYSTERY_NUMBER = ' + n + ';';

  const api = { CARDS, NO_LAYER, AFRAID, REPULSED, AGGRESSIVE, EXPLORER, CRUISE, ALWAYS,
                SETTINGS, stackOf, feel, decide, problem, line, mysteryLine, sketchLine, sketchMysteryLine };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; } else { root.W8Layers = api; }
})(typeof window !== 'undefined' ? window : this);
