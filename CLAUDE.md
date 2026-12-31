# Val

An educational robot with a face: M5Stack Atom Matrix (ESP32, 5x5 LEDs, one
button) on an Atom Motion base (servos), with plug-in Grove sensors. Arduino
firmware now; a web guide with a story for kids and notes for parents is planned
in `web/`.

Audience: kids roughly 8 and up, with a homeschool parent, tutor or club leader
alongside. Everything a child sees (the face, the setup screens, the guide) should
make sense to them; everything an adult needs should be written down for them.

---

## Layout

Firmware is grouped as: the robot sketches (`Val_Vehicle`, `Val_Field`, `Val_Brooks`, with
`shared/`), `examples/` (one device each, for beginners) and `tools/` (diagnostics and
explorers for trying hardware). The robot sketches' names are due to change; no
convention yet.

| path | holds |
|---|---|
| `firmware/shared/` | **the originals** of every class the sketches share |
| `firmware/Val_Vehicle/` | Braitenberg vehicle: sensors wired +/−/off to one servo (S1); the deciding is in `VehicleBrain.h/.cpp` (readings in, wheel speed out; twinned in `web/brain/vehicleBrain.js`, keep the two in step); a wire can have one `Neuron` on the way for Vehicles 4 and 5 (a threshold, a favourite level, memory), set in the sketch or, with `NEURONS_IN_SETUP 1`, on Val's setup screens; `SPEED_STEPS 1` is a measuring mode (short press: the next of nine fixed speeds for 3 s) |
| `firmware/Val_Field/` | potential field: sensors push/pull by direction; two wheels (S1 left, S2 right); a Color Unit is one sensor with up to four wires (light, magenta, yellow, cyan), 3 on at once |
| `firmware/Val_Brooks/` | subsumption test bench: behaviours in a fixed hierarchy, picked by uncommenting one `TEST_` line (and `BOTTOM`: wander or cruise); two wheels, ToF / Color pairs on a PaHub in Port B, left Key in Port A, right Key in Port C |
| `firmware/waypoints/` | **trial (branch `code-simplification`)**: one plain sketch per creature, flat and in route order (`W1_Vehicle1`, `W2_Vehicle2a`/`2b`, `W3_Vehicle3a`/`3b`/`3c`, `W4_Habituation`: a wire with a supply, `W5_Vehicle4a`/`4b`: a nerve cell beside or on the wire, its level set on a setup screen, `W6_Memory`: the cell listens to itself, so a memory fades, or holds; how much set on a setup screen, `W7_Field`: the desert ant, a potential field, a new sketch: one Atom, two wheels, three senses each an arrow by its port, its own `Senses` and `Wheel`, `W8_Layers`: the jawless fish, earlier cards as layers, the stack sent by the notebook by Bluetooth (`src/ValRadio`, this sketch's own; NimBLE-Arduino 2) or the cable, a bump from the Atom's IMU), each Vehicle 1's program with only the lines marked `NEW AT WAYPOINT n` changed (the lesson: the body makes the difference); tabs main / `Senses` / `Wheel` (and `Cell` from waypoint 5), the shared ones identical everywhere (3c, two senses, and 6, a Color Unit read for blue, have their own `Senses`), originals in `waypoints/common/` (with Pololu's ToF library for `src/VL53L0X/`), synced by `sync_shared.py`; no classes in student code; see its `README.md`. What stays out of sight (face, setup screens, button, finding sensors, remembering setup) is ValBox, synced into each sketch's `src/ValBox/` (the IDE compiles `src/` but shows no tabs for it; nothing to install); plain-number interface in `ValBox.h` |
| `firmware/tools/Unit_Tester/` | diagnostics: every port pin's reading and "is anything driving it?" on the matrix and Serial; a key LED test. Uses no shared files |
| `firmware/tools/IR_Test/` | just the Reflective IR Unit on Port A or B: digital and analog readings on the matrix and Serial. Uses no shared files |
| `firmware/tools/Light_Test/` | just the Light Unit on Port A, B or C: both pins' readings (level or on/off) on the matrix and Serial. Uses no shared files |
| `firmware/tools/Color_Test/` | just the Color Unit on one port: the whole matrix turns the colour it sees (press the screen over something white to white-balance), the readings on Serial. Uses no shared files |
| `firmware/tools/IMU_Test/` | just the Atom Matrix's own motion sensor (BMI270, or MPU6886 on a v1.0): a bubble level on the matrix, tilt / slope / falling / jolt on Serial, a slow drive stepped by short presses (for slopes), and an optional "stop the wheels when not level" trial. Uses no shared files |
| `firmware/tools/Mic_Test/` | just the Mini PDM microphone, with the wheels running: five pitch bands on the matrix, loudness below a cut-off, sudden sounds, one pitch; learns the servos' noise at each speed and takes it away; a Serial sweep prints the servo noise table. Uses no shared files |
| `firmware/tools/Link_BLE_Test/`, `Link_Picture_Test/`, `Link_Light_Test/` | three ways to give Val a number from 1 to 64 (Bluetooth with NimBLE-Arduino 2; copying nine dots with the button; a blinking screen read by a DLight), to compare with the page `tools/link_bench/` (its `link_code.js` is the twin of the sketches' code); steps in `docs/link-test.md`. Use no shared files |
| `firmware/examples/` | standalone beginner examples, one device each (servo, ToF, IR, Light Unit, Key, Color, DLight, Mini PDM microphone), with hook-up notes. Use no shared files |
| `cad/` | OpenSCAD models: `vechicles_v2.scad` (the chassis for Vehicle, Field and Brooks, mirrored pair; needs `foundational_modules.scad` beside it); `vehicles_v3.scad` (Val Brooks Version 3, the owner's test platform, as the owner made it); `vehicles_v31.scad` (v3 with the M12 counterweight as its own part, pegged by 1x3 tabs onto a 1x9 row so it can be moved to trim the balance; `part` picks what to export; previews `vehicles_v31_*.png`); `render/val_v1_render.py` (Val's V1 avatar as 16-bit pixel art, rendered from the chassis CAD plus parts placed from photos; `val_v1_above_rear.png` is the avatar); `render/val_v1_build.scad` + `sketch_build.py` + `render_build_v1.sh` (Vehicle 1's build steps: the v31 frame plus stand-in parts, rendered step by step and sketched over in the notebook's ink and wash, into `render/build_v1/`; `package_build.py` copies them into the guide); `servo_wheel.scad` (the vechicles_v2 wheel with its tire, as a one-piece servo horn: M5 kit cross axle or SG90 horn pocket; optional TPU tire / rigid core split); `mg996_brick_mount.scad` (a clamp that pins an MG996 servo's broad side to a Technic beam, holes 6 apart, plus a Technic horn adapter; extrapolated from M5's brick-compatible servo kits) and its preview images |
| `firmware/sync_shared.py` | copies `shared/` into the sketches |
| `config/robot_config.json` | numbers the real Val and the digital Val share (drive, button times, face timing), each with its unit, why and source |
| `tools/gen_config.py` | writes `config/robot_config.json` out as `firmware/shared/robot_config.h` (then syncs) and `robot_config.js` for the guide and the mock-up, with `Palette.h`'s colours; `--check` for drift |
| `tests/host/` | runs the real sketches against fake hardware |
| `tests/w8/` | waypoint 8 before Val: `run_w8.py` (run by `tests/host/run.py` too) checks the 64 mystery numbers give the same stacks, and the deciding the same wheel speeds, in `W8_Layers.ino` and `web/brain/w8Layers.js`, then runs the bench page against the real sketch built for this computer (`fake_val.cpp`) over a faked Web Serial (`bench_e2e.js`), Val restarting as the port opens included; and the bench and the W8 mock-up over a faked Web Bluetooth (`radio_e2e.js`) |
| `tests/link/` | the three link sketches, built for this computer, given what the link bench page sends: `run_link.py` (run by `tests/host/run.py` too) |
| `tests/brain/` | one brain, written twice: `cases.json` (stories with expected wheel speeds) run through Val_Vehicle's `VehicleBrain.cpp` and its JS twin `web/brain/vehicleBrain.js`; `run.py` runs it |
| `docs/val-testing-log.md` | firmware written or changed but not yet run on Val: what to check, and what happened when it was tried. **Add a line whenever firmware changes** |
| `docs/hardware.md` | pins, Motion registers, sensor chip IDs, port limits, quirks |
| `docs/commenting.md` | how comments are written in code students read: the expedition says what and why, plain words then the real term say how; three layers; standard explanations for each term; settings marked safe to change or hardware |
| `docs/code-survey.md` | where the firmware's lines go, duplication, and a proposed tidy-up plan |
| `docs/waypoints-plan.md` | the roadmap (2026-12-15, a proposal): waypoints 0 to 8 doable with digital or physical Val, shared habitat definitions and trial records, realism levels, workstreams and phases |
| `docs/reality-gap-plan.md` | the digital-Val engine part of that roadmap (2026-12-13) |
| `docs/habitats-and-trials.md` | the habitat definition and the trial record, shared by both Vals (draft, 2026-12-15) |
| `web/` | the web guide: `OUTLINE.md` (its structure and design principle); `parallels.md` (how to place a new mechanism so it makes sense: name the quantity, show the rule, check it is the biology, put it on the ladder of what changes and where it lives); `brain/` (digital Val's brain, the line-for-line twin of the firmware's; `w8Layers.js`, waypoint 8's cards, mystery numbers and deciding, twin of `W8_Layers.ino`'s; `w8World.js`, the floor its digital Val drives on; `valLink.js`, the notebook's half of Val's Bluetooth); `guide/` (the guide itself: cover to waypoint 1, with its LEGO-style build made of reusable modules in `content/builds.js`; style in `style/`, words in `content/`, drawings in `art/`; `led.js` is the one look for every drawing of Val's lights, the face and the setup screens: use it for any new one); `mockups/v1-lesson/` (design canvas source of the Vehicle 1 lesson mock-up); `mockups/setup/` (click-through mock-ups of setup screens and displays on the 5x5 matrix); `mockups/guide/` (the guide's opening sequence, the notebook cover and its restyle, the Ci icon and wordmark, the front and back covers, Vehicle 1's setup cards); `reference/notebook/` (photos of the owner's notebook, the look's reference); `media/v1/` (Val's V1 clips) |
| `tools/video/` | phone clip to guide: `convert_clip.sh` (HDR to web MP4, trim, turn), `track_clip.py` (Val's path and the pool of light), `ruler_speed.py` (Val's speed from a clip beside a ruler, scaled by Val's own length: top speed, ramps, pushes a second) |
| `tools/w8_bench/` | the W8 bench, a development tool in Chrome / Edge: talks to Val running `W8_Layers` by Bluetooth or over USB, shows all it says, notices restarts, holds stacks until Val is ready, times runs, saves the log; for the session in `docs/w8-bench-test.md`. `mystery_study.js`: which stacks can be told apart, and by which tests, in simulation |
| `tools/check_guide.js` | visits every page of the guide (`?test`) at three screen sizes: script errors, missing files, broken pictures, page-turn buttons to nowhere, pages too full (they'd scroll). `node tools/check_guide.js`; run it after changing the guide |
| `tools/spritelab/` | the sprite lab, a development tool in the browser (open `index.html`): draws the 16-bit sprites, tries every colour choice, plays the walks, and puts them on the map under a camera to tilt and zoom; exports a sprite sheet (PNG + JSON) and camera presets. Not part of the guide |
| `tools/measuring/` | `lamp_sheets.py`: the printed lamp card, record sheet and scale check for measuring the light round the lamp (PDFs in `docs/measuring/`) |
| `docs/measuring-val.md` | how to measure the real Val for the digital one: speed steps, the light round the lamp, noise, straightness, the pulse drives |
| `FUTURE_WORK.md` | plans, open questions, and records of things dropped or corrected |

Shared classes: `Canvas` (the 5x5 picture every display draws on, and `FrameTimer`),
`Palette` (every colour), `Icons` (every setup picture), `Face` (expressions, talking,
`tuneIn`), `Spikes` (the wiring's activity while driving), `Static` (white static),
`MotionServo`, `PulseDrive` (a trial: the wiring sets how often the wheels push, not how fast; `PULSE_DRIVE`, off by default), `Port`, `I2CBus`, `Sensor` (parent; 0..1 stimulus from two calibration
points), `ColorSensor` (light, or one colour: magenta / yellow / cyan, fuzzy by hue), `DistanceSensor`,
`DLightSensor` (light in lux; found by itself in any port), `ReflectiveIRSensor` (a level on Port A; on/off on
Port B), `LightUnitSensor` (a level, Port A), `KeySensor` (button + LED, any port), `MicSensor` (Mini PDM
microphone: loudness below a cut-off; one per Atom; Val_Vehicle's `MIC_PORT`),
`Button` (short / long / hold), `robot_config.h` (generated: see rule 1), `ValBox` (trial: the waypoint sketches' out-of-sight part, plain functions only).

Usual layouts: **Val_Vehicle** Color, DLight or ToF in B, IR or Light Unit in A, Key in C.
**Val_Field** the same without the Key. **Val_Brooks** ToF / Color pairs on a PaHub
in B, Keys in A (left) and C (right).

---

## Rules that are load-bearing

### 1. `firmware/shared/` is the source of truth

Arduino needs every `.cpp` inside the sketch's own folder, so shared classes are
copied into each sketch. **Edit `firmware/shared/<file>`, then sync. Never edit a
sketch's copy: the next sync overwrites it.**

```
python firmware/sync_shared.py --check   # exit 1 if any copy has drifted
python firmware/sync_shared.py           # propagate
```

Numbers the digital Val must match (servo easing, button times, the face's timing) live
in `config/robot_config.json`, not in the code: edit the JSON, then
`python tools/gen_config.py` (it writes `shared/robot_config.h`, syncs, and writes the JS).
Never edit `robot_config.h` or `robot_config.js` by hand. Colours stay in `Palette.h`; the
generator copies them into the JS.

A sketch only receives a shared file it already has. To give a sketch a new shared
file, copy it in once by hand; the sync keeps it current after that. New sketches go
in `SKETCHES` in `sync_shared.py`.

### 2. Code style: braces on every conditional body

In all C/C++/Arduino code, every `if` / `else` / `for` / `while` body goes in curly
brackets, never the one-line form. Students read this code; mixed styles confuse
them. Prefer plain, commented code over clever code for the same reason.

Comments in code students read (the waypoint sketches first) follow `docs/commenting.md`:
written for a child and an adult who may never have coded; each term explained at its first
use in a sketch, in the guide's standard wording.

### 3. Servos go through the Motion's angle register

The ESP32 can't drive the servo pins; the Motion's STM32 does, over I2C at 0x38.
Use the angle registers (0x00–0x03). The pulse registers did not move the servo on
real hardware. Continuous servos: 90 = stop. See `docs/hardware.md`.

### 4. Sensors are found, not configured

Each sketch looks in every port for every sensor type, tries both wire orders, and
tells sensors sharing address 0x29 apart by chip ID. A new I2C sensor type is a new
`Sensor` child with its own `begin()` that checks a chip ID. Port C has no ADC, and
Port B is wired the other way round (a unit's analog wire lands on G23, no ADC), so
analog units only give a level on Port A.

Units that can't identify themselves (the Reflective IR, the Light Unit, the Key) are
the one exception: a sketch's settings say what is plugged in, and the sketch uses it
there when no I2C sensor answers in that port (Val_Vehicle / Val_Field: `PORT_A_UNIT`
= `NO_UNIT` / `IR_UNIT` / `LIGHT_UNIT`, `ASSUME_KEY_ON_PORT_C`; Val_Vehicle: `MIC_PORT`; Val_Brooks: `BUMPERS`,
`ASSUME_IR_ON_PORT_B`). Change a setting, reflash. Setup lets the child switch one
off, and an I2C sensor plugged in later takes over. How the sketches should recognise these units is
still undecided. Real I2C sensors always get
the setup screens' slots first.

### 5. The robot is set up on the robot

One button: short press changes, long press confirms, hold 2 s starts setup. No
computer is needed after flashing. New features should keep that true.

---

## Related project: PAW-Robotics

[doubleonick/PAW-Robotics](https://github.com/doubleonick/PAW-Robotics) is the
owner's other behaviour-based robotics project, and it is **deliberately kept
separate** from this one:

| | this repo (BBB) | PAW-Robotics |
|---|---|---|
| what it is | a light architecture; the work now centres on game play and narrative | a suite of games that has become lab tools |
| where it is heading | the web guide: a story that takes kids and their adults through Val | **Novel Behavior**, the end game, which needs the earlier games finished and quality tested |
| who it's for | kids ~8+ with a parent, tutor or club leader | the owner's robotics labs and students |
| robot | M5Stack Atom Matrix + Motion | Arduino Giga robots, modelled in a PyBullet simulator |

The two cover the same paradigms: PAW's Valentino's Vehicles, Field Trip and Robot
Ethology correspond to Braitenberg vehicles (`Val_Vehicle`), potential fields
(`Val_Field`) and subsumption (`Val_Brooks`) here. So:

- **Cross-reference it during development.** Before solving a problem PAW has
  probably met (potential-field maths, behaviour hierarchies and arbitration, sensor
  models, wiring conventions such as `verb_target` behaviour names, challenge
  design), look at how PAW did it. PAW's own records of corrections and dropped ideas
  (its `FUTURE_WORK.md`) are the most useful part. Say what you found and where.
- **Inform, don't merge.** Ideas may move either way informally: PAW's tested
  mechanics into BBB, or BBB's narrative and predict-before-try habit into PAW later.
  **Never copy code or files between the repos, or change PAW, without asking the
  owner.** Where both would naturally describe the same thing (a wiring, a field
  setup, a hierarchy), point out the chance of a matching format rather than
  forcing one.
- **Don't let PAW's constraints become BBB's.** PAW's arena sizes, robot dimensions
  and solvability numbers belong to its Giga robots and simulator, not to Val.

---

## Working with the owner

- **Ask before code on design questions.** When behaviour, UI, or the look of an
  animation is undecided, ask clarifying questions or make a mock-up first and wait
  for a choice. When the request is clear, just do it.
- **Preserve what exists.** Change only what's asked; don't restructure or strip
  working projects without agreement.
- **Give confidence ratings** on technical claims that can't be checked here
  (hardware behaviour, electrical safety, untested library behaviour).
- **Say what is tested vs assumed.** Firmware can't be flashed from a sandbox. The
  host tests check logic only. Report hardware-dependent changes as unverified until
  the owner has run them, and log them in `docs/val-testing-log.md`.
- **Now (owner, 2026-12-26): the guide working well comes first.** Teaching the code is a
  second pass over the waypoints, later (`docs/waypoints-plan.md`).
- Record dropped ideas and corrections in `FUTURE_WORK.md`, not just new plans.
- **Date what you write in full (YYYY-MM-DD)** in `FUTURE_WORK.md` and `web/OUTLINE.md`,
  and add a line to *Recent changes* at the top of `FUTURE_WORK.md` (newest first,
  about two weeks kept), so the owner can see what is new on a small screen.

---

## Tests

```
python tests/host/run.py            # compile both sketches with fake hardware and compare output
python tests/host/run.py --update   # accept new output after an intended behaviour change
```

A sketch with several `.ino` tabs (the waypoint sketches) is joined as the IDE does (main tab, then
the others alphabetically, with a declaration for every function); its test includes
`sketch_tabs.cpp`. Everything in the sketch's `src/` folder is compiled in too, as the IDE does.

`run.py` ends with the brain parity check (`tests/brain/run_brain.py`, needs Node): a change to
`VehicleBrain`, `Connection.h` or `Neuron.h` needs the same change in `web/brain/vehicleBrain.js`.

Each test is a scripted story (`tests/host/<test>/main.cpp`: button presses and
sensor readings over time) run against stub Arduino libraries (`stub/`). A failing
test writes `actual.txt` beside `expected.txt`. If a change is meant to alter
behaviour, check the diff makes sense before running `--update`, and mention it.
The stubs only model what the sketches use; extend them when a sketch needs more.
Each test's fake FastLED also checksums every frame the matrix shows and prints it at
the end (`LED frames shown: ..., checksum ...`), so a change to what the LEDs show
fails the test too, not just a change to Serial.

The tests compile with g++, not the Arduino IDE, which differs in one known way: the IDE
writes a declaration for every function in a `.ino` above the first function. So a
type (`enum` / `struct` / `class`) that any function's return type or parameters use
must be declared above every function. `run.py` checks this before each test. Other
IDE-only problems are not caught here; a real build for the robot is still the final check.

Building for the robot: Arduino IDE or arduino-cli, M5Stack board package (M5Atom),
libraries FastLED and VL53L0X (Pololu).
