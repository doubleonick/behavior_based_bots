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
   - BUILDS: a build is its drawings folder, a title, a list of modules and (optionally)
     a page of every part laid out. The pages pair into spreads in order; a builds can
     follow another (waypoint 0 builds the body, waypoint 1 adds to it).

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
  press: { short: 'short press', long: 'long press', hand: 'cover the sensor with your hand', lamp: 'shine the lamp on it' },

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
    'cable-port-b': [
      [{ step: 's9', parts: [], chip: 'DLight → Port B', w: 340 }]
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
    'v2-left': [
      [{ label: 'Val gets a left side and a right side.' },
       { ref: { art: 'v2/top', w: 130, text: 'The left side is Vehicle 1, just as you built it at waypoint 1: its servo on the left.', go: 'build-v1-1', link: "see waypoint 1's build" } }]
    ],
    'v2-right': [
      [{ label: 'The right side: a second Val, the mirror image of the first.' },
       { ref: { art: 'v2/s4', w: 200, text: 'First its body, as at waypoint 0.', go: 'build-v0-1', link: "see waypoint 0's build" } }],
      [{ turn: true }, { step: 'r5', parts: [['servo', 1]], w: 215, chip: 'S1 · on the right' }, { step: 'r6', parts: [['pulley', 1], ['tyre', 1]], w: 215 }],
      [{ label: 'Make the counterweight, the front and the caster as at waypoint 1.' },
       { step: 'r7', parts: [['@m12sub', 1], ['greybeam', 1], ['pin', 2]], w: 300 }],
      [{ turn: true }, { step: 'r8', parts: [['@frontsub', 1], ['@castersub', 1]], w: 250 },
       { step: 'r9', parts: [], chip: 'DLight → Port B', w: 240 }]
    ],
    'v2-join': [
      [{ step: 'pair', parts: [], w: 380 },
       { placeholder: '[Join the two: left on the left, right on the right. How they join is still to be drawn.]' }]
    ],
    // each module is set up on its own: its servo's side, its + wire, dark and bright
    'setup-v2': [
      [{ title: 'setup' }, { legend: true }, { label: 'The left module: servo on the left' },
       { cards: [{ photo: 'v1/01_face_greeting', alt: "Val's face, talking" },
                 { photo: 'v1/02_mount_servo_left', alt: 'Which side is the servo on: the dot bottom-left', press: ['short', 'long'] },
                 { photo: 'v1/03_wire_plus', alt: 'The wire: a green plus', press: ['short', 'long'] }] }],
      [{ cards: [{ photo: 'v1/04_dark_point_moon', alt: 'Dark: the moon, with the meter', press: ['hand', 'long'] },
                 { photo: 'v1/05_bright_point_sun', alt: 'Bright: the sun, with the meter', press: ['lamp', 'long'] },
                 { photo: 'v1/06_check', alt: 'Done: a check mark' }], top: 30 }],
      [{ label: 'The right module: servo on the right' },
       { cards: [{ photo: 'v1/01_face_greeting', alt: "Val's face, talking" },
                 { photo: 'v2/02_mount_servo_right_standin', alt: 'Which side is the servo on: the dot bottom-right (a stand-in: the left photo turned over)', press: ['short', 'long'] },
                 { photo: 'v1/03_wire_plus', alt: 'The wire: a green plus', press: ['short', 'long'] }] }],
      [{ cards: [{ photo: 'v1/04_dark_point_moon', alt: 'Dark: the moon, with the meter', press: ['hand', 'long'] },
                 { photo: 'v1/05_bright_point_sun', alt: 'Bright: the sun, with the meter', press: ['lamp', 'long'] },
                 { photo: 'v1/06_check', alt: 'Done: a check mark' }], top: 30 },
       { placeholder: "[Stand-in] the right module's servo-side screen is the left one's photo turned over, until it is photographed." }]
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
    // Vehicle 1: one module, one wheel, the DLight looking up (waypoint 1)
    // Waypoint 0: Val's body (the brain, the face, the battery); Val wakes up but can't move
    v0: { art: 'v1', title: "Val's body", modules: ['base'] },
    // Vehicle 1: one wheel, the DLight looking up (waypoint 1), on the body from waypoint 0
    v1: { art: 'v1', title: 'Vehicle 1', modules: ['drive-left', 'counterweight', 'front-dlight-caster', 'cable-port-b', 'setup-vehicle'] },
    // Vehicles 2a and 2b (waypoint 2): the left side, the right side, the join, setup x2
    v2: { art: 'v2', title: 'Vehicles 2a and 2b', modules: ['v2-left', 'v2-right', 'v2-join', 'setup-v2'] },
    // Vehicle 2b: the DLight cables crossed, then setup x2 again
    v2b: { art: 'v2', title: 'Vehicle 2b: crossed', modules: ['v2b-cross'] }
  }
};
