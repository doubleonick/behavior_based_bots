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
      does: 'Slows near the source, then turns away and moves on to find another.', how: '− inhibitory · crossed (contralateral)' }
  }
};
