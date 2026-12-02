/* The guide's content for stop 1, Vehicle 1: words only. Carried over from the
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
    mysteryKicker: 'The mystery',
    mystery: 'Some jellies always end up in the shade. Others always end up in the sun. But a jelly has no brain, and nothing in it knows where the shade is.',
    mysteryAsk: 'How?',
    toWatch: 'go and watch'
  },

  steps: ['Watch', 'What are they doing?', 'Can Val do that?', 'Try it', 'Look inside', 'Creature Report'],

  watch: {
    heading: '1 · Watch',
    text: 'Two jellies in the same pool of light. One pulses more when it is bright; the other pulses less.',
    jellyPlus: 'jelly · more light, more pulses',
    jellyMinus: 'jelly · more light, fewer pulses',
    louseWindow: 'woodlouse · more light, faster',
    woodlouse: 'The woodlouse came long after the jellies, but it still uses their oldest trick.',
    play: 'Play',
    pause: 'Pause',
    note: 'Watch where each one spends its time: the orange shows it.',
    next: 'next: 2 · What are they doing?'
  },

  describe: {
    heading: '2 · What are they doing?',
    text: 'Pick the word that fits best. You get two tries.',
    choices: [
      { id: 'light', label: 'Avoid light', phrase: 'avoid light',
        resp: 'Good eye: that fits best. They both end up away from the light. But does either of them ever turn away from it, or do they just end up in the dim?' },
      { id: 'love', label: 'Love', phrase: 'love the dark',
        resp: 'Interesting: they both stay a long time in one place. Is it the light they love, or the dark?' },
      { id: 'coward', label: 'Cowardice', phrase: 'act scared of the light',
        resp: 'They do rush through the bright part. But do they run away from it, or just through it?' },
      { id: 'aggro', label: 'Aggression', phrase: 'look aggressive',
        resp: 'Aggression would mean charging at something. Do either of them aim at anything?' },
      { id: 'curious', label: 'Curiosity', phrase: 'act curious',
        resp: 'They do wander all over. But is it them choosing where to go, or bumps and wobbles turning them?' }
    ],
    picked: 'You picked:',
    tryAgain: 'Try one more.',
    grownUp: '[For the grown-up: every choice sounds reasonable, and none is marked wrong. The words describe how it looks from outside. A useful question: "Does it ever turn toward or away from anything?"]',
    next: 'next: 3 · Can Val do that?'
  },

  // 3: before building, the explorer predicts (2026-12-02: the build answers this question)
  canVal: {
    heading: '3 · Can Val do that?',
    text: 'Val will have one light sensor and one wheel: no front sensor and back sensor, no left and right. A bit like a jelly.',
    ask: 'Could Val end up in the shade, like the first jelly?',
    answers: ['yes', 'no', 'not sure'],
    wireAsk: 'Which wire do you think it needs?',
    wires: ['+ more light, more push', '− more light, less push', "I'm not sure"],
    then: "There's only one way to find out: build it.",
    toBuild: 'build Val'
  },

  // 4: trials on the real Val, on the floor
  trials: {
    heading: '4 · Try it',
    text: 'Set Val down on the dim side, a lamp on the other. For each trial: predict first, then run Val three times and mark where it stopped.',
    list: [
      { id: 't1', what: '+ wire', why: 'more light, more pushes' },
      { id: 't2', what: '− wire', why: 'more light, fewer pushes' },
      { id: 't3', what: '+ wire, lamp moved', why: 'the lamp on the other side' }
    ],
    where: ['in the dark', 'in the light', 'at the wall'],
    cols: ['I change', 'I predict:', 'Val stopped:'],
    noVal: "No Val to hand? This one is simulated:",
    valWindow: 'Val (simulated)',
    play: 'Play',
    pause: 'Pause',
    next: 'next: 5 · Look inside'
  },

  inside: {
    heading: '5 · Look inside',
    ask: ['Could Val', 'with just one light sensor joined to one wheel: more light, more pushes?'],
    yes: 'Yes',
    no: 'No way',
    sensor: 'light sensor',
    wheel: 'wheel',
    answerYes: 'Yes!',
    answerNo: 'It can!',
    reveal: [
      "Where it's bright, Val pushes often and goes fast, so it doesn't stay long. Where it's dim, Val hardly pushes, so it stays a long time. Leave it running and it ends up in the dim, as if it hated the light.",
      'Nothing inside Val avoids, loves or fears anything.',
      "The woodlouse works the same way: more light, faster. It isn't afraid of anything; light just makes it hurry, and that keeps it out of the sun, where it would dry out."
    ],
    jellyHeading: 'The jellies did it first',
    jellies: [
      'A jelly that pulses more in bright light ends up in the shade. Many jellies leave the bright water near the surface by day.',
      'A jelly that pulses less in bright light ends up in the light, like the upside-down jelly, whose tiny passengers need the sun.'
    ],
    moral: "It looks complicated from outside, and it's simple inside.",
    grownUp: "[For the grown-up: Braitenberg's point: it is easier to build behaviour than to work out how it is built from watching it. The child's word describes the outside; the wiring is one line. Woodlice lose water easily, and light usually means sun and dry air. The jelly examples: surface-avoiding jellies (medium confidence for jellies in general); Cassiopea in sunny shallows.]",
    next: 'next: 6 · Creature Report'
  },

  // 6: the Creature Report, and the expedition's questions (2026-12-02)
  report: {
    heading: '6 · Creature Report',
    sub: 'Waypoint 1 · The Jelly Shallows',
    observed: 'What I observed:',
    questions: [
      { id: 'jelly', q: 'Is the jelly an agent?' },
      { id: 'louse', q: 'Is the woodlouse an agent?' },
      { id: 'canval', q: 'Can Val do what they do?' },
      { id: 'val', q: 'Is Val an agent?' }
    ],
    answers: ['yes', 'no', 'not sure'],
    why: 'Why do you think so?',
    rung: 'New on the checklist: moves more or less with what it senses',
    sticker: 'Your Jelly Shallows sticker',
    stickerWait: 'Your sticker goes here when the report is done',
    toMap: 'back to the map'
  }

};
