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
    // waypoints 4 to 8 (2026-12-03, basic form): the names are placeholders (owner); the
    // fronts are drawn, not simulated (cards.js), and the backs' insides drawn later
    calm: { word: 'Calm', q: 'about the source', run: 'calm', wire: 'tires',
      does: 'Turns away from the source at first, less each time it comes, until it hardly notices.', how: 'a wire that tires' },
    choosy: { word: 'Choosy', q: 'about the source', run: 'choosy', wire: 'level',
      does: 'Likes one level best: drawn in from far, pushed off when too close, so it circles.', how: 'a nerve cell with a favourite level' },
    decisive: { word: 'Decisive', q: 'about the source', run: 'decisive', wire: 'threshold',
      does: 'Ignores the source until it is strong enough, then turns all at once.', how: 'a nerve cell with a threshold' },
    torn: { word: 'Torn', q: 'between sources', run: 'torn', wire: 'field',
      does: 'Feels several pulls at once, and goes where they add up.', how: 'arrows that add' },
    moody: { word: 'Moody', q: 'after the source', run: 'moody', wire: 'memory',
      does: 'Stays on near the source after it is gone, then roams: what it does depends on before.', how: 'a nerve cell that keeps itself on' },
    startled: { word: 'Startled', q: 'by a bump', run: 'startled', wire: 'layer',
      does: 'Whatever else is going on, a bump sends it backing away.', how: 'a layer: backs off from a bump' },
    shy: { word: 'Shy', q: 'of things close by', run: 'shy', wire: 'layer',
      does: 'Keeps off anything too close, and slides round it.', how: 'a layer: keeps its distance' },
    hungry: { word: 'Hungry', q: 'for the source', run: 'hungry', wire: 'layer',
      does: 'Heads straight for the source.', how: 'a layer: heads for the source' },
    bored: { word: 'Bored', q: 'with nothing around', run: 'bored', wire: 'layer',
      does: 'Cruises about when nothing else is going on.', how: 'a layer: cruises' }
  }
};
