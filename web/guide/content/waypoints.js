/* Waypoints 3 to 8, in their basic form (2026-12-03, owner: "get at least the basic form of
   the waypoints out to the ethology waypoint"). Words only; stops.js lays them out with
   waypoint.js's pages, as waypoints 1 and 2 are laid out.

   Each waypoint is one or more parts (like 2a and 2b), each with its own creature; then
   one Field Entry with a badge for each main creature. A part runs the waypoint structure
   (web/OUTLINE.md, *The waypoint structure*): arrive and the question; Watch; What is it
   doing? (rank the cards); Can Val do that?; the build; Try it; Look inside. A part can
   leave steps out (its `flow`). Waypoint 8 uses the ethology variant (OUTLINE, *Proposal:
   an ethology variant of the loop*): an ethogram and a time budget, then "What's inside
   this Val?", with the cards ranked as layers.

   The words every waypoint shares are in `shared`, so each waypoint gives only its own.
   Anything in [square brackets] is a placeholder for the owner to write or decide; the
   watch windows without a simulation show a still drawing until one is made. */
window.GUIDE = window.GUIDE || {};
window.GUIDE.waypointShared = {
  steps: { watch: 'Watch', describe: 'What is it doing?', canval: 'Can Val do that?', try: 'Try it', look: 'Look inside',
           ethogram: 'Watch and count', layers: 'What’s inside this Val?' },
  nextTo: 'next:',
  toReport: 'next: the Field Entry',
  toWatch: 'go and watch',
  kicker: 'The question',
  play: 'Play', pause: 'Pause',
  stillNote: '[The moving window comes later: for now, a drawing.]',
  watchNote: 'The orange shows where it has been.',
  answers: ['yes', 'no', 'not sure'],
  describe: {
    text: 'Rank the cards by how well you think they fit what it did. Any number can go in a row; cards that tie share a row. Leave a card here if you don’t know.',
    how: 'Drag a card to a row, or tap a card and then a row.',
    rows: [{ id: 'well', name: 'Well suited' }, { id: 'some', name: 'Somewhat fits' }, { id: 'not', name: 'Definitely not' }],
    handLabel: 'cards not ranked yet', allRanked: 'Every card is ranked.', submit: 'Submit',
    unranked: 'Some cards have not been ranked. If you want to rank them now, press Back; otherwise, press Continue.',
    back: 'Back', go: 'Continue', again: 'Change your rankings if you like, then Submit again.',
    didYou: 'Did you rank this way because', yours: 'Your ranking stays yours. Change it if you’ve changed your mind.'
  },
  trials: { where: ['turned toward', 'turned away', 'straight on'], runLabel: 'add a run where Val', cols: ['I change', 'I predict:', 'Val:'],
            noVal: 'No Val to hand? This one is simulated:', noSim: '[A simulated Val comes later.]' },
  look: { flip: 'Flip the cards to see what is inside each one.', earlier: 'Before building, you said:' },
  report: {
    heading: 'Field Entry', observed: 'What I observed:', why: 'Why do you think so?',
    stickerWait: 'Your badges go here when the entry is done', stickerTap: 'tap a badge to see the checklist', toMap: 'back to the map'
  },
  // the ethology variant (waypoint 8)
  ethogram: { tallyLabel: 'add one', before: 'What came just before it darted away?' }
};

window.GUIDE.waypoints = [
  // ================= Waypoint 3: love and the explorer (− wires), then two senses =================
  {
    n: 3, place: '[The Lake Meadow]', runhead: 'Waypoint 3',
    parts: [
      {
        k: 'a', who: 'roundworm', still: 'creatures/roundworm.svg', val: { wiring: 'same', wire: -1 },
        runhead: 'Waypoint 3 · 3a', build: 'v3',
        intro: {
          heading: '[The Lake Meadow]', sub: 'Waypoint 3 · 3a · the roundworm',
          story: '[The story for this waypoint: over the ridge, down to the damp meadow below the lake. The owner writes it.]',
          facts: [
            'A roundworm is thinner than a hair and lives in damp soil.',
            'It has no eyes. It smells its food: bacteria, growing in the soil.',
            'It has a front and a back, and a left and a right side, like the flatworm.'
          ],
          sketch: { art: 'creatures/roundworm.svg', alt: 'A roundworm: a thin wavy line', cls: 'creaturesketch',
            labels: [['a', ['smells with its head', '']], ['b', ['thinner than a hair', '']], ['c', ['wriggles side to side', '']]] },
          question: 'The roundworm smells its food on each side of its head, and its nerves pass that on to the muscles it wriggles with. The nearer the food, the stronger the smell.',
          ask: 'What does the roundworm do when it smells food?'
        },
        watch: { text: 'Damp soil from above, a patch of food in the middle. A roundworm comes wriggling in. Watch where it goes, and what it does when it gets there.', window: 'the roundworm' },
        describe: {
          hand: ['love', 'aggressive', 'restless', 'explorer'], best: 'love',
          nudge: { love: 'You may be onto something. Watch again: does it slow down as it gets close?', aggressive: 'Aggressive speeds up and runs into the source. Does the roundworm speed up?', restless: 'Restless hurries near the source and leaves it. Does the roundworm leave?', explorer: 'Explorer slows near the source, then turns away. Does the roundworm turn away?', none: 'Nothing is in Well suited yet. Watch again: is any card close?' },
          nudgeOrder: ['love', 'explorer', 'aggressive', 'restless'],
          because: { love: 'the roundworm turns toward its food, slows down and stays', explorer: 'it slows down near the food', aggressive: 'it heads straight for the food', restless: 'it keeps moving', none: 'none of the cards seemed quite right' },
          said: 'Here is what scientists who study roundworms say:',
          answer: 'In love fits best: it turns toward the smell, slows as it gets stronger, and stays on the food. Explorer fits somewhat: it slows down too, but then leaves. Aggressive and Restless don’t fit: both speed up near the source.'
        },
        canVal: {
          text: 'Val can’t smell, but a ToF unit measures how far away something is: the nearer a box, the stronger the reading. Two ToF, one on each module, are Val’s two sides of the head.',
          ask: 'Could Val come to a box and stay, like the roundworm at its food?',
          wireAsk: 'Each sensor still drives the wheel on its own side. Which wire should each be now?',
          wires: ['+ excitatory: nearer, more push', '− inhibitory: nearer, less push', 'I’m not sure'],
          then: 'Swap the sensors and change the wires: build it.', toBuild: 'build Val'
        },
        trials: {
          text: 'Two ToF, same-side − wires. Put a box ahead of Val, a little to one side. Predict first, then run Val three times and mark what it did.',
          where: ['came and stayed', 'turned away', 'ran into it'],
          list: [{ id: 'c1', what: 'box ahead, to the left', why: 'same side, − wires' }, { id: 'c2', what: 'box ahead, to the right', why: 'same side, − wires' }],
          valWindow: 'Val, same side − (simulated; the box is drawn as a source)'
        },
        inside: {
          cards: ['love', 'explorer'],
          ask: 'So: can Val do what the roundworm does?',
          reveal: ['With − wires, the nearer the box, the slower each wheel. The side nearer the box slows more, so Val turns toward it, slower and slower, and stops facing it.',
            'The worm smells and Val measures distance: different senses, the same wiring, the same “love”.'],
          moral: 'It’s the wiring, not the sense.',
          jargon: 'A − wire is inhibitory: more in, less out.',
          grownUp: '[For the grown-up: the roundworm C. elegans compares smells by swinging its head from side to side over time; Val compares two sensors at once. The ToF distance Val stops at is set on the setup screens (to photograph).]'
        }
      },
      {
        k: 'b', who: 'hummingbird', still: 'creatures/hummingbird.svg', val: { wiring: 'cross', wire: -1 },
        runhead: 'Waypoint 3 · 3b', build: 'v3b',
        intro: {
          heading: 'Among the flowers', sub: 'Waypoint 3 · 3b · the hummingbird',
          story: '[The story goes on: flowers at the edge of the meadow, and a hum. The owner writes it.]',
          facts: [
            'A hummingbird feeds on the sweet nectar inside flowers.',
            'It hovers in front of a flower, drinks, and moves on to the next.',
            'It has two eyes, one on each side of its head.'
          ],
          sketch: { art: 'creatures/hummingbird.svg', alt: 'A hummingbird hovering: long beak, wings blurred', cls: 'creaturesketch',
            labels: [['a', ['two eyes', '(one each side)']], ['b', ['wings that hover', '']], ['c', ['a long beak for nectar', '']]] },
          question: 'Each eye sees how bright a flower is on its own side, and the hummingbird’s nerves pass that on to its wings.',
          ask: 'What does the hummingbird do at a flower?'
        },
        watch: { text: 'A meadow with flowers. A hummingbird flies in. Watch where it goes, and how long it stays.', window: 'the hummingbird' },
        describe: {
          hand: ['explorer', 'love', 'afraid', 'aggressive'], best: 'explorer',
          nudge: { explorer: 'You may be onto something. Watch again: does it slow at a flower, then leave?', love: 'In love stays at the source. Does the hummingbird stay?', afraid: 'Afraid turns away before it gets there. Does the hummingbird reach the flower?', aggressive: 'Aggressive runs into the source. Does the hummingbird?', none: 'Nothing is in Well suited yet. Watch again: is any card close?' },
          nudgeOrder: ['explorer', 'love', 'afraid', 'aggressive'],
          because: { explorer: 'it slows at a flower, then turns away and moves on', love: 'it comes to a flower and lingers', afraid: 'it turns away from the flower', aggressive: 'it heads straight for a flower', none: 'none of the cards seemed quite right' },
          said: 'Here is what scientists who study hummingbirds say:',
          answer: 'Explorer fits best: it slows at a flower, then turns away and moves on to the next. In love fits somewhat: it comes and slows, but stays. Afraid and Aggressive don’t fit: one never arrives, the other crashes in.'
        },
        canVal: {
          text: 'Back to the two DLights, lamps as flowers. We saw same-side − wires make Val come and stay.',
          ask: 'Could Val visit a lamp and move on, like the hummingbird?',
          wireAsk: 'Each sensor keeps its − wire. Which wheel should each drive now?',
          wires: ['same side: left sensor, left wheel', 'crossed: left sensor, right wheel', 'I’m not sure'],
          then: 'Back to the DLights, and cross the wires.', toBuild: 'cross the wires'
        },
        trials: {
          text: 'Two DLights, crossed − wires, three lamps on the floor. Predict first, then run Val three times and mark what it did at the first lamp.',
          where: ['visited and left', 'stayed', 'never came'],
          list: [{ id: 'c3', what: 'three lamps', why: 'crossed, − wires' }],
          valWindow: 'Val, crossed − (simulated)'
        },
        inside: {
          cards: ['love', 'explorer'],
          ask: 'So: can Val do what the hummingbird does?',
          reveal: ['Crossed, the sensor nearer the lamp slows the wheel on the far side, so near a lamp Val turns away and speeds up again as it leaves.',
            'The hummingbird drinks and moves on; nothing inside Val is hungry or full.'],
          moral: 'Same parts, same − wires: crossing them turns In love into Explorer.',
          jargon: 'Crossed is contralateral; same side is ipsilateral.',
          grownUp: '[For the grown-up: a real hummingbird learns which flowers pay and when they refill; the bee at a later waypoint learns that way. Pure crossed − wiring visits only by passing close (medium confidence, from the simulation).]'
        }
      },
      {
        k: 'c', who: null, still: 'creatures/earthworm.svg', val: null, flow: ['watch', 'canval', 'try', 'look'],
        runhead: 'Waypoint 3 · 3c', build: 'v3c',
        intro: {
          heading: 'Under the grass', sub: 'Waypoint 3 · 3c · the earthworm',
          story: '[The story goes on: rain, and earthworms coming up. The owner writes it.]',
          facts: [
            'An earthworm has no eyes, but its skin can feel light.',
            'It needs damp ground: it breathes through its skin, and dry skin can’t breathe.',
            'So it feels two things at once: how bright it is, and how damp.'
          ],
          sketch: { art: 'creatures/earthworm.svg', alt: 'An earthworm: a long ringed body', cls: 'creaturesketch',
            labels: [['a', ['feels light with its skin', '']], ['b', ['rings all along', '']], ['c', ['needs damp ground', '']]] },
          question: 'The earthworm feels light on its skin and damp ground under it, both at once, and both reach the muscles it crawls with.',
          ask: 'Where does the earthworm go?'
        },
        watch: { text: 'Soil from above: a bright dry patch and a dark damp one. Watch where the earthworm goes.', window: 'the earthworm' },
        canVal: {
          text: 'Two senses at once: a DLight looking up and a Color Unit looking down at the floor on each side. Blue tape is damp ground.',
          ask: 'Could Val find the dark, damp place, like the earthworm?',
          wireAsk: 'What should each sense do?',
          wires: ['light −, damp +', 'light +, damp −', 'I’m not sure'],
          then: 'Add a Color Unit on each side, looking down.', toBuild: 'build it'
        },
        trials: {
          text: 'A lamp on one side, blue tape in the shade on the other. Predict first, then run Val three times and mark where it ended up.',
          where: ['on the blue, in the shade', 'in the light', 'somewhere else'],
          list: [{ id: 'c4', what: 'light −, damp +', why: 'two senses, each side' }]
        },
        inside: {
          cards: ['afraid', 'love'],
          ask: 'So: can Val do what the earthworm does?',
          reveal: ['Each sense pulls its own way: the light pushes Val off, the damp holds it. Val ends where the two agree.',
            'Two simple wirings at once can look like one wish: to be somewhere dark and damp.'],
          moral: 'Two senses, two wires: the behaviour is their sum.',
          jargon: 'When several drives act at once, the behaviour emerges from them.',
          grownUp: '[For the grown-up: this is the least tested setup; that the Color Unit sees blue tape from Val’s height, and that the mix gives an earthworm-like run, is unverified (medium confidence).]'
        }
      }
    ],
    report: {
      sub: 'Waypoint 3 · [The Lake Meadow]',
      questions: [{ id: 'roundworm', q: 'Is the roundworm an agent?' }, { id: 'hummingbird', q: 'Is the hummingbird an agent?' }, { id: 'earthworm', q: 'Is the earthworm an agent?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: arrives and stays, or visits and leaves',
      badges: [{ id: 'roundworm', sticker: 'Your roundworm badge: open the checklist' }, { id: 'hummingbird', sticker: 'Your hummingbird badge: open the checklist' }, { id: 'earthworm', sticker: 'Your earthworm badge: open the checklist' }],
      footnote: '[Draft:] After rain, look for earthworms on the path: are they on the damp ground or the dry? In a garden, watch a bee or a butterfly at the flowers: does it stay, or move on?',
      footnoteArt: 'creatures/earthworm.svg', footnoteAlt: 'An earthworm'
    }
  },

  // ================= Waypoint 4: habituation (the sea hare) =================
  {
    n: 4, place: '[The Tide Pools]', runhead: 'Waypoint 4',
    parts: [{
      k: 'a', who: null, still: 'creatures/seahare.svg', val: null, build: 'v4',
      intro: {
        heading: '[The Tide Pools]', sub: 'Waypoint 4 · the sea hare',
        story: '[The story for this waypoint: back down to the shore, rock pools at low tide. The owner writes it.]',
        facts: ['A sea hare is a big soft sea slug that grazes on seaweed.', 'On its back is a gill it breathes with. Touch near it and the sea hare pulls the gill in.', 'Scientists have studied its few large nerve cells for fifty years.'],
        sketch: { art: 'creatures/seahare.svg', alt: 'A sea hare: a soft slug with two ear-like feelers', cls: 'creaturesketch',
          labels: [['a', ['two “ears” that smell', '']], ['b', ['a soft body', '']], ['c', ['a gill on its back', '']]] },
        question: 'When something touches it, the sea hare’s nerves pull its gill in. The touch comes again, and again, and again.',
        ask: 'What happens the tenth time?'
      },
      watch: { text: 'A rock pool. Every few seconds a drip from the rock above lands on the sea hare. Watch its gill each time.', window: 'the sea hare' },
      describe: {
        hand: ['calm', 'afraid', 'restless', 'lazy'], best: 'calm',
        nudge: { calm: 'You may be onto something. Watch again: is the tenth drip the same as the first?', afraid: 'Afraid turns away every time. Does the sea hare pull in just as much each time?', restless: 'Restless hurries when the source is strong. Does the sea hare move faster?', lazy: 'Lazy slows near the source. Is that what changes?', none: 'Nothing is in Well suited yet. Watch again: is any card close?' },
        nudgeOrder: ['calm', 'afraid', 'restless', 'lazy'],
        because: { calm: 'it pulls in less each time, until it hardly notices', afraid: 'it pulls away from the drip', restless: 'it moves when the drip lands', lazy: 'it slows down', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study sea hares say:',
        answer: 'Calm fits best: it pulls in less each time, and after many drips hardly at all. That is getting used to something. Afraid fits somewhat, at first. Restless and Lazy don’t fit: they are about how strong the source is, not how often it comes.'
      },
      canVal: {
        text: 'Every wire so far did the same thing every time. This one would get weaker each time it is used.',
        ask: 'Could Val get used to something, like the sea hare?',
        wireAsk: 'What should the wire do each time the source comes back?',
        wires: ['the same every time', 'a little less each time', 'I’m not sure'],
        then: '[A wire that tires is not in Val’s firmware yet.]', toBuild: 'build Val'
      },
      trials: {
        text: 'Wave a hand in front of Val ten times. Predict first, then mark what Val did the tenth time.',
        where: ['turned away as much', 'turned away less', 'didn’t react'],
        list: [{ id: 'd1', what: 'ten waves', why: 'a wire that tires' }]
      },
      inside: {
        cards: ['calm', 'afraid'],
        ask: 'So: can Val do what the sea hare does?',
        reveal: ['A wire that weakens each time it carries a signal, and slowly recovers when left alone.', 'In the sea hare, the nerve cell runs short of the chemical it passes on: nothing inside decides to ignore the drip.'],
        moral: 'Getting used to something can be as simple as a tired wire.',
        jargon: 'This is habituation.',
        grownUp: '[For the grown-up: habituation of the Aplysia gill-withdrawal reflex (Kandel) is short-term depression at the sensory-motor synapse (high confidence). Val’s firmware has no habituating wire yet: a design question.]'
      }
    }],
    report: {
      sub: 'Waypoint 4 · [The Tide Pools]',
      questions: [{ id: 'seahare', q: 'Is the sea hare an agent?' }, { id: 'canval', q: 'Can Val do what it does?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: gets used to things',
      badges: [{ id: 'seahare', sticker: 'Your sea hare badge: open the checklist' }],
      footnote: '[Draft:] Tap gently on a table, again and again, near a sleeping pet. Does it look up every time?',
      footnoteArt: 'creatures/seahare.svg', footnoteAlt: 'A sea hare'
    }
  },

  // ================= Waypoint 5: Vehicle 4 (a nerve cell on the wire) =================
  {
    n: 5, place: '[The Ridge]', runhead: 'Waypoint 5',
    parts: [{
      k: 'a', who: null, still: null, val: null, build: 'v5',
      intro: {
        heading: '[The Ridge]', sub: 'Waypoint 5 · [creature to choose]',
        story: '[The story for this waypoint, and its creature: not chosen yet (owner).]',
        facts: ['[Facts about the creature.]', 'Up to now, more in has meant more out (or less), smoothly. A nerve cell can do something else: nothing until enough, then all at once; or most at one level, less above and below.'],
        sketch: { art: 'stickers/question.svg', alt: 'A question mark: the creature is not chosen yet', cls: 'creaturesketch',
          labels: [['a', ['[the creature]', '']], ['b', ['', '']], ['c', ['', '']]] },
        question: '[The creature’s senses and how they reach its muscles.]',
        ask: '[How does it respond?]'
      },
      watch: { text: '[What to watch.]', window: '[the creature]' },
      describe: {
        hand: ['choosy', 'decisive', 'love', 'aggressive'], best: 'choosy',
        nudge: { choosy: 'You may be onto something. Watch again: does it keep one distance?', decisive: 'Decisive does nothing, then everything. Is that what you saw?', love: 'In love stops facing the source. Does it stop?', aggressive: 'Aggressive runs into it. Does it?', none: 'Nothing is in Well suited yet. Watch again.' },
        nudgeOrder: ['choosy', 'decisive', 'love', 'aggressive'],
        because: { choosy: 'it circles at a favourite distance', decisive: 'it ignored the source until it was close, then turned hard', love: 'it slowed near the source', aggressive: 'it went for the source', none: 'none of the cards seemed quite right' },
        said: '[Here is what scientists who study ___ say:]',
        answer: '[The answer, once the creature is chosen.]'
      },
      canVal: {
        text: 'A nerve cell on Val’s wire: a threshold (nothing until enough), or a favourite level (most at one level).',
        ask: '[Could Val do what the creature does?]',
        wireAsk: 'Which nerve cell?',
        wires: ['a threshold', 'a favourite level', 'I’m not sure'],
        then: 'Set the nerve cell on Val’s setup screens.', toBuild: 'set Val up'
      },
      trials: {
        text: 'A lamp on the floor. Predict first, then run Val three times and mark what it did.',
        where: ['circled it', 'turned only when close', 'something else'],
        list: [{ id: 'e1', what: 'a favourite level', why: '4a' }, { id: 'e2', what: 'a threshold', why: '4b' }]
      },
      inside: {
        cards: ['choosy', 'decisive'],
        ask: '[So: can Val do what the creature does?]',
        reveal: ['A favourite level: the push is biggest at one level, so Val is drawn in from far and pushed off when too close, and circles.', 'A threshold: nothing until the reading passes a level, then all at once.'],
        moral: 'One nerve cell on a wire, and Val seems to have tastes.',
        jargon: 'Braitenberg’s Vehicle 4: non-linear wires.',
        grownUp: '[For the grown-up: Val_Vehicle’s Neuron (branch expanded_vehicles); first runs on the robot recognisable, not measured.]'
      }
    }],
    report: {
      sub: 'Waypoint 5 · [The Ridge]',
      questions: [{ id: 'creature', q: '[Is the creature an agent?]' }, { id: 'canval', q: 'Can Val do what it does?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: [waits until something is strong enough]',
      badges: [{ id: 'question', sticker: '[The creature’s badge]' }],
      footnote: '[Draft footnote, once the creature is chosen.]', footnoteArt: 'stickers/question.svg', footnoteAlt: 'A question mark'
    }
  },

  // ================= Waypoint 6: the potential field (desert ants) =================
  {
    n: 6, place: '[The Dry Plain]', runhead: 'Waypoint 6',
    parts: [{
      k: 'a', who: null, still: 'creatures/ant.svg', val: null, build: 'v6',
      intro: {
        heading: '[The Dry Plain]', sub: 'Waypoint 6 · the desert ant',
        story: '[The story for this waypoint: out onto the hot dry plain. The owner writes it.]',
        facts: ['A desert ant forages alone on hot sand, far from its nest.', 'It uses the sun, the landmarks it remembers, and smells, all at once.', 'When they disagree, it goes somewhere in between.'],
        sketch: { art: 'creatures/ant.svg', alt: 'An ant: head, middle, a big back end, six legs', cls: 'creaturesketch',
          labels: [['a', ['eyes that read the sky', '']], ['b', ['six legs', '']], ['c', ['a nest far away', '']]] },
        question: 'The ant feels several pulls at once: the way home by the sun, a landmark it knows, a smell. Each pulls a little.',
        ask: 'Which way does the ant go?'
      },
      watch: { text: 'Sand from above, the nest at the top, a rock and a smell on the way. Watch the ant head home.', window: 'the desert ant' },
      describe: {
        hand: ['torn', 'aggressive', 'afraid', 'love'], best: 'torn',
        nudge: { torn: 'You may be onto something. Watch again: does it go straight for any one thing?', aggressive: 'Aggressive heads straight for one source. Does the ant?', afraid: 'Afraid turns away. Is the ant turning away from something?', love: 'In love stops at the source. Does the ant stop?', none: 'Nothing is in Well suited yet. Watch again.' },
        nudgeOrder: ['torn', 'aggressive', 'afraid', 'love'],
        because: { torn: 'it goes where the pulls add up, between them', aggressive: 'it heads for the nest', afraid: 'it goes round the rock', love: 'it slows near the nest', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study desert ants say:',
        answer: 'Torn fits best: each cue pulls a little and the ant goes where they add up. The others each follow one source alone.'
      },
      canVal: {
        text: 'One Val with two wheels, up to three sensors. Each sensor pushes or pulls in the direction it points, and the arrows add.',
        ask: 'Could Val find its way between pulls, like the ant?',
        wireAsk: 'A lamp to reach and a wall to keep off. How should each sensor act?',
        wires: ['the lamp pulls, the wall pushes', 'both pull', 'I’m not sure'],
        then: 'Build the two-wheeled Val.', toBuild: 'build Val'
      },
      trials: {
        text: 'A lamp beyond a box. Draw the arrows first: where will Val go? Then run Val three times and mark it.',
        where: ['round the box to the lamp', 'into the box', 'stopped'],
        list: [{ id: 'f1', what: 'lamp pulls, box pushes', why: 'the arrows add' }]
      },
      inside: {
        cards: ['torn', 'aggressive'],
        ask: 'So: can Val do what the ant does?',
        reveal: ['Each sensor adds an arrow: toward the lamp, away from the box. Val drives along their sum.', 'The ant’s cues add up too, each weighed by how sure it is.'],
        moral: 'Many small pulls, one path.',
        jargon: 'A field of arrows is a potential field; adding them is a vector sum.',
        grownUp: '[For the grown-up: Wehner’s desert ants (Cataglyphis) combine path integration and landmark cues as a weighted sum (well sourced). Val_Field exists; this setup is unverified on the robot.]'
      }
    }],
    report: {
      sub: 'Waypoint 6 · [The Dry Plain]',
      questions: [{ id: 'ant', q: 'Is the ant an agent?' }, { id: 'canval', q: 'Can Val do what it does?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: balances many pulls at once',
      badges: [{ id: 'ant', sticker: 'Your ant badge: open the checklist' }],
      footnote: '[Draft:] Watch ants on a path: put a leaf in their way. Do they go round it, or over?', footnoteArt: 'creatures/ant.svg', footnoteAlt: 'An ant'
    }
  },

  // ================= Waypoint 7: Vehicle 5, memory (the roundworm again) =================
  {
    n: 7, place: '[The Forest Floor]', runhead: 'Waypoint 7',
    parts: [{
      k: 'a', who: null, still: 'creatures/roundworm.svg', val: null, build: 'v7',
      intro: {
        heading: '[The Forest Floor]', sub: 'Waypoint 7 · the roundworm, again',
        story: '[The story for this waypoint: into the forest, under the leaves. The owner writes it.]',
        facts: ['The roundworm from the meadow, again.', 'On a rich patch of food it stays, turning often: it dwells. When food runs out it roams, in long straight runs.', 'It keeps dwelling for a while even after the food is gone.'],
        sketch: { art: 'creatures/roundworm.svg', alt: 'A roundworm', cls: 'creaturesketch',
          labels: [['a', ['dwelling: short turns', '']], ['b', ['roaming: long runs', '']], ['c', ['', '']]] },
        question: 'The roundworm has two ways of moving, and switches between them. It doesn’t switch the moment the food changes.',
        ask: 'What makes it switch?'
      },
      watch: { text: 'Leaf litter from above, a patch of food that runs out. Watch the roundworm before and after.', window: 'the roundworm' },
      describe: {
        hand: ['moody', 'love', 'restless', 'explorer'], best: 'moody',
        nudge: { moody: 'You may be onto something. Watch again: does it change the moment the food runs out?', love: 'In love stays at the source. What happens when the food is gone?', restless: 'Restless only depends on the source now. Does the worm?', explorer: 'Explorer leaves each source. Does the worm leave straight away?', none: 'Nothing is in Well suited yet. Watch again.' },
        nudgeOrder: ['moody', 'love', 'explorer', 'restless'],
        because: { moody: 'it keeps dwelling for a while, then switches to roaming', love: 'it stays on the food', explorer: 'it leaves the patch', restless: 'it moves more when there is less food', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study roundworms say:',
        answer: 'Moody fits best: it is in one of two states, and stays in it for a while; what it does depends on what happened before, not just now. The others only depend on now.'
      },
      canVal: {
        text: 'A nerve cell that listens to itself: once on, it keeps itself on, until another wire switches it off.',
        ask: 'Could Val remember, like the roundworm?',
        wireAsk: 'What should switch Val back?',
        wires: ['nothing: it stays on', 'another wire switches it off', 'I’m not sure'],
        then: '[The off switch is designed, not built.]', toBuild: 'set Val up'
      },
      trials: {
        text: 'Shine the lamp on Val for a moment, then take it away. Predict first, then run Val three times and mark what it did.',
        where: ['kept going as if lit', 'stopped at once', 'something else'],
        list: [{ id: 'g1', what: 'a flash of light', why: 'a nerve cell that holds' }]
      },
      inside: {
        cards: ['moody', 'restless'],
        ask: 'So: can Val do what the roundworm does?',
        reveal: ['The nerve cell’s output feeds back into itself, so once it is on it stays on: Val remembers the flash.', 'The worm’s dwelling and roaming are states that last, set by nerve cells and chemicals inside it.'],
        moral: 'A loop in the wiring is a memory.',
        jargon: 'Braitenberg’s Vehicle 5: a state held by feedback.',
        grownUp: '[For the grown-up: dwelling and roaming in C. elegans are persistent states (serotonin and PDF signalling; medium-high confidence). Val_Vehicle’s self-listening Neuron runs recognisably; its off switch is not built.]'
      }
    }],
    report: {
      sub: 'Waypoint 7 · [The Forest Floor]',
      questions: [{ id: 'roundworm', q: 'Is the roundworm an agent?' }, { id: 'canval', q: 'Can Val do what it does?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: remembers',
      badges: [{ id: 'roundworm', sticker: 'Your roundworm badge (again): open the checklist' }],
      footnote: '[Draft:] Do you keep feeling a little scared after a fright has passed? How long does it last?', footnoteArt: 'creatures/roundworm.svg', footnoteAlt: 'A roundworm'
    }
  },

  // ================= Waypoint 8: subsumption, the ethology variant (the jawless fish) =================
  {
    n: 8, place: '[The River Mouth]', runhead: 'Waypoint 8', ethology: true,
    parts: [{
      k: 'a', who: null, still: 'creatures/lamprey.svg', val: null, build: 'v8', flow: ['ethogram', 'layers', 'try', 'look'],
      intro: {
        heading: '[The River Mouth]', sub: 'Waypoint 8 · an early jawless fish',
        story: '[The story for this waypoint: where the river meets the sea, the oldest fish. The owner writes it.]',
        facts: ['The first fish had no jaws. Lampreys, their living cousins, still don’t.', 'It forages along the bottom, and darts away when something looms.', 'This time, watch like an ethologist: write what it does, not what it feels.'],
        sketch: { art: 'creatures/lamprey.svg', alt: 'A lamprey: a long fish with a round sucker mouth and a row of gill holes', cls: 'creaturesketch',
          labels: [['a', ['a round mouth, no jaws', '']], ['b', ['seven gill holes', '']], ['c', ['a long body', '']]] },
        question: 'The fish does several things, and sometimes two of them would pull it different ways at once. Only one can win.',
        ask: 'Which wins, and when?'
      },
      ethogram: {
        text: 'Watch the fish and tally each thing it does, in plain words. Then the same for a Val wired by a grown-up, its wiring hidden.',
        window: 'the jawless fish',
        acts: ['swims forward', 'turns', 'feeds on the bottom', 'darts away'],
        valColumn: 'the hidden Val', budget: 'time budget',
        before: ['a shadow above', 'it touched something', 'nothing', 'I didn’t see']
      },
      layers: {
        text: 'This Val has a hidden wiring of behaviour cards, in layers: a card wins over every card below it whenever it fires. Watch Val, then put the cards into layers, one to a layer.',
        how: 'Drag a card to a layer, or tap a card and then a layer.',
        rows: [{ id: 'well', name: 'Top: wins whenever it fires' }, { id: 'some', name: 'Second' }, { id: 'third', name: 'Third' }, { id: 'not', name: 'Bottom: when nothing else fires' }],
        hand: ['startled', 'shy', 'hungry', 'bored'], best: 'startled',
        handLabel: 'cards not used',
        nudge: { startled: 'You may be onto something. Bump Val while it heads for the lamp: what wins?', shy: 'Put a box in Val’s way while it heads for the lamp: what wins?', hungry: 'Cover the lamp: does Val still head somewhere?', bored: 'Bored only runs when nothing else fires. What did Val do with nothing around?', none: 'Nothing is in the top layer yet.' },
        nudgeOrder: ['startled', 'shy', 'hungry', 'bored'],
        because: { startled: 'a bump beat everything else', shy: 'it kept off the box, even near the lamp', hungry: 'it went for the lamp', bored: 'it cruised when nothing was around', none: 'none of the cards seemed quite right' },
        said: '[The grown-up reveals the wiring:]',
        answer: '[The hidden wiring is chosen by a grown-up on Val (firmware: hidden presets, not built).] In this example: Startled on top, then Shy, then Hungry, with Bored at the bottom.'
      },
      canVal: {},
      trials: {
        text: 'Rebuild your guess on a second Val (or the same one, after), and run both side by side. Predict first: will they match?',
        where: ['matched', 'mostly matched', 'didn’t match'],
        list: [{ id: 'h1', what: 'your layers vs the hidden ones', why: 'same floor, same lamp, same box' }]
      },
      inside: {
        cards: ['startled', 'shy', 'hungry'],
        ask: 'So: can Val do what the fish does?',
        earlier: 'Your top card:',
        reveal: ['Each card is one simple behaviour. The layers decide which one drives when two fire at once: the top one wins, and the others wait.', 'The fish’s escape is wired to beat its feeding, so a shadow overhead always wins over food.'],
        moral: 'Simple layers, one on top of another, look like choices.',
        jargon: 'This is subsumption: a higher layer suppresses the ones below.',
        grownUp: '[For the grown-up: Brooks’s subsumption architecture (1986); Tinbergen’s hierarchy of instincts (1951) is a close cousin (medium confidence on calling it an ancestor). Val_Brooks has the behaviours and arbitration; hidden presets, hints and face symbols are not built. PAW-Robotics’ Robot Ethology inspired the mechanic; nothing copied.]'
      }
    }],
    report: {
      sub: 'Waypoint 8 · [The River Mouth]',
      questions: [{ id: 'fish', q: 'Is the fish an agent?' }, { id: 'canval', q: 'Can Val do what it does?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: puts one goal ahead of another',
      badges: [{ id: 'lamprey', sticker: 'Your jawless fish badge: open the checklist' }],
      footnote: '[Draft:] Watch a bird at a feeder: what does it do when a shadow passes? Feeding or safety: which wins?', footnoteArt: 'creatures/lamprey.svg', footnoteAlt: 'A lamprey'
    }
  }
];
