/* The guide's content for waypoint 2, Vehicles 2a and 2b (2026-12-02): words only.
   The waypoint structure (owner, 2026-12-02), run twice (owner: "an explicit 2a and 2b,
   not just a bonus"): 2a, the flatworm (same-side + wires), then 2b, the sea turtle
   hatchling (crossed + wires), then one Field Entry for both. Creatures decided
   2026-11-29. Two Val 1 modules side by side, a DLight each (unverified on Val).
   Each opening says what the creature can feel and do, never what it does (owner,
   2026-12-02: the question gives the factors, not the answer).
   Anything in [square brackets] is a placeholder for the owner to write. */

window.GUIDE = window.GUIDE || {};
window.GUIDE.stop2 = {
  place: '[Hatchling Beach]',
  runhead: 'Waypoint 2',
  // the build (content/builds.js): a second module, joined beside the first
  build: 'v2',
  // 2b's: the DLight cables swapped across, then setup x2 again
  buildB: 'v2b',

  // ================= 2a · the flatworm =================
  a: {
    runhead: 'Waypoint 2 · 2a',
    steps: ['Watch', 'What is it doing?', 'Can Val do that?', 'Try it', 'Look inside'],

    intro: {
      heading: '[Hatchling Beach]',
      sub: 'Waypoint 2 · 2a · the flatworm',
      story: '[The story for this waypoint: up the shore from the Jelly Shallows, where a little stream runs down onto the beach. The owner writes it.]',
      facts: [
        'Flatworms are some of the oldest animals with a front and a back, and a left and a right side.',
        'A flatworm glides along on its belly. It has a head end, which goes first.',
        'On its head are two eyespots, one on each side. Each feels how much light is coming from its own side.'
      ],
      sketch: { art: 'creatures/flatworm.svg', alt: 'A flatworm from above: a long flat body, a head end with two eyespots', cls: 'creaturesketch',
        labels: [['a', ['two eyespots', '(one each side)']], ['b', ['a left and a right', '']], ['c', ['the head goes first', '']]] },
      kicker: 'The question',
      question: "The flatworm's two eyespots each feel the light on their own side, and its nerves pass that on to the body it glides with.",
      ask: 'How does the flatworm respond to light coming from one side?',
      toWatch: 'go and watch'
    },

    watch: {
      heading: '1 · Watch',
      text: 'A stream bed from above, where the stream runs down to the beach. A sunbeam comes through the leaves on one side; a flat stone shades the other. Watch where the flatworm goes, and how it gets there.',
      window: 'the flatworm',
      note: 'The orange shows where it has been. The dashed shape is the stone: the flatworm can go under it.',
      play: 'Play',
      pause: 'Pause',
      next: 'next: 2 · What is it doing?'
    },

    describe: {
      heading: '2 · What is it doing?',
      text: "Rank the cards by how well you think they fit what the flatworm did. Any number can go in a row; cards that tie share a row. Leave a card here if you don't know.",
      how: 'Drag a card to a row, or tap a card and then a row.',
      hand: ['restless', 'aggressive', 'afraid', 'love'],
      best: 'afraid',
      rows: [{ id: 'well', name: 'Well suited' }, { id: 'some', name: 'Somewhat fits' }, { id: 'not', name: 'Definitely not' }],
      handLabel: 'cards not ranked yet',
      allRanked: 'Every card is ranked.',
      submit: 'Submit',
      unranked: 'Some cards have not been ranked. If you want to rank them now, press Back; otherwise, press Continue.',
      back: 'Back',
      go: 'Continue',
      again: 'Change your rankings if you like, then Submit again.',
      nudge: {
        afraid: 'You may be onto something. Watch the flatworm once more: does it turn away from the light, or just end up in the shade?',
        restless: 'Restless speeds up near the source, but it never turns. Watch the flatworm again: does it turn?',
        aggressive: 'Aggressive turns toward the source. Watch the flatworm again: which way does it turn?',
        love: 'In love turns toward the source and stops, facing it. Watch again: what does the flatworm face when it stops?',
        none: 'Nothing is in Well suited yet. Watch again: is any card close?'
      },
      nudgeOrder: ['afraid', 'restless', 'aggressive', 'love'],
      because: {
        afraid: 'the flatworm turns away from the light and hurries into the shade',
        restless: 'the flatworm hurries where it is bright',
        aggressive: 'the flatworm moves fast near the light',
        love: 'the flatworm settles down in one place',
        none: 'none of the cards seemed quite right'
      },
      didYou: 'Did you rank this way because',
      said: 'Here is what scientists who study flatworms say:',
      answer: "Afraid fits best: when light comes from one side, the flatworm turns away and glides off, and slows down in the shade. Restless fits somewhat: it hurries where it's bright, but it can't turn. Aggressive and In love don't fit: both turn toward the source.",
      yours: "Your ranking stays yours. Change it if you've changed your mind.",
      next: 'next: 3 · Can Val do that?'
    },

    canVal: {
      heading: '3 · Can Val do that?',
      text: 'This time Val will be two Val 1 modules side by side, each with its own light sensor and its own wheel. A left and a right, like the flatworm.',
      ask: 'Could Val turn away from the light, like the flatworm?',
      answers: ['yes', 'no', 'not sure'],
      wireAsk: 'Each sensor gets a + wire (excitatory). Which wheel should each sensor drive?',
      wires: ['same side (ipsilateral): left sensor, left wheel', 'crossed (contralateral): left sensor, right wheel', "I'm not sure"],
      then: "There's only one way to find out: build it.",
      toBuild: 'build Val'
    },

    trials: {
      heading: '4 · Try it',
      text: 'Set Val up with same-side + wires: each sensor drives the wheel on its own side. Put the lamp ahead of Val, a little to one side. Predict first, then run Val three times and mark what it did.',
      list: [
        { id: 'a1', what: 'lamp ahead, to the left', why: 'same side, + wires' },
        { id: 'a2', what: 'lamp ahead, to the right', why: 'same side, + wires' }
      ],
      where: ['turned toward', 'turned away', 'straight on'],
      runLabel: 'add a run where Val',
      cols: ['I change', 'I predict:', 'Val:'],
      noVal: 'No Val to hand? This one is simulated:',
      valWindow: 'Val, same-side wires (simulated)',
      play: 'Play',
      pause: 'Pause',
      next: 'next: 5 · Look inside'
    },

    inside: {
      heading: '5 · Look inside',
      flip: 'Flip the card to see what is inside it.',
      cards: ['afraid'],
      found: 'waypoint 2',
      ask: 'So: can Val do what the flatworm does?',
      answers: ['yes', 'no', 'not sure'],
      earlier: 'Before building, you said:',
      reveal: [
        'The eyespot nearer the light feels more, so that side pushes harder, and the flatworm swings away. In the shade it slows down.',
        "Val's sensor nearer the lamp speeds up the wheel on its own side, so Val turns away too. Nothing inside is afraid."
      ],
      moral: 'Give a creature a left and a right, and it can turn.',
      jargon: 'Turning toward or away is called taxis; away from light, negative phototaxis. A same-side wire is ipsilateral.',
      grownUp: '[For the grown-up: planarian flatworms avoid light; each eyespot is a cup of pigment that shades it from one side, so each sees mostly its own side (medium-high confidence). Real flatworms also turn by sweeping the head from side to side, comparing as they go; the guide shows the simpler two-sided rule, which is Braitenberg\'s Vehicle 2a.]',
      next: 'next: 2b · the hatchling'
    }
  },

  // ================= 2b · the sea turtle hatchling =================
  b: {
    runhead: 'Waypoint 2 · 2b',
    steps: ['Watch', 'What is it doing?', 'Can Val do that?', 'Try it', 'Look inside'],

    intro: {
      heading: 'Up the beach',
      sub: 'Waypoint 2 · 2b · the sea turtle hatchling',
      story: '[The story goes on: night falls on the beach, and something is digging its way out of the sand. The owner writes it.]',
      facts: [
        'A mother sea turtle digs a nest in the sand, above the waves, lays her eggs in it, and swims away.',
        'About two months later the hatchlings dig their way out together, usually at night. Each one would fit in your hand.',
        'Nobody shows them the way to the sea. A hatchling has two eyes, one on each side of its head, and long front flippers to crawl with.'
      ],
      // redrawn 2026-12-03 (art/notebook/make_art.py): the hatchling crawling up from its
      // nest, its broken shells and its flipper tracks in the sand
      sketch: { art: 'creatures/turtle-hatchling-nest.svg', alt: 'A sea turtle hatchling from above, crawling away from its nest: a shell with plates, eyes on the sides of its head, long front flippers, and its flipper tracks in the sand behind it', cls: 'creaturesketch',
        labels: [['a', ['two eyes', '(one each side)']], ['b', ['long front flippers', '']], ['c', ['its nest, and its tracks', '']]] },
      kicker: 'The question',
      question: 'Each eye sees how bright it is on its own side, and the hatchling’s nerves pass that on to its flippers. At night, the sky over the sea is a little brighter than the dunes.',
      ask: 'How does the hatchling respond to the light?',
      toWatch: 'go and watch'
    },

    watch: {
      heading: '1 · Watch',
      text: 'The beach at night from above: the dunes at the top, the sea at the bottom. A hatchling has just dug out of its nest. Watch where it goes, and how it gets there.',
      window: 'the hatchling',
      note: 'The orange shows where hatchlings have been. When one reaches the sea, the next one comes out of the nest.',
      play: 'Play',
      pause: 'Pause',
      next: 'next: 2 · What is it doing?'
    },

    describe: {
      heading: '2 · What is it doing?',
      text: "Rank the cards by how well you think they fit what the hatchling did. Any number can go in a row; cards that tie share a row. Leave a card here if you don't know.",
      how: 'Drag a card to a row, or tap a card and then a row.',
      hand: ['love', 'afraid', 'aggressive', 'explorer'],
      best: 'aggressive',
      rows: [{ id: 'well', name: 'Well suited' }, { id: 'some', name: 'Somewhat fits' }, { id: 'not', name: 'Definitely not' }],
      handLabel: 'cards not ranked yet',
      allRanked: 'Every card is ranked.',
      submit: 'Submit',
      unranked: 'Some cards have not been ranked. If you want to rank them now, press Back; otherwise, press Continue.',
      back: 'Back',
      go: 'Continue',
      again: 'Change your rankings if you like, then Submit again.',
      nudge: {
        aggressive: 'You may be onto something. Watch the hatchling once more: does it turn toward the bright sea, and does it ever slow down?',
        love: 'In love turns toward the source, then slows down and stops. Watch again: does the hatchling stop?',
        afraid: 'Afraid turns away from the source. Watch the hatchling again: which way does it turn?',
        explorer: 'Explorer slows down near the source, then turns away and moves on. Does the hatchling turn away from the sea?',
        none: 'Nothing is in Well suited yet. Watch again: is any card close?'
      },
      nudgeOrder: ['aggressive', 'love', 'afraid', 'explorer'],
      because: {
        aggressive: 'the hatchling turns toward the bright sea and charges straight into the waves',
        love: 'the hatchling heads for the light',
        afraid: 'the hatchling rushes away from the dark dunes',
        explorer: 'the hatchling wanders before it finds its way',
        none: 'none of the cards seemed quite right'
      },
      didYou: 'Did you rank this way because',
      said: 'Here is what scientists who study sea turtles say:',
      answer: "Aggressive fits best: the hatchling turns toward the brighter sky over the sea and keeps going, into the waves. In love fits somewhat: it turns toward the source too, but slows and stops. Afraid and Explorer don't fit: both turn away.",
      yours: "Your ranking stays yours. Change it if you've changed your mind.",
      next: 'next: 3 · Can Val do that?'
    },

    canVal: {
      heading: '3 · Can Val do that?',
      text: 'We just saw same-side + wires make Val turn away from the lamp, as the flatworm turns away from the light. Val already has what the hatchling has: two sensors and two wheels.',
      ask: 'Could Val head for the light, like the hatchling?',
      answers: ['yes', 'no', 'not sure'],
      wireAsk: 'Each sensor keeps its + wire (excitatory). Which wheel should each sensor drive now?',
      wires: ['same side (ipsilateral): left sensor, left wheel', 'crossed (contralateral): left sensor, right wheel', "I'm not sure"],
      then: 'No new parts this time: the answer is in the wires.',
      toBuild: 'cross the wires'
    },

    trials: {
      heading: '4 · Try it',
      text: 'The cables are crossed now: each sensor drives the wheel on the other side. Put the lamp ahead of Val, a little to one side. Predict first, then run Val three times and mark what it did.',
      list: [
        { id: 'b1', what: 'lamp ahead, to the left', why: 'crossed, + wires' },
        { id: 'b2', what: 'lamp ahead, to the right', why: 'crossed, + wires' },
        // (2026-12-03) the hatchlings' real danger: a light behind the beach
        { id: 'b3', what: 'lamp behind Val', why: 'like a street light behind the dunes' }
      ],
      where: ['turned toward', 'turned away', 'straight on'],
      runLabel: 'add a run where Val',
      cols: ['I change', 'I predict:', 'Val:'],
      noVal: 'No Val to hand? This one is simulated:',
      valWindow: 'Val, crossed wires (simulated)',
      play: 'Play',
      pause: 'Pause',
      next: 'next: 5 · Look inside'
    },

    inside: {
      heading: '5 · Look inside',
      flip: 'Flip the cards to see what is inside each one.',
      cards: ['afraid', 'aggressive'],
      found: 'waypoint 2',
      ask: 'So: can Val do what the hatchling does?',
      answers: ['yes', 'no', 'not sure'],
      earlier: 'Before swapping the wires, you said:',
      reveal: [
        'Crossed, the sensor nearer the lamp speeds up the far wheel, so Val swings toward the lamp, faster as it gets closer, and runs into it.',
        'The hatchling does the same with the brighter sky over the sea. Nothing inside is angry or brave.',
        'With the lamp behind it, Val turns round to it. A street light behind the dunes does that to real hatchlings, so turtle beaches are kept dark.'
      ],
      moral: 'Same parts, same + wires: crossing two wires turns Afraid into Aggressive.',
      jargon: 'A crossed wire is contralateral. Turning toward light is positive phototaxis.',
      grownUp: "[For the grown-up: hatchlings find the sea by heading for the brightest, lowest horizon, which on a natural beach is over the water (high confidence). That is why lights behind a beach can lead them the wrong way, and why nesting beaches are kept dark. They don't really speed up as they near the sea; the Aggressive card's speeding up belongs to Braitenberg's Vehicle 2b, and the turning is the part that matches.]",
      next: 'next: the Field Entry'
    }
  },

  // ================= the Field Entry, for both =================
  report: {
    heading: 'Field Entry',
    sub: 'Waypoint 2 · [Hatchling Beach]',
    observed: 'What I observed:',
    questions: [
      { id: 'flatworm', q: 'Is the flatworm an agent?' },
      { id: 'hatchling', q: 'Is the hatchling an agent?' },
      { id: 'canval', q: 'Can Val do what they do?' },
      { id: 'val', q: 'Is Val an agent?' }
    ],
    answers: ['yes', 'no', 'not sure'],
    why: 'Why do you think so?',
    rung: 'New on the checklist: turns toward or away',
    // a badge for each main creature (owner, 2026-12-02)
    badges: [
      { id: 'flatworm', sticker: 'Your flatworm badge: open the checklist' },
      { id: 'turtle-hatchling', sticker: 'Your sea turtle hatchling badge: open the checklist' }
    ],
    stickerWait: 'Your badges go here when the entry is done',
    stickerTap: 'tap a badge to see the checklist',
    // [a draft for the owner to rewrite, as the woodlouse footnote was]
    footnote: '[Draft:] If you live near a beach where sea turtles nest, find out how people keep it dark on hatching nights. If a stream is closer to home, turn over a stone in the shallows: the little dark smudges that glide away from the light may be flatworms.',
    footnoteAlt: 'A sea turtle hatchling',
    footnoteArt: 'creatures/turtle-hatchling.svg',
    toMap: 'back to the map'
  }
};
