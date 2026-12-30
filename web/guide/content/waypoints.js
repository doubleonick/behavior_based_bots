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
  play: 'Play', pause: 'Pause', nextRun: 'Next',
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
        k: 'c', who: 'earthworm', valScene: 'val-damp', still: 'creatures/earthworm.svg', val: null, flow: ['watch', 'canval', 'try', 'look'],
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
          wires: ['light +, damp −', 'light −, damp +', 'I’m not sure'],
          then: 'Add a Color Unit on each side, looking down.', toBuild: 'build it'
        },
        trials: {
          text: 'A lamp on one side, blue tape in the shade on the other. Predict first, then run Val three times and mark where it ended up.',
          where: ['on the blue, in the shade', 'in the light', 'somewhere else'],
          list: [{ id: 'c4', what: 'light +, damp −', why: 'two senses, each side' }],
        valWindow: 'Val, light + and damp − (simulated)'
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
      k: 'a', who: 'seahare', valScene: 'val-habit', still: 'creatures/seahare.svg', val: null, build: 'v4',
      intro: {
        heading: '[The Tide Pools]', sub: 'Waypoint 4 · the sea hare',
        story: '[The story for this waypoint: back down to the shore, rock pools at low tide. The owner writes it.]',
        facts: ['A sea hare is a big soft sea slug that grazes on seaweed.', 'On its back is a gill it breathes with. Touch near it and the sea hare pulls the gill in.', 'Scientists have studied its few large nerve cells for fifty years.'],
        sketch: { art: 'creatures/seahare.svg', alt: 'A sea hare: a soft slug with two ear-like feelers', cls: 'creaturesketch',
          labels: [['a', ['two “ears” that smell', '']], ['b', ['a soft body', '']], ['c', ['a gill on its back', '']]] },
        question: 'When something touches it, the sea hare’s nerves pull its gill in. The touch comes again, and again, and again.',
        ask: 'What happens the fifth time?'
      },
      watch: { text: 'A rock pool. An explorer touches the water beside the sea hare’s gill with a paintbrush: five times, one straight after another. Watch the gill each time: does it pull in as far?', window: 'the sea hare: each pencil mark is one touch, as high as the gill pulled in, 0 to 4',
        note: 'The gill is the frilly plume on its back. When it pulls in, the two flaps beside it close over it.' },
      describe: {
        hand: ['cautious', 'afraid', 'restless', 'lazy'], best: 'cautious',
        nudge: { cautious: 'You may be onto something. Watch again: is the fifth touch the same as the first?', afraid: 'Afraid turns away every time. Does the sea hare pull in just as much each time?', restless: 'Restless hurries when the source is strong. Does the sea hare move faster?', lazy: 'Lazy slows near the source. Is that what changes?', none: 'Nothing is in Well suited yet. Watch again: is any card close?' },
        nudgeOrder: ['cautious', 'afraid', 'restless', 'lazy'],
        because: { cautious: 'it pulls in less each time, until it hardly notices', afraid: 'it pulls away from the touch', restless: 'it moves when it is touched', lazy: 'it slows down', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study sea hares say:',
        answer: 'Cautious fits best: at first it pulls right in, then less each time, and by the fifth touch hardly at all. That is getting used to something. Afraid fits somewhat, at first. Restless and Lazy don’t fit: they are about how strong the source is, not how often it comes.'
      },
      canVal: {
        text: 'Every wire so far did the same thing every time. This one has a supply: carrying a signal uses some up, and resting fills it up again.',
        ask: 'Could Val get used to something, like the sea hare?',
        wireAsk: 'What should the wire do each time the source comes back?',
        wires: ['the same every time', 'a little less each time', 'I’m not sure'],
        then: 'Cross the ToFs and set Val up again.', toBuild: 'set Val up'
      },
      trials: {
        text: 'Put a box in Val’s way. Val keeps driving, so after each run catch it and set it back at the start: five runs, one straight after another. Predict every run first, then mark what Val did.',
        realNote: 'With the real Val: if it stops swerving before you have seen any change, its supply has run down. Leave it alone for a minute to fill up, then start again.',
        // a table of runs, not three ticks (owner, 2026-12-21)
        list: [{ id: 'w4runs', what: 'the same box, five times', why: 'a wire with a supply', runs: 5 }],
        runs: {
          scale: [0, 1, 2, 3, 4], key: 'how much Val swerves: 0 none, 2 a little, 4 sharply',
          cols: ['run', 'I predict', 'Val swerved'], runWord: 'run',
          close: 'Your prediction was within one of what Val did on {n} of {of} runs.',
          less: 'Val swerved less as the runs went on, the way the sea hare pulls its gill in less each touch.',
          notLess: 'Val didn’t swerve less by the last run. Were the runs far apart? A rest undoes it: try them one straight after another.'
        },
        valWindow: 'Val, a wire with a supply (simulated): after each run Val stops where it ended. Mark the table, then press Next.'
      },
      inside: {
        cards: ['cautious', 'afraid'],
        ask: 'So: can Val do what the sea hare does?',
        reveal: ['Each wire has a supply. What reaches the wheel is what the sensor feels times the supply. Carrying a signal uses supply up; resting slowly fills it again.', 'The sea hare works the same way: its nerve cell runs short of the chemical it passes on, and makes more while resting. Nothing inside decides to ignore the touch.'],
        moral: 'Getting used to something can be as simple as a wire running low on its supply.',
        jargon: 'This is habituation.',
        grownUp: '[For the grown-up: the sea hare’s (Aplysia’s) gill-withdrawal reflex habituates by short-term synaptic depression (Kandel; high confidence): the sensory cell’s supply of the chemical it releases is depleted by repeated use, much of the effect though not all (medium-high confidence). In the lab the touch is to the siphon, beside the gill. Val’s version: a wire with a supply (the trial sketch W4_Habituation).]'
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

  // ================= Waypoint 5: Vehicle 4, a nerve cell on the wire (the toad, the tick) =================
  // 2026-12-03 (owner): two parts, 5a the toad (Picky: a favourite level, Vehicle 4a) and
  // 5b the tick (Patient: a threshold, Vehicle 4b).
  {
    n: 5, place: '[The Ridge]', runhead: 'Waypoint 5',
    parts: [{
      k: 'a', who: 'toad', valScene: 'val-orbit', still: 'creatures/toad.svg', val: null, build: 'v5',
      intro: {
        heading: '[The Ridge]', sub: 'Waypoint 5 · 5a · the toad',
        story: '[The story for this waypoint: up on the ridge, among stones and long grass. The owner writes it.]',
        facts: ['A toad sits still and waits for food to come past.', 'It snaps at small moving things the size of a worm or a beetle. Something much bigger, it backs away from. Something much smaller, it ignores.', 'Up to now, more in has meant more out, smoothly. The toad likes one size best.'],
        sketch: { art: 'creatures/toad.svg', alt: 'A toad from above: a wide warty body, big eyes, bent back legs', cls: 'creaturesketch',
          labels: [['a', ['big eyes that see movement', '']], ['b', ['a sticky tongue', '']], ['c', ['strong back legs', '']]] },
        question: 'Things move past the toad: a tiny fly, a worm, a beetle, a big boot. Its eyes see all of them.',
        ask: 'Which does it go for?'
      },
      watch: { text: 'Stones and grass from above. Things of different sizes move past the toad. Watch which it turns to, and which it backs off from.', window: 'the toad' },
      describe: {
        hand: ['picky', 'aggressive', 'afraid', 'love'], best: 'picky',
        nudge: { picky: 'You may be onto something. Watch again: does it go for the biggest thing?', aggressive: 'Aggressive goes for anything, the stronger the harder. Does the toad go for the boot?', afraid: 'Afraid turns away from everything. Does the toad turn from the worm?', love: 'In love stops facing the source. Does the toad stop by the worm, or snap at it?', none: 'Nothing is in Well suited yet. Watch again: is any card close?' },
        nudgeOrder: ['picky', 'aggressive', 'afraid', 'love'],
        because: { picky: 'it goes for middle-sized things and backs off from big ones', aggressive: 'it snaps at things', afraid: 'it backs away from big things', love: 'it faces the worm', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study toads say:',
        answer: 'Picky fits best: the toad likes one size best. Too small, it ignores; worm-sized, it turns and snaps; too big, it backs away. Aggressive and Afraid each fit part of it: Aggressive for the worm, Afraid for the boot. Picky is both, at different levels.'
      },
      canVal: {
        text: 'A nerve cell on Val’s wire that likes one level best: the most out at that level, less above and below.',
        ask: 'Could Val be picky, like the toad?',
        wireAsk: 'Val’s eye sees a lamp. What should the nerve cell do?',
        wires: ['most at a middle brightness', 'more for brighter', 'I’m not sure'],
        then: 'Set the nerve cell on Val’s setup screens: a favourite level.', toBuild: 'set Val up'
      },
      trials: {
        text: 'A lamp on the floor, Val a little way off. Predict first, then run Val three times and mark what it did.',
        where: ['circled the lamp', 'ran into the lamp', 'drove away'],
        list: [{ id: 'e1', what: 'a favourite level', why: 'Vehicle 4a' }],
        valWindow: 'Val, crossed, a favourite level (simulated)'
      },
      inside: {
        cards: ['picky', 'aggressive'],
        ask: 'So: can Val do what the toad does?',
        reveal: ['A favourite level: the nerve cell gives most at one brightness. Far off, Val is drawn in; too close, pushed off; so it circles.', 'In the toad, nerve cells behind the eyes answer most to things of one size moving one way.'],
        moral: 'One nerve cell on a wire, and Val seems to have tastes.',
        jargon: 'Braitenberg’s Vehicle 4a: a wire that isn’t a straight line.',
        grownUp: '[For the grown-up: Ewert’s studies of prey and predator recognition in toads (worm vs anti-worm stimuli; tuning to size) are well documented (high confidence on the behaviour; the single-cell story is simplified). Val’s version is the trial sketch W5_Vehicle4a: a nerve cell beside the wire holds it back twice as hard as it fires. Val_Vehicle’s same arithmetic gave a recognisable orbit on the robot, not measured (medium-low confidence).]'
      }
    }, {
      k: 'b', who: 'tick', valScene: 'val-thresh', still: 'creatures/tick.svg', val: null, build: 'v5b',
      intro: {
        heading: '[The Ridge]', sub: 'Waypoint 5 · 5b · the tick',
        story: '[A tick on a grass stem by the path. The owner writes it.]',
        facts: ['A tick climbs a grass stem and waits, sometimes for months.', 'It has no eyes. It smells for one thing: the sweat of an animal.', 'When the smell is strong enough, it lets go and drops.'],
        sketch: { art: 'creatures/tick.svg', alt: 'A tick from above: a round flat body, a small head, eight legs', cls: 'creaturesketch',
          labels: [['a', ['eight legs', '']], ['b', ['a nose on its front legs', '']], ['c', ['a body that swells', '']]] },
        question: 'An animal walks up the path toward the tick’s stem. Its smell gets a little stronger with every step.',
        ask: 'When does the tick let go?'
      },
      watch: { text: 'A grass stem from the side, a deer walking toward it. Watch the tick as the deer comes closer.', window: 'the tick' },
      describe: {
        hand: ['patient', 'restless', 'lazy', 'aggressive'], best: 'patient',
        nudge: { patient: 'You may be onto something. Watch again: does the tick move a little as the deer starts coming?', restless: 'Restless speeds up a little as the source gets stronger. Does the tick move a little at a time?', lazy: 'Lazy slows down near the source. Was the tick moving before?', aggressive: 'Aggressive goes for the source the moment it notices it. Did the tick go at once?', none: 'Nothing is in Well suited yet. Watch again: is any card close?' },
        nudgeOrder: ['patient', 'aggressive', 'restless', 'lazy'],
        because: { patient: 'it does nothing at all, then drops all at once', restless: 'it moves when the smell gets strong', lazy: 'it stays still', aggressive: 'it goes for the deer', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study ticks say:',
        answer: 'Patient fits best: nothing at all while the smell is weak, then all at once when it is strong enough. Aggressive fits somewhat, at the end. Restless and Lazy change smoothly, a little at a time: the tick doesn’t.'
      },
      canVal: {
        text: 'A nerve cell on Val’s wire with a threshold: nothing out until the reading passes a level, then all at once.',
        ask: 'Could Val be patient, like the tick?',
        wireAsk: 'Where should the threshold be?',
        wires: ['high: only a strong light', 'low: any light at all', 'I’m not sure'],
        then: 'Set the nerve cell on Val’s setup screens: a threshold.', toBuild: 'set Val up'
      },
      trials: {
        text: 'Val sits still in the dim. Bring a lamp slowly closer. Predict first: when will Val move? Then try it three times and mark it.',
        where: ['nothing, then all at once', 'a little at a time', 'didn’t move'],
        list: [{ id: 'e2', what: 'a threshold', why: 'Vehicle 4b' }],
        valWindow: 'Val, crossed, a threshold (simulated): the dashed ring is where the light is strong enough'
      },
      inside: {
        cards: ['patient', 'restless'],
        ask: 'So: can Val do what the tick does?',
        reveal: ['A threshold: below it the nerve cell gives nothing, so Val waits. Above it, everything at once.', 'The tick’s nerve cells for that smell work the same way: a little smell does nothing; enough, and it drops.'],
        moral: 'A threshold turns a little more into all or nothing.',
        jargon: 'Braitenberg’s Vehicle 4b: a wire with a threshold.',
        grownUp: '[For the grown-up: von Uexküll’s tick (1934), dropping at the smell of butyric acid, is the classic example of an Umwelt (well known; the single-cue story is simplified: warmth and carbon dioxide matter too). Val’s version is the trial sketch W5_Vehicle4b: a nerve cell on the wire, all or none; unmeasured on the robot.]'
      }
    }],
    report: {
      sub: 'Waypoint 5 · [The Ridge]',
      questions: [{ id: 'toad', q: 'Is the toad an agent?' }, { id: 'tick', q: 'Is the tick an agent?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: likes one thing best, or waits until it is strong enough',
      badges: [{ id: 'toad', sticker: 'Your toad badge: open the checklist' }, { id: 'tick', sticker: 'Your tick badge: open the checklist' }],
      footnote: '[Draft:] Roll a small ball past a cat, then a big one. Which does it chase? When do you finally get up for dinner: the first call, or the loud one?',
      footnoteArt: 'creatures/toad.svg', footnoteAlt: 'A toad'
    }
  },

  // ================= Waypoint 6: a fading memory (the roundworm again) =================
  {
    n: 6, place: '[The Forest Floor]', runhead: 'Waypoint 6',
    parts: [{
      k: 'a', who: 'roundworm2', valScene: 'val-memory', still: 'creatures/roundworm.svg', val: null, build: 'v6',
      intro: {
        heading: '[The Forest Floor]', sub: 'Waypoint 6 · the roundworm, again',
        story: '[The story for this waypoint: into the forest, under the leaves. The owner writes it.]',
        facts: ['The roundworm from the meadow, again.', 'On a rich patch of food it stays, turning often: it dwells. When food runs out it roams, in long straight runs.', 'It keeps dwelling for a while even after the food is gone.'],
        sketch: { art: 'creatures/roundworm.svg', alt: 'A roundworm', cls: 'creaturesketch',
          labels: [['a', ['dwelling: short turns', '']], ['b', ['roaming: long runs', '']], ['c', ['', '']]] },
        question: 'The roundworm has two ways of moving, and switches between them. It doesn’t switch the moment the food changes.',
        ask: 'What makes it switch?'
      },
      watch: { text: 'Leaf litter from above, a patch of food that runs out. Watch the roundworm before and after.', window: 'the roundworm' },
      describe: {
        hand: ['persistent', 'love', 'restless', 'explorer'], best: 'persistent',
        nudge: { persistent: 'You may be onto something. Watch again: does it change the moment the food runs out?', love: 'In love stays at the source. What happens when the food is gone?', restless: 'Restless only depends on the source now. Does the worm?', explorer: 'Explorer leaves each source. Does the worm leave straight away?', none: 'Nothing is in Well suited yet. Watch again.' },
        nudgeOrder: ['persistent', 'love', 'explorer', 'restless'],
        because: { persistent: 'it keeps dwelling for a while, then switches to roaming', love: 'it stays on the food', explorer: 'it leaves the patch', restless: 'it moves more when there is less food', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study roundworms say:',
        answer: 'Persistent fits best: it keeps dwelling for a while after the food has gone, then roams; what it does depends on what happened before, not just now. The others only depend on now.'
      },
      // 2026-12-26 (owner): the memory fades. One new feature on waypoint 5's nerve cell: it
      // listens to itself a little. Food is blue tape under a Color Unit looking down on each
      // half; the cell slows its wheel. Vehicle 5 (a cell that holds, another sense that
      // switches it off) is an optional side trail beside the Field Entry (report.side).
      canVal: {
        text: 'The nerve cell from the ridge, with one new wire: it listens to itself. While Val is on the food, the cell slows its wheel. After the food, it keeps hearing itself, a little less each moment, until it fades.',
        ask: 'Could Val remember, like the roundworm?',
        wireAsk: 'How much should the cell listen to itself?',
        wires: ['not at all', 'a little', 'a lot', 'I’m not sure'],
        then: 'Give each half a Color Unit looking down, lay some blue tape for food, and set the nerve cell to listen to itself a little.', toBuild: 'set Val up'
      },
      trials: {
        text: 'Lay a patch of blue tape: the food. Let Val drive onto it and off again. Predict first, then run Val three times and mark what it did.',
        where: ['slow on the tape only', 'slow a while after, then fast', 'slow for ever', 'something else'],
        list: [
          { id: 'g1', what: 'the cell does not listen to itself', why: 'the tick’s nerve cell, as at the ridge' },
          { id: 'g2', what: 'the cell listens to itself a little', why: 'a memory that fades' }
        ],
        valWindow: 'Val, a nerve cell that listens to itself a little (simulated)'
      },
      inside: {
        cards: ['persistent', 'love'],
        ask: 'So: can Val do what the roundworm does?',
        reveal: ['The nerve cell hears a little of what it said a moment ago. After the food, it keeps itself going, each moment a little weaker: Val remembers the food for a while, then forgets.', 'The roundworm’s dwelling lingers and fades too, kept going by chemicals inside it.'],
        moral: 'A cell that listens to itself remembers, for a while.',
        jargon: 'A memory that drains away by itself is called leaky.',
        grownUp: '[For the grown-up: after leaving food, C. elegans keeps turning often (local search) for several minutes, then switches to long runs (Gray, Hill & Bargmann 2005); dwelling states are set by serotonin signalling (Flavell et al. 2013); medium-high confidence. Val’s cell is a leaky integrator: its output is fed back at a weight below what would hold it, so it decays. The waypoint sketch is not written yet; Val_Vehicle’s self-listening Neuron has run recognisably on Val.]'
      }
    }],
    report: {
      sub: 'Waypoint 6 · [The Forest Floor]',
      questions: [{ id: 'roundworm', q: 'Is the roundworm an agent?' }, { id: 'canval', q: 'Can Val do what it does?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: remembers',
      badges: [{ id: 'roundworm', sticker: 'Your roundworm badge (again): open the checklist' }],
      footnote: '[Draft:] Do you keep feeling a little scared after a fright has passed? How long does it last?', footnoteArt: 'creatures/roundworm.svg', footnoteAlt: 'A roundworm',
      // the optional side trail (owner, 2026-12-26): "Not everyone will explore it; some might."
      side: {
        link: 'A side trail: Vehicle 5',
        runhead: 'Waypoint 6 · a side trail',
        heading: 'A side trail: Vehicle 5',
        text: ['The real roundworm works pretty similarly to the self-talking nerve cells we just saw.', 'This pair of cells (one per side of Val) is close to Braitenberg’s Vehicle 5, which has another sense that may interrupt the Persistent behaviour.'],
        try: 'To see what Vehicle 5 looks like: turn each cell’s listening all the way up, so it holds on for good. Then give the light a wire that switches the memory off. Drive Val over the food, then past the lamp.',
        ask: 'What do you think Val will do after the food? And after the lamp?',
        note: '[Turning the listening up works now. The light’s off switch is designed, not yet built for Val: the window shows what it would do.]',
        scene: 'val-v5', valWindow: 'Val, Vehicle 5 (simulated)',
        grownUp: '[For the grown-up: Braitenberg’s Vehicle 5 adds threshold units whose output feeds back on themselves, so a state outlasts its cause: memory. Here the cell is fed back strongly enough to hold, and a second sense inhibits it (FUTURE_WORK.md, Memory’s off switch, 2026-11). The worm’s own switching is mostly by fading, sometimes by a sense (oxygen, a threat); medium confidence.]',
        back: 'back to the Field Entry'
      }
    }
  },

  // ================= Waypoint 7: the potential field (the desert ant) =================
  // 2026-12-03 (owner): one creature, two basic responses (7a Attracted and Repulsed),
  // then one more complex (7b Equally attracted).
  {
    n: 7, place: '[The Dry Plain]', runhead: 'Waypoint 7',
    parts: [{
      k: 'a', who: 'ant', valScene: 'val-field', still: 'creatures/ant.svg', val: null, build: 'v7',
      intro: {
        heading: '[The Dry Plain]', sub: 'Waypoint 7 · 7a · the desert ant',
        story: '[The story for this waypoint: out onto the hot dry plain. The owner writes it.]',
        facts: ['A desert ant forages alone on hot sand, far from its nest.', 'It knows which way home is, by the sun.', 'A rock in the way doesn’t stop it.'],
        sketch: { art: 'creatures/ant.svg', alt: 'An ant: head, middle, a big back end, six legs', cls: 'creaturesketch',
          labels: [['a', ['eyes that read the sky', '']], ['b', ['six legs', '']], ['c', ['a nest far away', '']]] },
        question: 'Home pulls the ant one way. A rock sits right in its path.',
        ask: 'What does the ant do at the rock?'
      },
      watch: { text: 'Sand from above, the nest at the top, a rock on the way. Watch the ant head home.', window: 'the desert ant' },
      describe: {
        hand: ['attracted', 'repulsed', 'aggressive', 'afraid'], best: 'attracted',
        nudge: { attracted: 'You may be onto something. Is that all? Watch what it does at the rock.', repulsed: 'You may be onto something. Is that all? Watch where it goes after the rock.', aggressive: 'Aggressive heads for the source. Close: but does the ant’s eye steer it, or the way home?', afraid: 'Afraid turns away from the source. Close: but does it go round the rock, or away from it?', none: 'Nothing is in Well suited yet. Watch again.' },
        nudgeOrder: ['attracted', 'repulsed', 'aggressive', 'afraid'],
        because: { attracted: 'it heads for the nest', repulsed: 'it keeps off the rock', aggressive: 'it heads for the nest', afraid: 'it goes round the rock', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study desert ants say:',
        answer: 'Attracted and Repulsed both fit: home pulls the ant, the rock pushes it, and it goes round. Aggressive and Afraid look the same from outside. Look inside to see what is different.'
      },
      canVal: {
        text: 'One Val with two wheels, up to three sensors. Each sensor pulls Val toward what it senses, or pushes Val away, in the direction it points.',
        ask: 'Could Val head for something and keep off another, like the ant?',
        wireAsk: 'A lamp to reach and a box in the way. How should each sensor act?',
        wires: ['the lamp pulls, the box pushes', 'both pull', 'I’m not sure'],
        then: 'One Atom drives both wheels, with three senses: a light sensor on each side, and a ToF ahead.', toBuild: 'set Val up'
      },
      trials: {
        text: 'A lamp beyond a box. Draw the arrows first: where will Val go? Then run Val three times and mark it.',
        where: ['round the box to the lamp', 'into the box', 'stopped'],
        list: [{ id: 'f1', what: 'lamp pulls, box pushes', why: 'a pull and a push' }],
        valWindow: 'Val, the lamp pulls, the box pushes (simulated)'
      },
      inside: {
        cards: ['attracted', 'aggressive'],
        ask: 'So: can Val do what the ant does?',
        reveal: ['Attracted and Aggressive both head for the lamp. Aggressive does it with crossed wires to the wheels. Attracted does it with an arrow: the lamp pulls Val toward it, wherever Val is facing.', 'Repulsed is the same arrow, turned round: the box pushes Val away.', 'One difference from the real ant: its nest gives off no light. The ant carries its home arrow inside it, by counting its steps and reading the sun. Val gets its arrow from a lamp. The same arrow, from a different place.'],
        moral: 'The same behaviour can come from different insides.',
        jargon: 'A field of arrows, one at every spot, is a potential field.',
        grownUp: '[For the grown-up: desert ants (Cataglyphis) keep a running home vector by path integration (a sun and polarised-light compass, and step counting) and detour round obstacles (Wehner; well sourced). Val imitates the result, not the mechanism: the ant computes its home arrow inside itself, while Val senses a lamp’s pull from outside, and the lamp stands for “where home is”. Desert ants forage alone and lay no scent trails (the orange line in the window is only where the ant has been). Val_Field’s push and pull per sensor exists; this setup is unverified on the robot.]'
      }
    }, {
      k: 'b', who: 'ant2', valScene: 'val-two', still: 'creatures/ant.svg', val: null, build: null,
      intro: {
        heading: '[The Dry Plain]', sub: 'Waypoint 7 · 7b · the ant, between two pulls',
        story: '[The ant again, near home. The owner writes it.]',
        facts: ['Near the nest the ant also remembers landmarks: a bush, a stone.', 'Sometimes the sun says home is one way, and the landmarks say another.', 'The ant doesn’t pick one.'],
        sketch: { art: 'creatures/ant.svg', alt: 'An ant: head, middle, a big back end, six legs', cls: 'creaturesketch',
          labels: [['a', ['the sun: home is this way', '']], ['b', ['a landmark: no, this way', '']], ['c', ['', '']]] },
        question: 'Two pulls at once, each as strong as the other, pointing different ways.',
        ask: 'Which way does the ant go?'
      },
      watch: { text: 'The plain from above, the sun’s way home and the landmarks’ way home a little apart. Watch which way the ant goes.', window: 'the desert ant' },
      describe: {
        hand: ['equal', 'attracted', 'aggressive', 'explorer'], best: 'equal',
        nudge: { equal: 'You may be onto something. Watch again: does it go straight for either one?', attracted: 'Attracted is pulled by one source. Is there only one?', aggressive: 'Aggressive heads straight for one source. Which one would it pick?', explorer: 'Explorer visits a source and moves on to the next. Does the ant visit each in turn?', none: 'Nothing is in Well suited yet. Watch again.' },
        nudgeOrder: ['equal', 'attracted', 'aggressive', 'explorer'],
        because: { equal: 'it goes between the two, where the pulls add up', attracted: 'it is pulled toward home', aggressive: 'it heads for home', explorer: 'it moves between them', none: 'none of the cards seemed quite right' },
        said: 'Here is what scientists who study desert ants say:',
        answer: 'Equally attracted fits best: both pull at once, and the ant goes where the pulls add up, in between. Attracted fits somewhat: it is two of those. Aggressive and Explorer follow one source at a time.'
      },
      canVal: {
        text: 'Two sensors, two lamps: each lamp pulls, as hard as the other. The arrows add.',
        ask: 'Could Val be pulled two ways at once, like the ant?',
        wireAsk: 'Two lamps, one pulling left-ahead and one right-ahead. Where will Val go?',
        wires: ['between them', 'to the nearer one', 'I’m not sure'],
        then: 'Same Val, a second lamp.', toBuild: 'set Val up'
      },
      trials: {
        text: 'Two lamps the same distance away, a little apart. Draw the arrows and their sum first. Then run Val three times and mark it.',
        where: ['between them', 'to one lamp', 'turned round and round'],
        list: [{ id: 'f2', what: 'two lamps pulling', why: 'pulls that add' }],
        valWindow: 'Val, two lamps pulling (simulated)'
      },
      inside: {
        cards: ['equal', 'attracted'],
        ask: 'So: can Val do what the ant does?',
        reveal: ['Each lamp adds an arrow. Val drives along their sum: between them, closer to the stronger.', 'The ant’s cues add up too, each weighed by how sure it is.'],
        moral: 'Many small pulls, one path.',
        jargon: 'Adding the arrows is a vector sum.',
        grownUp: '[For the grown-up: Cataglyphis combines path integration and landmark guidance as a weighted average, each cue weighed by how reliable it is (Wehner; Wystrach, Mangan & Webb 2015; well sourced). Val can’t recognise a view: its second pull stands in for the landmarks, it doesn’t copy how ants use them. Two equal attractors can trap a potential-field robot between them (a local minimum); worth a later page. Val_Field with two pulling sensors is unverified on the robot.]'
      }
    }],
    report: {
      sub: 'Waypoint 7 · [The Dry Plain]',
      questions: [{ id: 'ant', q: 'Is the ant an agent?' }, { id: 'canval', q: 'Can Val do what it does?' }, { id: 'val', q: 'Is Val an agent?' }],
      rung: 'New on the checklist: is pulled and pushed, and balances the pulls',
      badges: [{ id: 'ant', sticker: 'Your ant badge: open the checklist' }],
      footnote: '[Draft:] Watch ants on a path: put a leaf in their way. Do they go round it, or over?', footnoteArt: 'creatures/ant.svg', footnoteAlt: 'An ant'
    }
  },

  // ================= Waypoint 8: subsumption, the ethology variant (the jawless fish) =================
  {
    n: 8, place: '[The River Mouth]', runhead: 'Waypoint 8', ethology: true,
    parts: [{
      k: 'a', who: 'lamprey', valScene: 'val-layers', still: 'creatures/lamprey.svg', val: null, build: 'v8', buildAfter: 'ethogram', flow: ['ethogram', 'layers', 'try', 'look'],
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
        text: 'This Val is wired from cards you already know, in layers: a card subsumes or suppresses (S) the cards below it when it fires. Watch Val, then put one card in each layer.',
        how: 'Drag a card to a layer, or tap a card and then a layer.',
        rows: [{ id: 'well', name: 'Top: wins whenever it fires' }, { id: 'some', name: 'Second' }, { id: 'third', name: 'Third' }, { id: 'not', name: 'Bottom: when nothing else fires' }],
        hand: ['afraid', 'repulsed', 'aggressive', 'explorer'], best: 'afraid',
        handLabel: 'cards not used',
        nudge: { afraid: 'You may be onto something. Bump Val while it heads for the lamp: what wins?', repulsed: 'Put a box in Val’s way while it heads for the lamp: what wins?', aggressive: 'Cover the lamp: does Val still head somewhere?', explorer: 'Explorer only runs when nothing else fires. What did Val do with nothing around?', none: 'Nothing is in the top layer yet.' },
        nudgeOrder: ['afraid', 'repulsed', 'aggressive', 'explorer'],
        because: { afraid: 'a bump beat everything else', repulsed: 'it kept off the box, even near the lamp', aggressive: 'it went for the lamp', explorer: 'it roamed when nothing was around', none: 'none of the cards seemed quite right' },
        said: '[The grown-up reveals the wiring:]',
        answer: '[The hidden wiring is chosen by a grown-up on Val (firmware: hidden presets, not built).] In this example: Afraid (of a bump) on top, then Repulsed (by the box), then Aggressive (for the lamp), with Explorer at the bottom.'
      },
      canVal: { toBuild: 'set Val up' },
      trials: {
        text: 'Rebuild your guess on a second Val (or the same one, after), and run both side by side. Predict first: will they match?',
        where: ['matched', 'mostly matched', 'didn’t match'],
        list: [{ id: 'h1', what: 'your layers vs the hidden ones', why: 'same floor, same lamp, same box' }],
        valWindow: 'the hidden Val (simulated)'
      },
      inside: {
        cards: ['afraid', 'repulsed', 'aggressive'],
        ask: 'So: can Val do what the fish does?',
        earlier: 'Your top card:',
        reveal: ['Each card is one you have met before. Nothing new is in the cards: what is new is the layers, which decide which one drives when two fire at once. The top one subsumes or suppresses the rest.', 'The fish’s escape is wired to beat its feeding, so a shadow overhead always wins over food.'],
        moral: 'Simple layers, one on top of another, look like choices.',
        jargon: 'This is subsumption: a higher layer suppresses the ones below.',
        grownUp: '[For the grown-up: Brooks’s subsumption architecture (1986); Tinbergen’s hierarchy of instincts (1951) is a close cousin (medium confidence on calling it an ancestor). Val_Brooks has the behaviours (escape on a bump, avoid, approach the light, wander or cruise) and arbitration; hidden presets, hints and face symbols are not built. PAW-Robotics’ Robot Ethology inspired the mechanic; nothing copied.]'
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
