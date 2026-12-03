/* The guide's content for waypoint 1, Vehicle 1: words only. Restructured 2026-12-02 to
   the owner's waypoint structure (web/OUTLINE.md, *The waypoint structure*): one target
   creature and behaviour; rank the cards; can Val do that?; then What if?; Look inside;
   the Field Entry; the badge opens the checklist. Carried over from the
   Vehicle 1 lesson mock-up (web/mockups/v1-lesson/Lesson.dc.html, whose steps and
   wording were decided 2026-11), with the jellies as the ancient stage (decided
   2026-11-10) and the pulse drive (accepted 2026-11-24).
   Anything in [square brackets] is a placeholder for the owner to write. */

window.GUIDE = window.GUIDE || {};
window.GUIDE.stop1 = {
  place: 'The Jelly Shallows',
  // the build for this waypoint (content/builds.js), between the opening spread and Watch
  build: 'v1',
  // Val in the observation windows: the Vehicle 1 build from above, front up (drawn from
  // the build's CAD, cad/render/render_build_v1.sh), 2026-12-01
  valArt: 'build/v1/top.webp',

  intro: {
    heading: 'The Jelly Shallows',
    sub: 'Waypoint 1',
    story: '[The story for this waypoint: arriving at the Jelly Shallows, warm bright water near the shore. The owner writes it.]',
    jellies: [
      'Jellies have swum in the sea for more than 500 million years.',
      'A jelly has no front and no back, no left and no right: its body is round.',
      'It has one way to move: it squeezes its bell. What it feels makes it squeeze faster or slower.'
    ],
    jellyLabels: { bell: ['the bell', '(squeezes to push)'], net: ['a net of nerves', '(no brain)'], round: ['no left, no right', ''] },
    mysteryKicker: 'The question',
    // 2026-12-02 (owner): say what the jelly can feel and do, not where it ends up; the
    // watching answers that
    mystery: "The jelly's network of nerves can let it feel how much light is around it, and pulse its bell in response.",
    mysteryAsk: 'How does the jelly respond to different levels of light?',
    toWatch: 'go and watch'
  },

  steps: ['Watch', 'What is it doing?', 'Can Val do that?', 'Try it', 'What if?', 'Look inside', 'Field Entry'],

  // 1: one creature, one behaviour, in its own habitat (owner, 2026-12-02)
  watch: {
    heading: '1 · Watch',
    text: 'A jelly in the shallows. Sunlight comes down from the surface; the deep is dim. Watch where it goes, and where it spends its time.',
    window: 'the jelly',
    note: 'The orange shows where it has been.',
    play: 'Play',
    pause: 'Pause',
    next: 'next: 2 · What is it doing?'
  },

  // 2: rank the cards (owner's design, 2026-12-02): three rows, any number in a row, ties
  // share a row; cards left in the hand count as "I don't know"
  describe: {
    heading: '2 · What is it doing?',
    text: "Rank the cards by how well you think they fit what the jelly did. Any number can go in a row; cards that tie share a row. Leave a card here if you don't know.",
    how: 'Drag a card to a row, or tap a card and then a row.',
    hand: ['afraid', 'restless', 'explorer', 'lazy'],
    best: 'restless',
    rows: [{ id: 'well', name: 'Well suited' }, { id: 'some', name: 'Somewhat fits' }, { id: 'not', name: 'Definitely not' }],
    handLabel: 'cards not ranked yet',
    allRanked: 'Every card is ranked.',
    submit: 'Submit',
    unranked: 'Some cards have not been ranked. If you want to rank them now, press Back; otherwise, press Continue.',
    back: 'Back',
    go: 'Continue',
    again: 'Change your rankings if you like, then Submit again.',
    // the nudge after the first Submit, by the first card found in Well suited
    nudge: {
      restless: 'You may be onto something. Watch the jelly once more: where does it pulse most, and where does it end up?',
      afraid: 'Afraid turns away from the source. Watch the jelly again: does it ever turn away from the light, or does it just pulse more there?',
      lazy: 'Lazy slows down near the source and stays there. Watch the jelly again: where does it end up, in the bright water or the deep?',
      explorer: 'Explorer slows near the source, then turns away. Does the jelly ever slow down near the light?',
      none: 'Nothing is in Well suited yet. Watch again: is any card close?'
    },
    nudgeOrder: ['restless', 'afraid', 'lazy', 'explorer'],
    because: {
      restless: 'the jelly pulses most in the bright water, and spends its time in the deep',
      afraid: 'the jelly ends up away from the light',
      lazy: 'the jelly seems to settle in one place',
      explorer: 'the jelly wanders up toward the light and back down',
      none: 'none of the cards seemed quite right'
    },
    didYou: 'Did you rank this way because',
    // always "scientists who study [x]" (owner, 2026-12-02)
    said: 'Here is what scientists who study jellies say:',
    answer: "Restless fits best. More light, more pulses: it rushes about in the bright water and drifts in the dim, so it spends its time in the deep without ever turning away from the light. Afraid fits somewhat: it ends up away from the light, but by turning, and the jelly never turns toward or away from anything. Lazy and Explorer don't fit: both slow down near the source, and the jelly speeds up there.",
    yours: "Your ranking stays yours. Change it if you've changed your mind.",
    next: 'next: 3 · Can Val do that?'
  },

  // 3: before building, the explorer predicts (the build answers this question)
  canVal: {
    heading: '3 · Can Val do that?',
    text: 'Val will have one light sensor and one wheel: no front and back sensors, no left and right. A bit like a jelly.',
    ask: 'Could Val end up in the dim, like the jelly?',
    answers: ['yes', 'no', 'not sure'],
    wireAsk: 'Which wire do you think it needs?',
    wires: ['+ excitatory: more light, more push', '− inhibitory: more light, less push', "I'm not sure"],
    then: "There's only one way to find out: build it.",
    toBuild: 'build Val'
  },

  // 4: the main experiment, on the real Val (and a simulated one)
  trials: {
    heading: '4 · Try it',
    text: 'Set Val up with the + wire. Set it down on the dim side, a lamp on the other. Predict first, then run Val three times and mark where it stopped.',
    list: [
      { id: 't1', what: '+ wire', why: 'more light, more pushes' },
      { id: 't3', what: '+ wire, lamp moved', why: 'the lamp on the other side' }
    ],
    where: ['in the dark', 'in the light', 'at the wall'],
    cols: ['I change', 'I predict:', 'Val stopped:'],
    noVal: "No Val to hand? This one is simulated:",
    valWindow: 'Val (simulated)',
    play: 'Play',
    pause: 'Pause',
    next: 'next: 5 · What if?'
  },

  // 5: What if? Only an alternate that belongs to no other waypoint, and only after the main
  // experiment (owner, 2026-12-02). Waypoint 1's: the inhibitory wire.
  whatIf: {
    heading: '5 · What if?',
    saw: 'We just saw one sensor and an excitatory (+) wire to one wheel make Val hurry in the bright and dawdle in the dim, and end up in the dim: Val’s version of the jelly.',
    youSaid: { yes: 'You said Val can do what the jelly does.', no: 'You said Val cannot do what the jelly does.', 'not sure': "You weren't sure Val could do what the jelly does." },
    ask: 'What if we change the wire to inhibitory (−)? What do you think Val will do now?',
    trial: { id: 't2', what: '− wire', why: 'more light, fewer pushes' },
    setup: 'Change the wire on Val’s setup screens: hold the button 2 seconds, short presses until the red −, then a long press. Run Val three times and mark where it stopped.',
    valWindow: 'Val, − wire (simulated)',
    play: 'Play',
    pause: 'Pause',
    see: 'see what happened',
    // the follow-up, once a prediction is made and the runs are marked (or skipped)
    youPredicted: 'You predicted:',
    valStopped: 'Val stopped mostly:',
    notRun: 'not run yet',
    follow: 'With the − wire, more light means fewer pushes: Val hurries through the dim and slows in the bright, so it ends up in the light. One change of wire, the opposite behaviour.',
    jelly: 'Some jellies do this too: they pulse less in bright water, and stay near the surface.',
    jellyWindow: 'another jelly',
    card: 'Its card:',
    next: 'next: 6 · Look inside'
  },

  // 6: Look inside: flip the cards, and finish answering "Can Val do that?"
  inside: {
    heading: '6 · Look inside',
    flip: 'Flip the cards to see what is inside each one.',
    cards: ['restless', 'lazy'],
    found: 'waypoint 1',
    ask: 'So: can Val do what the jelly does?',
    answers: ['yes', 'no', 'not sure'],
    earlier: 'Before building, you said:',
    reveal: [
      "Where it's bright, the jelly pulses often and moves a lot, so it doesn't stay long. Where it's dim, it hardly pulses, so it stays a long time. Leave it and it ends up in the deep, as if it hated the light. Val does the same with one + wire.",
      'Nothing inside the jelly, or Val, avoids, loves or fears anything.'
    ],
    moral: "It looks complicated from outside, and it's simple inside.",
    jargon: 'A + wire is excitatory: more in, more out. A − wire is inhibitory: more in, less out.',
    grownUp: "[For the grown-up: Braitenberg's point: it is easier to build behaviour than to work out how it is built from watching it. The card's word describes the outside; the wiring is one line. Jellies that leave the bright surface water by day: medium confidence for jellies in general; jellies that stay in the light: Cassiopea, the upside-down jelly, whose algae need the sun.]",
    next: 'next: 7 · Field Entry'
  },

  // 7: the Field Entry (owner, 2026-12-02: it is a field notebook; "Creature Report" is
  // the Octonauts' term). The badge opens the checklist.
  report: {
    heading: '7 · Field Entry',
    sub: 'Waypoint 1 · The Jelly Shallows',
    observed: 'What I observed:',
    questions: [
      { id: 'jelly', q: 'Is the jelly an agent?' },
      { id: 'canval', q: 'Can Val do what it does?' },
      { id: 'val', q: 'Is Val an agent?' }
    ],
    answers: ['yes', 'no', 'not sure'],
    why: 'Why do you think so?',
    rung: 'New on the checklist: moves more or less with what it senses',
    stickerWait: 'Your badge goes here when the entry is done',
    stickerTap: 'tap the badge to see the checklist',
    // a parting footnote, with a still picture (owner, 2026-12-02)
    footnote: "The next time you're at an aquarium, see what you notice about the behaviour of jellies. If a damp log on a wooded trail is closer to home, look under the log and see if you can find a woodlouse. Watch what happens once it's out in the sunlight: can you see how it is a modern cousin to the jellies?",
    footnoteAlt: 'A woodlouse',
    footnoteArt: 'creatures/woodlouse.svg',
    // a badge for each main creature (owner, 2026-12-02)
    badges: [{ id: 'jelly', sticker: 'Your jelly badge: open the checklist' }],
    toMap: 'back to the map'
  }

};
