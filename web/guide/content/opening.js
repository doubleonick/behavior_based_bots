/* The guide's content for the opening: cover, inside cover, map, Meet Val and Val's
   button. Words, places and creatures only: no colours, fonts or layout (those are in
   style/notebook.css) and no drawings (those are files in art/).

   Anything in [square brackets] is a placeholder for the owner to write or decide.
   Art is named by path, relative to art/<style>/ unless it starts with "val/". */

window.GUIDE = {
  title: {
    kicker: '[A robot adventure]',
    name: ["Val's", 'Expedition'],
    tagline: '[Build a robot. Meet the creatures. Explore a living world.]',
    pill: 'build · meet · explore'
  },

  // The cover. "journal" (2026-11-27): a field journal, not a game box: a printed
  // label with a small ink-and-wash picture from the prologue, the Ci pressed into the
  // leather; bright colour is earned (stickers go on as the explorer travels).
  // The earlier options are kept: ?cover=mix (or stickers, or picture).
  cover: {
    variant: 'journal',
    // scroll (2026-11-29): the ribbon-scroll label (web/mockups/guide/make_cover_label.py),
    // with the explorer's name and start date on a slip below. Without it, the printed
    // label of 2026-11-27 (kicker, vignette, title) comes back.
    label: { kicker: 'Field notebook', vignette: 'prologue/earth-after.svg',
             scroll: 'cover-label.svg',
             scrollAlt: "Val's Expedition! A ribbon scroll with Val's face; the sun, the moon and a moth on the left; a tree, a rock and a log on the right; along the bottom a path of creatures that splits into animals with and without a backbone.",
             explorer: 'Explorer', begun: 'Begun' },
    // stuck round the title, in this order (the style decides where each one goes)
    stickers: ['ant', 'jelly', 'val', 'woodlouse', 'moth', 'bee', 'map-scrap', 'question'],
    picture: 'cover-picture.svg',
    colours: [
      { id: 'black', name: 'black' },
      { id: 'navy', name: 'navy blue' },
      { id: 'orange', name: 'burnt orange' },
      { id: 'maroon', name: 'maroon' },
      { id: 'green', name: 'forest green' },
      { id: 'purple', name: 'deep purple' }
    ],
    defaultColour: 'navy',
    chooseColour: 'Choose your notebook',
    open: 'open the notebook'
  },

  inside: {
    promisesKicker: 'Your expedition',
    promisesTitle: 'On this journey you will…',
    promises: [
      { art: 'val', text: 'Build Val, a robot that grows: [eleven] robots from one.' },
      { art: 'creatures/jelly.svg', text: 'Meet creatures older than the dinosaurs, and some that live in your garden.' },
      { art: 'icons/bulb.svg', text: 'Find out how a brain can be made of a few wires.' },
      { art: 'icons/flag.svg', text: 'Take on a challenge at every waypoint.' },
      { art: 'icons/star.svg', text: 'Collect a sticker for every place you reach.' },
      { art: 'icons/pencil.svg', text: 'Write what you discover in this notebook.' }
    ],
    belongsTo: 'This notebook belongs to',
    namePlaceholder: 'your name',
    begun: 'Expedition begun',
    ifFound: 'If found, please return to',
    turn: 'Turn the page'
  },

  // The map's places, in map coordinates (the map is 1040 wide, 840 high; the fold is
  // at 520). Creatures are placed relative to the place: dx, dy, size, turn.
  // [Places and most creatures are placeholders until the creatures are chosen.]
  map: {
    title: '[The Living World]',
    uncharted: 'Uncharted…',
    slide: 'Slide the map to see all of it.',
    // The owner's own map drawing (2026-11-22), cleaned; places are in its pixels.
    // More places come when the owner redraws the map with them.
    drawing: { art: 'map-owner.jpg', w: 917, h: 632,
               alt: "A hand-drawn map: the sea on the left, a pale shore, a dark ridge, then grassland where a river runs from the mountains, through a lake and forest, down to the sea." },
    places: [
      { id: 'jelly-shallows', name: 'The Jelly Shallows', x: 95, y: 250,
        creatures: [['jelly', -30, -60, 40], ['jelly', 22, -48, 28]] },
      // Val's Workshop was here until 2026-12-07 (owner: "Val is with you ... The workshop
      // is wherever you are"). Waypoint 1's leg still starts where it stood, by the river
      // mouth: where the journey upstream begins.
      // Waypoints 2 and 3 (settled 2026-11-29; names are placeholders until the owner's
      // redraw names them). 2: a flatworm (no backbone) and a sea turtle hatchling
      // (backbone) on the upper shore. 3: a roundworm, a hummingbird and an earthworm in
      // the meadow below the lake, past the ridge.
      { id: 'hatchling-beach', name: '[Hatchling Beach]', x: 215, y: 175,
        creatures: [['flatworm', -34, -50, 30, 90], ['turtle-hatchling', 22, -56, 34]] },
      { id: 'lake-meadow', name: '[The Lake Meadow]', x: 540, y: 525,
        creatures: [['roundworm', -46, -44, 34], ['hummingbird', 4, -62, 38], ['earthworm', 44, -40, 36]] },
      // Waypoints 4 to 8 (placed 2026-12-03, basic form; names and spots are placeholders
      // until the owner's redraw): rock pools on the lower shore, the ridge, a dry plain,
      // the forest under the mountains, and where the river meets the sea
      { id: 'tide-pools', name: '[The Tide Pools]', x: 205, y: 575,
        creatures: [['seahare', 0, -48, 38]] },
      { id: 'ridge', name: '[The Ridge]', x: 330, y: 150,
        creatures: [['toad', -24, -48, 34], ['tick', 22, -40, 22]] },
      { id: 'dry-plain', name: '[The Dry Plain]', x: 790, y: 520,
        creatures: [['ant', -22, -46, 28], ['ant', 18, -40, 22, 40]] },
      { id: 'forest-floor', name: '[The Forest Floor]', x: 655, y: 300,
        creatures: [['roundworm', 0, -40, 32]] },
      { id: 'river-mouth', name: '[The River Mouth]', x: 255, y: 405,
        creatures: [['lamprey', 0, -40, 44]] }
    ],
    // where each stop happens, and the route to it (drawn only once it is unlocked)
    stops: [
      { id: 'meet-val', n: 0, name: 'Meet Val', place: null },
      { id: 'v1', n: 1, name: 'Vehicle 1', place: 'jelly-shallows',
        route: [[350, 440], [300, 432], [250, 390], [205, 340], [160, 300], [120, 280]] },
      { id: 'v2', n: 2, name: 'Vehicles 2a and 2b', place: 'hatchling-beach',
        route: [[120, 280], [150, 250], [180, 215], [205, 190]] },
      { id: 'v3', n: 3, name: 'Vehicles 3a, 3b and 3c', place: 'lake-meadow',
        route: [[225, 190], [265, 260], [300, 340], [320, 420], [380, 460], [450, 480], [520, 505]] },
      { id: 'v4', n: 4, name: 'Habituation', place: 'tide-pools',
        route: [[520, 505], [450, 525], [380, 555], [300, 580], [225, 580]] },
      { id: 'v5', n: 5, name: 'Vehicles 4a and 4b', place: 'ridge',
        route: [[225, 570], [255, 500], [250, 430], [235, 350], [265, 265], [305, 200], [330, 165]] },
      // Waypoints 6 and 7 swapped (owner, 2026-12-26): the roundworm's fading memory follows
      // straight on from waypoint 5's nerve cell; the ant's field comes just before 8's layers.
      // So the route now goes Ridge, Forest Floor, Dry Plain, then back west to the River Mouth.
      { id: 'v6', n: 6, name: 'A fading memory', place: 'forest-floor',
        route: [[345, 165], [450, 220], [545, 262], [605, 288], [640, 302]] },
      { id: 'v7', n: 7, name: 'A potential field', place: 'dry-plain',
        route: [[665, 312], [705, 348], [740, 420], [765, 490], [778, 510]] },
      { id: 'v8', n: 8, name: 'Subsumption', place: 'river-mouth',
        route: [[770, 525], [700, 478], [625, 445], [560, 432], [480, 428], [400, 422], [275, 412]] }
    ],
    // Val on the map (2026-12-07): the form Val had at the end of the last waypoint
    // finished (after: that waypoint's number; 0 = once Val is met, before any build).
    // turns: the drawing faces up the page and turns to follow the route.
    valForms: [
      { after: 0, art: 'val/val-face.svg', alt: "Val's face", turns: false },
      { after: 1, art: 'build/v1/top.webp', alt: 'Val as Vehicle 1, from above', turns: true },
      { after: 2, art: 'build/v2/top2.webp', alt: "Val's two modules side by side, from above", turns: true }
    ],
    nextStop: 'Next: waypoint 1',
    // the map's corner link: before Val is met, then after (2026-11-30: the next place
    // to tap was unclear)
    mapStart: 'meet Val first',
    // once waypoint 1's Field Entry is done: on to waypoint 2 (built 2026-12-02)
    nextStop2: 'Next: waypoint 2',
    // from waypoint 3 on (2026-12-03): {n} is the waypoint, {place} its place
    nextStopN: 'Next: waypoint {n}',
    mapNextN: 'go to waypoint {n}, {place}',
    // before its pin is dropped the place's name is not given away (2026-12-07)
    mapGoN: 'go to waypoint {n}',
    soon: 'coming soon',
    mapSoonN: 'waypoint {n} is next: coming soon',
    mapEnd: 'the end of the map, so far',
    notYet: 'Not yet: the route will reach here.'
  },

  // Waypoint 0 (owner, 2026-12-02): meeting a companion, not a tour of its mechanics.
  // No build here (owner, 2026-12-02: the builds repeated each other and stalled the
  // opening): the child predicts, then switches Val on on the page and its face says
  // hello, as the real Val does (face.js). Vehicle 1's build, at waypoint 1, builds the body.
  meetVal: {
    heading: 'Meet Val',
    sub: 'Waypoint 0: your companion',
    story: '[The story for this waypoint: in the workshop, the robot you will take on the expedition. The owner writes it.]',
    // the owner's redraft (2026-12-09), in the less stiff version the owner chose; "Meet, Val."
    // is a first line, not a heading. It promises the choice at each waypoint: physical Val
    // or digital Val, made at "Can Val do that?" (owner, 2026-12-09)
    lines: [
      'Meet, Val.',
      "Val Brooks is a robot, and your companion on this expedition. Together you'll go looking for the secrets of agency.",
      'Right now Val has almost nothing, just like the first cells: no senses, and no way to move. Only a brain, a battery and a face.',
      "That will change. At each expedition waypoint you'll meet a creature from Earth's past or present, and Val will get a new body to help you study it.",
      "Some parts of Val never change. Its core is a frame; a small square computer called an Atom Matrix, which is Val's brain and its face; and a base called the Atom Motion, which holds the battery and has ports for motors and sensors.",
      "If you have the parts from Curious Innovations, you'll build each body yourself. If not, you can put together a digital Val right here on the page. At every waypoint, before the experiments begin, you'll choose: physical Val or digital Val."
    ],
    split: 4,                     // the first spread holds lines 0-3; the picture and the rest on its right page
    toWake: 'turn the page to wake Val up',
    bodyArt: 'build/v1/s4.webp',
    bodyAlt: "Val's body: the frame, the Atom Motion with its battery, and the Atom Matrix, its face, at the back",
    predict: 'What do you think Val will do when it is switched on?',
    valArt: 'build/v1/top.webp',   // Val as built (Vehicle 1), from above, in the build's ink and wash (2026-12-02)
    valAlt: 'Val seen from above: a black frame with a blue battery, a face screen at the back, and a light sensor at the front'
  },

  // Val's face on the page (face.js): the words it mouths, one per word of the firmware's
  // sayHello() (firmware/shared/Face.cpp), shown in a speech bubble as it talks
  wake: {
    runhead: 'Waypoint 0 · Wake Val up',
    switchOn: 'switch Val on',
    isOn: 'Val is on',
    again: 'say it again',
    words: ['Hello,', 'my', 'name', 'is,', 'Val!'],
    faceOff: "Val's face: 25 lights, dark",
    faceTalking: 'Val\'s face, talking: "Hello, my name is, Val!"',
    faceResting: "Val's face: two blue eyes and an amber mouth",
    promise: [
      'Val is awake! It has a face, and it can show you what it is doing.',
      "But Val can't feel anything yet, and it can't move. Like the first cells, it can't do what agents do. Not yet."
    ],
    question: 'Will Val become an agent?',
    toMap: 'turn the page for the map'
  },

  // a Try window the child sets up (2026-12-08): after the first run, place and turn Val, move
  // the sources, add or take some away; the wiring stays the waypoint's; not tallied
  setup: {
    open: 'set it up yourself', done: 'done setting up',
    // the tag for each kind: − on one side, + on the other (owner, 2026-12-08); the − takes
    // away the last one the child added
    more: { lamp: 'add a lamp', box: 'add a box', tape: 'add a strip of damp tape' },
    less: { lamp: 'take away a lamp you added', box: 'take away a box you added', tape: 'take away a strip of tape you added' },
    again: 'put Val back', first: 'the first setup',
    hint: 'Drag Val or a {things}. The little ring turns Val. + adds one, − takes away one you added; or drag a {thing} out of the window.',
    hintVal: 'Drag Val to move it. The little ring turns it.',
    names: { lamp: ['lamp', 'lamps'], box: ['box', 'boxes'], tape: ['strip of damp tape', 'strips of damp tape'] },
    or: 'or',
    full: 'That is as many as this window holds.',
    notTallied: 'These runs are yours: not counted in the tally.'
  },

  nav: { back: 'back', turn: 'turn the page', page: 'page', skip: 'next section', skipTitle: 'Skip the pages of this section you have already seen', broken: 'Something went wrong drawing this page. Please tell us what it says:',
    // only with ?test in the address (for checking the guide)
    jump: 'jump to (testing)', opening: 'Opening', waypoint: 'Waypoint' },
  // the ribbon bookmark (2026-12-01): one ribbon, as in a real notebook. It starts at the
  // inside cover; tap the ribbon at the top of a page to move it there (as in Kindle),
  // tap it again to take it out (it goes back to the inside cover); tap the ribbon on
  // the closed notebook to open it where the ribbon is.
  bookmark: { open: 'Open the notebook at the bookmark', place: 'Put the bookmark on this page',
              here: 'The bookmark is on this page: tap to take it out', home: 'The bookmark starts here',
              // the second ribbon, which always marks the map (2026-12-07)
              map: 'Open the map', mapBack: 'Back to your page' }
};
