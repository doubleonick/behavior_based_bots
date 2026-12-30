/* The guide's builds (2026-12-01): LEGO-style instructions, made of reusable modules.

   Three layers, so a new build reuses what it shares with the others:
   - PARTS: every part, once: its drawing (art/notebook/build/<build>/p_<id>.webp, drawn
     to one scale) and its name (for screen readers; the pages show no words).
   - MODULES: a piece of building that more than one build can use (the base, the drive
     wheel, the counterweight, the front with its sensor and caster, a cable, the setup
     cards). Each is a list of pages; each page a list of blocks:
       { step: 'art', parts: [[part, count], ...], w: width, chip: 'S1' }  a numbered step
           (numbered through the whole build; a part '@art' is a finished sub-assembly)
       { turn: true }                       turn Val over (or back)
       { sub: [ { parts, art, w }, ... ], result: 'art' or [art, ...] }   a sub-assembly
           in its own box, with its own small numbers, and what it makes
       { cards: [ { photo, press: [...] }, ... ] }   setup cards: photos of Val's screen,
           and the press that answers each ('short', 'long', 'hand', 'lamp')
       { title: 'Build Val', small: 'Vehicle 1' }, { art, w }, { placeholder: '...' }
       { screens: [ { s, alt, press, sign }, ... ], small, text }   setup cards DRAWN, not
           photographed (waypoint 3 on, 2026-12-23): Val's screen as the firmware draws it,
           live; s is 'mount', 'plus' / 'minus' (the sign screen; sign: 1 or -1), 'moon',
           'sun', 'far', 'near' (a distance sensor), 'dry', 'damp' (the Color Unit looking
           down), 'cell', 'listen0' / 'listen1' / 'listen2' (the cell listening to itself:
           not at all, a little, a lot) or 'check'. With two wires (3c): signs: [1, -1], wire: 0 or 1
       { screenStep: { s, alt, text, press, sign } }   one drawn screen with its own words
       { cellKey: true }, { cellStep: 'words' }, { lampDemo: true }, { pencil: 'words' }
           the nerve cell's screen: what its colours mean; the big screen with the lamp
           and the long press; a lamp coming nearer, the bar following it; a pencil note
   - BUILDS: a build is its drawings folder, a title, a list of modules and (optionally)
     a page of every part laid out. The pages pair into spreads in order; a builds can
     follow another (waypoint 2 builds on waypoint 1's).

   The drawings are made by cad/render/render_build_<build>.sh and packaged by
   cad/render/package_build.py; the setup photos come from web/reference/setup_<build>/.
   Modules name their drawings; a build whose drawings differ (a two-module Val) gives
   its own folder, and its modules can be the same.
   [Placeholders] in square brackets. */

window.GUIDE = window.GUIDE || {};
window.GUIDE.build = {
  heading: 'Build Val',
  setupHeading: 'Set Val up',
  runhead: 'Build Val',
  runheadSetup: 'Set Val up',
  turnLabel: 'Turn Val over',
  press: { short: 'short press', long: 'long press', hand: 'cover the sensor with your hand', lamp: 'shine the lamp on it',
    box: 'hold a box close in front of the sensor', clear: 'nothing in front of the sensor',
    dry: 'stand Val on the dry floor', tape: 'stand Val with the Color Unit over the blue tape' },
  // the nerve cell's screen (waypoint 5): its key, and the lamp drawing's words
  cellKey: { cell: 'the nerve cell', felt: 'how much light Val feels' },
  lampDemo: { val: 'Val', lamp: 'lamp', here: 'here: long press' },

  parts: {
    pin: 'a black pin', motion: 'the Atom Motion', battery: 'the battery', matrix: 'the Atom Matrix',
    servo: 'the 360° servo in its frame', pulley: 'the grey pulley with its orange ring', tyre: 'the printed tyre',
    m12holder: 'the M12 holder', m12nut: 'the M12 nut', greybeam: 'a grey 1x3 beam',
    crossblock: 'a grey cross block (48989)', frontpins: 'two black 3L pins', dlight: 'the DLight',
    c_42003: 'a white connector (42003)', c_axle: 'a tan capped axle', c_conn: 'a tan axle connector',
    c_32013: 'a grey angled connector (32013)', c_short: 'a short capped axle', c_conn2: 'a light grey axle connector',
    c_wheel: 'the caster wheel'
  },

  modules: {
    // the frame, the Motion on its two pins, the battery (+ toward the front), the Matrix
    base: [
      [{ step: 's1', parts: [['pin', 2]], w: 250 }, { step: 's2', parts: [['motion', 1]], w: 250 }],
      [{ step: 's3', parts: [['battery', 1]], w: 250, chip: '+ ←' }, { step: 's4', parts: [['matrix', 1]], w: 250 }]
    ],
    // underneath: the servo on the left, its cable in S1; the wheel over the middle
    'drive-left': [
      [{ turn: true }, { step: 's5', parts: [['servo', 1]], w: 215, chip: 'S1' }, { step: 's6', parts: [['pulley', 1], ['tyre', 1]], w: 215 }]
    ],
    // the M12 counterweight, put together, then pegged on through a grey 1x3
    counterweight: [
      [{ sub: [{ parts: [['m12holder', 1], ['m12nut', 1]] }], result: 'm12sub', w: 170 }],
      [{ step: 's7', parts: [['@m12sub', 1], ['greybeam', 1], ['pin', 2]], w: 330 }]
    ],
    // the front: the cross block with the DLight, the swivel caster, both onto Val
    'front-dlight-caster': [
      [{ sub: [{ parts: [['crossblock', 1], ['frontpins', 1]], art: 'frontsub1', w: 130 },
               { parts: [['dlight', 1]], art: 'frontsub', w: 150 }] }],
      [{ sub: [{ parts: [['c_42003', 1], ['c_axle', 1], ['c_conn', 1], ['c_32013', 1], ['c_short', 1], ['c_conn2', 1], ['c_wheel', 1]] }],
         result: ['castersub', 'castersub2'], w: 150 }],
      [{ turn: true }, { step: 's8', parts: [['@frontsub', 1], ['@castersub', 1]], w: 340 }]
    ],
    // the sensor's cable to Port B
    // then switch Val on: it says hello, as it did on the page at Meet Val (2026-12-02)
    'cable-port-b': [
      [{ step: 's9', parts: [], chip: 'DLight → Port B', w: 340 },
       { label: 'Switch Val on. Does it say hello, the way it did when you met it?' }]
    ],
    // the setup cards for a Vehicle: Val's real screens, and the press that answers each
    'setup-vehicle': [
      [{ title: 'setup' }, { legend: true },
       { cards: [{ photo: '01_face_greeting', alt: "Val's face, talking" },
                 { photo: '02_mount_servo_left', alt: 'Which side is the servo on: a blue arrow, an amber dot bottom-left', press: ['short', 'long'] },
                 { photo: '03_wire_plus', alt: 'The wire: a green plus', press: ['short', 'long'] }] }],
      [{ cards: [{ photo: '04_dark_point_moon', alt: 'Dark: the moon, with the meter', press: ['hand', 'long'] },
                 { photo: '05_bright_point_sun', alt: 'Bright: the sun, with the meter', press: ['lamp', 'long'] },
                 { photo: '06_check', alt: 'Done: a check mark' }], top: 44 },
       { placeholder: '[Still to photograph] the static as setup starts; − and ×; "no sensor".' }]
    ],

    // Vehicles 2a and 2b (owner, 2026-12-02): "refer to waypoint 1 for the left side; then
    // add the right side; finally join the two and illustrate setup x2". The right module
    // is Vehicle 1 mirrored underneath (cad/render/render_build_v2.sh); the parts and the
    // sub-assemblies are Vehicle 1's. The join is a [placeholder] until it is designed.
    // (owner, 2026-12-02, second pass: less repeating) the right side is "a second Vehicle 1,
    // with its servo on the right": only that step is drawn
    'v2-two': [
      [{ label: 'Val gets a left side and a right side: two Vehicle 1s, mirror images of each other.' },
       { ref: { art: 'v2/top', w: 130, text: 'The left side is the Vehicle 1 you built at waypoint 1, its servo on the left.' } }]
    ],
    // the right side, then the join (a [placeholder] until it is designed)
    'v2-join': [
      [{ label: 'The right side: build a second Vehicle 1, with one change: its servo on the right.' },
       { turn: true }, { step: 'r5', parts: [['servo', 1]], w: 140, chip: 'S1 · on the right' },
       { step: 'pair', parts: [], w: 230 },
       { placeholder: '[Join the two, left beside right: still to be drawn.]' }]
    ],
    // each module is set up on its own Atom: the same sequence twice (owner, 2026-12-03:
    // "just indicate the sequence will happen twice, once per Atom"); only the servo's side differs
    'setup-v2': [
      [{ title: 'setup' }, { legend: true },
       { label: 'Do this twice, once on each Atom: first the left module, then the right.' },
       { cards: [{ photo: 'v1/01_face_greeting', alt: "Val's face, talking" },
                 { photo: 'v1/02_mount_servo_left', alt: 'Which side is the servo on: the dot bottom-left', press: ['short', 'long'] },
                 { photo: 'v1/03_wire_plus', alt: 'The wire: a green plus', press: ['short', 'long'] }] },
       { label: 'On the right module, choose the servo on the right.' }],
      [{ cards: [{ photo: 'v1/04_dark_point_moon', alt: 'Dark: the moon, with the meter', press: ['hand', 'long'] },
                 { photo: 'v1/05_bright_point_sun', alt: 'Bright: the sun, with the meter', press: ['lamp', 'long'] },
                 { photo: 'v1/06_check', alt: 'Done: a check mark' }], top: 30 },
       { label: 'Then the same again on the other Atom.' }]
    ],
    // waypoint 5 (owner, 2026-12-23): the screens known from before, then the nerve cell's,
    // set by one long press; drawn, not photographed ("use the stylized drawings")
    'setup-cell-toad': [
      [{ title: 'setup' }, { legend: true },
       { label: 'On each Atom, the screens you know:' },
       { small: true, screens: [{ s: 'mount', alt: 'Which side is the servo on: a blue arrow, an amber dot', press: ['short', 'long'] },
                                { s: 'plus', alt: 'The wire: a green plus', press: ['short', 'long'] },
                                { s: 'moon', alt: 'Dark: the moon, with the meter', press: ['hand', 'long'] },
                                { s: 'sun', alt: 'Bright: the sun, with the meter', press: ['lamp', 'long'] }] },
       { label: 'Then one new screen: the nerve cell.' },
       { cellKey: true }],
      [{ cellStep: 'Where should Val like the lamp best? Not touching, not far. Hold the lamp there: about half way up the green bar is a good start.' },
       { lampDemo: true },
       { screens: [{ s: 'check', alt: 'Done: a check mark' }], text: 'A green check: done. Then the same on the other Atom.' },
       { pencil: 'Val crawls? Hold the screen 2 seconds and set it again, the lamp a little nearer. Runs into the lamp? A little farther.' }]
    ],
    'setup-cell-tick': [
      [{ title: 'setup' }, { legend: true },
       { label: 'On each Atom, the screens you know:' },
       { small: true, screens: [{ s: 'mount', alt: 'Which side is the servo on: a blue arrow, an amber dot', press: ['short', 'long'] },
                                { s: 'plus', alt: 'The wire: a green plus', press: ['short', 'long'] },
                                { s: 'moon', alt: 'Dark: the moon, with the meter', press: ['hand', 'long'] },
                                { s: 'sun', alt: 'Bright: the sun, with the meter', press: ['lamp', 'long'] }] },
       { label: 'Then one new screen: the nerve cell.' },
       { cellKey: true }],
      [{ cellStep: 'How strong should the light be before Val goes? Hold the lamp there: Val waits until the light is that strong. About half way up the green bar is a good start.' },
       { lampDemo: true },
       { screens: [{ s: 'check', alt: 'Done: a check mark' }], text: 'A green check: done. Then the same on the other Atom.' },
       { pencil: 'Val goes too soon? Hold the screen 2 seconds and set it again, the lamp a little nearer. Never goes? A little farther.' }]
    ],
    // waypoints 3 and 4 (2026-12-26): what changes on Val, then the setup screens, drawn as
    // ValBox draws them (firmware/shared/ValBox.cpp drawSetup). Words from each sketch's
    // SETTING VAL UP and HARDWARE notes
    'setup-3a': [
      [{ title: 'setup' }, { legend: true },
       { label: 'On both modules, swap the sense: unplug the DLight from Port B, and plug a ToF into the same Port B, looking forward.' },
       { label: 'Then on each Atom:' },
       { small: true, screens: [{ s: 'mount', alt: 'Which side is the servo on: a blue arrow, an amber dot', press: ['short', 'long'] },
                                { s: 'minus', sign: -1, alt: 'The wire: a red minus', press: ['short', 'long'] },
                                { s: 'far', sign: -1, alt: 'Nothing near: a small square, with the meter', press: ['clear', 'long'] },
                                { s: 'near', sign: -1, alt: 'Something close: a big square, with the meter', press: ['box', 'long'] }] },
       { label: 'Short presses until the red minus shows, then a long press: the roundworm’s wire is −.' }],
      [{ screenStep: { s: 'far', sign: -1, alt: 'A small square: nothing near', text: 'The small square: nothing near. Clear the space in front of the ToF, then a long press.', press: ['clear', 'long'] } },
       { screenStep: { s: 'near', sign: -1, alt: 'A big square: something close', text: 'The big square: something close. Hold a box just in front of it, then a long press.', press: ['box', 'long'] } },
       { screens: [{ s: 'check', sign: -1, alt: 'Done: a check mark, and a red dot for the − wire' }], text: 'A check, with a red dot for the − wire: done. Then the same on the other Atom.' },
       { pencil: 'Val speeds into the box? The wire is + (green). Set it up again and choose −.' }]
    ],
    'setup-3b': [
      [{ title: 'setup' }, { legend: true },
       { label: 'Back to the DLights, looking up. Unplug each ToF, and plug a DLight into the other module’s Port B: the cables cross, as in Vehicle 2b.' },
       { ref: { art: 'v2/cross', w: 250, text: 'Each DLight’s cable goes to the other module.' } },
       { label: 'The wire stays −, as for the roundworm. Only the body changes: the senses cross.' }],
      [{ label: 'Then on each Atom:' },
       { small: true, screens: [{ s: 'mount', alt: 'Which side is the servo on: a blue arrow, an amber dot', press: ['short', 'long'] },
                                { s: 'minus', sign: -1, alt: 'The wire: a red minus', press: ['short', 'long'] },
                                { s: 'moon', sign: -1, alt: 'Dark: the moon, with the meter', press: ['hand', 'long'] },
                                { s: 'sun', sign: -1, alt: 'Bright: the sun, with the meter', press: ['lamp', 'long'] }] },
       { label: 'For the sun, shine the lamp down on the DLight from above, about as close as Val will get.' },
       { screens: [{ s: 'check', sign: -1, alt: 'Done: a check mark, and a red dot for the − wire' }], text: 'A check, with a red dot: done. Then the same on the other Atom.' },
       { pencil: 'Val stays at the first lamp? The cables aren’t crossed: that’s the roundworm’s body.' }]
    ],
    'setup-3c': [
      [{ title: 'setup' }, { legend: true },
       { label: 'Each module keeps a DLight looking up, in its own Port B (not crossed). Add a Color Unit in Port C, pointing down at the floor.' },
       { label: 'Two wires on each Atom this time. The dots on the top row show which one you are setting up: the left dot light, the right dot damp.' },
       { label: 'First the light wire:' },
       { small: true, screens: [{ s: 'mount', alt: 'Which side is the servo on: a blue arrow, an amber dot', press: ['short', 'long'] },
                                { s: 'plus', signs: [1, -1], wire: 0, alt: 'The light wire: a green plus, the left dot blinking', press: ['short', 'long'] },
                                { s: 'moon', signs: [1, -1], wire: 0, alt: 'Dark: the moon', press: ['hand', 'long'] },
                                { s: 'sun', signs: [1, -1], wire: 0, alt: 'Bright: the sun', press: ['lamp', 'long'] }] }],
      [{ label: 'Then the damp wire (the left dot is green now):' },
       { small: true, screens: [{ s: 'minus', signs: [1, -1], wire: 1, alt: 'The damp wire: a red minus, the right dot blinking', press: ['short', 'long'] },
                                { s: 'dry', signs: [1, -1], wire: 1, alt: 'Dry floor: a grey block, with the meter', press: ['dry', 'long'] },
                                { s: 'damp', signs: [1, -1], wire: 1, alt: 'Damp ground: a cyan block, with the meter', press: ['tape', 'long'] }] },
       { label: 'Grey: Val on the dry floor. Cyan: the Color Unit over the blue tape.' },
       { screens: [{ s: 'check', signs: [1, -1], alt: 'Done: a check mark, a green dot and a red dot' }], text: 'A check, a green dot and a red one: done. Then the same on the other Atom.' },
       { pencil: 'Set it up on the floor Val will run on, with the tape you will use: floors look different.' }]
    ],
    'setup-4': [
      [{ title: 'setup' }, { legend: true },
       { label: 'The ToFs again, looking forward, and crossed: each ToF’s cable goes into the other module’s Port B.' },
       { label: 'Then on each Atom:' },
       { small: true, screens: [{ s: 'mount', alt: 'Which side is the servo on: a blue arrow, an amber dot', press: ['short', 'long'] },
                                { s: 'minus', sign: -1, alt: 'The wire: a red minus', press: ['short', 'long'] },
                                { s: 'far', sign: -1, alt: 'Nothing near: a small square', press: ['clear', 'long'] },
                                { s: 'near', sign: -1, alt: 'Something close: a big square', press: ['box', 'long'] }] },
       { label: 'Short presses until the red minus shows, then a long press: the sea hare’s wire is −.' }],
      [{ screenStep: { s: 'near', sign: -1, alt: 'A big square: something close', text: 'For the big square, hold the box where Val should swerve hardest: about as near as it will come on a run.', press: ['box', 'long'] } },
       { screens: [{ s: 'check', sign: -1, alt: 'Done: a check mark, and a red dot for the − wire' }], text: 'A check, with a red dot: done. Then the same on the other Atom.' },
       { label: 'Setting up fills Val’s supply again: a fresh start, as if Val had rested.' },
       { pencil: 'Val stops swerving before you see any change? Its supply has run down. Leave Val alone for a minute, then try again.' }]
    ],
    // waypoint 6 (2026-12-27): the roundworm's body (a Color Unit looking down, the food
    // blue tape) and the new listening screen; words from W6_Memory's SETTING VAL UP
    'setup-6': [
      [{ title: 'setup' }, { legend: true },
       { label: 'On both modules, unplug the DLight. Plug a Color Unit into Port C, pointing straight down at the floor, under its own module (not crossed).' },
       { label: 'Lay a patch of blue tape on the floor: the roundworm’s food.' },
       { label: 'Then on each Atom:' },
       { small: true, screens: [{ s: 'mount', alt: 'Which side is the servo on: a blue arrow, an amber dot', press: ['short', 'long'] },
                                { s: 'minus', sign: -1, alt: 'The wire: a red minus', press: ['short', 'long'] },
                                { s: 'dry', sign: -1, alt: 'The floor: a grey block, with the meter', press: ['dry', 'long'] },
                                { s: 'damp', sign: -1, alt: 'The food: a cyan block, with the meter', press: ['tape', 'long'] }] },
       { label: 'The wire is −: food slows Val. Grey: Val on the floor. Cyan: the Color Unit over the blue tape.' }],
      [{ label: 'Then one new screen: the nerve cell listening to itself. A light goes round the cell’s edge: what it fired a moment ago, coming back to it.' },
       { small: true, screens: [{ s: 'listen0', sign: -1, alt: 'Not at all: nothing goes round the cell' },
                                { s: 'listen1', sign: -1, alt: 'A little: a dim light goes round the cell' },
                                { s: 'listen2', sign: -1, alt: 'A lot: a bright light goes round the cell' }] },
       { label: 'Short presses: not at all (nothing goes round), a little (dim), a lot (bright).' },
       { screenStep: { s: 'listen1', sign: -1, alt: 'A little: a dim light going round the cell', text: 'Choose how much Val should remember. For the roundworm: a little. Then a long press.', press: ['short', 'long'] } },
       { screens: [{ s: 'check', sign: -1, alt: 'Done: a check mark, and a red dot for the − wire' }], text: 'A check, with a red dot: done. Then the same on the other Atom.' },
       { pencil: 'To try another choice, hold the screen 2 seconds and go through setup again: only the listening screen needs changing.' }]
    ],
    // waypoint 7 (2026-12-27): one Atom drives both wheels; three senses, each port its
    // arrow's direction (B left, A ahead, C right); setup: pull / push / off and the
    // calibration for each, no screen for the servo's side. Words from W7_Field's notes
    'setup-7': [
      [{ title: 'setup' }, { legend: true },
       { label: 'One Atom drives both wheels now, from the middle. Take the Atom and Motion off each side module, and fit one Atom on its Motion on the middle segment’s mount. The left servo plugs into S1, the right into S2.' },
       { label: 'Three senses: DLights looking up in Port B (left) and Port C (right), a ToF in Port A looking ahead. Each port sets its arrow’s way; the top row’s dots show which you are setting up.' },
       { label: 'First the left DLight: green + (it pulls), then the moon and the sun.' },
       { small: true, screens: [{ s: 'plus', signs: [1, -1, 1], wire: 0, alt: 'The left wire: a green plus, the left dot blinking', press: ['short', 'long'] },
                                { s: 'moon', signs: [1, -1, 1], wire: 0, alt: 'Dark: the moon', press: ['hand', 'long'] },
                                { s: 'sun', signs: [1, -1, 1], wire: 0, alt: 'Bright: the sun', press: ['lamp', 'long'] }] }],
      [{ label: 'Then the ToF ahead: red − (it pushes), then the small square and the big one.' },
       { small: true, screens: [{ s: 'minus', signs: [1, -1, 1], wire: 1, alt: 'The middle wire: a red minus, the middle dot blinking', press: ['short', 'long'] },
                                { s: 'far', signs: [1, -1, 1], wire: 1, alt: 'Nothing near: a small square', press: ['clear', 'long'] },
                                { s: 'near', signs: [1, -1, 1], wire: 1, alt: 'Something close: a big square', press: ['box', 'long'] }] },
       { label: 'Then the right DLight, as the left: green +, moon, sun.' },
       { small: true, screens: [{ s: 'plus', signs: [1, -1, 1], wire: 2, alt: 'The right wire: a green plus, the right dot blinking', press: ['short', 'long'] },
                                { s: 'moon', signs: [1, -1, 1], wire: 2, alt: 'Dark: the moon', press: ['hand', 'long'] },
                                { s: 'sun', signs: [1, -1, 1], wire: 2, alt: 'Bright: the sun', press: ['lamp', 'long'] }] },
       { screens: [{ s: 'check', signs: [1, -1, 1], alt: 'Done: a check mark, green, red and green dots' }], text: 'A check, with green, red and green dots: done.' },
       { pencil: 'Val stops in front of the box? Put the lamp off to one side of it: a push straight ahead doesn’t say which way to go round.' }]
    ],
    // waypoint 8 (the jawless fish): waypoint 7's body; the cards decide each sign, so setup
    // only asks for nothing and full (no sign screens: W8_Layers' useFixedSigns())
    'setup-8': [
      [{ title: 'setup' }, { legend: true },
       { label: 'The same Val as last time: one Atom, two wheels, three senses. A fourth sense is already inside the Atom: it feels a bump.' },
       { label: 'Each card brings its own + or −, so there are no signs to choose. First the left DLight:' },
       { small: true, screens: [{ s: 'moon', signs: [1, 1, 1], wire: 0, alt: 'Dark: the moon, the left dot blinking', press: ['hand', 'long'] },
                                { s: 'sun', signs: [1, 1, 1], wire: 0, alt: 'Bright: the sun', press: ['lamp', 'long'] }] }],
      [{ label: 'Then the ToF ahead:' },
       { small: true, screens: [{ s: 'far', signs: [1, 1, 1], wire: 1, alt: 'Far: a small square, the middle dot blinking', press: ['clear', 'long'] },
                                { s: 'near', signs: [1, 1, 1], wire: 1, alt: 'Something close: a big square', press: ['box', 'long'] }] },
       { label: 'Then the right DLight, as the left:' },
       { small: true, screens: [{ s: 'moon', signs: [1, 1, 1], wire: 2, alt: 'Dark: the moon, the right dot blinking', press: ['hand', 'long'] },
                                { s: 'sun', signs: [1, 1, 1], wire: 2, alt: 'Bright: the sun', press: ['lamp', 'long'] }] },
       { screens: [{ s: 'check', signs: [1, 1, 1], alt: 'Done: a check mark and three green dots' }], text: 'A check: done. Val stands still, unsure: it has no layers yet.' }]
    ],
    // 2b: the DLights stay in Port B (owner, 2026-12-02), so the wires are crossed by
    // swapping the two DLight cables across, each to the other module's Port B
    'v2b-cross': [
      [{ label: 'Switch both modules off. Take each DLight cable out of its Port B, and plug it into the other module’s Port B. The cables cross.' },
       { step: 'cross', parts: [], chip: 'each DLight → the other Port B', w: 380 },
       { label: 'Switch both on.' }],
      [{ ref: { art: 'v2/pair', w: 220, text: 'Then set each one up again, just as you did after building it: the left module with its servo on the left, the right module with its servo on the right.' } }]
    ]
  },

  builds: {
    // Vehicle 1: one module, one wheel, the DLight looking up (waypoint 1); the whole module,
    // body too, since waypoint 0 lost its build (owner, 2026-12-02)
    v1: { art: 'v1', title: 'Vehicle 1', modules: ['base', 'drive-left', 'counterweight', 'front-dlight-caster', 'cable-port-b', 'setup-vehicle'] },
    // Vehicles 2a and 2b (waypoint 2): the left side, the right side, the join, setup x2
    v2: { art: 'v2', title: 'Vehicles 2a and 2b', modules: ['v2-two', 'v2-join', 'setup-v2'] },
    // Vehicle 2b: the DLight cables crossed, then setup x2 again
    v2b: { art: 'v2', title: 'Vehicle 2b: crossed', modules: ['v2b-cross'] },
    // waypoints 3 and 4: a sensor swapped or crossed, then setup; shown on each build page
    v3: { art: 'v3', title: 'Vehicle 3a', modules: ['setup-3a'] },
    v3b: { art: 'v3', title: 'Vehicle 3b', modules: ['setup-3b'] },
    v3c: { art: 'v3', title: 'Vehicle 3c', modules: ['setup-3c'] },
    v4: { art: 'v4', title: 'Habituation', modules: ['setup-4'] },
    // waypoint 5: setting the nerve cell (no new parts); shown on the waypoint's build page
    v5: { art: 'v5', title: 'Vehicle 4a', modules: ['setup-cell-toad'] },
    v5b: { art: 'v5', title: 'Vehicle 4b', modules: ['setup-cell-tick'] },
    // waypoint 6: the roundworm's body and the listening cell; shown on the waypoint's build page
    v6: { art: 'v5', title: 'A fading memory', modules: ['setup-6'] },
    // waypoint 7: one Atom, two wheels, three senses; shown on the waypoint's build page
    v7: { art: 'v5', title: 'A potential field', modules: ['setup-7'] },
    // waypoint 8: the same body, set up without signs; shown on the waypoint's build page
    v8: { art: 'v5', title: 'Layers', modules: ['setup-8'] }
  }
};
