/* The behaviour cards' words (2026-12-02): two-sided, like playing cards. The front is the
   word a behaviour looks like; the back is what it does, with the wiring drawn small.
   Nothing on a card gives it away: one ink, one pip, no waypoint, no colour by kind; the
   back's "found at" is pencilled in once the card has been met. A source is generic (any
   stimulus), as Braitenberg's sun is. The drawings are made by cards.js. Mock-up:
   web/mockups/guide/vehicle_cards.html. [Lazy] is a placeholder name (owner). */
window.GUIDE = window.GUIDE || {};
window.GUIDE.cards = {
  key: 'A source: anything Val’s sensors notice. Light, a colour, a sound, a wall up close.',
  keyWord: 'source',
  found: 'found at',
  flip: 'flip',
  // run: which path cards.js simulates; wire: the wiring drawn on the back
  list: {
    restless: { word: 'Restless', q: 'near the source', run: '1', wire: 'one+',
      does: 'The stronger the source, the faster it goes: it hurries near it, and dawdles far away.', how: 'one sensor · + excitatory · one wheel' },
    lazy: { word: 'Lazy', q: 'near the source', run: '1-', wire: 'one-',
      does: 'The stronger the source, the slower it goes: it hurries far away, and stops near it.', how: 'one sensor · − inhibitory · one wheel' },
    afraid: { word: 'Afraid', q: 'of the source', run: '2a', wire: 'same+',
      does: 'Turns away from the source: the sensor nearer it speeds up the wheel on its own side.', how: '+ excitatory · same side (ipsilateral)' },
    aggressive: { word: 'Aggressive', q: 'toward the source', run: '2b', wire: 'cross+',
      does: 'Turns toward the source, faster the closer it gets, and runs into it.', how: '+ excitatory · crossed (contralateral)' },
    love: { word: 'In love', q: 'with the source', run: '3a', wire: 'same-',
      does: 'Turns toward the source, slower and slower, and stops facing it.', how: '− inhibitory · same side (ipsilateral)' },
    explorer: { word: 'Explorer', q: 'of sources', run: '3b', wire: 'cross-',
      does: 'Slows near the source, then turns away and moves on to find another.', how: '− inhibitory · crossed (contralateral)' },
    // beyond Braitenberg (owner, 2026-12-03): the front shows the behaviour, the back the
    // mechanism; words carry intention. Waypoint 8 adds no cards: it stacks these.
    patient: { word: 'Patient', q: 'for the source', run: 'patient', wire: 'threshold',
      does: 'Does nothing at all while the source is weak. Once it is strong enough, goes for it at once.', how: 'a nerve cell with a threshold' },
    picky: { word: 'Picky', q: 'about the source', run: 'picky', wire: 'level',
      does: 'Likes one level best: drawn in from far, pushed off when too close, so it circles.', how: 'a nerve cell with a favourite level' },
    cautious: { word: 'Cautious', q: 'of a new source', run: 'cautious', wire: 'supply',
      does: 'Gives a new source a wide berth. Each time it meets it again, less so, until it goes almost straight past.', how: 'a wire whose supply runs low with use' },
    attracted: { word: 'Attracted', q: 'to the source', run: 'attracted', wire: 'pull',
      does: 'Pulled toward the source, the way a field of arrows points to it.', how: 'a pull toward the source' },
    repulsed: { word: 'Repulsed', q: 'by the source', run: 'repulsed', wire: 'push',
      does: 'Pushed away from the source, the way a field of arrows points from it.', how: 'a push away from the source' },
    equal: { word: 'Equally attracted', q: 'to two sources', run: 'equal', wire: 'field',
      does: 'Pulled by both sources at once, as hard by each: goes where the pulls add up, between them.', how: 'pulls that add' },
    persistent: { word: 'Persistent', q: 'after the source', run: 'persistent', wire: 'memory',
      does: 'Keeps at it where the source was for a while after it has gone, then roams.', how: 'a nerve cell that feeds itself' }
  }
};
