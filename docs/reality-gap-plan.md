# Closing the reality gap: a plan (2026-12-13)

**Status: a proposal for the owner. No code for it yet.** Since 2026-12-15 it is workstream D of
`docs/waypoints-plan.md`, which sets the order.

The aim: what digital Val does in the guide is what the real Val does on the floor, close
enough that a child's prediction tested on one holds on the other. Where they still differ,
we know by how much, and say so. The second aim matters as much: the code that makes this
work should be something a child of 8 to 12 (with an adult) can open and follow.

---

## 1. Where we are

| | real Val (Val_Vehicle) | digital Val (mock-up habitat) | digital Val (guide's Try windows, `tray.js`) |
|---|---|---|---|
| drive | regular drive, eased 15% every 20 ms | the same, from `robot_config.js` | pulse drive, its own numbers |
| speed | 11.5 cm/s measured (±1.5) | 11.5 cm/s | about 3x too fast |
| timing | fixed 20 ms servo steps | fixed 20 ms steps | screen frame time (varies by device) |
| what decides | `sumWires()` + `Neuron` inside the 1079-line sketch | its own few lines in the page | its own lines |
| sensor | real light sensor, calibrated dark/bright to 0..1 | a perfect light field, no noise | the same |
| units | mm, ms, degrees (mostly) | pixels, then converted | pixels |
| logs | Serial text, its own format | none | none |
| checks that they agree | none | none | none |

Done this week: the style pass and the shared numbers file (`config/robot_config.json`
→ `robot_config.h` / `robot_config.js`). Those are the foundation for everything below.

## 2. Principles

1. **Measure, then model. Never tune the model to match one run.** PAW-Robotics learned this
   (its `FUTURE_WORK.md`, the hug/flee mismatch): its sim applied wheel commands instantly
   while the firmware smoothed them, and the fix was to copy the firmware's smoothing, not
   to nudge numbers until one run matched. A hand-tuned sim stops predicting. Every number
   in `robot_config.json` says where it came from; "chosen" and "assumed" are allowed, but
   they're labelled.
2. **One brain, written twice, line for line.** The part that decides (sensor readings in,
   wheel speed out) does no input/output. It lives in one small file in C++ and one in
   JavaScript with the same names, the same order and the same SENSE / PROCESS / ACT
   sections, so a child can hold them side by side.
3. **Prove they agree with tests, not by reading.** A list of cases (these readings, this
   state → this wheel speed) runs against both, on every change.
4. **The real robot doesn't change behaviour unless we mean it to.** Every firmware step is
   guarded by the host tests (same Serial output and LED frames) and finished on the real
   robot by the owner.
5. **Small steps, each useful alone.** Each stage below can stop there and still leave the
   project better.
6. **Gaps are taught, not hidden.** Where digital and real Val still differ (wheel slip,
   carpet, a lamp's real spread), the guide says so. Predict, try both, compare: that is the
   science, and kids can do it.

## 3. The shape: three layers on each side

```
  digital Val (JavaScript)              real Val (C++)
  simLight.js   ── readings ──┐    ┌── Sensor classes (LightUnit, DLight, ...)
                              brain                                    <- the same, twice
  simServo.js   ◄─ wheel speed┘    └─► MotionServo
  the habitat, the story, the buttons (presentation: never reaches into the brain)
```

- **Hardware layer.** Real: the existing `Sensor` classes and `MotionServo`. Digital: a
  simulated light sensor and a simulated servo. Both hand the brain the same thing: a
  stimulus 0..1 per wire (after the same dark/bright calibration), and take back a wheel
  speed -1..1. The simulated servo eases with the same `SERVO_SMOOTHING` and steps every
  `SERVO_UPDATE_MS`, from the config.
- **Brain.** For Vehicles 1 to 5: what `sumWires()` and `Neuron` do today. Wire weights
  (+, −, off), the bias when only − wires are on, the key's forward/backward, the optional
  nerve cell. No `millis()`, no Serial, no LEDs: time comes in as an argument.
- **Presentation.** The habitat, pins, trials, story text. It can move lamps (that changes
  the readings) but never the brain's numbers directly.

Files (names to agree, see the questions):

| real Val | digital Val |
|---|---|
| `firmware/Val_Vehicle/VehicleBrain.h/.cpp` (with `Connection.h`, `Neuron.h`) | `web/brain/vehicleBrain.js` |
| `firmware/shared/robot_config.h` (generated) | `web/.../robot_config.js` (generated) |
| `Sensor` classes, `MotionServo` | `web/brain/simLight.js`, `web/brain/simServo.js` |

Written in the common subset: plain numbers, fixed arrays, simple structs/objects,
`if` / `for`, functions. No `map`/`filter` or closures in the JS brain, no pointers or
templates in the C++ one, so every line has an obvious twin.

## 4. Stages

### Stage 1: measure the real Val (owner, with a phone and a ruler)

The model can only be as good as what we know. Each is a short, repeatable recipe, written
up in `docs/measuring-val.md` (to come), and each result goes into `robot_config.json` with
its date and source.

1. **Speed against command.** A test mode (a setting in Val_Vehicle, or a tool sketch) drives
   at 0.1, 0.2 ... 1.0 for 3 s each; film against a ruler, as for IMG_2287. This gives the
   real curve, including the **dead band** (the mock-up's 0.05 is a guess) and whether speed
   is in proportion to the command (assumed now).
2. **The ramp.** Already have one (about 0.3 s up). Repeat from a stop and to a stop.
3. **The light sensor and the lamp.** The sensor's raw reading at 10, 20, 40, 80 cm from the
   lamp, and at 30°, 60°, 90° to one side. This shapes the simulated light field, which is
   a guess now.
4. **Noise.** 10 s of readings standing still, under the lamp and in the dark (Serial log).
5. **Straightness.** Full speed across the floor: how far it drifts sideways in 1 m.
   One wheel and a caster may not run straight; the sim assumes it does.

Confidence that these are the measurements that matter most: medium-high (70%). Speed
and the light field decide where Val stops, which is what the trials record.

### Stage 2: take the brain out of Val_Vehicle (firmware, no behaviour change)

Move what `sumWires()` and the `Neuron` updates do into `VehicleBrain`, called from `loop()`'s
PROCESS section. Readings go in, a wheel speed comes out. The host tests must show the same
output and LED frames before and after. Needs the owner's build on the real robot to finish.

**Done in code (2026-12-16), not yet built for the robot.** `decideSpeed()` in
`firmware/Val_Vehicle/VehicleBrain.cpp`, fed by `readWires()` (SENSE) in the sketch. It sits in
Val_Vehicle, not `shared/`, beside `Connection.h` and `Neuron.h`, which only Val_Vehicle has.
The neuron now gets the time from the brain (`update(input, nowMs)`) instead of reading the
clock itself, so the digital Val can hand it the same time. All 20 host tests unchanged,
LED checksums included.

### Stage 3: the same brain in JavaScript, and parity tests

Write `vehicleBrain.js` line for line. Add `tests/brain_cases.json` (readings, starting state,
expected wheel speed and next state), run by Node against the JS and by g++ against the C++,
from `tests/host/run.py`, so one command checks both. Every bug found on either side becomes a
case. C++ `float` and JS numbers round differently, so comparisons allow 0.0001.

**Done (2026-12-16).** `web/brain/vehicleBrain.js` (Neuron, Connection, WireReading,
decideSpeed). The cases are `tests/brain/cases.json`: 11 stories in words ("A - wire on its
own: full speed in the dark, stopped under the lamp"), each step with its expected speed;
`tests/brain/run_brain.py` runs them through both, and `tests/host/run.py` runs it last.
Checked that it catches a change on one side (a wrong bias in the JS fails 4 steps).

### Stage 4: the simulated hardware

- A fixed 20 ms tick for the brain and physics; the screen only draws what the tick
  produced (the mock-up already does this; the guide's `tray.js` doesn't).
- The world in mm, pixels only when drawing.
- `simLight` from the Stage 1 lamp measurements, with their noise switched on by default
  (a wiring that only works with perfect readings should fail on screen first).
- `simServo` from the Stage 1 speed curve and dead band.

### Stage 5: logs that line up, and a scorecard

- Real Val prints one CSV line per tick on Serial when a setting is on: time ms, each
  stimulus, wheel command, servo angle, state. Digital Val writes the same columns.
- A small page or script plots a real run over a digital one from the same start.
- **A scorecard** for "close enough": e.g. from the same start, digital Val stops within
  10 cm of real Val in 8 of 10 runs, and takes within 20% as long. These numbers are a
  proposal; the owner sets them. The scorecard gets re-run whenever the model changes.

### Stage 6: use it everywhere

The guide's Try windows (`tray.js`) switch to the shared brain and simulated hardware
(waits on the owner's answer about regular drive). Then Val_Field and Val_Brooks follow the
same pattern: their brains are bigger, and PAW's Field Trip and Robot Ethology notes on
potential fields and arbitration are worth reading first.

## 5. Keeping it readable for kids

- **Three files a child might open**, named for what they are: the brain (what Val decides),
  the light sensor, the wheel. The brain is short, about 40 lines, with SENSE / PROCESS / ACT.
- **The guide can show the two brains side by side**: "this line in the browser is this line
  on Val". Same names make that a real lesson, not a claim.
- **The config is readable too.** Each number has a plain "why". A later waypoint could let a
  child change one (the smoothing, say), predict, and try it on both Vals.
- **The parity tests are a story a child can read**: "Val in the dark with a + wire should
  sit still." Written as cases with words, not just numbers.
- **The big sketch stays.** `Val_Vehicle.ino` keeps setup screens, faces and sensors; only
  the decision moves out, so the part kids change is the part they find.

## 6. Risks

| risk | what we do |
|---|---|
| a firmware refactor breaks the real robot | host tests at each step; owner builds and runs it before the next stage |
| measurements off (camera angle, ±13% on speed) | repeat runs; use Val's own length as the scale; record the spread, not just the mean |
| the sim gets tuned to look right | every number keeps its source; changes only from a measurement |
| too much structure for kids | stop at Stage 3 for Val_Vehicle and check with the owner (and a child) before going further |
| the floor matters more than the model (slip, carpet) | say so in the guide; measure on the floor kids will use |

## 7. Questions for the owner

1. **Start with Val_Vehicle only?** (Recommended: yes. It's what the guide uses now.)
2. **Which language do kids read first**, the JavaScript, the C++, or both side by side?
3. **Which Stage 1 measurements can you do**, and on what floor?
4. **File names:** `VehicleBrain` / `vehicleBrain.js`, or something friendlier for kids
   (e.g. `ValsBrain`)?
5. **The sketch's own settings** (hues, `PULSE_BEATS_AT_FULL`, the neuron numbers): keep them
   in the sketch where a child changes them (recommended), or move them to the config?
6. **The scorecard:** are "within 10 cm, 8 of 10 runs" the right kind of targets?
7. **The guide's Try windows:** switch them to the regular drive now (as the mock-up), or
   wait for Stage 6?

### Answers so far (2026-12-13)

1. **Val_Vehicle first** for anything schema-specific (the brain, its parity tests, its
   scorecard). Shared parts (the simulated servo, the config, the logs) are built so Field and
   Brooks can use them later.
2. **C++ first.** The physical robot's code is what gets taught; the JS brain is a faithful
   twin kept for parity, not (yet) something the guide reveals. So the C++ brain file is the
   one written for children to read; the JS mirrors it name for name.
3. Measurements: being scoped with the owner (what each is for, how long it takes, which
   matter most).
4. **Pulse stays where it is** (the guide's Try windows). The owner will film both pulse
   shapes against the ruler, as for IMG_2287: `PULSE_DRIVE 1` with
   `PULSE_SHAPE PulseDrive::ON_OFF`, then with `PulseDrive::PUSH_GLIDE`. Their numbers go
   into the config and `tray.js` follows them.
