# Future work

Ideas and plans, roughly in the order they are likely to happen. When an idea is
dropped or a finding turns out wrong, record that here too.

**Dates:** from 2026-11-22, new entries and changes carry the full date
(YYYY-MM-DD). Older entries give the month only; `git log -- FUTURE_WORK.md` has the
exact day of every change.

## Recent changes

Newest first, about the last two weeks. Each names the entry to search for below.

- **2027-01-01** · Idea: **evolution after waypoint 8** (Vehicle 6, selection): stacks of cards copied with mistakes. See *After waypoint 8: evolution*.
- **2026-12-31** · Idea (owner): a carrier for a Val kit, possibly worn like a leg holster. See *A carrier for the Val kit*.
- **2026-12-31** · **W8_Layers rebuilt**: seven cards, 64 mysteries, Bluetooth; the bench page and the waypoint 8 mock-up really join Val. To try: `docs/w8-bench-test.md`. See *Waypoint 8: decisions so far*.
- **2026-12-31** · Waypoint 8 mock-up rewritten with the owner's words: a **hierarchy** of cards, each with a WHEN and a WHAT. See *Waypoint 8: decisions so far*.
- **2026-12-31** · **Bluetooth chosen** for getting waypoint 8's cards into Val, after the owner tried all three ways on the real Val. See *Waypoint 8: decisions so far*.
- **2026-12-31** · **Three ways to give Val a number**, to compare on the bench: Bluetooth, copying a picture of dots, light from the screen (`firmware/tools/Link_*_Test`, `tools/link_bench/`, `docs/link-test.md`). Bluetooth fits beside W8 (52% of the program space). See *Waypoint 8: decisions so far*.
- **2026-12-30** · Mock-up: **waypoint 8 as two rounds** (`web/mockups/guide/w8_two_rounds.html`): the ethology exercise on the fish, then the same on a mystery Val, then both sets of cards side by side; red herrings; for the owner to try. The guide's W8 pages are the old design and wait for this. See *Waypoint 8: decisions so far*.
- **2026-12-30** · **Digital Val runs waypoint 8's real cards** (`decide()` in `web/brain/w8Layers.js`, checked against the sketch at 9,216 moments; its floor `web/brain/w8World.js`), in the guide's window and in a study of all 24 mysteries: every pair can be told apart in simulation, with the right tests. Found: the ToF's "nothing near" as set up now stops a Repulsed Val about 1.2 m from the box. Waypoint 8's build page added. See *Waypoint 8: decisions so far*.
- **2026-12-30** · Idea (owner): **Val's Workshop**, where you go after the Expedition, its free play: take what you've learned and make something new, inspired by a real creature or not. The general idea only; the owner will flesh it out. See *Val's Workshop*.
- **2026-12-28** · **Waypoint 8 ready for the bench**: `tools/w8_bench/` (talks to Val over USB, notices restarts, holds stacks until Val is ready, logs), `docs/w8-bench-test.md` (the laptop session, step by step), `tests/w8/` (mystery numbers agree between sketch and notebook; the bench against the real sketch over a faked cable, a restart on opening included: all pass). Firmware: `ASK`, a ready line, refusals of unknown cards. Shared `web/brain/w8Layers.js`. See *Waypoint 8: decisions so far*.
- **2026-12-28** · Mock-up: **waypoint 8's testing in the notebook** (`web/mockups/guide/w8_experiment.html`): real or simulated Val, the mystery drawn and sent, guesses built from the cards, a run of at least a minute then Continue, right or not, give up after three; real USB sending in Chrome / Edge. See *Waypoint 8: decisions so far*.
- **2026-12-28** · Firmware: **`W8_Layers`** (not yet run on Val; host test `w8_layers`): five cards as layers (Afraid of a bump from the Atom's IMU, Repulsed, Aggressive, Explorer, Cruise 0.5); the stack arrives from the notebook over USB (`GUESS` / `MYSTERY` / `STOP`) or written into the sketch; the mystery as a number 1 to 24, mixed so its order can't be read; Val shows only its face. ValBox: `useFixedSigns()`, `showFaceOnly()`. Cruise set at 0.5 (Explorer is full speed in the dark), to check on Val. See *Waypoint 8: decisions so far*.
- **2026-12-28** · **Waypoint 8 as PAW's Robot Ethology** (owner): the notebook builds the mystery and every guess; real or simulated Val; W8 firmware flashed once, then stacks sent over USB (a downloaded sketch as fallback, the mystery only as a number); each run at least a minute, then Continue; correct or incorrect, at least three guesses, then you may give up. Every layer is guessed, Explorer or Cruise at the bottom. See *Waypoint 8: decisions so far*.
- **2026-12-27** · **Waypoint 8: Val draws its own mystery** (owner's idea): constraints plus a random draw instead of hidden presets; Explorer always at the bottom; a new draw at setup on request, remembered; easy (2 cards) or hard (3); the answer as colour-coded rows on Val, no Atom-to-browser link. Mock-up `web/mockups/setup/w8_mystery_mockup.html`. See *Waypoint 8: decisions so far*.
- **2026-12-27** · **Waypoint 7: no turn bias** (owner): behaviour kept as honest as possible; a head-on stall is for the owner to work on through Val's body and the arena. **Waypoint 8 decided so far** (owner): the bump comes from the Atom's own IMU (no port; waypoint 7's body unchanged); Explorer at the bottom is 3b's wiring (DLights crossed −); a new plain sketch `W8_Layers`. Open: where the hidden order is chosen, mock-up `web/mockups/setup/w8_hiding_mockup.html`.
- **2026-12-27** · **Correction** (owner): for waypoint 7 the one Atom and its Motion go in the **middle** of the joined frame, on the segment made for a Motion mount; the side modules keep only their servos. The sketch header, the guide's setup page and the testing log had said to keep the left module's Atom. See *Waypoint 7: the desert ant's sketch*.
- **2026-12-27** · Waypoint 7 written: `W7_Field` (one Atom, two wheels, three arrows: DLights B/C pull, ToF A pushes), ValBox's third wire and two-wheel mode (no mount screen), host test `w7_field`, the guide's setup page. Not yet run on Val. See *Waypoint 7: the desert ant's sketch*.
- **2026-12-27** · **Waypoint 7 (the ant) decided** (owner): one Atom drives both wheels (S1 left, S2 right) on the joined frame; **two DLights looking up in Ports B (left) and C (right) pull, a ToF in Port A looking ahead pushes**; each port fixes its sensor's direction, so setup asks only pull / push / off and the calibration; **a new plain sketch** (`W7_Field`, the waypoint style, not Val_Field's classes).
- **2026-12-27** · Firmware: **`W6_Memory`, the roundworm's fading memory** (not yet run on Val; host test `w6_memory`): the tick's cell on a − wire hears `cellListens` × what it fired a moment ago (0.3 s); level fixed at 0.2 so floor flicker is ignored, strength 1.25 so the memory fades; a Color Unit down reads blueness (own Senses tab). **ValBox gains a listening screen** (`useListeningCell()`, `cellListens`; a ring going round the cell as Val_Vehicle's self screen: not at all / a little 0.97 / a lot 1.2, the last holding, Vehicle 5). The guide's waypoint 6 setup pages (`setup-6`, build `v6`) draw it. Logged in `docs/val-testing-log.md`.
- **2026-12-27** · **Waypoint 6's pages rewritten** for the fading memory: Can Val asks how much the cell listens to itself; Try it compares the tick's cell (slow on the tape only) with one that listens a little (slow a while after, then fast) on blue tape, in a new window (`val-memory`, each half's memory drawn as a ring); Look inside: "A cell that listens to itself remembers, for a while" (leaky). **Vehicle 5 is the optional side trail** (`side6`, a tag on the Field Entry): the owner's words, turn the listening all the way up, a lamp switches the memory off (window `val-v5`; the off switch not yet built for Val). See *Waypoint 7: a fading memory, Vehicle 5 as a side trail* (now waypoint 6).
- **2026-12-26** · **Waypoints 6 and 7 swapped** (owner): 6 is now the roundworm's fading memory (it follows straight on from 5's nerve cell), 7 the desert ant's potential field (one Atom, two wheels, just before 8's layers). Map paths redrawn (Ridge → Forest Floor → Dry Plain → River Mouth), checklist rungs renumbered. Entries dated before this use the old numbers. See *Waypoints 6 and 7 swapped*.
- **2026-12-26** · **Waypoint 7 decided** (owner): the roundworm's memory **fades**: one new feature on waypoint 5's nerve cell (it listens to itself a little). Braitenberg's Vehicle 5 (a cell that holds, and another sense that switches it off) becomes an **optional** side trail beside the report. See *Waypoint 7: a fading memory, Vehicle 5 as a side trail*.
- **2026-12-26** · **Waypoint 6 pinned** (owner): 6b's two cues might be two lamps with crossed polarising filters, each read by its own pair of outward-facing sensors behind matching filters; a bench test first, later. See *Waypoint 6: polarised cues*.
- **2026-12-26** · Waypoint 6 stays the desert ant (owner), with disclaimers in 6a's Look inside and both grown-up boxes: Val imitates the ant's home arrow with a lamp; the ant computes it inside. A more faithful ant is noted for the future. See *Waypoint 6: a more faithful desert ant*.
- **2026-12-26** · Firmware: **the tick's and toad's sketches tidied** (`W5_Vehicle4b`, `W5_Vehicle4a`): a comment that appeared twice in `loop()` removed; 4b's header said its code was waypoint 3's (it is the hatchling's, 2b's); the Serial line keeps 2b's Push and adds the Signal, marked NEW AT WAYPOINT 5, so only marked lines differ from 2b. No change to what Val does (host tests: same speeds and LED frames). Both logged in `docs/val-testing-log.md` to try on Val later.
- **2026-12-26** · Guide: **one look for Val's lights everywhere** (owner's choice, "C with Val's glow"): `web/guide/led.js` draws every Atom Matrix (Val's face on Wake Val up, all the drawn setup screens): grey case, black matrix, square pixels, a lit LED brighter than its level with a white-hot centre fading to the edges. See *Val's lights* in `web/OUTLINE.md`. **Correction:** the 2026-12-23 round dots with halos read washed out and dim; dropped. A grey must stay grey: the glow's colour boost is capped at half again. The older mock-ups (`web/mockups/setup/` five, and `guide/` v1_setup_cards, w5_cell_setup, waypoint0_hello, medium) moved over too, loading `led.js` from the guide; `setup_screen_styles.html` keeps the comparison. The 3D build mock-up's lights load without errors but weren't looked at (they show only once digital Val is built and switched on).
- **2026-12-26** · Guide: **Set Val up pages for waypoints 3a, 3b, 3c and 4** (were placeholders), drawn like waypoint 5's: what changes on Val (ToF swapped in, cables crossed, the Color Unit added in Port C pointing down), then each sketch's setup screens as ValBox draws them: the red minus, the distance squares, the damp blocks, two dots on the top row for 3c's two wires, the check's dots in each wire's colour; new presses (box, nothing in front, dry floor, blue tape). Waypoint 4's "then" placeholder replaced. **Correction:** the drawn sign screens (+ / −) lacked the live meter ValBox shows beside them; added (waypoint 5's + too). Not checked against the real screens on Val.
- **2026-12-26** · Owner: the guide working well comes first; **teaching the code is a second pass** over the waypoints (recorded in `docs/waypoints-plan.md`, `web/OUTLINE.md`). New `docs/val-testing-log.md`: firmware waiting to be tried on Val (W1 to W5, ValBox, older sketches) and what happened when it was. New `tools/check_guide.js`: every page at three screen sizes; it found two pages too full (the cell on the prologue's second spread, Meet Val's right page), both fixed by smaller pictures. Correction: a first version of the check missed full pages (the page body scrolls rather than spilling); it now checks the scroll.
- **2026-12-24** · Sprite lab: **hair styles** as a layer (owner asked for hair styles, including girls' styles). The explorer's body is now drawn without hair; nine starting styles named by look so any kid can pick any (short, cropped, long, ponytail, bunches, braids, bun, curly, headscarf), each one drawing per facing, in front of and/or behind the body; hair-band and headscarf colours are choices. Parts are general (hats, glasses later). Every-choice grid and a one-sheet export of every style. Starter art, for the owner to refine.
- **2026-12-24** · New `tools/spritelab/` (owner: dev tools live in `tools/`, not `web/`): a browser sprite lab, starting from the map trip mock-up's explorer: pixel editor with frames (mirrors), colour slots as the kid's choices, walk preview, every-combination grid, and a camera stage on the map with presets; exports sheet PNG + JSON. **Correction** (also in `web/mockups/guide/map_trip.html`): the map's zoom used a 2D `scale()`, which left depth unscaled, so the "standing up" sprites came out squashed by about the tilt's cosine; `scale3d` fixes it. A map maker (`tools/mapmaker/`) is next, once the owner has a sprite sheet of map features.
- **2026-12-23** · Owner: light sensors work best **facing up** (early light tests); `docs/hardware.md` says so for every light sensor now, not just the Color Unit with V1. **Open:** the guide's light trials say "a lamp on the floor" (3b, 5a) and the 5b tick's lamp is brought closer sideways; with upward sensors the lamp should shine down from above. The waypoint 5 setup drawing now shows Val's real top view (the two-module drawing) instead of a stand-in box.
- **2026-12-23** · Drawn setup screens (waypoint 5): each LED a solid dot with a thin halo, not a soft glow, and the screens square on the page, not tilted (owner: the setup photos were taken on the notebook for reference; the drawings needn't copy their tilt).
- **2026-12-23** · The nerve cell is set by **one long press** (owner: one press if the guide illustrates it): ValBox's try-it screen is gone (the cell's long press goes straight to the check); W5 headers and host tests updated (same behaviour, setup ends a press sooner). The guide's waypoint 5 build pages (5a toad, 5b tick, new build `v5b`) are now the setting-up spread from `web/mockups/guide/w5_cell_setup.html`, with every screen **drawn** live as the firmware draws it (owner: "use the stylized drawings"), not photographed: new blocks `screens`, `cellKey`, `cellStep`, `lampDemo`, `pencil` in `content/builds.js`, drawn by `builds.js`. Earlier waypoints keep their photos. Not yet run on Val.
- **2026-12-23** · Mock-up `web/mockups/guide/map_trip.html` (owner's idea): finishing a waypoint, the map tilts and zooms in and the explorer and Val walk to the next pin, Pokémon-like but our own look; the new creature's Watch window previews there. Owner's answers: plays once on finishing a waypoint, skippable; 16-bit avatars to stand out; the explorer designed by the kid at the start, a satchel carrying THE notebook in the kid's cover; Watch window now, purpose-made vignettes a possible later step. One leg only (4 to 5); not in the guide yet.
- **2026-12-22** · Waypoint 5 sketches (owner's choices: built on waypoint 3's plain wire; the cell a function in its own tab; the tick all or none; the level set on Val): `W5_Vehicle4a` (toad: a nerve cell BESIDE a + wire holding it back, `HOLD_BACK` 2, strength 1: a favourite level) and `W5_Vehicle4b` (tick: the cell ON the wire, strength 20), both light sensors crossed. New common tab `Cell.ino` (`nerveCell(input, threshold, strength)`, no time smoothing, unlike `Neuron.h`). ValBox: `useCell()` and `cellLevel`; setup ends with the cell's screen (cyan block, the felt meter in the wire's colour; long press sets, then try it: long keeps, short sets again), as Val_Vehicle's agreed threshold screen. Host tests `w5_vehicle4a` / `w5_vehicle4b`. **Not yet run on Val**; open: whether 4b chatters at its threshold without smoothing, whether 4a's top speed (the cell's level, with a + wire) is enough to circle a lamp.
- **2026-12-22** · W4 decided (owner): **two Atoms stay** (each side responds, and one comes to dominate the turn as the other runs low first); **no reset button**: a continuous run, the explorer catches Val after each swerve and sets it back; a caveat to leave Val a minute if its supply runs down before any change is seen (in the sketch's header and on the Try it page). The digital Val keeps its run-by-run Next: catch-and-reset would be less intuitive and more aggravating on a screen.
- **2026-12-22** · W4_Habituation on Val (owner), with TOP_SPEED 0.6: about three meetings from one side and two from the other at `SPENT_PER_SECOND` 0.3; at 0.1 "works nicely", so 0.1 is the default now. Host test: the wheel's slowest angle per meeting 85, 78, 73, 69, 67, then 77 after a minute's rest. The guide's Try-it scene spends 0.13 (tuned in simulation; close). Still open: a reset between trials, one Atom or two. See *Simpler code*.
- **2026-12-22** · "Depleted" (used up) in place of "tired": the Cautious card's internal wiring key `tires` is now `supply`; the waypoint 4 grown-up note and W4_Habituation's header say the supply is depleted; `docs/commenting.md` gains the term. The explorer's words stay "running low".
- **2026-12-21** · W4_Habituation, first run on Val (owner, two Atoms as 3b): sped off, veered once from a hand, then no response at all; no felt way to reset between trials; doubtful about two Atoms each tiring separately (suggests one Atom, ToFs in A and B or on a PaHub). First step, the owner's: `TOP_SPEED` 0.6 (was full speed) so each swerve can be seen and the spike display has room. Not yet run on Val. Still open: why it stops responding (suspected: a little background felt, e.g. the floor or a wall, drains the supply faster than 60 s refills it; Serial's Felt with nothing in front would show it), a reset, and one brain or two. See *Simpler code*.
- **2026-12-21** · Guide, waypoint 4 Try it: the simulated Val stops where each run ends and the button says Next, so the explorer marks the table between runs; after run 5 it says Play for a fresh start. The chart in the window is gone (it read as the true answer, making the explorer's marks pointless); a "run n of 5" label matches the table's row. Owner's design.
- **2026-12-21** · Guide, waypoint 4 Watch: the sea hare redrawn close up, its gill a plume between two flaps on its back; a paintbrush touches beside the gill five times (was: a drip, which read as falling rocks, and a gill that looked like a separate shell), with the same 0-to-4 chart as Val's Try it window. Words changed from drip to touch to match.
- **2026-12-21** · Guide, waypoint 4 Try it: a table of five runs (predict and observe each, 0 to 4 bubbles), a line comparing the two when done, and a 0-to-4 chart in the simulated window, which now does five runs. Owner's design; the bubble count (five or three) awaits the owner's word.
- **2026-12-21** · Guide: every observation window's caption is now above the window, at reading size (17 px, not small capitals), lined up with the page's writing, so the window sits by its Play button (owner's choice, option E of four mock-ups). Watch, Try it and What if pages, all waypoints.
- **2026-12-21** · Guide, waypoint 4 Try it: Val stops at the box instead of overlapping it, and drives slower; the scene spends supply at 0.13 a second (the sketch: 0.3) to suit. See *Simpler code*.
- **2026-12-21** · Guide: `index.html?test` shows every place on the map and a "jump to" list of every page, for checking any waypoint out of order. See `web/guide/README.md`.
- **2026-12-21** · Guide, waypoint 4: the Try-it scene `val-habit` now mirrors `W4_Habituation` (crossed - wires, a supply per side; simulation only), and the words say "a wire with a supply" in place of "a wire that tires" (Can Val, Try it, Look inside, the Cautious card). See *Simpler code*.
- **2026-12-21** · Waypoint 4 sketch (`W4_Habituation`, the sea hare): the wire has a supply, spent by carrying a signal and refilled by rest; a ToF on a crossed − wire swerves less each meeting. Placed before Vehicle 4 as the connection changing, not a neuron. Notes on making such parallels: `web/parallels.md`. Untested on Val. See *Simpler code*.
- **2026-12-20** · Waypoint 3c sketch (`W3_Vehicle3c`, the earthworm): + light and - damp (how blue the ground looks), summed into one wheel, no head start; ValBox handles a second sense. Untested on Val. See *Simpler code*.
- **2026-12-20** · Waypoint sketches: one per creature (`W2_Vehicle2a`/`2b`, `W3_Vehicle3a`/`3b`), all Vehicle 1's code with the changes marked; `Senses` and `Wheel` identical everywhere (originals in `waypoints/common/`), `Senses` reads a ToF too (Pololu's library in `src/`). 3c to come. Untested on Val. See *Simpler code*.
- **2026-12-18** · Waypoint 2 sketch (`W2_Vehicle2`): W1's code for each half of Val, a steady speed; 2a/2b by swapping cables. Untested on Val. See *Simpler code*.
- **2026-12-18** · `docs/commenting.md` (owner's framework): comments for a child and an adult who may not code; the expedition says what Val does and why, plain words then the real term say how; header / function / line layers; one standard explanation per term; settings under "CHANGE THESE AND SEE" or "THESE MUST MATCH THE HARDWARE", with predict-then-try invitations. Waypoint 1's three tabs re-commented to it (code unchanged: checked with comments stripped). Branch `code-simplification`.

- **2026-12-16** · Simpler code: no install step (owner). ValBox moved from a library (`firmware/libraries/`) into the sketch's own `src/ValBox/` folder: the Arduino IDE compiles a sketch's `src/` but opens no tabs for it, so students see three tabs and nothing needs installing. Originals in `firmware/shared/`, synced in.

- **2026-12-16** · **Simpler code** (owner): students got lost in object-oriented code on another project, so Val's sensing, deciding and servo commands are to be plain, close to the Arduino libraries. Branch `code-simplification`: a mock-up of waypoint 1 as its own sketch (`firmware/waypoints/W1_Vehicle1/`) and the ValBox library for what stays out of sight. Owner's choices: sensors found the "middle way" (the box says which kind is in which port; reading is plain code), sketches split by waypoint. Phase 1 of the roadmap waits on this. See *Simpler code* under Firmware.

- **2026-12-16** · Phase 1, step 2 (see `docs/reality-gap-plan.md`, Stages 2 and 3): Val_Vehicle's deciding moved into `VehicleBrain.h/.cpp` (`decideSpeed`, readings in, wheel speed out; no behaviour change, host tests and LED checksums identical). Its JS twin `web/brain/vehicleBrain.js`, and `tests/brain/` (11 stories, C++ and JS must agree; part of `tests/host/run.py`). The brain sits in Val_Vehicle, not `shared/`, beside `Connection.h` and `Neuron.h`. Not yet built for the robot.

- **2026-12-16** · Owner: the pulse is **push_glide** for waypoint 1, and it is now the firmware's default (`PulseDrive`, and `PULSE_SHAPE` in all three sketches; `ON_OFF` stays as a setting). The `vehicle_pulse` test pins `ON_OFF`, which is what it checks. The trial formats are approved; a digital trial keeps its whole run (`digital_run`), since reruns won't stay the same once digital Val's numbers or noise change. See `docs/habitats-and-trials.md`. Untested on the robot.

- **2026-12-15** · Waypoint 1 uses the **pulse drive** for both Vals (owner). Found: the guide's Try windows pulse with push and glide and no servo easing, the firmware defaults to on and off; the pulse clips decide the shape. Drafted `docs/habitats-and-trials.md`: the habitat definition and trial record, mm and degrees, the outcome worked out from the end pin.
- **2026-12-15** · Roadmap, owner: habitats in two layers (a reference habitat per waypoint, built in the development space; a household's adjusted copy later), reference habitats first. What to record: `docs/measuring-val.md`, H.
- **2026-12-15** · Roadmap, owner: waypoint 1 first, all the way through both ways. **Correction:** the two-module join is designed (the owner's CAD, on another machine, not yet in `cad/`); the plan had listed it as undesigned.
- **2026-12-15** · `docs/waypoints-plan.md`: a roadmap (proposal, no code) for waypoints 0 to 8 done with either Val. Shared habitat definitions (and printable habitat cards), one trial record whichever Val ran it, realism levels 1 to 4 (target: level 2 everywhere), six workstreams, waypoint 1 first as the pattern. Seven questions for the owner. "Explorer" is the owner's word for the person using the guide.
- **2026-12-15** · Measuring tools (see *Measuring the real Val* under Firmware): `SPEED_STEPS 1` in Val_Vehicle (nine fixed speeds, one per short press); `tools/video/ruler_speed.py` (speed from a ruler clip); printable lamp sheets; `docs/measuring-val.md`. **Correction:** the real Val ramps up in about 0.6 s, not the firmware's 0.27 s.
- **2026-12-13** · Reality-gap plan, owner's answers: Val_Vehicle first; the C++ is what gets taught (the JS twin is for parity); pulse drive stays in the Try windows, and the owner will film both pulse shapes against the ruler. See *Answers so far* in `docs/reality-gap-plan.md`.
- **2026-12-13** · `docs/reality-gap-plan.md`: a proposed plan (no code yet) for making digital Val behave like the real one. Measure first; one brain written twice (C++ and JS) with parity tests; simulated sensor and servo from measurements; common CSV logs and a scorecard. Seven questions for the owner at the end.
- **2026-12-13** · Shared numbers (see *One set of numbers* under Firmware): `config/robot_config.json` holds the servo easing, button times and face timing, plus Val's measured length and speed; `tools/gen_config.py` writes them into the firmware (`robot_config.h`) and the web (`robot_config.js`, with `Palette.h`'s colours). The firmware and the mock-up now read them from there. Behaviour unchanged.
- **2026-12-13** · Firmware, student style pass (see *Student style pass* under Firmware): no `? :` left anywhere; pins in the tools are `const`; every example names its LED brightness; `loop()` in the three robot sketches is marked SENSE / PROCESS / ACT; a note on `uint8_t` and its cousins at first use. Behaviour unchanged; host tests pass.
- **2026-12-11** · Digital Val mock-up, owner: each recorded trial has a "see trial N" button in the record. It shows the habitat as it was for that trial: its lamps (kept when its end pin went in), its highlighter, its pins and digital Val's run. "Back to now" returns to the current setup, and nothing can be changed while looking back. Lettering is black throughout: a button that can't be used is now dashed, not faded, and the LONG chip is pale orange with black letters.
- **2026-12-11** · Digital Val mock-up, owner: moving a lamp after a trial changed that trial's "Val stopped", which was read from the end pin against the current lamps. Now each trial's result is read when its end pin goes in (or is moved), and going on to the next trial locks it: its pins, put-back and result stay as they were, shown with a lock. Also fixed: "at the wall" now allows for Val's size. Val stops with its nose at the wall and its middle about 40 px out, so a run into the wall had read "in the light".
- **2026-12-11** · Val's real speed, measured (owner's run against a ruler, IMG_2287; regular drive, Vehicle 1, + wire, a torch for the light): top speed about 11.5 cm a second (±1.5), a little over Val's own length (11 cm, back of the frame to the front of the sensor) a second. It speeds up over about 0.3 s and slows over about 0.3 s, which matches MotionServo's easing (15% every 20 ms). It travelled about 16 cm in 1.6 s. Method: the ruler's inch marks gave the floor's scale; Val's battery was followed, and the camera's drift and zoom were corrected from the ruler and the battery's size. **Correction:** the camera was close, so Val's top looks about 19% bigger than the floor; scaled at the floor, the speed first came out as 14 cm a second. **Correction (2026-12-10 entry):** the 0.65-of-a-length figure came from a pulse-drive clip and a guessed length, and is dropped. The digital Val mock-up now uses the regular drive at this speed. The guide's Try-window Val (pulse drive, `web/guide/tray.js`) is not yet changed.
- **2026-12-10** · Digital Val mock-up, owner's corrections: Val's turn ring was cream and vanished on the lit floor; it is now magenta, edged dark. Magenta, since colour will matter in later habitats (cyan also possible). A false start can now be undone: "put Val back: try this trial again" stops the run (or clears a finished one), and clears that trial's end pin and highlighter. Val goes back to its start, still placeable and turnable, and the prediction stays.
- **2026-12-10** · Digital Val mock-up, owner's corrections: the Motion's switch is right under the Matrix, centred, flush with the top of the base; Val is placed and turned in the habitat as in the guide's Try windows (drag Val, drag the ring); its run goes straight, never turning, at Val's real speed. Measured from the owner's clip `v1_plus.mp4` with `track_clip.py`: at most about 0.65 of Val's length a second, about 0.2 on average. **Finding:** the guide's own Try-window Val (`web/guide/tray.js`, 95 px/s peak at about 46 px long) peaks near 2 lengths a second, about 3 times too fast; not changed yet.
- **2026-12-10** · Digital Val mock-up: after the build, switch Val on (the Motion's switch), then set it up on its own screen, then into the habitat with the wire chosen. *web/mockups/guide/medium/README.md*
- **2026-12-09** · Correction (owner): the servo was drawn the usual way round, its short (shaft) end out, as if the wheel were outside the frame. Val's wheel is in the middle under the frame, so the servo is now mirrored across its ears: short end in toward the wheel, long end hanging out past the frame (`cad/render/val_v1_build.scad`). The build drawings (v1, v2), Val from above, and the digital-build mock-up's parts are re-rendered from it. Also: `.gitignore`'s `build/` (meant for Arduino output) had kept the guide's build drawings, `web/guide/art/notebook/build/`, out of the repository; now only `firmware/**/build/` is ignored, and the drawings are committed.
- **2026-12-09** · Mock-up of physical Val or digital Val (`web/mockups/guide/medium/`): the choice at "Can Val do that?", digital Val's 3D build puzzle from the real CAD parts, and the recording tools (pins, flags, highlighter, compare). For the owner to try.
- **2026-12-09** · Meet Val: the owner's redraft, in the less stiff version they chose ("Meet, Val." as a first line; "expedition waypoint" where the word is introduced). It promises a choice at every waypoint, physical Val or digital Val, made at "Can Val do that?". Too long for one spread, so Meet Val is now two: the meeting (#meet-val), then Wake Val up (#wake-val). Mock-up of the choice, the digital build puzzle and the physical recording tools in progress.
- **2026-12-09** · The owner accepted the prologue's pictures. The inside covers' "turn the page" and "back" are now pen blue on a scrap of label paper (they were cream on the patterned slate, hard to read).
- **2026-12-09** · Prologue: the young Earth hotter (darker, redder crust; wider veins and pools of molten rock); the colliding worlds and the Moon rocky and matte (bumps, craters, light and dark patches, no shine), as are the Earth's crust.
- **2026-12-09** · Prologue cell: the bilayer's heads bigger and fewer, like the owner's reference (the wall thicker, its tails longer); the speech re-fitted to its bubble.
- **2026-12-09** · Prologue, owner's third note: the cell's wall is redrawn as a clean lipid bilayer (two rows of round heads, their tails meeting in the middle; heads washed yellow, the oily middle brown, as in the owner's reference), replacing the owner's traced wall. The middle arrow is labelled "Lipid Membrane" (the RNA is inside the whole wall, not between its layers); the old bottom-left label and its arrow are gone.
- **2026-12-09** · Prologue, owner's second notes (with their reference picture of the cell): the young Earth is now a cooling crust of greys and rust cracked by glowing yellow-orange veins (the land cooler, fewer veins); the cell has three labels like the reference: "RNA" on the arrow to the curvy line, and "Membrane enclosed RNA" on a new arrow in between the wall's two layers. Correction: the arrow between the layers was right; I had moved it.
- **2026-12-09** · Prologue, owner's first notes: CRASH! yellow and further left; the colliding worlds, Earth and Moon shaded as spheres; the cell's handwriting replaced by lettered words over the picture (speech in a redrawn bubble); the "Membrane enclosed RNA" arrow now runs straight through the wall to the curvy RNA line (it had run between the two lipid layers); the light green fills the RNA's centre loop. The person in the thinking picture waits for the owner's redraw.
- **2026-12-09** · The prologue is the owner's second draft: four spreads from the owner's notebook pages (pages 1 to 8; later pages move up by 2), with the owner's drawings traced and washed, the cell finished, CRASH! in cracked-rock letters, and a thinking picture redrawn to the owner's description (open to the owner's redraw). Also fixed `tests/web/clickthrough.js` for the map's tap-to-arrive and single drawn leg (2026-12-07), which it had not caught up with. See *The prologue, the owner's second draft* in `web/OUTLINE.md`.
- **2026-12-08** · Owner: anything added to a Try window should be removable one at a time. Each kind of source now has one tag, − on one side and + on the other; the − takes away the last one the child added (the first setup's own sources stay, unless dragged out). `web/guide/setup.js`.
- **2026-12-08** · Built in the guide: every Try window's simulated Val can be set up after its first run, with the owner's choice of controls (drag, and a ring in front of Val to turn it) and only the waypoint's own kinds of source (`web/guide/setup.js`; sources now kept per window in `tray.js` / `scenes.js`). Checked in a browser on all 13 Try windows, desktop and phone width. See *The waypoint structure*, step 5, in `web/OUTLINE.md`.
- **2026-12-08** · Owner: the virtual Val should be something to experiment with, not only watch. Decided: in each Try window; after one preset run, "set it up yourself" lets the child place and turn Val, move sources, add or take them away (the wiring stays the waypoint's); virtual runs are not tallied. Mock-up for the owner, two ways of handling the pieces: `web/mockups/guide/try_sandbox.html`.
- **2026-12-07** · Guide (owner): Val's Workshop is gone from the map ("the workshop is wherever you are"); the journey is option C (Val travels the new leg, the tap drops the pin and writes the name), with Val drawn in its latest form (face, Vehicle 1, two modules); a green second ribbon always marks the map; the section arrow also skips narration chunks such as the prologue. See *The map* in `web/OUTLINE.md`.
- **2026-12-07** · The guide's map decluttered (owner): only visited places show, as a red pin and name that opens the waypoint; only the current leg of the route is drawn; the next place is the ring and "Next: waypoint n". The geography will change to fit the journey, not the waypoints to fit the map. A section arrow (⇥ "next section") skips the rest of a section already seen, such as a build. Mock-up for the owner: three ways to animate the journey, `web/mockups/guide/map_journey.html`. See *The map* in `web/OUTLINE.md`.
- **2026-12-07** · Decided (owner): a tadro, if it comes in, is later, optional or a side quest, not waypoint 1; Vehicle 1 (one wheel, one sensor, one brain) leading to two of each stays. See *A tadro at waypoint 1?*.
- **2026-12-07** · Ideas recorded, nothing built: (1) the owner's older idea of a **tadro**, the V1 module as a tadpole robot (one positional servo flapping a tail at a fixed rhythm, the stimulus setting the angle it flaps around), and how it could change waypoint 1 and the map; (2) **IMU and microphone together** to notice collisions and stalled wheels. Also restored the *Records* heading, which the previous commit dropped by mistake. See *A tadro at waypoint 1?* and *IMU and microphone together*.
- **2026-12-07** · The Mini PDM microphone (owner has the units): `MicSensor` in `shared/` and in Val_Vehicle (`MIC_PORT 'A'/'B'/'C'`; loudness below `MIC_LOWPASS_HZ`, 400 Hz to start), `examples/Ex8_Mini_PDM`, and `tools/Mic_Test` for measuring the servos' noise and trying filters and behaviours (bands, onsets, one pitch, a learned noise print per speed). Host test `vehicle_mic`. Not yet run on the robot; the quiet/loud setup pictures are provisional. See *Hearing: the Mini PDM microphone*.
- **2026-12-05** · Owner: the generic source symbol (dot and rings) stays on the cards but is gone from the habitat windows (`tray.js`, `scenes.js`), where it was distracting and drawn over the real source; the pool of light now shows where a lamp is.
- **2026-12-03** · Every Watch and Try page of waypoints 3 to 8 now has a moving window (`web/guide/scenes.js`) instead of a still drawing: the creature in its habitat, and a simulated Val for each trial. Waypoint 8's Watch and count switches between the fish and the hidden Val. Correction: the earthworm's Val is light + and damp − (it was written the wrong way round). See *Waypoints 3 to 8, basic form*.
- **2026-12-03** · In the guide: the seven new cards (Patient, Picky, Cautious, Attracted, Repulsed, Equally attracted, Persistent) replace the nine placeholders, each with a hand-drawn front and a mechanism back. Waypoint 5 is 5a the toad (Picky) and 5b the tick (Patient); waypoint 6 is 6a the ant round a rock (Attracted and Repulsed; Look inside sets Attracted beside Aggressive: the same behaviour, a different inside) and 6b the ant between two pulls (Equally attracted, two lamps); waypoint 4's Try puts the same box back in Val's way five times; waypoint 8's layers are Afraid, Repulsed, Aggressive, Explorer. Toad and tick on the map and the checklist. See *Behaviour cards beyond Braitenberg*.
- **2026-12-03** · Owner: the revised cards look good (the owner will test the mechanism drawings with others); waypoint 8 plays earlier cards as a stack, so the new schema is the only new thing there; Attracted and Repulsed come before Equally attracted (where: open). See *Behaviour cards beyond Braitenberg*.
- **2026-12-03** · Card names from the owner: Patient (tick) and Picky (toad) kept; Unimpressed is now Cautious (habituation), Torn is Equally attracted (potential field, whose base cards are Attracted and Repulsed), Hopeful is Persistent. Subsumption keeps the S, for "subsumes or suppresses", on arrows running top to bottom. Habituation shows repeated meetings with the same source. See *Behaviour cards beyond Braitenberg*.
- **2026-12-03** · Decided (owner): every behaviour card's front shows the behaviour and its back the mechanism; fronts are hand-drawn cartoons; words carry intention (Braitenberg's thesis), not necessarily emotion. Waypoint 5 (Vehicle 4) gets the tick (5b, threshold) and the toad (5a, favourite size). The sea hare stays at waypoint 4 (habituation). A first sketch of the new cards is `web/mockups/guide/behaviour_cards_v2.html`, for the owner to answer. See *Behaviour cards beyond Braitenberg*.
- **2026-12-03** · Correction: switching Val on showed nothing on the owner's device (it worked in Chromium, here and in the artifact viewer). `face.js` now runs on timers instead of animation frames, draws the first mouth shape on the press, and reads its colours when Val is switched on, with the firmware's colours as a fallback. Not confirmed on the owner's device yet.
- **2026-12-03** · Waypoints 3 to 8 in their basic form (owner: "the basic form of the waypoints out to the ethology waypoint"): 3a roundworm (two ToF, same-side −, In love), 3b hummingbird (DLights, crossed −, Explorer), 3c earthworm (light − and damp +, shorter), 4 sea hare (habituation), 5 Vehicle 4 (creature not chosen: placeholder), 6 desert ant (potential field), 7 roundworm again (memory), 8 jawless fish in the ethology variant (count acts and see the time budget, then guess a hidden Val's layers). Each has a badge, a Field Entry and a place on the map; the checklist's rungs now name waypoints 3, 4, 6, 7, 8. Placeholders: still drawings in the watch windows, a build page per part, the story, place names, waypoint 5's creature, card names and their drawn (not simulated) paths. See *Waypoints 3 to 8, basic form*.
- **2026-12-03** · Meet Val introduces the Atom (owner: "Atom" was new when the Waypoint 2 setup said "once on each Atom"): Val's brain is a small square computer called an Atom, its top is the face and the button, and it sits on the Motion, which holds the battery and turns the wheels. To fit, the prediction moved to the right-hand page, just above the switch.
- **2026-12-03** · Waypoint 2's setup shown once, marked "do this twice, once on each Atom" (owner), with one line for the right module's servo side. Waypoint 2's build is now two spreads. **Dropped:** the second set of setup cards and the stand-in right-servo photo (`setup/v2/02_mount_servo_right_standin.webp`, no longer used).
- **2026-12-03** · The sea turtle hatchling developed (owner: "mostly the drawing, but a little bit of everything"). Redrawn in `make_art.py` (long front flippers, one reaching and one swept back; a shell with its scutes; eyes on the sides of the head), with a new sketch of it crawling from its nest with broken shells and flipper tracks (`creatures/turtle-hatchling-nest.svg`) and a matching sticker. More facts (the mother leaves, two months, fits in a hand, nobody shows them the way). The beach window shows the hatchling before Play, sand grain, shells in the nest and the moon's path on the water. **Correction:** hatchlings used to emerge facing any way, and 4 in 10 first crawled into the dunes, which read as lost; now they come out facing roughly down the beach (±75°) and all 40 simulated reach the sea in 4–8 s. A third 2b trial, *lamp behind Val* (like a street light behind the dunes), and a line in Look inside on why turtle beaches are kept dark.
- **2026-12-03** · A badge for each main creature (owner: only a flatworm badge felt cheap). Waypoint 2's Field Entry gives the flatworm's and the sea turtle hatchling's badges side by side; the checklist's rung *turns toward or away* shows both. Waypoint 1 keeps the jelly's. Field Entries now list `badges` (one per creature) instead of one `badge`.
- **2026-12-02** · Owner's choice on the Waypoint 0 mock-up: no build at waypoint 0. Meet Val and Wake Val up are one spread where Val's face says hello on the page (`web/guide/face.js`, the firmware's `sayHello()` shapes and timing, words in a bubble). Vehicle 1's build now builds the whole module, body first (six spreads), ending "Switch Val on. Does it say hello?". Waypoint 2's right side is "a second Vehicle 1, servo on the right": only that step drawn (three spreads, was five); its links to other builds are gone. **Dropped:** waypoint 0's build (`v0`) and the right side's redrawn steps r6–r9 (still rendered by `render_build_v2.sh`, no longer used). See *Waypoint 0 has no build* in `web/OUTLINE.md`.
- **2026-12-02** · Mock-up `web/mockups/guide/waypoint0_hello.html`: Waypoint 0 without a build (owner: the builds repeat each other, and Waypoint 0's build stalls the opening). Val says "Hello, my name is, Val" on the page with the firmware's own mouth shapes; Meet Val and Wake Val up become one spread; Vehicle 1's build would take in the body steps. Waiting for the owner's choice; the guide is unchanged.
- **2026-12-02** · Waypoint 2's build drawn (owner's outline): the left side by reference to waypoint 1, the right side as Vehicle 1 mirrored underneath (new `cad/render/render_build_v2.sh`; `val_v1_build.scad` gained `side`, `pair`, `crossed`), the two side by side (the join is still a placeholder), setup ×2. The right module's servo-side photo is a **stand-in** (the left photo flipped). 2b: the DLights stay in Port B (owner), so 2b swaps the two DLight cables across, then sets both up again. Correction: swapping the Atoms would not cross anything with the DLights in Port B (a sensor there stays with its Motion's wheel). The two-wheeled Val in the windows is now drawn from the CAD.
- **2026-12-02** · Owner: page 58's "go and watch" (2b) did nothing when tapped. Not reproduced here (Chromium at phone, tablet and desktop sizes; the published files match). A page that fails to draw now shows the error on the page instead of doing nothing, so it can be reported. **Open:** which device and browser.
- **2026-12-02** · `web/guide/`: waypoint 2 built: 2a the flatworm (same-side wires), then 2b the hatchling (crossed wires), each through the full loop, then one Field Entry; simulated habitats (a stream bed, the beach at night) and a two-wheeled Val with a lamp; the build is placeholder pages. The map opens waypoint 2 after waypoint 1's Field Entry; the checklist counts it. The shared pages moved into `waypoint.js` (waypoint 1 unchanged; its saved answers keep their names). See *Waypoint 2 in the guide* in `web/OUTLINE.md`.
- **2026-12-02** · `web/guide/` waypoint 1, the question (page 14): it no longer gives the answer ("spends its days in the dim water... how does it end up in the deep?"). Now, owner's framing: what the jelly can feel and do (its nerve net feels the light; it pulses its bell), then "How does the jelly respond to different levels of light?" Watching answers it. See *The question gives the factors, not the answer* in `web/OUTLINE.md`.
- **2026-12-02** · `web/guide/`: waypoint 1 rebuilt to the waypoint structure (one jelly in its sea; rank the cards; What if? with the − wire; flip the cards; Field Entry with the woodlouse footnote; the badge opens a checklist spread). New: `cards.js`, `checklist.js`, `content/cards.js`, `content/checklist.js`.
- **2026-12-02** · Correction: a page that redrew itself after a click (ticking an answer) lost its page body, so long content ran under the corner links (seen on phones). Redraws now go through `GuideKit.redraw`, which wraps the page again.
- **2026-12-02** · Owner's answers: the report is the **Field Entry** (renamed in the guide); always "scientists who study [x]"; one target creature and behaviour first, alternates only after the main experiment ("What if we ...?"). `waypoint1_flow.html` now shows one jelly, then a What if? spread.
- **2026-12-02** · `web/OUTLINE.md`, *The waypoint structure*: the owner's eight steps (one target behaviour; rank the cards in three rows; predict, build, run, then the alternate; Look inside; the report, to rename). Mock-up `waypoint1_flow.html` (habitats, ranking). Cards: a *Lazy* (− Vehicle 1) card; excitatory / inhibitory, ipsilateral / contralateral on the backs.
- **2026-12-02** · `web/OUTLINE.md`: cards in the loop decided (Describe = choose a front, Look inside = flip); proposed: the badge opens the updated checklist, and a fixed gold bookmark jumps to the checklist from anywhere.
- **2026-12-02** · vehicle cards revised (owner): no waypoint marks or kind colours (they gave predictions away; a pencilled *found at* on the back instead); *source*, not light, with a generic source symbol and key. See `web/OUTLINE.md`, *The cards' look*.
- **2026-12-02** · `web/mockups/guide/vehicle_cards.html`: the cards' paths are now simulated from each wiring (Braitenberg's rules, in `make_vehicle_cards.py`), with a dot every equal tick of time (spacing = speed); an arrow if it keeps going, a dot if it stops. Print sheet added (`vehicle_cards_print.html`).
- **2026-12-02** · `web/mockups/guide/vehicle_cards.html`: the vehicle cards mocked up: landscape 5:3 flash cards, three to a page; front the word and its path, back what it does and the wiring. Size, front drawing, corner mark and dealing still to decide.
- **2026-12-02** · `web/OUTLINE.md`: two-sided behaviour cards everywhere (front: the word it
  looks like, *aggressive*; back: the mundane description); flipping is "Look inside". Proposal.
- **2026-12-02** · `web/OUTLINE.md`, *Proposal: an ethology variant of the loop*: the hierarchy
  waypoint as a field study (ethogram, time budget, a Val with hidden wiring to infer); twelve
  behaviour cards (light, 3 colours and objects in approach/avoid pairs, escape front, cruise);
  Val playing charades with a hint ladder; firmware needs (hidden presets, hints, face symbols).
- **2026-12-02** · Mock-up of Val's agent checklist (`web/mockups/guide/checklist.html`): strands
  and rungs (tentative), a creature's badge and Val's pencilled tick per rung, the uncharted last
  line. To decide: where it sits, whether creatures earn badges, whether the Creature Report shows
  the same rows. The guide's map now carries the route on toward waypoint 2 with a teaser ("coming
  soon") once waypoint 1's Creature Report is done. Waypoint 2 waits for the structure to settle
  (owner).
- **2026-12-02** · The guide follows *The story*: Meet Val is short (build Val's body, the base
  module; wake Val up; "Will Val become an agent?"), the button tour is gone (the setup cards
  carry the presses); waypoint 1 is the shared loop: arrive and the mystery, Watch (two jellies,
  + and −, and the woodlouse), What are they doing?, Can Val do that? (predict), build and set
  up, Try it (trials on the real Val, a simulated Val beside), Look inside, Creature Report
  (is it an agent? can Val do that? is Val an agent?) with the Jelly Shallows sticker.
- **2026-12-02** · `web/OUTLINE.md`, *The story: your expedition, Val your companion*: the
  owner's flow, Val as companion (not guide), one notebook (the Handbook dropped), the agent
  checklist with badges (rungs tentative), the Catch Unit for "grabs and carries", and the
  ending in the owner's words, with Val's namesakes disagreeing (Braitenberg / Brooks).
- **2026-12-02** · Correction: the woodlouse vanished from waypoint 1's windows (my edit of
  2026-12-01 put a comment before the `else` that drew it, in `web/guide/tray.js`); fixed, with a
  pale glow so dark creatures show on the dim floor. Every picture of Val in the guide is now the
  Vehicle 1 build in ink and wash (from above on the map, Meet Val, the cover lists; the
  three-quarter view in the prologue).
- **2026-12-01** · Waypoint 1's observation windows draw Val as the Vehicle 1 build from above
  (`web/guide/art/notebook/build/v1/top.webp`, from the build's CAD); elsewhere Val is unchanged.
- **2026-12-01** · Vehicle 1's build is in the guide (waypoint 1, between its opening and
  Watch), made of reusable modules (`web/guide/content/builds.js`: base, drive-left,
  counterweight, front-dlight-caster, cable-port-b, setup-vehicle). Page numbers now follow
  reading order. Next builds (two-module Val) reuse the modules with their own drawings.
- **2026-12-01** · Vehicle 1's build mock-up as LEGO-style instructions (owner): numbered steps,
  parts callouts at one scale, the M12 holder, front (cross block + DLight) and caster as
  sub-assemblies, a turn-over mark, almost no words; setup cards with press symbols. The grey
  1x3 is flush with the M12 shell (owner).
  The caster as built (owner, 2026-12-01), top to bottom: a 42003 (axle and pin connector
  perpendicular 3L, 2 pin holes) clicked onto the two long pins; a tan capped axle down
  through its cross hole, clamped by a tan axle connector; a 32013 (angled #1) on the axle's
  bottom; a short capped axle across through the 32013, free to spin; a light grey axle
  connector; the wheel. (No black 1x3: that was a misreading.)
  Further (owner, 2026-12-01): the 42003's axle hole is at its end, its two pin holes side by
  side; the 32013's axle and pin holes are in line, at 90 degrees; the upright axle goes into
  the 32013 but not through it; the short axle goes all the way through its pin hole, putting
  the wheel right under the middle of the DLight. The two black pins through the cross block
  are 3L: one length into the frame, one sticking out the front for the caster. The DLight is
  drawn with rounded corners, its sensor slit and its two pin holes on the block's pins.
- **2026-12-01** · Correction, Vehicle 1's build drawings (owner): the frame is used upside down
  from the CAD; the servo lies flat on the 1x5 at the back left, pointing in, its wheel over
  the middle near the back (the tyres' gap on the middle line); the M12 at the front, tabs
  left and right, nut down, behind the caster; the front is a LEGO cross block (48989) on two
  black 1x2 pins, the DLight on its top pins, the caster on its left bottom pin and a black
  1x3; the Matrix plugs onto the Motion (it had been drawn as a tall block beside it).
  The Motion fills the frame from end beam to end beam, no gap (owner, 2026-12-01).
  The M12 module (owner, 2026-12-01): the nut flush with its shell, facing down; its 1x3
  tabs turned 90 degrees (holes up and down); 2x1 pegs go through a grey 1x3, then the
  module's left tab, then into the frame's inside row of upward holes, starting 2 holes in
  front of the servo. (`vehicles_v31.scad`'s m12_mount still has the upright tabs.)
- **2026-12-01** · Vehicle 1's build mock-up reworked from the owner's photos and timelapse:
  eight steps in the owner's order, the drawings redone from a corrected CAD scene, the
  setup cards are stills of Val's real screens. Port B and S1 confirmed. Open: static, −/×,
  no sensor.
- **2026-12-01** · Val_Vehicle: the mount screen's dot now shows the servo's side
  (`SERVO_FACES_INWARD`, on for the v31 frame); untested on the robot. Setup-screen stills in
  `web/reference/setup_v1/`.
- **2026-12-01** · Vehicle 1's setup screens identified from photos; with the servo on the
  left, the mount screen's LEFT dot drives the wheel backwards (open question).
- **2026-12-01** · `web/OUTLINE.md`, *Alternate (not decided): the prologue and the expedition's
  thread as gates*: what / how / why, "(dis)allow" as a gate from the first cell to
  subsumption, Val introduced after agency. Kept beside the existing prologue; neither decided.
- **2026-12-01** · The arrow keys turn the page in the guide and the notebook mock-ups: → and ←
  do what the corner links do, only when the link is there; ignored while typing.
- **2026-12-01** · The guide's ribbon bookmark works: bulkier, red silk; it starts at the inside
  cover; tap the ribbon at the top of a page to move it there (as in Kindle), again to take it
  out; the ribbon on the closed notebook opens it there. `web/OUTLINE.md`, *Visual consistency*.
- **2026-11-30** · Mock-up of Vehicle 1's build (`web/mockups/guide/v1_build.html`), drawn
  from the CAD and sketched over (`cad/render/render_build_v1.sh`). The M12 nut goes
  underneath (owner); the v31 CAD still pegs it on the side. Open: where underneath, the
  DLight's port, the battery's direction, the caster's place. The modular firmware (steps
  1-6) was done by the scheduled session but not pushed (the push was refused, 403); its
  commits are in the bundle sent to the owner.
- **2026-11-30** · The guide's order: prologue → Meet Val → Val's button → the map (Meet Val
  had come after the map, which was jarring after the prologue ends on Val).
- **2026-11-30** · The guide and the waypoint mock-ups: one spread size, only corner links
  (no orange buttons, no links above the notebook), no tabs (a running head), the map shows
  where to go next, "stop" is "waypoint". `web/OUTLINE.md`, *Visual consistency*. Open: the
  round observation windows.
- **2026-11-29** · *The web guide:* a shot list for step-by-step photos of building and
  setting up Val; the Build and Setup spreads are to be rewritten from them.
- **2026-11-29** · Mock-up of waypoint 3 in full (`web/mockups/guide/waypoint3.html`): the
  roundworm (3a, two ToF), the hummingbird (3b, two DLights), the earthworm (3c); − wires.
- **2026-11-29** · The guide's desk (the browser background) is now stained hardwood with a
  subtle vertical grain (`art/notebook/desk-grain.svg`), replacing the plain planks.
- **2026-11-29** · The guide's journal cover now uses the ribbon-scroll label
  (`art/notebook/cover-label.svg`, lettering as outlines), the explorer's name and start
  date on a slip below; the printed label returns if `cover.label.scroll` is removed.
  No strap on the journal cover; the label, slip and Ci are centred on the face.
- **2026-11-29** · `web/OUTLINE.md`, *Waypoints:* waypoint 3 decided: roundworm (3a, two ToF),
  hummingbird (3b, two DLights), earthworm (3c, DLight + Color Unit down).
- **2026-11-29** · Done: the cover label's chain forks (no backbone / backbone); the map has
  waypoints 2 and 3; `web/OUTLINE.md`, *Waypoints 0 to 3c settled*, with what is left
  (the sensor setups, on the robot).
- **2026-11-29** · Pending: the evolution chain on the cover and map, once waypoints 0-3
  are settled (3a and 3c still to confirm).
- **2026-11-29** · Mock-up of waypoint 2 in full (`web/mockups/guide/waypoint2.html`): the
  flatworm and the sea turtle hatchling, the two-module Val, taxis.
- **2026-11-29** · `web/OUTLINE.md`, *Waypoints:* sensors for waypoints 2 and 3: two DLights
  (a matched pair); 3c the earthworm with DLight + Color Unit down; ants as a side trail.
- **2026-11-29** · `web/OUTLINE.md`, *Waypoints:* creatures decided: flatworm (2a) and sea
  turtle hatchling (2b), hummingbird (3b), bee (Vehicle 7); uncrossed with invertebrates,
  crossed with vertebrates; the flower visitor approximated twice.
- **2026-11-29** · *Firmware:* the modular merge plan (core, schemas, logic-free builds;
  `docs/code-survey.md`), and firmware upload and configuration routes, as steps.
- **2026-11-28** · Mock-up of waypoint 1 in full (`web/mockups/guide/waypoint1.html`): eleven
  spreads from arrival to the Creature Report, with placeholders; field trials done on the
  real Val and recorded on screen.
- **2026-11-28** · `web/OUTLINE.md`, *Depth at each waypoint:* the principle (depth from
  investigating, not explaining), and a Creature Report ending each waypoint, with "Is
  Val an agent?" asked of Val and of the creatures it imitates.
- **2026-11-28** · *Floor colour as taste and smell:* coloured tape as the first
  approximation of scent trails, ways to give it strength, the LED floor, and Val laying
  its own trails (more powerful with several robots).
- **2026-11-27** · `web/OUTLINE.md`, *Waypoints:* the eleven waypoints with robots and
  creatures paired; "waypoint" is now the guide's word for a stop.
- **2026-11-27** · Cover label (`web/mockups/guide/cover_label_draft.html`): a ribbon scroll
  after the owner's sketch. Draft 4 (more flourish: waving edges, curled folds, long tails)
  was tried and dropped; back to draft 3 (plain folded, notched tails).
- **2026-11-27** · The guide's opening rebuilt (`web/OUTLINE.md`, *The opening*): a
  field-journal cover, the prologue between the inside cover and the map, the map as the
  owner's own drawing, Val drawn in ink from above. Waiting on: the assembly CAD for Val.
- **2026-11-27** · *The prologue:* the owner's redrawn sketches in draft 3: the collision
  composed from the owner's Earth and plain world (Earth turned so its scar faces the
  impact); Earth after the crash grey with molten orange craters and the starburst;
  the cell with more of the owner's strands copied in. Val waits for the CAD (its
  wheel is now under the body); the cell's pinch and dimples are left to the owner.
- **2026-11-27** · `web/OUTLINE.md`, *Visual consistency:* drawing conventions for the
  owner's art (one pen, one stroke per edge, closed shapes, shading left to the
  style); the owner is redrawing the prologue sketches.
- **2026-11-26** · `web/OUTLINE.md`, *Visual consistency:* an audit (eight visual
  languages); decided: earned colour, controls as notebook objects; open: ink + wash or
  pencil for all drawings (Val drawn both ways).
- **2026-11-26** · `web/OUTLINE.md`, *Design principles from The Hero's Journal:* six
  agreed principles (one metaphor, progress as a place, the same shape each stop,
  free space, a story that unfolds, mechanics not just mood). Photos of the owner's
  copy to come; customisation is the owner's own.
- **2026-11-26** · *The prologue:* a proposed third draft with the owner's sketches
  (`web/mockups/guide/prologue_draft3.html`): the cell's "Hi!" as the bridge to Val, and
  an agent checklist as the quest.
- **2026-11-26** · Correction, *The prologue:* what Di Paolo's note says about life and
  agency (self-maintenance, then adaptive regulation); "alive, but not agentic" fits.
- **2026-11-25** · *The prologue:* notes on the owner's first draft (interest, reading
  level, accuracy), accepted; the owner is rewriting it as a notebook adventure.
- **2026-11-25** · Ideas: NFC cards to change Val's settings (*Firmware*); stop 1's
  pairing, jellies with the pulse drive and the woodlouse with the smooth drive, and
  the open question of how the screen and the real Val share the work.
- **2026-11-25** · The guide's stop 1 (Vehicle 1) is built in `web/guide/`: the jellies,
  then Watch, What are they doing?, Look inside, Try it (see `web/OUTLINE.md`). Val is
  simulated with the pulse drive until real runs are filmed.
- **2026-11-24** · *Vehicle 1 pulse drive:* **accepted** for Vehicle 1 (push and glide).
  Next: stop 1's notebook page.
- **2026-11-24** · `cad/vehicles_v31.scad`: the M12 counterweight as a separate,
  movable part (the modular counterweight), under *Vehicle 1 pulse drive*.
- **2026-11-24** · *Vehicle 1 pulse drive:* the earlier counterweight curves less;
  idea of a modular counterweight to trim the balance.
- **2026-11-24** · *Vehicle 1 pulse drive:* first run on Val. Works as designed; owner
  likes push and glide; Val curves with every drive, regular included (likely the
  shifted counterweight), so not the pulse's doing. Accept or reject: pending.
- **2026-11-24** · *Working order:* the owner's next five steps, starting with testing
  the pulse drive; a test plan for it, filmed so the runs can be traced.
- **2026-11-23** · *Vehicle 1 pulse drive:* trial firmware (`PulseDrive`, `PULSE_DRIVE`,
  off by default) in all three robot sketches; the mock-up's jelly shows + and −
  with their contexts. Correction: *Cassiopea* fits the − wire, not +.
- **2026-11-23** · Second correction, *Vehicle 1 pulse drive:* the jelly now gathers
  where the same rule puts it (dark with +); Val counted by where each run stops.
- **2026-11-23** · Correction, *Vehicle 1 pulse drive:* the mock-up's Vals no longer
  turn (Vehicle 1 can't steer); a hand sets them down again.
- **2026-11-23** · *Vehicle 1 pulse drive (mock-up):* jellies as the imperfect ancient
  version; a pulse drive beside the smooth one, the switch between them not set.
- **2026-11-23** · `web/OUTLINE.md`, *Creatures: where the decisions stand:* every
  creature mentioned for each stop, with how firm it is.
- **2026-11-22** · Fix: the guide's inside cover had no visible way on (its "turn the
  page" link sat under the maker's band); now a button. `tests/web/clickthrough.js`
  clicks through the guide as a reader would, to catch this kind of fault.
- **2026-11-22** · The guide is started in `web/guide/` (cover, inside cover, map,
  Meet Val, Val's button), built to the design principle. Decided: cover a mix
  leaning on the stickers (both pure options kept); map from the owner's river
  sketch until the redraw; the button taught on its own spread; Meet Val leads back
  to the map. See `web/OUTLINE.md`, *The opening*.
- **2026-11-22** · `web/OUTLINE.md`, *Design principle:* style kept apart from
  content and art (one shared stylesheet, content as data, art as files).
- **2026-11-22** · *The opening sequence:* rethought as a game (cover promises a
  game, the inside cover expands it, the map is the first spread with no path); the
  options and six open decisions recorded. Mock-up `web/mockups/guide/opening_game.html`.
  `web/OUTLINE.md` brought up to the eleven-stop path, with the opening and the
  map (the owner's river sketch and notes on it as a path). Dates now in full.
- **2026-11-22** · *The test platform:* Val Brooks to come in the notebook's colours.
- **2026-11-21** · *The Ci icon and wordmark:* chosen (version B), with a bold form
  embossed on the front and back covers.
- **2026-11-21** · *The cover study*, *A physical notebook as the reference*: the
  owner's notebook photos saved; the opening restyled after them; child
  customisation kept open.
- **2026-11-21** · *Stickers, collected like passport stamps:* the idea.
- **2026-11-19** · *Ideas for play* (a challenge and open-ended play per stop);
  *The opening sequence* (first draft); *Setup cards per stop*.
- **2026-11-19** · *The 5x5 matrix is near its limit*; *Memory's off switch*.
- **2026-11-19** · *Setting up a wire's nerve cell on Val:* built behind
  `NEURONS_IN_SETUP`. Firmware grouped into robots, `examples/` and `tools/`. DLight
  Unit in Val_Vehicle and Val_Field.
- **2026-11-18** · *The Color Unit as light or colour* (Vehicle and Field); *Floor
  colour as taste and smell*.
- **2026-11-17** · *A safety reflex from the IMU:* the second run (Val climbs; bumps
  register at top speed).
- **2026-11-12** · *Tentative path: eleven robots*; *Creatures*; *Vehicles 4 and 5:
  one nerve cell on the wire*.

## The web guide (`web/`)

- **Vehicle 1's build, from the owner's photos and answers (2026-12-01):** the frame's
  smooth side is up; its central indent is where the drive wheel sits. Front: with the
  frame's top in view and the two beam ends sticking out to the right, the top is the
  front; the Matrix is at the back. The Motion is held by two pins in the middle of the
  frame (its only mounting, enough so far). Battery + away from the Matrix. The power
  switch is at the back end of the Motion, under the Atom, easy to reach. The servo
  (on the left) pegs to pins on the underside (where the cavity is). Drive wheel: the
  grey pulley with an orange O-ring and a printed black tire side by side; both touch
  the floor. With the servo on the left, the wheel first turns in reverse when its dot
  is on the left (a note for the setup and the guide). The M12 is as far forward as the
  downward-facing peg holes allow, nowhere near the switch. The two long pins and the
  1x3 with pins out each side hold the sensor (DLight) and start the caster mount; the
  caster is a Lego wheel at the front. The DLight's cable goes to Port B and the servo's
  to S1 (owner, 2026-12-01).
- **Vehicle 1's setup screens, from the owner's photos (2026-12-01):** matched against
  `SetupMode::draw()`: the mount screen (blue "forward" arrow, amber corner dot for the
  side: bottom-left = LEFT, bottom-right = RIGHT; the wheel turns slowly "forward" while
  it shows); the wire's sign (green + / red −); the dark point (the moon, with the meter
  in column 4). Not yet photographed: the static on entering, "no sensor", the bright
  point (sun), the check, the greeting. **Finding:** with the servo on Val's left and the
  dot at LEFT, the wheel turns backwards (owner). `MotionServo` assumes a left wheel turns
  forward toward 180; on this build it is the other way round, so either that
  assumption is wrong for the M5Stack 360° servo as mounted, or the dot means "which way
  works" rather than "which side". Undecided (owner); until then the guide should say
  "press until the wheel rolls forward", not "point the dot at the wheel's side".
  **Fixed (owner, 2026-12-01):** the dot now shows the side the servo is on. Cause:
  on the v31 frame the servo hangs on one side with its wheel in the middle of the
  frame, so it faces inward, and a servo on the left turns like a right-hand wheel.
  `Val_Vehicle`'s new setting `SERVO_FACES_INWARD` (1 by default, for the v31 frame; 0
  for a wheel outside the frame, as on vechicles_v2) flips which way "forward" turns for
  the side the dot shows; Serial's "Mount:" line prints the servo's side. Shared
  `MotionServo` is unchanged (Val_Field and Val_Brooks were tested on the robot with it).
  Host tests: every Val_Vehicle servo angle is mirrored round 90 and nothing else changed
  (LED frames identical); `vehicle_pulse` measures with `SERVO_FACES_INWARD 0`. Not yet
  run on the robot. Stills of the setup screens: `web/reference/setup_v1/`.
- **Photos for Build and Setup (owner, 2026-11-29): step-by-step pictures of assembling
  and setting up Val, a notebook in the shots for scale and style.** The Build and Setup
  spreads in the waypoint mock-ups were written from the docs, not from Val; they are
  rewritten from these photos. Photos of the LED face go into the guide as photos
  (taped in like field-journal snapshots); assembly steps may be traced into the ink
  style (as the map was) so they read clearly. The guide can mix both.
  - **One module (Vehicle 1):**
    1. All the parts laid out, the notebook beside them: Atom Matrix, Atom Motion,
       servo, wheel, sensor, cable, battery.
    2. The Atom Matrix seated on the Motion.
    3. The servo plugged into S1, the plug's direction visible.
    4. The wheel on the servo.
    5. The sensor's cable in its port, close enough to read the port's label.
    6. Val switched on, the face showing.
    7. Each setup screen in turn, a finger on the button (short press, long press,
       hold 2 s to start setup).
  - **Two modules (waypoints 2 and 3):** the two modules joined; a DLight at each front
    corner; the cables uncrossed, then crossed, from the same angle so the swap is the
    only difference; the ToF pair (3a); the DLight and the downward Color Unit on one
    module (3c), showing which two ports are used.
  - **How:** the phone fixed overhead (a stand, or propped on books) so every shot has the
    same angle and scale; the same plain mat; daylight; one change per photo. For the LED
    face, lower the exposure (tap the screen, drag the sun down) or the LEDs blow out to
    white. A second, low side shot of each step shows the cables.
  - **What the photos settle:** which port each sensor really uses, S1 for the servo,
    wire orientation, how the modules join. From the docs: only Port A gives a level
    for analog units, and Port B is wired the other way round; the DLight, ToF and Color
    Unit are found in any port (to confirm on Val).
- **Done 2026-11-29 (owner confirmed): the evolution chain on the cover label and on
  the map.** The label's bottom path now forks after the jellies: no backbone below
  (flatworm, roundworm, earthworm), backbone above (sea turtle hatchling, hummingbird),
  both dotted on to "?". The map gained [Hatchling Beach] (waypoint 2) and [The Lake
  Meadow] (waypoint 3), placeholder names, shown as not yet reached. *Dropped:* the ant
  and the jawless fish as the label's next two (they return on their branches when their
  waypoints are decided). Reasons in `web/OUTLINE.md`, *Waypoints 0 to 3c settled*.
  The original entry:
  update the evolution chain on the cover label and on
  the map (the stand-in) once the first four waypoints (0 to 3) are settled; check with
  the owner first that the condition is met.** Status 2026-11-29: 0 (none, the
  prologue's cell), 1 (jellies, woodlouse), 2 (flatworm, sea turtle hatchling) and 3b
  (hummingbird) decided; 3a (settling larvae) and 3c (earthworm) still proposals.
  Update 2026-11-29: 3a (roundworm, Val on two ToF) and 3c (earthworm) decided, so the
  condition looks met; awaiting the owner's confirmation before the update.
  Today the label's chain is cell, jelly, flatworm, ant, jawless fish, ?; the map has
  only the Jelly Shallows and Val's Workshop.
- **Working order (owner, 2026-11-24):**
  1. Test the pulse drive on Val.
  2. Accept or reject it.
  3. Use the recorded behaviour to refine the Val / jellies stop (Vehicle 1).
  4. Flesh out that stop's notebook page.
  5. Then either decide the approach for stop 2, or flesh out Val's setup leading
     into stop 1.

  **Test plan for step 1** (filmed as in *Filming V1 for the tracked cartoon*:
  overhead phone, plain light floor, the light fixed above, exposure locked, whole
  run in frame, so `tools/video/track_clip.py` can trace each run):
  - The same start (a mark on the floor, Val facing the other half) for every take.
  - Takes, + wire and − wire each: the regular drive (`PULSE_DRIVE 0`); pulse
    `ON_OFF` at 1.6 beats a second; and, if it looks promising, one slower and one
    faster rate (about 1 and 2.5) and `PUSH_GLIDE`.
  - Two or three takes of each, to see the spread.
  - Note for each: where Val stopped; whether it reads as alive or as stuttering;
    anything odd (a beat too weak to start the wheel at low light, wobble or slip at
    each push, the noise).
  - Accept if it reads as alive and ends where the regular drive ends; reject if it
    looks like a fault or changes where Val ends up. Either way the clips feed step 3.
- **The prologue (owner drafting, 2026-11-25):** a first draft (Earth's crash and the
  Moon, the soupy oceans, copying molecules and mutations, the first cells; "alive, but
  not agentic"; agents can communicate, navigate or manipulate) was reviewed and the
  notes accepted; the owner is rewriting it as a notebook adventure. Notes to keep:
  - Interest: hook with the crash; give a character and a question early; make the
    agent definition the quest ("Is Val an agent? Not yet."), with communicate /
    navigate / manipulate as a checklist the stops can tick off (perhaps stickers).
  - Understanding: shorter sentences, one idea per paragraph with a sketch; teach 4
    or 5 words up front (cell, molecule, mutation, alive, agent), the rest later or in
    the Handbook; define "agentic" in plain words where it appears; drop "we posit".
  - Accuracy: the impact made the Moon, not the core or the oceans; RNA and DNA are
    built from nucleotides, not amino acids (amino acids build proteins); RNA likely
    came first; most mutations change nothing; even the simplest cells sense
    chemicals and bacteria "run and tumble" to navigate, so "alive but not agentic"
    fits the very first cells as the notebook's starting line, not settled fact
    (Di Paolo, in the owner's sources, ties agency to life itself).
  *Correction (2026-11-26):* that last point overstated Di Paolo. The owner's note
  (`notes/19`, from a digital copy, pp. 71-93, not yet confirmed to match the owner's
  scan, pp. 41-75) separates mere self-maintenance from adaptive regulation, which it
  calls proto-agency: an organism regulating which flows from its world it is open
  or closed to, by its own needs (p. 87; bacterial chemotaxis as the example). So
  "alive, but not agentic" fits a first cell that only kept itself going; agency
  begins with that regulation. Whether any real early cell lacked it is open. His
  agent is broader than the draft's (communicate, navigate, manipulate); "navigate"
  overlaps. A Wonder for the guide: Val acts, but has no needs of its own; does the
  light matter *to Val*? Only the first part of note 19 was read (its key claims and
  evidence sections were not).
- **Stop 1's creatures and drives (owner, 2026-11-25):** the jellies pulse (pulse
  drive) and the woodlouse shows the smooth drive, each demonstrated with + and −.
  (The guide's stop 1 as built pairs a pulsing Val with the woodlouse: to change.)
  Open question (owner): the workflow that makes non-redundant use of the physical
  robot. Stepping through the investigation on screen and only at some point using
  the real Val is awkward; a physical notebook can't animate, and not everyone wants
  one; the guide has two specimen windows (Val recorded, the creature simulated).
- **Ideas for play (owner, 2026-11):** each stop could end in a **challenge** to do
  with that stop's robot (a fun goal, not just an experiment), and/or **open-ended
  play**: Val exploring a home-made version of where that stop's creatures live,
  with stand-in stimulus sources (a lamp for the sun, coloured patches on the floor
  for food or scent, ...). Not designed yet.
- **Vehicle 1 pulse drive (2026-11-23, mock-up `web/mockups/v1-lesson/pulse_drive.html`;
  not built).** The jellies stand at Vehicle 1 as the imperfect ancient version, and
  Vehicle 1 is the jelly principle with steering taken out. Val would have two drives:
  the regular smooth one, and a pulse drive in which the felt strength sets the beat
  rate and each beat is the same push (push and glide, or on and off), so the average
  speed and the lesson's results match. Owner: keep both; **don't set the switch
  fully yet.** To find out on the robot: whether pulsing reads as alive or as
  stuttering; push and glide peaks at about 2.5 times the average, so it needs the
  smooth top speed well under the servo's top speed. A wheel stops when the servo
  eases off; there is no coasting.
  *Correction (2026-11-23, owner caught it):* the first version gave both Vals a
  random wobble and turned them away from walls. Vehicle 1 can't steer (one wheel,
  fixed feet): it goes straight with only a slight drift, stops in the dark (+ wire)
  or pushes at a wall, and only a hand sets a new heading. The mock-up now does that;
  only the jelly turns, which is where it is more than Vehicle 1.
  *Second correction (2026-11-23, owner caught it):* the jelly seemed to stay in the
  light while Val left it, the opposite of the same rule. My simulation caused it:
  the jelly restarted in the light every few seconds, was aimed back at the tray's
  middle (the light's edge) at every wall, and a current pushed it across the edge.
  Now it swims on from anywhere, bounces off walls, drifts along the edge, and
  gathers where the rule says (+ wire: dark, about 10% of its time in the light; −:
  light). Val is counted by where each run stops (dark, light, or stuck at a wall),
  and is set down facing the other half as in the lesson ("any way" shows that a
  Vehicle 1 set down at random mostly ends pushing a wall).
  **Trial firmware (built 2026-11-23, not yet run on the robot):**
  `firmware/shared/PulseDrive` sits between the wiring and `MotionServo.drive()`, in
  Val_Vehicle, Val_Field and Val_Brooks, behind `PULSE_DRIVE` (0, off: the regular
  drive) with `PULSE_BEATS_AT_FULL` (1.6) and `PULSE_SHAPE` (`ON_OFF`, or
  `PUSH_GLIDE`). The strongest wheel's amount sets the beat rate; during a beat every
  wheel gets its own amount scaled so the strongest pushes at full, so a two-wheel
  robot keeps its heading. `ON_OFF` matches the regular average (host test
  `vehicle_pulse`: 1.00, 0.51, 0.26 against 1.00, 0.50, 0.25); `PUSH_GLIDE` is about
  0.4 of it, since a beat can't push past full. MotionServo's easing softens each beat
  into a short push and glide. Faces and the end of a run follow what the wiring asks,
  not the beats. Field and Brooks: compiled and their tests unchanged, but the
  pulsing itself is tested only on Vehicle; in Brooks, short timed moves can fall
  between slow beats.
  The jelly in the mock-up now shows both wires with their contexts: + gathers in the
  shade (jellies leaving bright surface water by day: medium confidence); − gathers
  in the light (*Cassiopea* resting in sunny shallows; the shadow reflex).
  *Correction (2026-11-23):* earlier in conversation *Cassiopea* was given as a +
  wire example. Lingering in the light is slowing in the light, a − wire.
  **First run on Val (owner, 2026-11-24; clips IMG_2187 + wire, IMG_2188 − wire,
  pulse; IMG_2195, IMG_2196 regular drive; handheld camera and lamp, so judged by eye
  and by the servo's sound):**
  - The pulse drive works as designed: the beat rate follows the light in the right
    direction for each wire; with − and the lamp close, Val is nearly silent; as the
    lamp is drawn away, pushes about every 1.25 s, then about every 0.6 s, running
    together, at full strength.
  - The owner likes `PUSH_GLIDE` (a quick rise, about half a second of push, then a
    fade). It averages about 0.4 of the regular speed.
  - Val curves clockwise with `ON_OFF`, `PUSH_GLIDE` **and the regular drive**, so
    the curve is not caused by the pulse. Owner's diagnosis: the counterweight was
    shifted back to give a new peg arrangement, unbalancing Val (fits the clips; not
    yet confirmed by a run with it re-centred). In the − run the curve carried Val
    out of the beam into darker floor, where it speeds up, so it ran off instead of
    settling in the light.
  - Follow-up (owner, 2026-11-24): back on an earlier counterweight version the curve
    is less severe, which supports the balance diagnosis. Idea: a **modular
    counterweight** (weight that can be added or moved in steps) to trim Val's
    balance. First design (2026-11-24): `cad/vehicles_v31.scad`, from the owner's
    `vehicles_v3.scad`. The M12 nut housing is its own part, printed separately,
    pegged by a vertical 1x3 tab either side onto a stacked 1x9 row facing out on the
    side opposite the servo (which replaces v3's 1x7s facing up and out). It moves
    hole by hole (`m12_hole`, -2 to 2; 2 = rearmost where both tabs peg in). Not the
    far rear corner (v3's spot), the configuration that unbalanced Val, so the nut
    hollow no longer cuts the rear end cap (the first request, dropped once the
    placement was chosen). Not yet printed. Like v3's housing, the nut's points touch
    the shell's outside, which OpenSCAD flags as non-manifold.
  - **Accepted (owner, 2026-11-24) for Vehicle 1 at least,** with `PUSH_GLIDE`; the
    balance will be worked out separately (counterweight, and the composite wheel:
    a 6 mm M5 tread beside an 8 mm TPU one puts the push about 1 mm off-centre; the
    TPU tread to be made 6 mm). `PULSE_DRIVE` stays off by default in Val_Vehicle,
    which also runs Vehicles 2 to 5, until stop 1 is set up (later: per path stage). For the lesson clips (step 3):
    a fixed overhead camera and a fixed lamp, so `track_clip.py` can measure the path.
- **The opening sequence (2026-11, first draft: `web/mockups/guide/opening_sequence.html`):**
  a landing page like a lab notebook's cover, with pictures that hint at what will be
  explored; one button opens it into the introduction to the adventure; from there
  to meeting Val (stop 0). Establishing this sequence comes before the real content.
  Open: whether the cover and its four sketches are right; whether Meet Val teaches
  the button itself or hands over to the setup cards; whether Meet Val leads to the
  map or straight to the first stop.
  *Correction (owner, 2026-11):* the notebook cover had become too grown-up. Think
  of it as a video game's cover: it should promise a fun game, and the inside cover
  should expand that promise. The map is the first page after the inside cover, as
  in a fantasy book, with pictures of the places and creatures to be visited and no
  path yet. Mock-up: `web/mockups/guide/opening_game.html` (two covers: an
  adventure picture, or covered in stickers). The map's places and most creatures
  are placeholders until the creatures are chosen.
  **The options and notes in the mock-up:**
  - **Cover A, the adventure picture:** game-box art printed on a plate pasted
    onto the leather. Val in front at dusk, a glowing light it might chase, jellies in
    the sea, ants on a twig, moths at the light. The title in adventure lettering
    (Cinzel Decorative): "[ A ROBOT ADVENTURE ] VAL'S EXPEDITION". The tagline: "Build
    a robot. Meet the creatures. Explore a living world." The bold Ci small in a
    corner, like a game publisher's logo.
  - **Cover B, covered in stickers:** a title sticker, with die-cut stickers of Val,
    the jellyfish, ant, woodlouse, moth and bee, a scrap of map and a "?" around it. It
    also promises the sticker collecting (see Stickers below). A child's own
    notebook could start nearly bare and fill up as they travel.
  - **The inside cover:** the Ci pattern stays on both endpapers, each with a
    printed card pasted on.
    - **Left, "On this journey you will…":**
      - build Val, a robot that grows ([eleven] robots from one);
      - meet creatures older than the dinosaurs;
      - find out how a brain can be made of a few wires;
      - take on a challenge at every stop;
      - collect a sticker for every place you reach;
      - write what you discover in this notebook.
    - **Right, "This notebook belongs to":** the explorer's name, when the
      expedition began and "if found, please return to". The wordmark sits at the
      foot, with "Turn the page for the map."
  - **The map:** sea on the left page, land on the right, so the world reads from
    the oldest life to the newest. No path: the route could be drawn in red as the
    child travels, with each place's sticker added when it is reached. The map
    shows places, not stops, and one place could host several stops.
    - **Sea:** the Jelly Shallows, the Worm Flats (flatworms), the Tide Pools (a sea
      hare).
    - **Land:** Val's Workshop, the Mossy Log (a woodlouse and a roundworm), Trail
      Wood (ants), Moth Meadow, the Bee Garden, Frog Pond.
    - **Around them:** an "Uncharted…" edge in fog, a compass rose, and a "[The
      Living World]" title scroll.
  - **Which creatures are decided:**
    - decided: only the jellies (Vehicle 1);
    - from the owner's notes: the woodlouse, roundworm and ants;
    - the classic animal for habituation: the sea hare;
    - guesses for later stops: the moths, bees and frog.

    All words (title, tagline, promises, place names) are placeholders too.

  **Open decisions:**
  1. **Which cover:** A, B, or a mix (the picture from the start, stickers added as
     the child plays)?
  2. **The promises:** are these the right six?
  3. **The map:**
     - Does sea on the left and land on the right work?
     - Which places belong on it? They follow once the creatures are chosen.
  4. **Val's picture:** the avatar is the view from above and just behind, so on
     cover A it reads a bit like a tower. Should the cover get a new render of Val
     from the front or side?

  Still open from the first draft:
  5. **Who teaches the button:** Meet Val itself, or the setup cards?
  6. **Where Meet Val leads:** back to the map, or straight on to Vehicle 1?
  **2026-11-22:** the owner sketched the map's geography (a river from mountains
  through a lake to the sea; style and geography only) and will redraw it. Notes
  on it as a path are in `web/OUTLINE.md`, *The map*.
- **A physical notebook as the reference (owner, 2026-11: an approach being explored,
  not a decision):** find a real book to guide the notebook's physical look (cover,
  binding, paper, ruling, wear) and its art and layout (spreads, how text, sketches
  and notes share a page). Photos to take: the cover straight on and close up; two or
  three typical spreads, flat, in even light; details (paper, page numbers, corners,
  tabs, stamps, handwriting); anything suiting a child's version (pockets, fold-outs,
  tape). Use it for style and layout; draw our own pictures rather than copying a
  book's art or text that is under copyright.
- **The cover study (2026-11, `web/mockups/guide/notebook_cover.html`):** two title
  styles (a paper label, or pressed into the cover) in six colours (black, navy
  blue, burnt orange, maroon, forest green, deep purple), band black or matching.
  **Keep open: letting the child customise their notebook** (cover colour, label or
  pressed title, band, their name, perhaps stickers), rather than fixing one look.
  The owner's photos are saved in `web/reference/notebook/` (the cover, grain, a ruled
  spread, and a working page: "Val Brooks Version 3", dated and annotated). The
  opening is restyled after them in `web/mockups/guide/notebook_v2.html` (2026-11):
  the key pattern inside the cover, cream dot-grid spreads, pages written like the
  owner's own (handwritten underlined title and date, pencil notes, labelled
  drawings). Paper colour still judged by eye (no photo beside white paper yet).
- **The Ci icon and wordmark (owner, 2026-11; `web/mockups/guide/ci_icon.html`):**
  Curious Innovations' icon, redrawn from the owner's description (not the original
  file): a partial gear as the C, a minimal lightbulb as a lower-case i in the C's
  gap. Chosen: version B (the glass narrows to a screw base; threads slanted as on a
  real bulb), with the lighter gear first drawn for the wordmark (ring as thick as the
  font's round strokes, 14 smaller teeth), used everywhere. It tiles the inside cover
  in pale grey on slate, in place of the key pattern, and is debossed on cover style B
  in place of the jellyfish. Beneath the tiles, "Curious Innovations" in orange in IM
  Fell English, with the gear as the C and the bulb as the I, scaled to the letters.
  Tried and dropped: one orange icon among the tiles (4th in the centre column, then
  the bottom row), replaced by the wordmark; steampunk display fonts, in favour of
  the expedition map's lettering.
  A **bold Ci** (owner, 2026-11) for other contexts: B in a heavier weight, like a
  font's bold (the same 14 teeth, narrowing bulb and three slanted threads; a thicker
  ring, smaller opening, broader base). Corrected from a first try with ten broad
  teeth and a rounder bulb, which the owner found too far from B. It is embossed on the
  covers (`notebook_front_back.html`): the lower half of the front, under a printed
  label meant to be less cartoony than the first paper label, and the centre of the
  back, with the wordmark along the back's foot. The fine Ci stays for printing (the
  endpaper, the wordmark's letters).
- **The test platform (owner, 2026-11):** a new chassis, "Val Brooks Version 3", two
  M5 360° servos, a Technic caster, the Atom Motion and Matrix on top; works much
  better than the previous one, particularly for field behaviour. The owner is
  updating its CAD (spacing: three rows deep in the middle, nine holes along the
  bottom, an M12-nut pocket, joins 11 holes long; maybe a plain geometric panel
  instead of the "C" icon).
  **Colours (owner, 2026-11):** Val Brooks should be available in colours that
  match the notebook's cover colours (black, navy blue, burnt orange, maroon,
  forest green, deep purple), so a child's robot and notebook can match. This ties
  in with letting the child customise their notebook, and with the open question of
  chassis colours (see Art). Printing filament in those shades has not been checked.
- **Stickers, collected like passport stamps (owner idea, 2026-11; not designed):** the
  child earns stickers along the expedition (for example one per stop, or per
  challenge done) and places them where they like: on a sticker page, on the cover,
  or on ordinary pages where there is room. Thoughts to settle when it is designed:
  what earns one; whether a sticker can be peeled off and moved; marking the
  places on each page that are free for stickers (simpler and more predictable than
  detecting white space); sticker places must travel with the saved notebook (the
  save file and code); a keyboard way to place them; printable sheets of the same
  stickers for a real notebook.
- **Setup cards per stop (2026-11, Vehicle 1 drafted: `web/mockups/guide/v1_setup_cards.html`):**
  the guide explains each screen and the matrix confirms (decision A above). The
  presses are shown as a pale blue touch glow on a black screen, held for as long as
  the press (brief, 1 s, 2 s).
- **The 5x5 matrix is near its limit (2026-11).** Each setup screen is close to what
  25 LEDs can carry (five shades, coloured dots, moving spikes), and with everything
  on one wire has up to nine screens. **Decided: favour the guide explaining and the
  matrix confirming (A):** each lesson shows pictures of that stop's screens and
  what each press does; this also builds out the lessons. The path-stage setting
  (each stop's firmware shows only that stop's screens) is a heuristic to use where
  it helps. Later, if needed: setup from the guide over USB (B, with on-robot setup
  kept), or a screen with more pixels (C, e.g. the Atom S3: a small colour LCD in the
  Atom's footprint, probably fits the Motion base; not checked). A proposed rule of
  thumb ("one question per screen, at most two colours with meaning, a screen that
  needs a key belongs in the guide") was judged too strict: kept only as a warning
  sign. Screens it flags: the five shades (strength, self), the "switched off by"
  screen, the field's colour wires.
- **Memory's off switch (decided 2026-11, mock-up `web/mockups/setup/memory_off_mockup.html`;
  not built):** another wire on the same module, whatever its sensor, can switch a memory
  cell off, at a fixed strong strength (twice what it feels); it still moves the wheel
  as an ordinary wire (a new stimulus takes over and the old behaviour is dropped,
  as down a priority list). Screen "What switches this memory off?" after Self: only
  the cell's own wire (cyan dot) and the chosen one (red dot, red spikes into the
  cell) show; the cell is an empty outline when the memory is off and a filled block
  when it is on. Biological fit: the roundworm's lasting dwelling / roaming states,
  ended mostly by a change in what it senses, with fading as the backstop (already
  built: the lower self shades). Later: two cells that hold themselves and silence
  each other.
A web interface that carries the instructions, with a game/story layer:

- **For kids:** a story that leads them through the things to explore with Val,
  one discovery at a time (wire a sensor, predict, try, watch the face react).
- **For parents, tutors and club leaders:** notes alongside each step on what to
  set up, what to ask, what the child is learning, and what to do when it doesn't
  work.
- **Must explain which sensors fit together** (for the adult; too much for matrix
  icons): one robot has three ports and only Port A reads a level, so analog units
  (Light Unit, Reflective IR) share one slot; a Vehicle needs one sensor per robot,
  so this rarely matters there; Field and Brooks can do a little on one robot, but
  multi-sensor work goes through the PaHub (I2C units only). Table in
  `docs/hardware.md`, "What each unit can do in each port".
- Served as a static site (GitHub Pages) from `web/` so it versions with the firmware
  it describes.
- Progression: V1, V2a/b, V3a/b, potential field, subsumption. State machines and
  ANNs to be placed. Draft chapter outline in `web/OUTLINE.md`.
- Frame: the evolution of perception and action in living things, told alongside
  Val's; simple design giving rich behaviour. Tone (stranger in a strange land /
  lab notebook / expedition) still open.
- Progress must travel between machines (child moves between households, tutors,
  clubs), so per-browser storage alone is not enough. Proposed: save file + short
  save code, no accounts at first.
- Instructions only: the site does not talk to the robot (no Web Serial / BLE) for
  now.
  **Tentative change (2026-11), pending testing: the guide talks to Val over the USB
  cable** (Web Serial, Chrome / Edge on a computer). Reasoning: a computer is in the
  room anyway, because the Arduino IDE is the only way to change firmware today. Uses,
  in the order to try them: (1) Val reports which sensors it found, so the guide only
  offers what is plugged in; (2) the guide sends a subsumption hierarchy (mock-up
  2026-11: plan and predict in the guide, or build it bottom-up on Val's one button;
  the on-robot setup stays as the fallback so rule 5 still holds); (3) one-click
  flashing of ready-built firmware from the guide (e.g. ESP Web Tools), instead of
  installing the IDE; (4) settings that now need a reflash (`PORT_A_UNIT`, `BUMPERS`,
  ...) sent over the link. Bluetooth only if an untethered live view is wanted later.
  Nothing built or run on the robot yet. PAW's Hierarchy Builder (a desktop app, BLE)
  uses the same `verb_target` behaviour names as Val_Brooks: a matching message
  format is possible, not decided. Tablets (no Web Serial, and no Web Bluetooth on
  iPad) are not supported by this route.
- **Tentative path (2026-11): eleven robots,** each to be confirmed by building it on
  Val before its lesson is written ("if the robot cannot perform the behaviour, the
  lesson will not work"): Meet Val; Vehicle 1; Vehicles 2a/2b; Vehicles 3a/3b (ending
  on 3c: several senses on mixed wires); habituation; Vehicle 4 (4a a favourite
  level, 4b a threshold); potential field; Vehicle 5 (holding a state); subsumption;
  Vehicle 7 (learning by association); Vehicle 6 (selection, probably a web game).
  Vehicles 8 to 14 are appendix only. More may follow as a "frontier" that combines
  ideas. Confirmed on the robot by the owner: two joined modules give convincing
  2a/2b and 3a/3b. Creatures, habitats and the map are decided after the robots.
- **Creatures (decided 2026-11):** each stop shows a living animal, from as old a
  lineage as possible, and the Handbook names the ancient ancestor. The robots are a
  coarse sampling of the tree; the appendix gives the deeper context. Body-plan
  spine: no sides (radial, e.g. jellies; Vehicle 1) and then bilateral symmetry
  (Vehicle 2 onward). The owner's source notes and synthesis are kept outside the repo.
- Art: Val drawn as 16-bit pixel art rendered from the chassis STL files
  (`vechicle_one_unibody_v3` / `v3a`, mirrored). Matrix case light grey, Motion base
  dark grey, blue battery at the front, grey wheel with a thin red tyre centred in the
  rear fork. Two-module Val: joined counterweight to counterweight, grey spacer beams
  in the gap. Chassis colours still open (one per side: yellow/purple, orange/blue,
  red/champagne, black/white). The web Val reuses Amazed Kingdoms' voice (browser
  speech, so it varies by device).
- **Art direction chosen (2026-11):** notebook pages (direction B of the art canvas)
  with the specimen lab's round observation window (from C) for the creature side.
  Val's avatar is a 16-bit render from the CAD, from above and just behind ("A+":
  front up the page, face upright), `cad/render/val_v1_above_rear.png`. It follows the
  physical build chapter by chapter (V1 = one module; later builds = new renders).
  Build sheets, LEGO style, in the notebook look, for each kit-to-build step: later.
  *Correction:* earlier art had a grey wheel with a red tyre and the face standing
  at the rear; the built robot has a black wheel, and the Matrix lies face up at the
  rear of the Motion base. The V1 sensor sits in front between two grey 2x4 L beams
  whose feet act as casters.
  For the light vehicles the Color Unit points **up** at the light (see
  docs/hardware.md), so the V1 avatar for the light chapters should show it facing
  up, not forward: still to re-render.
- **Vehicle 1 lesson mock-up (2026-11), `web/mockups/v1-lesson/`:** four steps
  (Watch, What are they doing?, Look inside, Try it). Decisions:
  - **One stimulus for both:** the woodlouse senses light too (it avoids light to
    avoid drying out), so "What are they doing?" has one best fit. *Dropped:* a
    woodlouse sensing dryness beside Val sensing light (two right answers).
  - **Best fit opens the reveal at once;** other picks get a nudge and one more try.
  - **The reveal asks with the child's own word:** "Could Val *love the dark* with
    just one light sensor joined to one wheel?"
  - **Try it is predict, run, check:** tap a prediction, 20 s run, verdict with the
    measured share, a row in "My notebook". *Dropped:* a free-text prediction box
    (no feedback, disconnected from the play).
  - **A pinned observation deck** keeps Val and the woodlouse in view through every
    step (a top strip on phones).
  - **Val is redrawn from its real tracked run** (the A+ sprite on a drawn floor,
    same pool of light and same orange time-trail as the woodlouse), with a "show
    the real clip" switch as proof. *Dropped:* the plain video beside a vector
    window, and pixelating the footage (it looked like a poor camera, not a
    cartoon).
  - Still to do: saving the notebook (save file + code); the story text (prologue
    and each stop's scene, placeholders for the owner to write); moving the lesson's
    "For the adult" slips into the Handbook, since the pages are now all written to
    the child.
- **Tone settled (2026-11): expedition**, Indiana Jones map style, game feel carrying
  the narrative, the notebook as the player's part. Everything is child-directed;
  helpers and advanced students get an appendix, *The Expedition Handbook* *(dropped
  2026-12-02: one notebook; see `web/OUTLINE.md`, The story)*. Mock-ups:
  `Expedition.dc.html` (map, prologue, per-stop scenes, journal) and
  `Handbook.dc.html`.
- **Filming V1 for the tracked cartoon (2026-11):** overhead phone, plain light floor,
  a bright flashlight fixed above as the light, exposure locked, two seconds of
  empty floor first, whole run in frame. + wire: Val waits in the dark until the
  light comes on. - wire: set Val down by hand in the dim. Dead time is trimmed
  afterwards. First takes (IMG_2169 +, IMG_2171 -) tracked well by the blue battery.
- Two-module Val, which one has the face: chosen on the robot (both Matrices ask,
  the child presses one). The other Matrix shows its sensor's signal instead; five
  displays mocked up (level, spikes, trace, ripple, wire), none chosen yet. The web
  Val has to match: since the site doesn't talk to the robot, the guide asks which
  colour has the face and saves the answer with the child's progress.
- Face vs spikes (2026-10, built in Val_Vehicle): the face is for interactions (hello,
  setup, surprise at a new sensor); while the wheel turns the matrix shows Type B
  spikes in lanes. When the wheel has been still for 1.5 s the run is over and a face
  comes back.
- Vehicle emotions (2026-10, built in Val_Vehicle): one module can't tell crossed
  from straight wiring, so it reads the emotion from the run itself. + wires: Angry
  for 3 s when it feels a lot at full speed for 1 s (charging, 2b); Scared when the
  wheel stops (it got away, 2a; Vehicle 1 ends the same way, by choice). - wires:
  Curious for 3 s when the feeling fades by 0.3 from a peak of 0.6+ while the wheel
  speeds up by 0.2 (moving on, 3b); Love when the wheel stops (3a). Mixed wires:
  Neutral. New faces: Scared (trembling tall eyes, wobbly zigzag mouth) and Curious
  (eyes glance up and off to the side, smiling). Thresholds are first guesses, to be
  tuned on the robot. Val_Field has spikes too (2026-10): green = pull, red = push, lanes
  ordered left to right by where each sensor points, the bottom row split into the
  two wheels (white forwards, amber backwards); its resting face is Neutral.

- **NFC cards to change Val's settings (idea, owner, 2026-11-25; not designed).** An
  M5Stack RFID unit (I2C, so Val could find it like other sensors; address and chip ID
  to confirm) reads cheap 13.56 MHz cards or stickers. A card can't reprogram Val, but
  it can choose among what the firmware already has: a stop card (Vehicle 1 with the
  pulse drive, a Vehicle 4 cell and its threshold, a `Val_Brooks` hierarchy) replaces
  "change a setting, reflash", keeping rule 5. Fits the collectible stickers, and a
  creature card could make Val behave like that creature (a jelly card: pulse drive;
  a woodlouse card: smooth drive). Costs: a port while tapping (plug in, tap, unplug,
  or a PaHub); a reader class and a small card format. First step: a
  `tools/RFID_Test` sketch.

## Firmware

- **Simpler code (owner, 2026-12-16; branch `code-simplification`).** Why: on another
  project students were lost by object-oriented code; the owner wants this one as direct to
  the native Arduino libraries as possible, with reading sensors, deciding and commanding
  servos simple and transparent, and only what must be kept out of sight black-boxed.
  Owner's choices: a mock-up of Vehicle 1 first; the "middle way" for sensors (the box
  finds which kind is in which port, the sketch reads it in plain code); one sketch per
  waypoint. Done (mock-up): `firmware/waypoints/W1_Vehicle1/` (main tab with `loop()` as
  SENSE / PROCESS / ACT in about 25 lines; `Senses` tab: DLight, Color Unit and Light Unit
  read with `Wire1` / `analogRead`; `Wheel` tab: easing, the jelly's pushes, the `Wire` message
  to the Motion) and ValBox (face, spikes, setup screens, button,
  finder, saving; a plain-number interface; the sketch owns the setup's variables and the
  box fills them in). Kept out of the mock-up for now: a sensor plugged in while running
  (Val_Vehicle's surprise), neurons, the Key, PaHub. Host test `w1_vehicle1`; against
  Val_Vehicle with the same story the wheel matches within about a degree. Not yet built
  for the robot. **Changed the same day (owner: no install step):** ValBox was first an
  Arduino library in `firmware/libraries/`, which a family would have had to install; it
  now sits in the sketch's own `src/ValBox/` folder (compiled by the IDE, not opened as
  tabs), synced from `firmware/shared/` like any shared file. Open: how the JS twin and `tests/brain/` follow the plain C++ (they test readings
  in, speed out, so they carry over); what happens to Val_Vehicle / Field / Brooks.
  **Waypoint 2 (2026-12-18):** `firmware/waypoints/W2_Vehicle2/`. Owner's choices: a steady
  speed (`PULSE_DRIVE` false; true brings back the jelly's pushes as something to try); one
  sketch uploaded to both Atoms, the arrow screen picking each half's side; only the story
  changes, so the code is W1's (2a same-side wires, 2b crossed by swapping the DLight cables
  between the modules, then setting both up again). Host test `w2_vehicle2` (right side, steady
  speed). Not yet built for the robot.
  **Changed 2026-12-20 (owner):** one sketch per creature, not per waypoint, all of them
  Vehicle 1's program: "not redundancy, but the power of embodiment" (the old Val_Vehicle
  was always one aggregate program on one Atom for one side of the body). Flat folders in
  route order, named `W<n>_Vehicle<n><letter>`: `W1_Vehicle1`, `W2_Vehicle2a`, `W2_Vehicle2b`,
  `W3_Vehicle3a`, `W3_Vehicle3b` (`W2_Vehicle2` became 2a). Comparing two sketches shows only
  the header, the name sent to Serial and the lines marked `NEW AT WAYPOINT n` (2: a steady
  speed; 3: `wireSign = -1`). `Senses` and `Wheel` are identical in every sketch, originals in
  `firmware/waypoints/common/`, synced (`WAYPOINT_SKETCHES` in `sync_shared.py`). `Senses` now
  reads whatever ValBox finds, the ToF included, through Pololu's VL53L0X library copied into
  `src/VL53L0X/` (MIT plus ST's BSD notice, kept in `LICENSE.txt`; nothing to install).
  ValBox's calibration points renamed `darkReading`/`brightReading` -> `noneReading`/`fullReading`
  (they mean far/near for distance); its setup shows a small and a big square for a ToF, as
  Val_Vehicle does. 2a/2b and 3a/3b differ only in the body: crossing is done by taking the
  two sensors off and swapping them between the halves (the owner found this easiest). Host
  tests `w2_vehicle2a`, `w3_vehicle3a` (ToF, - wire: slows as a box nears, stops at the
  big square's distance); `run.py` fakes a `src/` library the test stubs, and puts the
  IDE's declarations before the first function. Open: 3c (two senses per half, so its own
  `Senses`); not built for the robot.
  **3c, the earthworm (2026-12-20):** `W3_Vehicle3c/`. Owner: each wheel gets the sum of the
  inputs going to it; an offset ("a battery always powering the wheels") only if that has
  issues. So `speed = wireSign * lightFelt + wireSign2 * dampFelt`, kept to 0..1, no head start:
  in the dark the earthworm rests (the lone - wire of 3a/3b keeps its "1 - felt", which is
  that battery; the comment invites trying one in 3c). Matches Val_Vehicle's rule (its bias
  of 1 only when every wire is -). Chosen without asking, as Val_Vehicle already does them
  (owner may redirect): the two wires set up in turn, a dot each on the top row; damp read as
  blue / clear in thousandths, calibrated on the dry floor (a grey block) and the tape (a
  cyan block). Its own `Senses` (`OWN_TABS` in `sync_shared.py`); ValBox gained
  `useSecondSensor`, `talkToPort`, `valIsBusyWithTwo`, `showValWithTwo`, `COLOR_BLUE`, and the
  sketch's `wireSign2` / `noneReading2` / `fullReading2` (weak defaults in ValBox for one-sense
  sketches, whose output and LED frames are unchanged). Host test `w3_vehicle3c`. Unverified:
  whether blue / clear tells the tape from the floor at Val's height (medium confidence).
  **4, habituation (2026-12-21):** `W4_Habituation/` (named for its mechanism: no Braitenberg
  vehicle here). Discussed with the owner: "a tired wire" was too vague, and building it as
  Val_Vehicle's `Neuron` ("a slow negative echo", the earlier idea) would bring neurons in
  before Vehicle 4. Decided: the wire has a **supply** (0 to 1); carried = felt x supply;
  `supply -= SPENT_PER_SECOND * carried * seconds; supply += (1 - supply) * seconds /
  REFILL_SECONDS` (0.3 and 60 s). It is the sea hare's synaptic depression, simplified, and it
  stays at waypoint 4 as the connection changing over time, before a cell appears on the
  wire (Vehicle 4) and memory (Vehicle 5); single cells habituate too. Wiring: a ToF on a
  crossed - wire (cruises, swerves from a box; the swerve narrows as the supply runs down).
  Setting up refills the supply. The spikes show what the wire carries, so they fade too.
  Host test `w4_habituation`: slowest wheel angle per meeting 70, 45, 32, 25, 22, then 50
  after a minute's rest (90 = stopped). **The owner found this presentation is what made it
  make sense**; how to make such parallels elsewhere: `web/parallels.md`.
  **Done 2026-12-21:** the guide's Try-it scene `val-habit` now follows W4: crossed - wires,
  a supply per side spent continuously (0.3 a second at full signal) and refilled over
  60 s, plus 4 s of refill while Val is carried back. It replaced same-side + with a base
  speed and a flat 45% drop per run. Simulated swerve over 8 cycles, runs 1 to 5: about
  100 / 55-100 / 2-53 / 3-28 / 1-19 % (old scene: 100 / 91 / 54 / 44 / 34). Faster and
  noisier late on than the firmware test's 70, 45, 32, 25, 22; longer carries (6-10 s)
  changed little. Tuned in simulation only. The drip scene already was the supply model.
  **Later the same day (owner):** Val overlapped up to half the box when too used to it to
  swerve, and read better slower. Now Val's front edge stops at the box (a bump ends the
  run), and it drives at 32 rather than 55. Slower means longer near the box each meeting,
  so at the sketch's 0.3 a second it got used to the box in one pass; the scene spends
  0.13 a second instead. Swerve over 8 cycles, runs 1 to 5: about 100 / 100 / 22-81 /
  11-51 / 2-28 %, most fifth runs a bump. **The scene and the sketch now differ** in that
  one number; which is right waits on Val's real speed and the ToF's real reach.
  The owner's idea of moving the box in real time was left for now: five resets are
  easier to judge.
  **First run on Val (owner, 2026-12-21, two Atoms as 3b, wheels and ToFs calibrated):**
  it sped off, veered quickly away from a hand on one side, then responded no more. So:
  habituation far too fast, no felt way to reset between trials, and the owner doubts
  two Atoms each tiring on their own suits the lesson (suggests one Atom driving both
  wheels, ToFs in Ports A and B or on a PaHub). **Suspected cause (medium confidence,
  not checked on Val):** any steady background felt (the floor, a wall, within the
  "nothing" distance set up) keeps spending the supply, and at 60 s refill the supply
  settles near empty: with 0.3 felt, about 0.16. Serial prints Felt and Supply; Felt
  well above 0 with nothing in front would confirm it. **First step (owner's):**
  `TOP_SPEED` 0.6 in W4 (was full speed), marked NEW AT WAYPOINT 4, so there is time to
  see each swerve and the spike display's wheel has room; host test outputs scaled by
  0.6, supplies unchanged. Open: the background drain, a reset (proposed: a short press
  while driving refills the supply; or a faster refill), and one brain or two.
  Unverified on Val: whether the defaults habituate over a sensible number of meetings.

- **Measuring the real Val (2026-12-15).** Stage 1 of `docs/reality-gap-plan.md`; how-to in
  `docs/measuring-val.md`. New: `SPEED_STEPS 1` in Val_Vehicle, a measuring mode. After the hello,
  each short press waits 1 s then drives at the next of 5, 10, 15, 20, 30, 40, 50, 70, 100% for
  3 s; dots on the matrix show the step (white waiting, amber driving); a long press goes
  back to step 1. Host test `vehicle_speed_steps`. `tools/video/ruler_speed.py`: speed from a
  clip, scaled by Val's own 110 mm (two points read off a gridded still), optional steadying
  against the ruler; frames where the lamp washes out part of the blue battery are left out
  (their centres jumped and gave 270 mm/s peaks). On IMG_2287 it gives a top speed of 118 mm/s
  (config: 115). `tools/measuring/lamp_sheets.py`: lamp card (true size, lines at 0/30/60/90°),
  record sheet, scale check; PDFs in `docs/measuring/`.
  **Correction (ramp):** `robot_config.json` said the clip's ramp "matches" the firmware's
  easing. It doesn't: the easing alone goes from 10% to 90% in about 0.27 s, and IMG_2287 shows
  about 0.63 s up and 0.47 s down. The script's 0.1 s smoothing widens that only a little. The
  servo and Val's weight probably add the rest (confidence medium: one clip). Not changed in the
  model yet; the speed-step clips will show it again at other speeds. **Not tested on the
  robot:** the speed-step mode (host test only); the pulse counting in ruler_speed.py (no pulse
  clip yet).

- **One set of numbers for the real and the digital Val (2026-12-13).** Step 2 of
  closing the reality gap. `config/robot_config.json` holds each shared number with its
  unit, a plain "why", its source (measured, tested, or chosen) and who uses it
  (firmware, web). `python tools/gen_config.py` writes `firmware/shared/robot_config.h`
  (copied once into the three robot sketches; the sync keeps it current), and
  `robot_config.js` in `web/guide/` and the mock-up's folder; `--check` exits 1 on drift.
  Units go in the name (`_MS`, `_MM`, `_DEG`). In it so far: `SERVO_UPDATE_MS` 20,
  `SERVO_SMOOTHING` 0.15, `SERVO_STOP_DEG` 90, `BUTTON_DEBOUNCE_MS` 30,
  `BUTTON_LONG_MS` 700, `BUTTON_HOLD_MS` 2000, `FACE_SAY_FRAME_MS` 150, and for the web
  only `VAL_LENGTH_MM` 110 and `TOP_SPEED_MM_PER_S` 115. **Colours stay in `Palette.h`**
  (already "every colour in one place"); the generator reads them from there into the JS,
  so there's still one place to change a colour. MotionServo, Button and Face read the
  header; the mock-up reads `ROBOT.*` for its drive, button times, hello timing and LED
  colours. **Not yet in it, on purpose:** the sketches' own settings (hues, `PULSE_BEATS_AT_FULL`,
  the neuron numbers) stay `#ifndef` settings in the sketch, where a child changes them and the
  host tests override them; whether they move is a question for the reality-gap plan. The
  mock-up's 0.05 dead band is web-only and an assumption. `web/guide/robot_config.js` is
  written but nothing in the guide loads it yet (the Try windows' `tray.js` still has its own
  pulse-drive numbers; switching it waits on the owner). **Tested:** host tests, all 19, same
  output and LED checksums; the mock-up's switch-on, setup, run speed (peak 11.4 cm/s as
  before), lock and put-back runs in Playwright with no errors.

- **Student style pass (2026-12-13).** Against the new `student-arduino-style` skill.
  Every `? :` in the firmware (shared, the three robot sketches, the tools, the examples)
  is now an if/else, a named local (`const char* showing`), or a small named helper
  (`markIf` in Val_Brooks, `readingKind` in Light_Test, `yellowPin` / `whitePin` in
  MicSensor). The pins in Light_Test, IR_Test and Mic_Test are `const`, and Mic_Test and the
  eight examples call their brightness `LED_BRIGHTNESS`. `loop()` in Val_Vehicle, Val_Field
  and Val_Brooks has SENSE / PROCESS / ACT markers (comments only; nothing moved). Each
  sketch, tool and example explains `uint8_t` and its cousins where they first appear.
  **Kept as `#define`, on purpose:** the robot sketches' settings (`MAGENTA_HUE`,
  `NEURON_GAIN`, `PULSE_BEATS_AT_FULL` and the rest) sit inside `#ifndef`, so a host test
  can set them before the sketch is read (`vehicle_neuron_step` sets `NEURON_GAIN 20`); a
  `const` can't be overridden that way. Likewise the switches used by `#if` (`PORT_A_UNIT`,
  `MIC_PORT`, `BUMPERS`, ...) and Ex5_Key's pin pair (FastLED needs the LED pin fixed at
  compile time). **Tested:** host tests, all 19 (two Brooks tests' expected output gained a
  timestamp the old stub missed: the hierarchy line used to end its line inside a `%s`;
  the robot prints the same). Syntax-only compiles of Light_Test, IR_Test, Color_Test and
  Ex1, Ex3 to Ex7 against the test stubs. **Not checked here:** IMU_Test, Mic_Test and Ex8
  (their libraries have no stub); their changes are an if/else, `const` pins and the named
  brightness. A real build in the Arduino IDE is still the final check.

- **Merging the firmware modularly (decided 2026-11-29; not started).** Plan in
  `docs/code-survey.md`, *Updated plan*: `core/` (common code, edited once),
  `schemas/` (vehicle, field, brooks, and new ones; each depends only on core), and
  `builds/` (logic-free shells: the three separate firmware kept for safety, plus one
  `Val` with every schema). Nothing is copied and edited, so nothing drifts. Not
  folding the sketches together now: the schemas aren't settled and more are coming.
- **Firmware upload and configuration (2026-11-29, recommendations; nothing built):**
  steps, not alternatives, best done in the order 3, 2, 1:
  1. fewer firmwares (the modular merge above);
  2. flash once from the guide: Web Serial with esptool-js / ESP Web Tools, from a
     GitHub Pages notebook (HTTPS); Chrome and Edge on desktop only, not Safari,
     Firefox, iPhone or iPad; pre-built `.bin` files from CI (arduino-cli in a GitHub
     Action); some computers may need a USB driver; untested on the Atom Matrix
     (medium-high confidence it works);
  3. choose the waypoint at runtime, so no reflashing between waypoints: by a setup
     screen on Val, the guide over USB (Web Serial), or NFC cards (mix as wanted).
  Fallbacks: the Arduino IDE or M5Burner, in the Handbook. Later, if at all: Wi-Fi
  over-the-air updates; Bluetooth settings.

- **DLight Unit in Val_Vehicle and Val_Field (2026-11, branch `expanded_vehicles`, not
  yet run on the robot in these sketches).** `DLightSensor` (shared, typeCode 'L'):
  found by itself in any port or PaHub channel, at 0x23 or 0x5C (the BH1750 has no ID
  register; no other unit Val uses answers there). Raw = lux; low / high set in setup
  with the moon and sun; the meter is logarithmic; the stimulus is linear in lux
  between low and high (a log stimulus might suit the wide range better: to try).
  Val_Field: pulls by default, like the other light sensors. Host test
  `vehicle_dlight` (Port B: room light about a third, flashlight full, dark stopped).
  Ex7_DLight worked on the robot in Port A (owner); B, C and a PaHub not tried.
  Not added to Val_Brooks.
- **The Color Unit as light or colour (2026-11, branch `expanded_vehicles`).** Agreed
  design (mock-up `web/mockups/setup/colour_setup_mockup.html`): a Color Unit has four
  channels, LIGHT (any colour, the clear filter, as before), MAGENTA, YELLOW, CYAN.
  Low and high are always set on brightness; a colour channel's stimulus is that
  brightness stimulus x how close the hue is (1 at the channel's hue, 0 at
  `HUE_WIDTH` degrees away: fuzzy, so red counts a third as magenta and as yellow) x
  saturation (white light has no colour). A colour channel's brightness is the
  brightest of red, green and blue, so a coloured beam counts as bright as white.
  Hues and width are settings (`MAGENTA_HUE` 300, `YELLOW_HUE` 60, `CYAN_HUE` 180,
  `HUE_WIDTH` 90). **Vehicles: one sensor, one stimulus** (built): setup asks the
  channel first (a white L, or a block in the colour; the wire's dot takes the
  colour), then sign, low, high as before. Starts on light, so a light vehicle needs
  one more long press than before and nothing else changes. Host test
  `vehicle_color` (magenta: full under magenta, a third under red or blue, nothing
  under white or cyan); `vehicle`, `vehicle_emotions` and `vehicle_units` gained the
  extra press (Serial unchanged, LED checksums changed by the new screen).
  **Not yet run on the robot.** **Fields (built 2026-11, not yet run on the
  robot):** one sensor, many stimuli. A Color Unit in a place has its light wire
  (`field.source[i]`) and three colour wires (`field.source[colourSlot(i, k)]`,
  channel 1-3) that share its sensor, angle and low / high; each colour's stimulus
  is the clear filter's brightness stimulus x the hue match (`valueFor`). Setup:
  light's pull / push / off (default pull); then angle, low, high, always asked for
  a Color Unit even if light is off; then magenta, yellow, cyan (default off), each
  with its dot blinking in its colour and a meter of that colour. 3 lanes: a colour
  wire is only offered while fewer than 3 wires are on, keeping a lane for each
  sensor still to come; the rest are skipped (Serial says so). Host test
  `field_color` (one Color Unit on the left side, tasting the floor: magenta pulls
  left, yellow pushes right, cyan off, red cancels); `field_hub` gained the colour
  presses (outcome unchanged). Note: Val_Field's colour brightness is the clear
  filter (calibrated once for all four wires), Val_Vehicle's is the brightest of
  red, green and blue: for floor patches set high over the white floor or a patch. **Hierarchies (later):** colour behaviours, `approach_magenta` style.
  *Dropped:* a separate "light or colour?" screen (light became one of the channels);
  a "?" show-me colour (fixed colours for now); strict colour matching (red would
  count as no colour at all); low and high per colour channel.
  First run (owner, 2026-11): **colour only works at close range,** so it suits
  patches or strips of colour on the floor, with the Color Unit pointing down.
- **Floor colour as taste and smell, not vision (idea for the path, 2026-11).** A
  sensor reading only what is right under it is a contact chemical sense, older
  than eyes, not colour vision (early eyespots sensed light and shade and its
  direction, at a distance, not colour). So on the path: light from above stays
  "light"; colour on the floor is "a chemical on the ground", and magenta, yellow
  and cyan can stand for different chemicals (food, danger, a mate: an analogy).
  Flies and butterflies taste with their feet, which is nearly what Val does
  (high confidence). Fits the early sea and seabed stops: the first moving animals
  grazed on algal mats (owner's source 02). Revisit the light-based creature
  choices with this in mind.
  *Vehicles:*
  - Vehicle 1 (one module, sensor down): a patch is a food patch. A - wire on its
    colour slows Val on the patch and speeds it off, so it lingers there: the
    roundworm C. elegans slowing on its bacterial food (kinesis; high confidence).
    A + wire hurries it across. Bacteria do the oldest version: they only know the
    chemistry where they are.
  - Vehicles 2 and 3 (two modules, one sensor each side): a strip is a scent trail.
    Each side tastes the ground under it; with the right wiring Val steers to keep
    the strip between its sensors, as an ant follows a trail with its two antennae
    (trail following: high confidence; that the left / right comparison is the
    whole story: medium). Uncrossed + turns off the trail, crossed + turns onto it.
    Needs a Color Unit per module (owner has one so far).
  - **Coloured tape as the first approximation (owner, 2026-11-28):** the owner has
    coloured tape, not an LED floor. Line following for a specific colour is a close
    analogy for a scent trail: the colour is the chemical's identity (food, danger),
    one wire per colour; with a sensor on each side Val keeps the strip between them,
    as an ant does with its antennae (mechanically: high confidence with a narrow
    strip and slow speed); crossings and forks make predict-then-try moments. Tape has
    no strength, so a scent can't fade with age. Ways to get some back, untested:
    strips printed fading from full colour to white (the colour reading already
    scales with saturation); one to three layers of translucent tape or coloured
    cellophane over white; a strip that narrows; or colour as age (e.g. cyan fresh,
    yellow old), a game variant only, since it breaks "colour is identity".
  - **An LED floor (owner's long-term goal):** light from below lets a trail fade over
    time, so intensity shows its age, as the owner wants.
  - **Val laying its own scent trails (owner idea, 2026-11-28; not designed):** on an
    LED floor Val could leave a trail that fades behind it and follow trails left
    earlier, which is stigmergy: ants coordinating through marks on the ground. Most
    powerful with more than one robot (one Val follows another's trail; a colony
    finds the shortest route). Needs a second robot; the owner does not expect one
    soon, so this belongs with the frontier.
  - With one sensor, a trail can only be followed by swinging and comparing over
    time, as maggots and worms do: that needs memory, so it belongs at or after
    Vehicle 5.
  *Fields:*
  - One Color Unit, many stimuli: approach one colour, avoid another (approach
    yellow food, avoid magenta danger), each colour its own wire.
  - A floor sensor has no direction of its own, so its push or pull acts in the
    direction it is MOUNTED (left, right, front of the chassis), not where it points.
    One unit mounted to one side gives a one-sided pull at a patch's edge; two
    (left and right) give a proper turn towards or away.
  - Patches have edges, not gradients. For a real field, print a strip that fades
    from white to full colour: the stimulus already multiplies by saturation, so
    the fade reads as a concentration gradient to climb or flee. Untested.
  - Long-range smell (a wolf scenting the air) is the field idea proper: a
    gradient followed from far away. A dog with its nose on a trail is the close
    version.
- **`firmware/tools/Color_Test/` (2026-11, branch `expanded_vehicles`, not yet run on the
  robot):** the whole matrix shows the colour the Color Unit sees. The strongest of
  red, green and blue is stretched to full, so the colour shows even in dim light
  (`SHOW_BRIGHTNESS` true dims it with the light instead); below `TOO_DARK` it goes
  dark. Pressing the screen over something white takes a white balance. To find out
  on the robot: how true the colours look on the matrix's LEDs, and whether white
  balance is needed for the colours a lesson would use.
- **A safety reflex from the IMU: "not level, motors off" (2026-11, exploring).** Wanted:
  a safety feature with no extra sensor (so not a downward IR, and not a stop on the
  path), and a reason to explore the Matrix's IMU. `firmware/tools/IMU_Test/` (branch
  `expanded_vehicles`, **not yet run on the robot**) is the first step: a bubble level
  on the matrix, tilt / total g / jolt on Serial with one word (LEVEL, TILTED,
  FALLING, JOLT), the button sets "this is level", and an optional trial that stops
  S1 while not level and restarts after a second of level. To find out with it:
  which axes are Val's front and left; what the numbers are with the nose over a
  table edge, picked up, on its side, falling; with the wheel crawling, how far the
  nose drops before Val is past saving. Expectation, not measured: it can stop the
  wheels when picked up, tipped or falling; it only saves Val from an edge if
  something other than the drive wheel leads and Val is slow. Then choose the rule
  and put it in the shared code for every sketch. The thresholds in the test (12
  degrees, 0.4 g, 0.6 g) are first guesses.
  First run (owner, 2026-11): with the axes set, the bubble moves the right way. Not
  expected to save Val from driving off an edge (agreed). So the reflex is for being
  picked up, tipped or falling, and the IMU's better use may be as a sense: gravity
  is among the oldest senses (jellyfish and comb jellies steer by it), so it belongs
  early on the path as one more sense Val has, not as a stop. Ideas, none built: the
  slope under Val as a literal gradient at the potential-field stop (uphill pulls or
  downhill pulls; one IMU gives forward and sideways, like a left / right pair with
  no port); tilt as a sensor on a vehicle's wire; "picked up or tipped: stop" as
  subsumption's bottom layer. Frontier: noticing "I am driving but not moving"
  (command against what is felt). Unknown and to test first: whether Val can climb a
  slope without slipping, and whether a few degrees reads clearly while driving.
  IMU_Test now has a slow drive for that: short presses step through `SPEED_STEPS`,
  a long press sets level, `S1_DIRECTION` / `S2_DIRECTION` say which servos, and
  Serial adds a half-second average of the tilt ("slope").
  Second run (owner, 2026-11, one module, IMU_Test's slow drive): **Val climbs up
  and down an incline,** fairly steep (not measured). **A collision registered as a
  JOLT at the top speed** (22 degrees from stop); at lower speeds the bubble moved
  but no JOLT was called, so 0.6 g is too high for slow bumps (or they are too soft
  to feel: the Serial numbers would say). No false alarms seen, not tested hard.
  Left / right not tested (needs two modules). **Decided: do not put any IMU logic
  into the other sketches yet.** Still to measure before anything is built: the
  slope reading while driving on a ramp of known angle; the jolt size at each speed
  against the jolt of the wheels starting and stopping.
- **Vehicles 4 and 5: one nerve cell on the wire (2026-11, branch `expanded_vehicles`,
  a test bench).** One part, `Neuron` (Val_Vehicle/Neuron.h), is meant to carry
  Vehicles 4, 5 and 7, so each vehicle is a small change to the last and the lessons
  need one explanation. It adds its inputs, is silent below a threshold, fires harder
  above it up to a ceiling, and follows its input over a short time:
  `target = clamp(gain x (input + self x output - threshold), 0, 1)`, output moving
  towards target over `timeMs`. Gain 1 is graded (the biological default); gain 20 is
  all-or-none (Braitenberg's abrupt 4b and his Vehicle 5 threshold devices). A
  neuron that listens to itself (`self` at least threshold + 1 / gain) stays on once
  switched on: memory.
  In Val_Vehicle a wire can have one neuron (`Connection::place`): IN_THE_WIRE
  (4b: sensor -> neuron -> motor) or AGAINST_THE_WIRE (4a: the wire goes straight to
  the motor and a side branch through the neuron holds it back twice as hard, which
  gives a favourite level at the threshold; lopsided, peak speed = the threshold).
  Set per port in the sketch (`PORT_A_NEURON`, `PORT_A_THRESHOLD`, `NEURON_GAIN`,
  `NEURON_TIME_MS`, `NEURON_SELF`, `AGAINST_STRENGTH`), not on the robot yet: setup
  screens come only if the behaviour proves itself. With no neuron nothing changes.
  Host tests `vehicle_neuron_step`, `vehicle_neuron_favourite`, `vehicle_neuron_memory`
  pass. **Not yet run on the robot.** To confirm there: 4b, Val sits still and then
  goes; 4a on one module, fastest at the favourite level (with a - wire: slowest
  there, so it lingers); 4a on two joined modules, whether Val circles a light at the
  distance it likes (the least certain); memory, a flash of light sets Val going and
  it keeps going. Still to design for Vehicle 5: what switches a memory neuron off
  (an inhibiting input from another sensor, which needs wires between ports), and
  whether habituation is the same neuron with a slow negative echo. The key ignores
  neurons. The faces (Angry, Curious, Scared, Love) still read what the sensor feels,
  not what reaches the motor: to revisit. The motor's own sum (weights, and a bias of
  1 when every wire is inhibitory) is the same arithmetic as a neuron's but has not
  been rewritten as one.
  First run on the robot (owner, 2026-11, one module, not extensive): recognisable
  4a, 4b and memory behaviours.
- **Setting up a wire's nerve cell on Val (agreed 2026-11; built 2026-11 in Val_Vehicle behind
  `NEURONS_IN_SETUP`, host test `vehicle_neuron_setup`, not yet run on the robot).** Mock-up:
  `web/mockups/setup/neuron_setup_mockup.html`. For each wire, after today's sign,
  low point and high point (when: decided 2026-11, see below):
  1. *Place:* no cell, a cell on the wire, or a cell next to the wire. The wire is
     drawn in its sign's colour (green +, red -) and the cell blinks **cyan** (the
     colour for a nerve cell everywhere). Where the cell sits is the only difference
     between "in the wire" and "against the wire". No cell skips the rest.
  2. *Threshold:* shown to Val like the low and high points. The cell (a cyan 3x3)
     sleeps on the left, the live bar is on the right with a cyan top; long press
     sets the threshold at what the sensor feels now. Then "Try it": the mark stays,
     the cell lights whenever the bar reaches it; long press keeps, short press sets
     again. Any level from 0 to 1 is allowed, on purpose: 0 (always awake; with gain
     1 in the wire that is a plain wire, so Vehicles 1 to 3 are the same part at its
     plainest; against the wire it is a dead wire) and 1 (hardly ever wakes) are
     discoveries, not errors. Threshold comes second, not last: it belongs with the
     sensor while the lamp is still in hand, and last would muddle "Try it" with the
     strength and self choices (and could look like Val just running).
  3. *Strength:* the middle 3x3 fires top to bottom (input to output); five evenly
     spaced shades choose the gain (proposed 1, 2, 5, 10, 20).
  4. *Self:* the 3x3's ring fires counter-clockwise; five choices starting at zero
     (0 = no self connection; proposed 0, 0.375, 0.75, 1.125, 1.5).
  So gain and self become per wire (they are one setting for all neurons in the test
  bench). Open: whether five shades can be told apart on the real LEDs at Val's low
  brightness (try with a small sketch first); what the driving view shows for a cell
  (the wiring view with a blinking cell, or a zoomed 3x3 whose lit squares count how
  hard it fires and whose right-hand loop shows memory:
  `neuron_display_mockup.html`); whether the display stays on while a cell holds Val
  still (today the face returns when the wheel stops, so a waiting cell is never
  seen); how a memory cell is switched off.
  *When the neuron screens appear (decided 2026-11):* for now, a sketch setting
  (`NEURONS_IN_SETUP`, off by default), so Vehicles 1 to 3 never see them; Val_Vehicle
  only (Val_Field and Val_Brooks get none until a lesson needs them). Long term:
  one path stage setting (e.g. `PATH_STOP`) that switches features on as the path
  goes (neurons from Vehicle 4, memory from Vehicle 5, ...), set when a stop's
  firmware is flashed (fits flashing from the guide, the tentative USB plan).
  As built: the screens follow a wire's high point (skipped for an x wire and the
  key); the threshold is what `value()` reads when long-pressed; gains 1, 2, 5, 10,
  20 and self 0, 0.375, 0.75, 1.125, 1.5 (`SetupMode::GAINS` / `SELF_WEIGHTS`); the
  `PORT_x_NEURON` / `NEURON_GAIN` / ... settings are where each wire starts; the
  cell is remembered with the wire (and saved with `SAVE_SETUP`). Still to check on
  the LEDs: whether the five shades can be told apart.
  *Rejected:* always asking (a screen about cells before the lesson has them);
  unlocking on the robot by a hidden gesture or an existing cell (hard to discover). *Dropped:* showing strength by the
  cell's brightness in the wiring view (too subtle), blue for the cell (cyan reads
  better), and a memory cell drawn as just "stays lit" (no feedback visible).
- **Subsumption setup (mock-up 2026-11, not built):**
  `web/mockups/setup/subsumption_setup_mockup.html`. On Val: the bottom layer first
  (wander or cruise), then one layer up at a time from the behaviours whose sensors
  were found, "finished" flashes the stack. In the guide: stack the cards, see the
  matrix Val will show, read a prediction. Only offering behaviours for sensors
  that are plugged in is wanted; a web builder can only know that if Val tells it,
  hence the tentative USB link (see the web guide section).
  *Dropped (2026-11):* the first version bent the signal with formulas on the wire
  (a tent "HUMP" and an on/off "STEP" with a 0.05 gap). Faithful to Braitenberg's
  text, but an abstraction with no biological part to point at; replaced before it
  was run on the robot. Not a Gaussian either way.
- **Two-wheel Braitenberg vehicle.** Val_Vehicle wires every sensor to one servo.
  For the classic vehicles (fear, aggression, love, exploration), each wire needs a
  "which wheel" step (left / right / crossed). The face could name the vehicle's
  "emotion".
- **More M5 units** (each Matrix + Motion has three Grove ports):
  - U021 Light (photoresistor): analog on the white wire, on/off on the yellow
  - U175 Reflective IR: analog on the white wire, on/off on the yellow
  - U144 Key: button on the white wire, one SK6812 LED on the yellow
  - **PbHub (U041) to look into:** an I2C hub (STM32, 0x61) with six ports that reads
    on/off and analog pins for the ESP32. If it works as described, the Light Unit,
    Reflective IR and Key could join many sensors on one robot (it could even sit on
    a PaHub channel). Unverified: which channels read analog, and whether it can drive
    the Key's SK6812 LED. Would need its own class.
  None of these are I2C, so they can't be detected; a fixed port layout
  (A = light, B = IR, C = key) avoids a setup step. Port B's analog needs the white
  wire on G33: check on the hardware.
  Built (2026-10) for the Reflective IR (Port B, analog, calibrated) and the Key
  (Port C, LED shows the wire colour), in all three sketches: assumed when no I2C
  sensor answers there, confirmed or switched off in setup. The U021 Light Unit is
  not done yet.
  Correction (2026-10, from the robot): on Port B the IR read binary and inverted
  (G33 gets the digital output; the analog wire is on G23, no ADC). And assuming
  units that may not be there made setup ask about them every time, which breaks
  "setup only asks about what is plugged in". Proposed instead (waiting for a
  decision): detect the IR by testing its pin (an empty pin follows the ESP32's weak
  pull-up / pull-down, a unit holds it), on any port, analog where possible, digital
  otherwise; the Key joins when it is first pressed.
- **PaHub support**: done in Val_Field (2026-10): a port answering at 0x70 is a hub,
  and a sensor's place is "port + channel" (`Port::channel`, `I2CBus::use`). Still
  capped at 3 sensors, the setup screens' limit. Not yet in Val_Vehicle.
- **Fixed arbitration / subsumption ("Val Brooks")**: behaviour layers in a fixed
  hierarchy; the highest one that wants control drives the wheels. Display (mocked
  up 2026-10, not built): one row per behaviour, top row = top of the hierarchy.
  Left pixel: red = push/avoid, green = pull/approach; a dark gap; then 3 pixels in
  the behaviour's colour: light = yellow, distance = purple, collision = white,
  cruise/wander = blue. Rows not in control are steady; the row in control sends
  spikes left to right at the average wheel rate (|L| and |R| averaged, x 10 per
  second). No wheel information otherwise (decided: not needed).
  Wander: every 200 ms roll a D6 for one primitive: straight forward, straight
  backward, arc forward left, arc forward right, arc back left, arc back right (no
  rotations). Its left pixel is green when the primitive goes forward, red when
  backward, and keeps showing its current roll even when another layer has control.
  Built (2026-10) as `firmware/Val_Brooks/`, a test bench: uncomment one TEST_ line
  for one of six two-behaviour hierarchies (escape left / escape right collision,
  avoid / approach object, avoid / approach light, each over wander) or the full one
  (escape front collision -> avoid object -> approach light -> wander). Collisions
  from bump switches or the IMU (INERTIAL_COLLISION flag). No setup screens yet:
  thresholds and pins are settings in the sketch. Not yet run on the robot.
  The behaviour display can be switched off (long press; SHOW_LAYERS_AT_START for
  how it begins) for an ethology exercise: watch the robot and work out its
  hierarchy from behaviour alone.
- **ANNs**: a later paradigm, after vehicles, fields and subsumption.
- **Saving**: `SAVE_SETUP` (Preferences/NVS) exists but defaults to off.

### Hearing: the Mini PDM microphone (2026-12-07)

Owner, 2026-12-07: "I have the mini PDM units ... explore filtering out the high
frequencies of the servos and determining what nuances can be leveraged for
behaviors."

**Built (not yet run on the robot):**
- `shared/MicSensor`: an SPM1423 on I2S unit 0 in PDM mode, 22050 samples a second.
  Raw reading = (dB below the loudest + 90) x 10, so 0 is silence and 900 the loudest.
  It goes up at once and comes down over a few readings. A steady-offset high-pass, then
  a low-pass at `MIC_LOWPASS_HZ`. In Val_Vehicle with `MIC_PORT`; Val_Field and
  Val_Brooks don't have it yet (to offer the owner; not done unasked).
- Host test `vehicle_mic`: a 200 Hz hum and an equally loud 4000 Hz whine. The whine
  reads about 42 dB quieter after the filter, which is the point of it. The test checks
  the arithmetic only; the real servos' pitches are unknown.
- `tools/Mic_Test`: measure first. Five bands (125, 300, 700, 1600, 4000 Hz) per wheel
  speed, a sweep table on Serial (`s`), and a learned noise print per speed that the
  bands view takes away.
- Setup pictures QUIET (flat bars) and LOUD (tall bars), in purple: **provisional**,
  for the owner to choose.

**Open, for the owner's measurements:**
- Where the servos' noise actually sits. A continuous servo's motor and gears may
  well reach down into a few hundred Hz, so 400 Hz may be too high a cut-off (a guess;
  Mic_Test answers it).
- Whether the pins and `ONLY_RIGHT` are right (medium-high and medium confidence), and
  whether the "is it there?" check ever rejects a real microphone in a very quiet room.

**Nuances worth building behaviours on** (ideas, none built into Val's sketches yet):
1. **Loudness below a cut-off:** what Val_Vehicle uses now. Hear-and-approach or hush
   (a + or − wire), as with light.
2. **Sudden sounds (onsets):** this moment much louder than the last second. Steady
   servo noise is ignored by design, because the average gets used to it. A clap could
   be a startle (a Vehicle 4 step neuron, or Brooks' escape layer), or a count of claps
   could be a command.
3. **One pitch:** a Goertzel detector at one frequency, as in Mic_Test's TONE view. A
   buzzer or whistle as a "mate's call": Barbara Webb's robot crickets did phonotaxis
   to a calling song with very simple wiring (high confidence on the history). One ear
   per module makes left/right comparison possible: the Vehicle 2 pattern with sound.
4. **The rhythm of a sound:** crickets prefer their own species' syllable rate. Val
   could prefer pulses at one rate (onset intervals) over a steady tone.
5. **Knowing its own noise (efference copy):** a cricket's brain tells its ears when it
   is about to chirp, so it doesn't deafen itself (Poulet & Hedwig, 2006; high
   confidence). Val knows its own servo command, so it can subtract the noise print for
   that speed (Mic_Test's hold-2 s). This could make a waypoint about predicting
   yourself.
6. **Hearing itself as a sense of motion:** the reverse use. The servo noise level
   tells Val whether its wheels are turning or stalled (pushing against a wall). Not
   tried.

**IMU and microphone together: collisions and stalls (idea, owner, 2026-12-07).**
Neither sense alone is enough so far. The IMU called a JOLT only at top speed (0.6 g
is too high for slow bumps; see *A safety reflex from the IMU*), and the microphone
alone can't tell a bump from a clap. Both are on the Atom, so together they need no port:
- **Collision:** an IMU jolt and a sudden sound (an onset, wide in pitch) within a few
  tens of milliseconds of each other. Each rules out the other's false alarms. A clap
  shakes nothing. The wheels starting shake Val, but Val knows it told them to (the same
  "efference copy" as the noise print). The microphone also times things more
  sharply: the IMU is read perhaps a hundred times a second, the microphone 22050
  times. A microphone pressed against the frame may hear bumps through the chassis
  better than through the air (medium confidence).
- **Stall:** the wheels are told to turn, but the IMU feels no rolling: no forward
  pull at the start, none of the small shakes of driving. The servos also sound
  different from their learned noise print at that speed, because a motor under load
  usually slows and its sound changes (medium-low confidence that this comes through a
  continuous servo's gears clearly). This is the frontier noted for the IMU: "I am
  driving but not moving".
- **To measure first,** each with its own tool: Mic_Test's sweep with the wheels free,
  then with them held still by hand at each speed; IMU_Test's jolt at each speed. Only
  then a combined tool, and after that a sense on a wire or a bottom layer for
  Val_Brooks.

**A tadro at waypoint 1? (owner's older idea, recorded 2026-12-07, nothing built).**
**Decided (owner, 2026-12-07): not waypoint 1.** If a tadro comes in, it is later, or
optional, or a side quest, so there is no hardware jump at the start: one wheel, one
sensor and one brain become two of each, which is the natural flow. Vehicle 1 and the
step to waypoint 2 stay as they are.
The V1 module rebuilt as a tadpole robot: one positional servo flaps a tail at a fixed
size and rate, and the stimulus sets the angle the tail flaps around, so a stronger
stimulus turns it harder. The idea comes from John Long's Tadros (Vassar; *Darwin's
Devices*, 2012), which copied the swimming tadpole larva of a sea squirt (medium-high
confidence on the lineage; check his papers for the exact rule). The trade-offs, as
given to the owner:
- **For:**
  - a jelly-like analog, which the robots lacked: a fixed rhythm with a bias, like a
    bell's pulse, before any neurons;
  - it puts Val in the water at the sea end of the map;
  - the sea squirt larva is a chordate, a cousin on the backbone branch of the cover's
    tree;
  - one sensor really can steer this way, turning while moving, harder or softer with
    the stimulus (klinotaxis), which is honest biology.
- **Against:**
  - water near a LiPo battery: it needs a sealed floating hull, adult supervision, and
    a tub or pool at home;
  - a positional servo, not the servo the wheel modules use;
  - the V1 module stops being the first half of the two-wheel Val, so waypoint 2
    starts with a rebuild;
  - Vehicle 1's lesson ("one sensor, one motor: faster or slower, no steering yet") is
    contradicted, so the step to two sensors at waypoint 2 needs a new reason (two
    sides steer directly, without circling).
- **Where it could go:**
  - as waypoint 1 itself: the map's shape holds, and Val comes ashore at waypoint 2;
  - as an optional side trip in the shallows, with Vehicle 1 unchanged;
  - later, upstream, as the lamprey of waypoint 8. Lampreys swim by a tail rhythm made
    by a small nerve circuit, and swim upstream to spawn (high confidence). But that
    waypoint is about layers, with two modules.

## Records

- **Port layouts settled (2026-10):** Val_Vehicle: Color or ToF in B, IR or Light Unit
  in A (a level, `PORT_A_UNIT`), Key in C. Val_Field: the same, no Key (off by
  default). Val_Brooks: ToF / Color pairs on a PaHub in B, left Key in A, right Key in
  C (`BUMPERS 3`). **Dropped** with this: the Reflective IR on Port B in Val_Vehicle
  and Val_Field, and the IR vehicle's "cruise" wiring (0.25 forwards, +/-0.5 when it
  sees something, so a - wire reverses). The IR on Port A is a plain wire, like the
  ToF. `ReflectiveIRSensor` still reads on/off on Port B, for Val_Brooks.
- **Val_Brooks with one Color Unit** (2026-10): the light behaviours compare its
  reading now with 0.2 s ago (a change of 15% or more counts). Getting brighter =
  "brighter on the sensor's side", darker = "the other side"; with the sensor on the
  left, approach turns left as it gets brighter. With a Color Unit on each side, the
  left/right pair takes over by itself. Untested on the robot.
- **Val_Brooks approach / avoid** now turn on the spot (0.2 s, toward / away from the
  stronger side) instead of steering while driving; escapes arc backwards to the hit
  side for 1 s (no straight part), or turn on the spot for 1 s when both sides are hit.

- 2026-10: correction. Val_Vehicle (the emotions change) compiled in the host tests but
  not in the Arduino IDE: `enum Wiring` was declared below the first function, and the
  IDE's automatic function declarations go above the first function. Fixed by moving
  it up; `tests/host/run.py` now checks every sketch for this.
- 2026-10: correction. Val_Field arcing right with no sensors looked like mismatched
  servos (trim in code, or a "drive straight" setup step, was proposed). It was the
  wheel position: servos moved from the rear to the middle of the chassis and it drove
  straight. Trim not needed for now.
- 2026-10: spike "branches" (paths merging toward the wheel) dropped for "lanes"
  (one column per sensor): the 5x5 matrix is too coarse for branches to read.
- 2026-10: progress kept only in one browser rejected for the web guide (lost when a
  child moves between machines).
- 2026-10: DFRobot Gravity sensors explored and dropped (see `docs/hardware.md`).
- 2026-10: setup now opens with 0.5 s of white static and tunes back into the face
  afterwards (`Static.h`, `Face::tuneIn`). Mock-ups were made on a design canvas
  before coding.

## Waypoints 3 to 8, basic form (2026-12-03)

The owner asked for the basic form of every waypoint up to the ethology one before the
week's usage ran out. Built in `web/guide/content/waypoints.js` (words) and
`web/guide/stops.js` (layout, one generic file instead of one per waypoint), using
`waypoint.js`'s pages, so later waypoints only add content.

- **What is real:** the steps, the ranking with its nudge and answer, the predictions,
  the trials, the cards to flip, the Field Entries and badges, the map's places and
  routes, the checklist rungs. Waypoint 3a and 3b's Try windows run the two-module Val
  with − wires (`tray.js` gained a − wire for two eyes: more light, less push, and Val
  stops near the lamp; the box in 3a is drawn as the lamp). Waypoint 8's ethogram tallies
  acts for the fish and a hidden Val, and shows each column's time budget as a bar.
- **Placeholders:** the watch windows show a still drawing ("the moving window comes
  later"); each part's build is one spread naming what changes, with no steps; the stories
  and place names are in [brackets]; waypoint 5 has no creature (a question-mark badge, no
  checklist rung); the nine new cards (Calm, Choosy, Decisive, Torn, Moody, Startled, Shy,
  Hungry, Bored) are placeholder names, their fronts' paths are drawn to show the
  behaviour rather than simulated from a wiring, and their backs show a dashed "?" for
  the inside; waypoint 8's hidden presets, hint ladder and face symbols are not in the
  firmware; habituation (waypoint 4) and the off switch for memory (waypoint 7) are not
  in Val's firmware.
- **Unverified on Val:** that same-side − ToF wires make Val come to a box and stay
  (medium confidence); that the Color Unit sees blue tape from Val's height (medium);
  that pure crossed − visits a lamp and leaves rather than passing by (medium, from the
  simulation only).
- **Map spots** (placeholders until the redraw): Tide Pools on the lower shore, the Ridge,
  the Dry Plain in the lower-right grassland, the Forest Floor under the mountains, the
  River Mouth where the river meets the sea.
- **Corrected:** the map's waypoint-3 teaser ("Something out there can stay…") is gone:
  every waypoint now unlocks by one rule (reached once the one before is done; open once
  its pages exist; "coming soon" otherwise).

**Moving windows (2026-12-03, owner: "implement as much as possible with the existing
waypoints"):** `web/guide/scenes.js` gives every Watch and Try page of waypoints 3 to 8 a
moving window, as `tray.js` does for 1 and 2 (W.tray picks a Tray or a Scene by name;
content names them with a part's `who` and `valScene`). Each rule was tuned by running it
headless (numbers from those runs, not from the robot):
- creatures: the roundworm reaches its food and stays (all its time near the food after
  8 s); the hummingbird flies flower to flower; the earthworm turns from the light and
  slows on the damp (about 40% of a 30 s run on the damp, counting the trip there); the
  sea hare's gill pulls in less each drip (1.00, 0.71, 0.51 ... 0.10 by the tenth),
  shown as pencil marks; the toad snaps at the worm and the beetle, ignores the fly, backs
  off from the boot; the tick does nothing as a deer stops short (smell 0.3) and drops when
  one comes close (0.6, its threshold, shown on a gauge); the ant goes round the rock
  with its pull, push and their sum drawn; in 6b it ends between the sun's and the
  landmarks' way home; the roundworm at waypoint 7 dwells, keeps dwelling six seconds
  after the food is gone, then roams; the jawless fish swims, turns, feeds, and darts
  once when a heron's shadow passes.
- Val (two modules, rules after `Connection.h` and `Neuron.h`): 3c stops on the blue tape
  about half the time; 4's swerve is drawn as a pencil mark each run, smaller each time
  (its wire's strength x0.55 per use); 5a circles the lamp (crossed, against-the-wire
  neuron at level 0.4; settles at about 95 px after a few loops; only with a sideways
  approach: head-on it comes in and leaves, which may well happen on the robot too);
  5b sits until the lamp's dashed ring reaches it, then goes for the lamp; 6a goes round
  the box to the lamp; 6b stops between the two lamps; 7 drives on after a one-second
  flash (a neuron with selfWeight 1.2 holds itself on, as `Neuron.h` says); 8's hidden
  Val has bump over box over lamp over wander.
- Still placeholders: the builds (need drawings from the CAD), stories, place names,
  footnotes. The habituating wire is still not in the firmware.

**Correction (2026-12-03):** the earthworm's Val was written as "light −, damp +". Each
module drives its own wheel (same side), so a − light wire would turn Val toward the lamp
and slow it there, and a + damp wire would speed it off the tape: the opposite of an
earthworm. It is light + (Afraid of the light) and damp − (slow, so it stays, on the
damp), matching the Look inside cards (Afraid, In love). Fixed in the guide and
`web/OUTLINE.md`.

## Behaviour cards beyond Braitenberg (2026-12-03)

The owner asked what had been recommended for Vehicle 4. Nothing had: the outline's
creature table lists waypoint 5 as "none", and the only earlier suggestion was one
table cell ("moth-like threshold flyers? open; perhaps a predator that ignores small
prey"). The owner's source collection has no source on Vehicle 4. Candidates offered,
from general knowledge: the tick (von Uexküll: waits, then drops at a threshold of
butyric acid; high confidence), the moth's two-threshold escape from bats (Roeder;
high), the toad's prey size preference (Ewert: snaps at the right size, ignores smaller,
avoids larger; medium-high), the roundworm's thermotaxis (moves to its grown-at
temperature and tracks along it; high, but the roundworm is already used twice), a
lizard's basking (medium-high).

**Decided (owner, 2026-12-03):**
- Waypoint 5 is two parts: 5b the tick (Vehicle 4b, threshold) and 5a the toad
  (Vehicle 4a, favourite size). Not yet put in the guide.
- One card mechanic for the whole journey: "The front shows the behavior. The back
  shows the mechanism." Fronts are hand-drawn cartoons of behaviour (as the Braitenberg
  cards were simplified from wiggly simulated paths). Words carry intentionality, which
  strengthens Braitenberg's thesis, not necessarily emotion.

**Proposed, waiting for the owner** (`web/mockups/guide/behaviour_cards_v2.html`):
Patient (tick; back: a step graph), Picky (toad; a bump graph), Unimpressed (sea hare;
the same wire thinner each time), Torn (desert ant; arrows adding), Hopeful (roundworm;
a cell feeding itself), and for waypoint 8 no new kind of card: earlier cards stacked,
the top one winning, its back the layers with suppression marks. The nine placeholder
cards now in the guide (Calm, Choosy, Decisive, Torn, Moody, Startled, Shy, Hungry,
Bored) are to be replaced once these are settled.

**Owner's revisions (2026-12-03, same day):**
- Patient and Picky make sense; kept.
- Unimpressed was confusing: now **Cautious** (habituation). Its front shows the same
  source met again and again: a wide berth the first time, narrower each time after.
  On Val the source is put back in its way each time (otherwise Val drives on), and Val
  comes increasingly in line with it. For the sea hare: pulling its gill in less and
  less. Its back: one wire, bold green at the sensor, fading and thinning to the wheel
  (owner's idea; the owner was not thrilled with three wires side by side).
- Torn is now **Equally attracted**: the potential field's base names are Push and
  Pull, or **Attracted** and **Repulsed**, and the phrasing stays close to the control
  metaphor.
- Hopeful is now **Persistent** (a neutral-to-optimistic Stubborn).
- Subsumption: arrows from top to bottom (the usual drawing), with the S kept as
  "S for subsumes, or suppresses", not "switches off".
- Decided (owner, 2026-12-03): the revised cards look good; the mechanism drawings will
  be tested with other people. Waypoint 8 uses earlier cards in a stack: "You're
  introducing a new schema; not having to worry about new behaviors too makes it easier
  and makes it clear what the focus is." Attracted and Repulsed are introduced before
  Equally attracted; whether in waypoint 6's own parts or earlier is open.
- Decided (owner, 2026-12-03): waypoint 6 is split, "one creature, 2 basic responses,
  followed by 1 more complex response", and the other waypoints as proposed.

**In the guide (2026-12-03):** the nine placeholder cards are gone; `content/cards.js` has
the seven new ones, `cards.js` draws their fronts (`FRONTS`, hand-drawn, not simulated)
and backs (`MECH`). Waypoint 5: 5a toad (Picky; Val circles a lamp with a favourite
level), 5b tick (Patient; a lamp brought slowly closer, Val still until the threshold).
Waypoint 6: 6a the ant home round a rock (Attracted and Repulsed both well suited; Look
inside flips Attracted beside Aggressive, "the same behaviour can come from different
insides"), 6b the ant between the sun's way home and the landmarks' (Equally attracted;
two lamps). Waypoint 4: Cautious; its trial puts the same box back in Val's way five
times. Waypoint 7: Persistent. Waypoint 8: the layers hand is Afraid, Repulsed,
Aggressive, Explorer (close to Val_Brooks' escape, avoid, approach, wander). New art:
`creatures/toad.svg`, `tick.svg` and their stickers; a checklist rung for waypoint 5.
Still placeholders: stories, place names, footnotes, watch windows (stills), builds.
Unverified on Val: the habituating wire does not exist in the firmware yet; the 4a orbit
(medium-low confidence); two equal lamps may trap Val between them (a potential field's
local minimum; noted in 6b's grown-up box).


## Waypoint 6: a more faithful desert ant (future; noted 2026-12-26)

The owner kept the desert ant at waypoint 6 (2026-12-26), with disclaimers: Val imitates
the result of the ant's navigation, not its mechanism. What the real ant uses, and how close
Val can come:

- **Home arrow (path integration).** The ant keeps a running vector home from a sun and
  polarised-light compass plus step counting; nothing out in the world gives off "home".
  Val at 6 gets the same arrow from a lamp (sensed, outside). **More faithful, later:** Val
  keeps its own home arrow: heading from the Atom Matrix's motion sensor (the BMI270's gyro;
  `firmware/tools/IMU_Test/`), distance from wheel speed x time, summed as Val drives; the
  field then pulls along that internal arrow. Needs measuring first: gyro drift over a run,
  and how far wheel time misjudges distance (the two servos differ; `docs/measuring-val.md`).
  Confidence it holds over a metre or two: medium-low. Could be an optional extra page at 6,
  or a later waypoint.
- **Landmarks (view matching).** The ant compares what it sees with a remembered view. Val
  can't; any second pull is a stand-in.
- **Cue weighting.** The ant averages its cues, each weighed by how reliable it is
  (Wystrach, Mangan & Webb 2015). Val can show this with two pulls of different strength.
- **Systematic search** when the home arrow runs out and there is no nest: a switch of
  behaviour, closer to waypoint 8's layers.
- **Trail-following ants** (wood and garden ants: two antennae comparing scent left and
  right) fit waypoints 2 and 3 (crossed wires), not 6. Desert ants lay no foraging trails.

## Waypoint 6: polarised cues (idea, pinned 2026-12-26)

The owner's idea for 6b's two cues (the sun's home arrow and the landmarks): two lamps,
each behind a linear polarising filter, the two filters crossed; each sensor behind a filter
matching one lamp, so it reads mostly that lamp. Room light, unpolarised, reaches both
equally (the calibration's low point takes it out). It echoes the ant's real sense: desert
ants read the sky's polarisation pattern for their compass (the dorsal rim area; Wehner;
high confidence), though they take a bearing from it rather than head toward a light.

- **Four sensors**, facing outward (upward ones see ceiling bounce, which scrambles the
  polarisation): a left and right pair per lamp, so the field can steer. On one Atom: a PaHub
  with four DLights, or a passive Grove splitter in Ports B and C with a DLight and a Color
  Unit (clear filter) on each (different addresses). Neither tried on Val (medium confidence).
- **Filters:** cheap linear film usually blocks well over 90% crossed (medium confidence); a
  lamp's filter dims it by over half, so an LED torch (a bulb heats the film). Not cinema 3D
  glasses (circular polarisers).
- **Glare:** shiny floors reflect polarised light into the wrong sensor; matte floor, lamps
  low and aimed at Val (medium-low confidence until tried).
- **For the guide:** turn one lamp's filter a quarter turn and its pull moves to the other
  pair of sensors; Val changes its mind with nothing else moved.
- **Bench test first** (logged in `docs/val-testing-log.md`): a DLight behind film, an LED
  torch behind film, lined up then crossed; under a tenth crossed means it works.

Waypoint 6 otherwise waits: body decided (the same two-module frame, one Atom and Motion
driving both servos); sensors, setup screens and the simple W6 sketch not decided.

## Waypoint 7: a fading memory, Vehicle 5 as a side trail (decided 2026-12-26)

**The main waypoint (owner, 2026-12-26):** the roundworm keeps dwelling for a while after
the food has gone, then roams. Its "while" is mostly a memory that **fades** (local search
after leaving food: turning stays frequent, then fades over about 15 minutes; Gray, Hill &
Bargmann 2005; dwelling states set by serotonin, Flavell et al. 2013; medium-high confidence),
not one that holds until something switches it off. So Val's version is **one new feature on
waypoint 5's nerve cell: it listens to itself a little**, not quite enough to hold, so once
on it stays on for a while and fades. The owner: "Fading memory is one new feature added to
the recently introduced nerve cell."

**Vehicle 5 as an optional side trail, beside the creature report** (owner's draft words):
"The real roundworm works pretty similarly to the self-talking nerve cells we just saw.
This pair of cells (one per side of Val) is close to Braitenberg's Vehicle 5, which has
another sense that may interrupt the Persistent behavior. To see what Vehicle 5 looks like,
[DO THIS]." An option, not a requirement: "Not everyone will explore it; some might." It
reuses the 2026-11 design (*Memory's off switch*): the cell listens to itself enough to
hold, and another wire switches it off. That fits the worm's occasional switch by a sense
(oxygen, danger) rather than its main fading.

**Food and dwelling (owner, 2026-12-26):** the food is **a patch of blue tape**, read by a
Color Unit on each half **looking down** (as 3c's damp ground): closest to the worm's lawn of
bacteria. **Dwelling is slowing down**: the cell slows the wheel (a − wire, as the
roundworm's at 3a), so on the tape and for a while after Val crawls, and when the memory has
faded it speeds up into long runs. Turning comes only from the two halves differing; no
randomness in the student code. Then the W7 sketch (the W5 sketch plus the
cell's self-listening, marked NEW AT WAYPOINT 7) and the guide's pages.

## Waypoints 6 and 7 swapped (owner, 2026-12-26)

The owner: the fading memory "might make a better W6, as it follows more directly". It is
one new feature on waypoint 5's nerve cell, with the same two-module body; the potential
field changes the body (one Atom, two wheels) and the whole way of steering, and sits better
just before waypoint 8's layers, which reuse its Repulsed card. So: **6 is the roundworm**
(the Forest Floor), **7 the desert ant** (the Dry Plain, its parts now 7a and 7b). The places
stay where the owner drew them; the route now runs Ridge → Forest Floor → Dry Plain, then back
west along the river to the River Mouth for 8. The checklist's "remembers" is rung 6, "is
pulled and pushed" rung 7. **Entries above dated before this use the old numbers**: in
*Waypoint 6: a more faithful desert ant* and *Waypoint 6: polarised cues*, read 7 for 6; in
*Waypoint 7: a fading memory, Vehicle 5 as a side trail*, read 6 for 7. The roundworm's
pages still describe the old plan (a cell that holds, the off switch "designed, not built",
a lamp flash) until they are rewritten for the fading memory and the blue tape.

## Waypoint 7: the desert ant's sketch (2026-12-27)

Correction (owner, 2026-12-27): the electronics go in the middle. The joined frame has a
segment with a Motion Base mount; one Atom on one Motion sits there, and the side modules'
Atoms and Motions come off (the first wording kept the left module's Atom and ran the right
servo across to it). The wheel directions (-1 / +1) assume the side servos still face in.

Written: `firmware/waypoints/W7_Field/`, a new plain sketch (not Vehicle 1's with lines
changed: the steering is new). One Atom, two wheels (S1 left, S2 right, directions fixed
-1 / +1 as the v31 servos face in). Each port is an arrow's direction: B left and C right at
45°, A ahead. Arrow = sign × felt; the sum's forward part sets both wheels
(`CRUISE` 0.25 + `FORWARD_GAIN` 0.6 × forward), its across part turns (`TURN_GAIN` 0.8),
as `Val_Field` and PAW's Field Trip do (looked at, not copied).

ValBox: a third wire (`wireSign3` etc., `useThirdSensor`, `valIsBusyWithThree`,
`showValWithThree`), and `useTwoWheels()`, which skips the mount screen and shows both wheels
in the spikes. A weak `wheelDirection` so a two-wheel sketch needn't define it. + / − / x are
reused as pull / push / off, as `Val_Field`'s setup already does, so no new look.

Caught by the host build: constants used in `loop()` must sit in the main tab (the IDE joins
it first), so LEFT / AHEAD / RIGHT live there, not in Senses.

Open, for the trial: a head-on push stalls Val (the test's 30–34 s: wheels 0.13 / 0.13,
pushed back but not turned); the guide's pencil note says to put the lamp to one side of the
box, PAW's finding. Whether Val needs a small built-in turn bias near a head-on push is left
for the real trial (medium confidence it will be needed with a square box).

## Waypoint 8: decisions so far (2026-12-27)

- Waypoint 7 keeps **no turn bias** (owner): "I want to keep behaviour as honest as possible.
  I can experiment with the body of the robot and the environment." The head-on stall stays
  as it is; recorded so it isn't added later as a fix.
- The bump (Afraid, the top layer in the guide's example) comes from the **Atom Matrix's own
  IMU**: a jolt, its side from the sideways part. No port, so waypoint 7's body (DLights B / C,
  ToF A, one Atom in the middle) carries over unchanged. Unknown: the plain-code way to read
  the BMI270 (or MPU6886 on a v1.0) without the SparkFun library; `tools/IMU_Test` uses the
  library.
- **Explorer** at the bottom is exactly 3b's wiring (DLights crossed −), not Val_Brooks'
  wander: an earlier card, as the guide promises.
- **A new plain sketch, `W8_Layers`**, in the waypoint style, reusing W7_Field's two-wheel
  Wheel and three-port Senses.
- Open: where the hidden order is chosen. The owner asked for examples; mock-up
  `web/mockups/setup/w8_hiding_mockup.html` compares one line in the sketch, presets in the
  sketch picked by a number on Val (recommended), and each layer set on Val by a secret way
  into setup.
- **Superseded the same day** (owner): no hidden presets. "A set of constraints for what
  behaviour may go where and a RNG to determine order within those constraints." Val draws the
  order itself (`esp_random()`, the ESP32's hardware random numbers; high confidence), so it
  is in no code and nobody knows it, the grown-up included, until Val shows it.
  - The one constraint the logic forces: **Explorer at the bottom** (it always fires, so a
    layer under it would never drive). The rest is a choice: **levels by layer count**, easy
    draws 2 of Afraid / Repulsed / Aggressive, hard all 3 (6 orders).
  - **A new draw at setup, on request**, and remembered, so a restart doesn't reshuffle it.
  - **The answer is shown on Val, colour-coded** (owner: avoids Atom-to-browser
    communication): one row per layer, top first; column 0 the sign (red away, green toward),
    columns 2-4 the colour of the sense that sets it off, as Val_Brooks: bump white, box
    purple, lamp yellow, Explorer blue. The guide's cards stay colourless (one ink, one pip),
    so the colour belongs to the sense; the reveal page gives the key.
  - While driving, Val shows only its face or spikes, never the rows.
  - Mock-up of the last setup screen (keep / new easy / new hard / show the answer, chosen by
    a dot on the bottom row): `web/mockups/setup/w8_mystery_mockup.html`. The hiding mock-up
    (`w8_hiding_mockup.html`) is kept as the record of the options dropped.
- **Changed the same day** (owner): "the Explorer should not be revealed ... there should be
  a pure straight cruise option and every layer must be guessed." So the bottom layer is drawn
  too, from the two that always fire: **Explorer** (3b, away from light) or **Cruise**
  (straight ahead, steady); only one, as anything under an always-firing layer never drives.
  Easy: 3 layers (2 cards + bottom, 12 stacks); hard: 4 (3 cards + bottom, 12 stacks). All
  rows grey until the answer. Key: Explorer yellow with red (the lamp, away), Cruise blue with
  green (no sense, forward). Mock-up updated.
  - To be decided: Cruise slower than Explorer's speed in the dark (it runs at full speed
    there), so the two can be told apart even with no light about; otherwise, with
    Aggressive above it, Explorer only shows itself in dim light below Aggressive's level.
- **Changed again, 2026-12-28** (owner): emulate PAW's Robot Ethology (`games/ethology/hub.py`,
  read, nothing copied): the app tracks everything and the guesses run on the physical robot,
  with a timer, then Continue. So **the notebook builds every stack**: it draws the mystery
  (same rules) and the child builds each guess there. **Real or simulated Val, chosen in the
  notebook**, both allowed.
  - **Flash once, then send stacks**: W8's firmware is uploaded once (downloaded, or straight
    from the notebook); after that the notebook sends each stack over USB (Web Serial, Chrome /
    Edge on a computer) and Val runs it. Fallback for other browsers: a downloaded sketch with
    the stack in it. **The mystery is written there only as a number** (decoded while Val
    runs), so its order isn't legible; a guess is written plainly. This drops "no Atom-to-browser
    link" for waypoint 8 only, and drops Val drawing its own order and the on-Val answer
    screen (the mystery mock-up keeps the record).
  - **A run lasts at least a minute** (PAW's minimum-time bar): the timer counts up, Continue
    lights at 60 s.
  - **Feedback: correct or incorrect** (owner). Multiple guesses, **at least three**, no
    maximum; after three the explorer may give up and see the answer.
  - Still open: the notebook pages' look (mock-up first), Cruise's speed, what Val's face
    shows while a stack runs (it must give nothing away).
  - 2026-12-28: firmware written (`W8_Layers`: Cruise 0.5, below Explorer's full speed in
    the dark; Val's face Unsure while it waits for a stack, Neutral while it drives). The
    notebook flow as a click-through mock-up, `web/mockups/guide/w8_experiment.html`, with
    real Web Serial; the mystery's number decoded the same way in JS and in the sketch
    (keep the two in step). Not yet in the guide: waits on the owner's look at the mock-up.
    The simulated Val for this flow (two windows, the mystery and the guess) isn't built.
  - 2026-12-28, the owner: test W8 in its entirety on the real Val, from a laptop, before it
    goes into the notebook. Built for that: the bench (`tools/w8_bench/`), the session plan
    (`docs/w8-bench-test.md`), and checks without Val (`tests/w8/`). The firmware gained
    `ASK` (who's there; never which stack), a `ready for a stack` line, and refusals of
    unknown cards. Found here: the most likely real trouble is Val restarting when the browser
    opens the port (many ESP32 boards do; medium-high confidence for the Atom): the bench
    and the notebook must wait for the ready line; the bench tries holding the reset lines
    low. Not checked: every pair of cards against each other in code (the host story covers
    the key ones; the bench session covers the doubtful pairs on the floor).
  - 2026-12-30, the low-risk parts before the bench (owner: those that serve the physical
    development too). **Digital Val runs the firmware's cards**: the guide's `val-layers`
    window had rules of its own (it turned away from the box, wandered, spun at random after a
    bump); now it uses the sketch's twin, at Val's real speed. The world round it is partly
    guesses (wheel spacing, sensor places, the lamp's fall-off, what counts as a bump).
    **Build page** `setup-8`, between the ethogram and the layers.
    - **Study** (`tools/w8_bench/mystery_study.js`): all 66 easy pairs and all 66 hard pairs can
      be told apart, but some only by setting Val down where it feels two things at once
      (beside the lamp facing the box; beside the lamp, then a knock), or by a side knock near
      the box. The guide's hints should lead to these tests.
    - **Open: "nothing near" is too far** (owner, 2026-12-30: decide after the bench). With nothing ahead the ToF counts as
      2000 mm, so Repulsed drives from 1.6 m and stops 1.2 m short, of a wall as well as a
      box. Holding the box about 40 cm away at the small square fixes it with no code; the
      bench plan tries that. The other way is a farthest distance in the sketch. Waypoint 7
      has the same setup, so its push also starts that far out.
    - Waiting for the bench: the layers page, its hints, the Try page, the cable.
    - Not in the window yet: a way for the child to knock digital Val (it only bumps the box and the rim).
  - 2026-12-31, how the notebook reaches Val: the owner prefers something self-contained,
    between USB with the IDE and a card tap or wireless; is fine with assuming a laptop or
    desktop, and with **BLE**; asked for isolated sketches to compare BLE, a picture code and
    light (`docs/link-test.md`). W8's own cable code is unchanged until that is tried. Ideas
    noted: the notebook loading the program onto Val itself (USB, once, from the browser); Val
    holding both the mystery and the guess, a press swapping them. In the mock-up "join" is
    pretended, which confused: the real page must only say joined once Val answers.
  - 2026-12-31, tried on Val, the owner: "I prefer NimBLE most. Light was OK. I got used to the
    Pictures, but they're not great." So **Bluetooth (NimBLE)** is the way; light and pictures
    are set aside (the sketches stay as tools). W8's cable code is to be replaced by Bluetooth
    when the cards are settled, so the firmware changes once.
  - 2026-12-31, the owner's notes on the two-round mock-up. **Decided:** the order of pages; the
    number of layers is shown ("for intended age, probably fine"); notes reviewed while guessing,
    going back to test more, and side by side are good; the page order ends with both insides;
    the page says where W8_Layers is; no "grown-up's job". The words: a jawless fish chooses by a
    **hierarchy**; the stimulus found first in the ranking wins; a stack of cards, each saying
    WHAT to do and WHEN; buttons "Experiment with Mystery Val" and "Guess Val's Hierarchy".
    Then **WHEN, not WHY** (the
    statement form is what is used, and it is more natural), and "The first card whose WHEN is
    happening now wins, and the fish does its WHAT." Dropped: "the stimulus that feels most
    urgent", which could be read as the strongest one winning, not the highest ranked.
  - 2026-12-31, **built** (the owner had joined Val on its battery from across the room "with great
    success"): the seven cards, 64 mysteries, Bluetooth in `W8_Layers` (`src/ValRadio`, only this
    sketch, so the other waypoints need no new library) and `web/brain/valLink.js`. The cable
    commands stay as the backup. **Still to do:** the bench session; then the guide's own W8
    pages, still the old design. `w8_experiment.html` is replaced (its numbers are the old ones).
  - 2026-12-30, the owner, after walking through the guide's W8 pages: they are "a confusing
    and awkward combination of old and new design" (setup screens with no program named or
    reason given; ranking exactly the right cards; a Try it that repeats the testing; a Look
    inside with three fixed cards). Correction: putting the build page into the old order
    (same day) made this worse. **New shape (owner): two rounds of the same exercise**, first
    the fish, fully controlled, which teaches the game; then Val; then look inside with
    **both sets of cards, clearly labelled**. Also wanted: **red herrings** ("an ethologist
    doesn't get a list of these and only these behaviours"), and draws that are random within
    rules. Logistics to be confirmed in the mock-up.
    - Proposed cards (not in the firmware): Afraid of the lamp (2a) and In love with it (3a)
      beside Aggressive; the bump card renamed **Startled**, as Afraid already means 2a.
      Rules: one card for each sense, any order; Explorer or Cruise at the bottom: 28 easy
      and 36 hard stacks, 64 in all.
    - Checked in simulation: all pairs within a level can be told apart (378 and 630), some only
      with Val set down right at the lamp. **Dropped:** In love as a bottom card: any lamp
      card above it hides what makes it differ from Explorer (20 pairs unsolvable).
    - Changing the cards means new mystery numbers in the sketch and its twin: do it before
      sections 4 to 6 of the bench plan; sections 1 to 3 don't depend on it.

## Val's Workshop (idea, 2026-12-30)

**The owner's idea.** After the waypoints, a place to take what you have learned and make
something new with Val, whether inspired by an actual creature or otherwise. The owner will
flesh it out when it is time; nothing is designed or built.

**Where it sits (owner, 2026-12-30):** it is where you go after the Expedition: the free
play that follows the more structured Val's Expedition. (The workshop was taken off the map
on 2026-12-07, when it was a place at the start of the journey; this is a new role for the
name.)

**Open question, saved for later (owner, 2026-12-30):** does the Workshop open only when the
Expedition is finished, or can a child use it earlier, with just the cards met so far?

**Notes from a first conversation (Claude's suggestions, none decided):**
- By waypoint 8, brains have been combined in three ways, which children may mix up:
  *change* a signal on its way (the supply, cell and memory of waypoints 4 to 6), *blend*
  pulls by adding them (7, the field), *choose* one to drive (8, the layers).
- One possible shape: a stack of layers, each a sense, a rule and at most one cell.
  Blending happens inside a layer, choosing between layers. Start from an ethogram, turn
  each act into a card, order them, predict, run.
- Val should show which layer is driving (the opposite of waypoint 8's mystery).
- To settle: whether a waiting layer's memory keeps fading; whether a layer holds the
  wheels briefly, so Val doesn't dither; what to say about cards that always want the
  wheels (Explorer, Cruise), which block everything below; Afraid, which is a turn away in
  Vehicle 2a but a timed backing away in waypoint 8.
- Limits: it needs the one-Atom body; three ports and the Atom's own bump sense.
- Waypoint 8's way of sending stacks over USB without reflashing could be extended to it.
- A possible waypoint on the way: a cell inside a layer, such as a startle that wears off.

## After waypoint 8: evolution (idea, 2027-01-01)

The owner, thinking ahead, asked where evolution enters *Vehicles*, and asked for this to be
kept. The ideas are Claude's suggestions; none is decided.

**In the book** (from memory, to check against it): Vehicle 6, "Selection, the Impersonal
Agent," after Vehicle 5 (Logic) and before Vehicle 7 (Concepts). Vehicles run on a table; you
keep picking some and building copies. Those that fall off are lost, so those that stay on are
copied more. You work too fast to test or understand them, so mistakes creep in; most make a
worse vehicle, a few a better one. The point: good vehicles can appear that nobody designed,
and that even their builder can't explain.

- **Order:** `web/OUTLINE.md` has Vehicle 7 (the bee) at waypoint 9 and Vehicle 6 at 10, the
  other way round from the book. Vehicle 6 may follow waypoint 8 more naturally: there the
  child works out a mystery Val that someone designed; here, one that nobody designed.
- **Reusing waypoint 8:** a stack is a short list of cards, easy to copy with mistakes (a card
  swapped, moved, lost or added). Simulated Vals run on a "table"; the child loads a survivor
  into the real Val by Bluetooth, and tries to work out what evolved.
- **Toward the Workshop:** first you design a Val, then you let one evolve.
- **To settle:** what counts as falling off the table; whether `W8_Layers` stacks (at most four
  cards, and mysteries with one card for each sense) vary enough for anything surprising to
  evolve, or whether wire strengths should be copied with mistakes too. A quick simulation
  could tell.
- **Still open:** whether the first version of the Expedition ends at waypoint 8 and leads to
  the Workshop, with the bee and selection added later (Claude's suggestion).

## A carrier for the Val kit (idea, 2026-12-31)

The owner's idea: some kind of carrier for a Val kit, possibly in the style of a leg holster.
More thoughts to come from the owner; nothing is designed yet.

- **The Val kit** (what the carrier holds): Val's chassis parts, the electronics, the programming
  cable, and one or more flashlights.
- **A larger kit** that the Val kit goes into, with a notebook and possibly a computer.
- **Made by** 3D printing, possibly with fabric in places.

- **Mostly for travel.** The owner may provide a drawing later.
- **One version** could have a notebook built around an M5Stack touchscreen tablet, the Tab5 or
  an e-ink one, as an alternative to a computer. It could be dressed up to be THE notebook, as
  an option, or be something to take to students for workshops and the like. Both are out of
  stock (owner, 2027-01-01).

Still open (Claude's notes): does the box (for Repulsed and the ToF) go in one of the kits, or is
it found at home? The guide is a web page
made for a computer's browser, and such a tablet runs its own firmware rather than Chrome, so
that notebook would likely be a new program, not the guide as it is (confidence: fairly high,
not checked). It might talk to Val by the same Bluetooth lines as `W8_Layers`.
E-ink looks most like paper and is easy on the battery, but redraws slowly: good for pages,
cards and guesses, poor for the moving parts (the Watch scenes, simulated Val). The Tab5's
color screen suits those better.
