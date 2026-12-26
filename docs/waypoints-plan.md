# The first eight waypoints, either Val: a plan (2026-12-15)

**Status: a proposal for the owner. No code for it yet.** It takes in
`docs/reality-gap-plan.md` (2026-12-13) as one of its parts (workstream D below).

## The goal, in the owner's words

A solid notebook from the cover to the end of waypoint 8. Every waypoint can be done
with **digital Val or physical Val**, and the **explorer** (the guide's word for the
person using it: owner, 2026-12-15) can change from one to the other at any waypoint.
Digital Val is physically realistic in how it senses and behaves; its habitats are
somewhat realistic, more than a bare mathematical model. The reality gap doesn't have
to close all at once if other parts of the notebook matter more first.

## Where things stand

All nine waypoints (0 to 8) are in the guide in the waypoint structure, with
placeholders (`FUTURE_WORK.md`, *Waypoints 3 to 8, basic form*). Waypoint 1 is the
furthest along, with a 3D build, switch-on, setup, and a habitat with recorded trials in
the mock-up. Digital Val is in three separate places that don't share code:

- `tray.js`: waypoints 1 and 2. Pulse drive, about 3x too fast, frame-time stepping.
- `scenes.js`: waypoints 3 to 8. Tuned by eye in headless runs, "numbers from those
  runs, not from the robot".
- The mock-up habitat (`web/mockups/guide/medium/`): waypoint 1 only. Regular drive,
  measured speed, shared config.

| # | waypoint | physical Val needs | firmware | digital Val now |
|---|---|---|---|---|
| 0 | Meet Val | one Atom, no sensor | ready | `face.js`: true to the firmware |
| 1 | Vehicle 1: jellies, woodlouse | one module, a light sensor; pulse and regular drive | ready | tray.js (pulse, too fast); mock-up (regular, measured) |
| 2 | 2a flatworm, 2b hatchling | two modules joined, two DLights | ready (the join is designed: the owner's CAD, not yet in the repo) | tray.js |
| 3 | 3a roundworm, 3b hummingbird, 3c earthworm | two ToF / two DLights / DLight + Color Unit down | ready; setups unverified | scenes.js |
| 4 | sea hare: habituation | two modules, a ToF on a crossed − wire with a supply | trial sketch `waypoints/W4_Habituation` (2026-12-21), not yet run on Val | scenes.js |
| 5 | toad, tick: Vehicle 4 | two modules, a nerve cell on the wire | ready (`Neuron`, `NEURONS_IN_SETUP`) | scenes.js |
| 6 | roundworm: a fading memory (swapped with 7, 2026-12-26) | two modules, a Color Unit down on each, blue tape for food; Vehicle 5's off switch an optional side trail | `Neuron` self-listening exists; **no waypoint sketch yet** | scenes.js |
| 7 | desert ants: potential field (swapped with 6, 2026-12-26) | one Atom, two wheels (Val_Field) | ready; 7b's polarising-filter idea pinned | scenes.js |
| 8 | jawless fish: subsumption | Val_Brooks: ToF/Color pairs, Keys as bumpers | ready; **hidden presets aren't** | scenes.js (hidden Val) |

## The idea that holds it together: one waypoint, two ways through

Each waypoint step has a physical path and a digital path. They share everything except
the hardware:

| step | physical | digital | shared |
|---|---|---|---|
| Build | build pages, real parts | the same steps in 3D (as the mock-up) | the build's steps (`content/builds.js`) |
| Set up | on Val's button and matrix | the same screens on the page (as the mock-up) | the setup's steps and their numbers |
| Habitat | made at home from a **habitat card** | drawn from the same habitat | **one habitat definition** |
| Try (trials) | run on the floor, explorer marks start and end | run on the page | **one trial record** |
| Look inside, Field Entry | same | same | everything |

Three shared things make changing over possible:

1. **Habitat definitions.** Each waypoint's habitat is data: the floor's size and
   colour, lamps (kind, height, where), boxes, tape, walls, in mm. The digital habitat is
   drawn and simulated from it. A **printable habitat card** for the physical one is made
   from the same data: "a desk lamp 30 cm up, here; a shoebox here; blue tape here". The
   lamp card from 2026-12-15 is a first piece of this.
2. **Trial records.** A trial is the same record whichever Val ran it: the habitat, Val's
   wiring and setup, the start (where, facing), what the explorer predicted, the end, and
   **which Val**. For physical Val the explorer marks the start and end on a picture of
   their habitat card. The mock-up's trial log already does this digitally.
3. **The explorer's progress** (`web/OUTLINE.md`, *Progress that travels between
   machines*) holds the records, so changing Val mid-waypoint keeps everything.

## Digital Val's realism, in levels

So that the gap can close a bit at a time, each waypoint gets a level, and the notebook
can go out with any waypoint at level 2:

| level | means | how it's checked |
|---|---|---|
| 1 plausible | the right kind of behaviour, tuned by eye (scenes.js now) | it looks right |
| **2 same brain** | the firmware's own rules (wiring, nerve cell, field, layers), mirrored line for line; speed and easing from the config; size and units in mm; fixed 20 ms tick | parity tests: the same readings give the same wheel speeds in C++ and JS |
| 3 measured | sensors, lamps, servos modelled from measurements on Val, with real noise | each number in the config has a measured source |
| 4 checked | the waypoint's key trials, filmed, land where digital Val says | the scorecard: e.g. stops within 10 cm in 8 of 10 runs |

**Target for the first edition: every waypoint at level 2.** Level 3 where a prediction
depends on a number (waypoint 1: where Val stops in the light; 3a: how far from the box;
5: the threshold). Level 4 for one anchor trial per waypoint, if time allows.

## Workstreams

- **A. The notebook's content.** Words, cards, Field Entries, stories, place names, the
  map redraw, build drawings from the CAD. The owner's priorities lead; the rest follows
  it.
- **B. Physical Val, waypoint by waypoint.** The firmware gaps (habituation, the off
  switch, the hidden presets), the join for two modules, and each sensor setup checked
  on the robot.
- **C. Habitats.** The definitions, how they're drawn (the notebook's ink and wash, with
  real-looking light: falloff, shadows behind boxes), and the habitat cards.
- **D. Digital Val's engine** (`docs/reality-gap-plan.md`). One engine instead of three:
  the world in mm, a fixed tick, a simulated sensor per kind (light, distance, colour,
  key), a simulated servo, and the brains mirrored per schema: vehicle (waypoints 1–5, 7),
  field (6), layers (8). tray.js, scenes.js and the mock-up habitat move onto it.
- **E. Changing Val, and the records.** The trial record, the "which Val?" choice on each
  waypoint, and keeping progress.
- **F. Measuring and checking.** Measure what each waypoint's predictions depend on, and
  no more (`docs/measuring-val.md`); parity tests; the scorecard.

## Order: one waypoint all the way through, then the rest

**Phase 1: waypoint 1 as the pattern** (both Vals, start to finish). It's the furthest
along, and doing it fully shows what every later waypoint will need.
1. Agree the habitat definition and the trial record, from what the mock-up already
   does. Make waypoint 1's habitat card.
2. The vehicle brain in C++ (the version that is taught) and its JS twin, with parity
   tests. Mock-up habitat on it. *(2026-12-16: brain and twin done, parity tests pass;
   next the pulse drive and servo easing in JS, then the mock-up habitat on them.)*
3. Measurements for waypoint 1: speed steps, the lamp, the pulse clips. Digital Val to
   level 3 for waypoint 1.
4. Bring the mock-up's build, setup and habitat into the guide's waypoint 1, with the
   "which Val?" choice and physical trial marking.
5. Run waypoint 1 both ways, end to end, with a child if possible. Fix what that shows.

**Phase 2: the two-module waypoints (2, 3, 5).** One brain already covers them. They need
the join's CAD brought into the repo (designed by the owner), the two-wheel turning measured (wheelbase, how much the two servos
differ), and sensor models for distance (3a) and colour from above (3c). Habitats and
cards for each.

**Phase 3: the new firmware (4, 6, 8; 6 was numbered 7 until 2026-12-26).** Each is a design question first: how a
habituating wire behaves, how memory is switched off, what the hidden presets are.
Mock-ups for the owner, then firmware with host tests, then the digital twin.

**Phase 4: waypoint 7** (numbered 6 until 2026-12-26; Val_Field: one Atom, two wheels). The field brain mirrored. Read
PAW's Field Trip notes on push/pull maths before starting.

**Second pass: teaching the code** (owner, 2026-12-26). The waypoint sketches
(`firmware/waypoints/`) were simplified so a novice can read them, but the guide so far
teaches only the logic, on the behaviour cards. Teaching the code itself (reading the
sketch, the lines marked `NEW AT WAYPOINT n`, changing a setting and seeing what it does)
is a **second pass over the waypoints**, once the first pass has the guide working well
from start to finish. Until then: keep the sketches readable and commented
(`docs/commenting.md`), and log firmware that needs trying on Val in
`docs/val-testing-log.md`; the first pass checks the guide (`node tools/check_guide.js`).

**Phase 5: finish.** Every waypoint at level 2 or above, the scorecard for each anchor
trial, the whole notebook run through once with each Val.

The order inside each phase can follow the owner's content priorities (workstream A).
Content work for a waypoint never waits on its digital Val reaching level 3.

## What the explorer needs, physically

Waypoint 1 needs one Atom Matrix, one Motion, one light sensor and the chassis. Waypoint
2 onwards needs **two** of each (Atom, Motion, sensor), or Val_Field's one Atom with two
wheels at 6. An explorer with one module can still do every waypoint, changing to digital
Val where theirs isn't enough. The guide should say up front which kit each waypoint uses.

## Questions for the owner

1. **Waypoint 1 first, all the way through both ways,** as the pattern for the rest?
2. **Physical trials:** does the explorer mark start and end on a picture of their
   habitat card (comparable with digital runs), or only answer what happened ("stopped
   in the dark")?
3. **When can the explorer change Val:** at the start of each waypoint, or at any step
   (even between trials)?
4. **Kit:** do we assume one module (digital Val for the rest), the full kit, or say per
   waypoint?
5. **Habitat cards:** printed sheets, a page on screen, or both? And should habitats use
   common household things (a desk lamp, a shoebox, painter's tape), named as such?
6. **Waypoints 4, 7 and 8's firmware:** shall I mock up the habituating wire, the memory
   off switch and the hidden presets for you to choose from, before Phase 3?
7. **"Explorer":** shall I add it to the expedition glossary and use it in the guide's
   words for parents and in the docs?

## Decided (owner, 2026-12-15 and 2026-12-16)

- **Waypoint 1 first**, all the way through both ways: its infrastructure and patterns
  carry the other waypoints and keep the notebook consistent.
- **The two-module join is designed:** the owner's minimalist CAD, on another machine,
  not yet in `cad/`. (The plan had wrongly listed it as undesigned.)
- **Physical trials are recorded with pins**, as digital ones are: on a cartoon, top-down
  drawing of the explorer's own setup (the notebook's ink and wash, drawn from the same
  habitat definition as the habitat card), the explorer places the start pin (and turns
  its ring) and the end pin. The outcome ("in the dark", ...) is **worked out from where
  the end pin lands**, never picked from a list. Open: what "in the light" is judged
  against for physical Val (proposed: the explorer traces their pool of light's edge once).
- **Habitats come in two layers.** Each waypoint has one **reference habitat**, built by
  the owner in the development space, so its numbers come from a real setup tested with
  Val; it is what digital Val lives in and what the habitat card asks a household to aim
  for. A household's copy will differ (lamp, floor size, flooring); their drawing starts
  as the reference and they adjust only what decides the outcome (where the lamp is, the
  floor's size, the edge of their pool of light). **Order (owner, 2026-12-15): the
  reference habitats first; what a household can do comes after.** What to record for a
  reference habitat: `docs/measuring-val.md`, *Recording a reference habitat*.
- **Waypoint 1 uses the pulse drive (the jelly's), for both Vals** (owner, 2026-12-15).
  Physical Val is flashed with `PULSE_DRIVE 1` for waypoint 1. **The shape is
  `push_glide`** (owner, 2026-12-16: the more lifelike pulse), and it is now the
  firmware's default as well (`ON_OFF` stays as a setting). The guide's pulsing
  Val also lacks the servo's easing; the shared brain and servo fix that.
- **The two formats are drafted:** `docs/habitats-and-trials.md` (habitat definition, trial
  record), with waypoint 1's stand-in values from the mock-up. The owner approved them
  (2026-12-16). A digital trial keeps its whole run (`digital_run`), because a rerun
  won't stay the same once digital Val's numbers or noise change.
