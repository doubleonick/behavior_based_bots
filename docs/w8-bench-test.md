# Waypoint 8 on the bench: the session plan

Written 2026-12-28; revised 2026-12-31 for the new W8: seven cards, 64 mysteries, Bluetooth.
For one session with the real Val and a laptop, before waypoint 8 goes
into the notebook. Each step says what to do, what to look for, and what to write down.
Write results in `docs/val-testing-log.md` (the `W8_Layers` row), and save the bench's log
(its **Save the log** button) beside them.

Already checked here, without Val (`python tests/w8/run_w8.py`, also run by
`tests/host/run.py`): the 64 mystery numbers make the same stacks in the sketch and in the
notebook; the bench page sends and receives over a pretend cable, and pretend Bluetooth, to the
real sketch; it holds
a stack until Val is ready, and notices Val restarting as the port opens; Val refuses cards it
doesn't know, and never says which layer drives a mystery. What's left is everything the real
world decides.

## 0. Before Val is switched on

- [ ] Arduino IDE with the M5Stack board package (M5Atom), and the libraries **FastLED**,
      **SparkFun BMI270 Arduino Library** and **NimBLE-Arduino** (version 2, by h2zero; the one
      Link_BLE_Test used) (Library Manager).
- [ ] Open `firmware/waypoints/W8_Layers/W8_Layers.ino` and **Verify** (compile only).
      *Look for:* any error; note its text. (It builds here for the Atom's chip, with ESP32 core
      2.0.17: 53% of the program space. Your board package may be newer.)
- [ ] Serve the repo so the bench can use Bluetooth and the cable: in the repo's folder,
      `python -m http.server 8000`, then open `http://localhost:8000/tools/w8_bench/` in
      **Chrome or Edge**. (Both need `localhost` or https; from a file it may not work.)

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
      Val stands still and shows **its name**: two blue figures, one after the other. Serial says
      the same name at the start: `Bluetooth: findable as "Val .."`.
- [ ] Type `ASK` (Newline on). *Look for:* `Val: W8_Layers, ready for a stack`.
- [ ] Type `GUESS 5 0 0 0` (Cruise alone). *Look for:* both wheels forward, straight, at half
      speed; the face Neutral. Then `STOP`: it stops, and shows its name again.
- [ ] **Close the Serial Monitor** (only one program can hold the port).

## 2. Bluetooth

Unplug the cable; run Val on its battery.

- [ ] Bench: **Find my Val**, and pick the name Val shows. *Look for:* `joined Val ..`, and Val's
      face turns **happy**.
- [ ] Send the guess **Cruise** (alone), then `STOP`, from across the room. *Look for:* Val does it
      at once; no odd flicker on the matrix while it drives (Bluetooth, the lights and the wheels
      are all busy together for the first time).
- [ ] Send a mystery, tick **show Val's "Felt" lines**. *Look for:* two whole lines a second, none
      broken, and never `Driving`.
- [ ] While it drives, switch Val off. *Look for:* `Val has gone`. Switch it on, wait for its name,
      **Join the same one again**. *Look for:* it joins, and says it is ready.
- [ ] While it drives, **Leave**. *Look for:* Val keeps driving (it still has its cards). Join again.
- [ ] Leave it driving and joined for five minutes. *Look for:* any restart (Val saying hello), or
      being lost for no reason.

## 2b. The cable (the backup; skip it if Bluetooth is good)


- [ ] Bench: tick **hold the reset lines low**, **Connect by cable**, pick the port.
      *Look for:* `restarts seen` stays 0, and Val answers the ASK. Note it.
- [ ] Disconnect. Untick it, Connect again. *Look for:* does Val restart (hello on its face,
      `restarts seen` 1)? Note it. If either way restarts Val, the notebook must wait for
      `ready for a stack`, as the bench does; if only one way does, the notebook opens the
      other way.
- [ ] Send a mystery while Val is restarting, if it does. *Look for:* `queued until Val is
      ready`, then sent after `ready for a stack`.

## 3. The bump (the riskiest part)

Send the guess **Startled, Cruise** from the bench. Val cruises.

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

Each over Cruise (or alone, for the bottom ones). A minute each; note anything odd.

- [ ] **Repulsed, Cruise**: toward the box: slows, backs off, cruises back in: a dance in front
      of it, but no turning away (the push is straight ahead: that is the honest card).
- [ ] **Aggressive, Cruise**: the lamp off to one side: turns toward it and speeds up.
- [ ] **Afraid, Cruise** (new): the lamp off to one side: turns away from it and speeds up, then
      slows to a cruise in the dark.
- [ ] **In love, Cruise** (new): the lamp off to one side: turns to it, slows, and stays. *Look for:*
      does it stop close by, or creep past?
- [ ] **Explorer** alone: in the dark, straight at full speed; with the lamp off to one side,
      slows and turns away.
- [ ] **Cruise** alone: straight at half speed.

## 5. Can a child tell them apart? (the doubtful pairs)

For each, run both orders, a minute each, and write down: could you tell which was which,
and from what?

In simulation (`node tools/w8_bench/mystery_study.js`, 2026-12-30) every pair within a level
could be told apart, but only with the right tests. Two matter most, because Val must feel
both things **at once**: set Val down **beside the lamp, facing the box**, and **beside the
lamp, then knock it**. With the new cards, some pairs need Val set down **right at** the lamp. Knock from the **side**, not the front: near the box, Startled and
Repulsed both just back away.

- [ ] **Explorer or Cruise at the bottom**, in the dark: is full speed against half speed
      obvious? (`CRUISE_SPEED` 0.5 is a guess; try another if not.)
- [ ] **Repulsed over Startled** against **Startled over Repulsed** (over Cruise): drive at the
      box, and knock from the side. If Repulsed is on top, does Startled ever get to show?
- [ ] **Aggressive over Repulsed** against the other way: set Val down with
      the lamp about 15 cm to its left and the box about 25 cm ahead.
- [ ] **Aggressive**, **Afraid** and **In love**, each over Cruise: does each look different at the lamp?
- [ ] **In love over Cruise** against **In love over Explorer**: only the dark tells them apart.
- [ ] **Aggressive over Startled** against the other way: set Val down with the
      lamp about 15 cm to its left, let it start, and knock it from the left.

## 6. One mystery, played as a child would

- [ ] Open `http://localhost:8000/web/mockups/guide/w8_two_rounds.html`. Do the fish
      first, then *the real Val*, easy. It really joins Val, sends the mystery, and sends your
      guesses. (A guess's minute runs six times faster here.) *Note:* how many guesses, how long, which test settled it, and any moment it
      felt unfair or unclear.
- [ ] If there's time, the same on hard.

## 7. The fallback (once)

- [ ] Paste a `const int GUESS[4] = {...};` line from the notebook into the sketch, upload,
      and check Val runs it after setup without the cable.

## After

- [ ] Save the bench's log. Fill in the `W8_Layers` row of `docs/val-testing-log.md`: what
      worked, the values you changed (`BUMP_G`, `HIT_ON_RIGHT`, `SIDEWAYS_AXIS`,
      `CRUISE_SPEED`), how Bluetooth went, and the pairs that were hard to tell apart.
