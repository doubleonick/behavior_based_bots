# Waypoint 8 on the bench: the session plan

Written 2026-12-28. For one session with the real Val and a laptop, before waypoint 8 goes
into the notebook. Each step says what to do, what to look for, and what to write down.
Write results in `docs/val-testing-log.md` (the `W8_Layers` row), and save the bench's log
(its **Save the log** button) beside them.

Already checked here, without Val (`python tests/w8/run_w8.py`, also run by
`tests/host/run.py`): the 24 mystery numbers make the same stacks in the sketch and in the
notebook; the bench page sends and receives over a pretend cable to the real sketch; it holds
a stack until Val is ready, and notices Val restarting as the port opens; Val refuses cards it
doesn't know, and never says which layer drives a mystery. What's left is everything the real
world decides.

## 0. Before Val is switched on

- [ ] Arduino IDE with the M5Stack board package (M5Atom), and the libraries **FastLED** and
      **SparkFun BMI270 Arduino Library** (Library Manager).
- [ ] Open `firmware/waypoints/W8_Layers/W8_Layers.ino` and **Verify** (compile only).
      *Look for:* any error. This is the first real build of W8 and of the BMI270 calls
      (`beginI2C`, `getSensorData`, `data.accelX`). Note the error text if any.
- [ ] Serve the repo so the bench can use the cable: in the repo's folder,
      `python -m http.server 8000`, then open `http://localhost:8000/tools/w8_bench/` in
      **Chrome or Edge**. (Web Serial needs `localhost` or https; from a file it may not work.)

## 1. Flash and set up

- [ ] Upload. Open the Serial Monitor (115200). *Look for:* `Bump sense: BMI270` (or
      `MPU6886` on an older Matrix: note which), `Waypoint 8: layers...`.
- [ ] **Before you set up: how far is "nothing near"?** (Added 2026-12-30: the simulation found this.) With
      nothing in front, the ToF counts as 2000 mm, so Repulsed takes the wheels about 1.6 m
      from a box **or a wall**, and Val stops about 1.2 m short. For this session, at the small
      square, hold the box about **40 cm** ahead instead of clearing the space: Repulsed then
      starts at about 34 cm and stops at about 28 cm. *Look for:* `nothing` near 400 in the
      `Setup done` line for wire 2. At the end of
      section 4, set up once more the usual way (space clear), run **Repulsed, Cruise** again,
      and write down how far from the box Val stops each way: **this decides the setup step
      for waypoints 7 and 8** (owner, 2026-12-30: decide after the bench).
- [ ] Val says hello, then setup: for each sensor (top-row dot left, middle, right), the moon
      or small square (nothing) then the sun or big square (full). *Look for:* no sign
      screens (+ / − / x); the setup ends with a check; then `Val: ready for a stack`.
      Val's face: Unsure, standing still.
- [ ] Type `ASK` (Newline on). *Look for:* `Val: W8_Layers, ready for a stack`.
- [ ] Type `GUESS 5 0 0 0` (Cruise alone). *Look for:* both wheels forward, straight, at half
      speed; the face Neutral. Then `STOP`: it stops, Unsure again.
- [ ] **Close the Serial Monitor** (only one program can hold the port).

## 2. The cable from the browser

- [ ] Bench: tick **hold the reset lines low**, **Connect to Val**, pick the port.
      *Look for:* `restarts seen` stays 0, and Val answers the ASK. Note it.
- [ ] Disconnect. Untick it, Connect again. *Look for:* does Val restart (hello on its face,
      `restarts seen` 1)? Note it. If either way restarts Val, the notebook must wait for
      `ready for a stack`, as the bench does; if only one way does, the notebook opens the
      other way.
- [ ] Send a mystery while Val is restarting, if it does. *Look for:* `queued until Val is
      ready`, then sent after `ready for a stack`.

## 3. The bump (the riskiest part)

Send the guess **Afraid, Cruise** from the bench. Val cruises.

- [ ] Knock it gently from the **right** with your hand. *Look for:* Val backs away for about
      a second, turning so its nose swings **left** (away). Then cruises again.
- [ ] From the **left**: nose swings right. From the **front**: straight back.
      If left and right are swapped: set `HIT_ON_RIGHT` to -1 in the Senses tab. If side
      knocks read as front ones: the sideways axis is wrong for the middle mount; find it with
      `tools/IMU_Test` and set `SIDEWAYS_AXIS`.
- [ ] Drive it into the box at cruise speed (Repulsed isn't in this stack). *Look for:* the
      crash counts as a bump.
- [ ] **False bumps:** leave it cruising a minute on the usual floor; send `STOP` and a new
      stack a few times (starts and stops). *Look for:* any backing away with nothing hit. If
      so, raise `BUMP_G` (0.6) a step at a time; if real knocks are missed, lower it.
      Note the value that works.

## 4. Each card on its own

**Wait (2026-12-30):** the cards may change (two more, and Afraid renamed Startled) once the
owner has chosen from `web/mockups/guide/w8_two_rounds.html`. Sections 0 to 3 can be done now.

Each over Cruise (or alone, for the bottom ones). A minute each; note anything odd.

- [ ] **Repulsed, Cruise**: toward the box: slows, backs off, cruises back in: a dance in front
      of it, but no turning away (the push is straight ahead: that is the honest card).
- [ ] **Aggressive, Cruise**: the lamp off to one side: turns toward it and speeds up.
- [ ] **Explorer** alone: in the dark, straight at full speed; with the lamp off to one side,
      slows and turns away.
- [ ] **Cruise** alone: straight at half speed.

## 5. Can a child tell them apart? (the doubtful pairs)

For each, run both orders, a minute each, and write down: could you tell which was which,
and from what?

In simulation (`node tools/w8_bench/mystery_study.js`, 2026-12-30) every pair within a level
could be told apart, but only with the right tests. Two matter most, because Val must feel
both things **at once**: set Val down **beside the lamp, facing the box**, and **beside the
lamp, then knock it**. Knock from the **side**, not the front: near the box, Afraid and
Repulsed both just back away.

- [ ] **Explorer or Cruise at the bottom**, in the dark: is full speed against half speed
      obvious? (`CRUISE_SPEED` 0.5 is a guess; try another if not.)
- [ ] **Repulsed over Afraid** against **Afraid over Repulsed** (over Cruise): drive at the
      box, and knock from the side. If Repulsed is on top, does Afraid ever get to show?
- [ ] **Aggressive over Repulsed** against the other way: set Val down with
      the lamp about 15 cm to its left and the box about 25 cm ahead.
- [ ] **Aggressive over Afraid** against the other way: set Val down with the
      lamp about 15 cm to its left, let it start, and knock it from the left.

## 6. One mystery, played as a child would

- [ ] Open `http://localhost:8000/web/mockups/guide/w8_experiment.html`, choose the real
      Val and three layers. Don't look at the number. Watch, guess, run each guess a minute,
      Continue. *Note:* how many guesses, how long, which test settled it, and any moment it
      felt unfair or unclear.
- [ ] If there's time, the same with four layers.

## 7. The fallback (once)

- [ ] Paste a `const int GUESS[4] = {...};` line from the notebook into the sketch, upload,
      and check Val runs it after setup without the cable.

## After

- [ ] Save the bench's log. Fill in the `W8_Layers` row of `docs/val-testing-log.md`: what
      worked, the values you changed (`BUMP_G`, `HIT_ON_RIGHT`, `SIDEWAYS_AXIS`,
      `CRUISE_SPEED`), the reset finding, and the pairs that were hard to tell apart.
