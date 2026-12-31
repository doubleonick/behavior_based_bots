# Waypoint sketches (trial, branch `code-simplification`, 2026-12-16)

One sketch per creature in the notebook, written so a student can follow what Val
senses, decides and does without meeting a class, a pointer or a virtual function.

**Names:** `W<n>_Vehicle<n><letter>` for a Braitenberg vehicle; a waypoint with no
vehicle is named for its mechanism (`W4_Habituation`).

**The lesson in the layout (owner, 2026-12-20):** every sketch is Vehicle 1's program.
Vehicle 2 is two Vehicle 1 halves, each running the same code on its own Atom: the new
behaviour comes from the body (two halves, wires straight or crossed), not the program.
Vehicle 3 changes one thing, the wire's sign. So the sketches are deliberately
near-copies, and the code looks like the difference: comparing two sketches shows only
their header and the lines marked `NEW AT WAYPOINT n`.

| sketch | creature | what changes from the sketch before |
|---|---|---|
| `W1_Vehicle1/` | 1, the jelly | (the first) one sensor, one wire (+, - or none), one wheel, the jelly's push-and-glide drive |
| `W2_Vehicle2a/` | 2a, the flatworm | the body: two halves, same-side + wires; in the code only `PULSE_DRIVE` (false: a steady speed) |
| `W2_Vehicle2b/` | 2b, the sea turtle hatchling | only the body: wires crossed (take the two sensors off and swap them between the halves); the code is 2a's |
| `W3_Vehicle3a/` | 3a, the roundworm | the wire's sign starts at - (`wireSign = -1`); two ToF distance sensors, same side |
| `W3_Vehicle3b/` | 3b, the hummingbird | only the body: two light sensors, crossed; the code is 3a's |
| `W3_Vehicle3c/` | 3c, the earthworm | two senses on each half (+ light, - damp: a Color Unit looking down, damp = how blue the ground looks), two wires summed into one wheel; its own `Senses` tab; no head start (in the dark it rests) |
| `W4_Habituation/` | 4, the sea hare | the wire changes with use: a **supply** (0 to 1) multiplies what is felt; carrying a signal spends it, resting refills it (`SPENT_PER_SECOND`, `REFILL_SECONDS`); a ToF on a crossed − wire, so Val swerves less each time a box is put in its way; the first PROCESS step with state |
| `W5_Vehicle4a/` | 5a, the toad | built on waypoint 3's plain wire (no supply): a **nerve cell** (`Cell` tab, `nerveCell()`) BESIDE a + wire, holding it back (`HOLD_BACK` 2, `CELL_STRENGTH` 1), so the most gets through at the cell's level: a favourite brightness; light sensors, crossed (the hatchling's body); setup's last screen sets the cell's level (`cellLevel`) |
| `W5_Vehicle4b/` | 5b, the tick | the same cell ON the wire, all or none (`CELL_STRENGTH` 20): nothing reaches the wheel below the cell's threshold, then full speed; light sensors, crossed |
| `W6_Memory/` | 6, the roundworm again | the tick's cell ON a − wire, now **listening to itself**: what it is given is what the sensor feels plus `cellListens` × what it fired a moment ago (`A_MOMENT_MS` 300); its level fixed at 0.2 (ignores the floor's flicker), strength 1.25 (graded, so the memory fades); food slows the wheel (`FOOD_SLOWS` 0.7), not stops it. A Color Unit looking down reads how blue the ground is (its **own Senses tab**, as 3c's); blue tape is the food. Setup's last screen, the ring, sets how much it listens: not at all (0), a little (0.97: fades in about 3 s), a lot (1.2: holds, Vehicle 5) |
| `W7_Field/` | 7, the desert ant | **a new way of steering, so a new sketch**: one Atom drives both wheels (S1 left, S2 right), and each sense is an arrow, pointing the way its port says (B left, A ahead, C right; diagonals at 45°); + pulls, − pushes, x is off. The arrows add up; forward sets both wheels' speed (`CRUISE` 0.25 + `FORWARD_GAIN` 0.6), across turns Val (`TURN_GAIN` 0.8). Its **own Senses** (any sensor in any port: DLight, Color, ToF, Light Unit in A) and **own Wheel** (two wheels, forwards and backwards, no jelly pushes). Setup has no mount screen: three wires, left / ahead / right |
| `W8_Layers/` | 8, the jawless fish | **layers** (subsumption): each layer is an earlier card (Startled by a bump, Repulsed by the box: the ant's push, three for the lamp: Aggressive 2b, Afraid 2a, In love 3a; Explorer: 3b, Cruise: straight at 0.5); from the top down, the first that wants the wheels drives. Explorer or Cruise only at the bottom (they always want them). The stack comes from the notebook: by Bluetooth (`src/ValRadio`, needs NimBLE-Arduino 2) or over USB (`GUESS 3 5 0 0`, `MYSTERY 7`, `STOP`, `ASK`), or written into the sketch (`GUESS[4]`, `MYSTERY_NUMBER` 1 to 64, decoded while running so its order can't be read). Val shows its name until the notebook joins, then only its face. The ant's **Senses** plus a bump from the Atom's own IMU (SparkFun BMI270 library, or the MPU6886 read directly), the ant's **Wheel**; setup only calibrates (`useFixedSigns()`) |

Each half is set up on its own Atom (the arrow screen picks the side; + - x the sign).

## Every sketch has the same files

```
firmware/waypoints/
  common/                 the originals of the shared tabs (edit these)
    Senses.ino
    Wheel.ino
    Cell.ino              the nerve cell (waypoint 5 on; only sketches that have a copy)
    src/VL53L0X/          Pololu's ToF library (MIT, with ST's BSD notice: LICENSE.txt)
  W1_Vehicle1/
    W1_Vehicle1.ino       the main tab: this creature's own
    Senses.ino            copy of common/Senses.ino
    Wheel.ino             copy of common/Wheel.ino
    src/ValBox/           copy of firmware/shared/ValBox.* and what it uses
    src/VL53L0X/          copy of common/src/VL53L0X/
  W2_Vehicle2a/ ...       (the same)
```

- **The main tab** (`W<n>_Vehicle<n><letter>.ino`, named after its folder as the IDE
  needs) is in the same order in every sketch: the header (WHAT VAL DOES, WHAT IS NEW
  AT THIS WAYPOINT, HOW THE CODE IS ARRANGED, HARDWARE, SETTING VAL UP, WHAT IS KEPT
  OUT OF SIGHT, a note for readers new to code); CHANGE THESE AND SEE; WHAT THE SETUP
  SCREENS CHOSE (plain variables); `setup()`; `loop()` as SENSE / PROCESS / ACT. Only
  the header, the marked lines and the name sent to Serial differ between sketches.
- **Senses** reads any sensor ValBox finds (DLight, Color Unit, Light Unit, ToF), with
  `Wire1`, `analogRead` or the ToF library, and turns its number into "how much Val
  feels" (0 to 1) between the setup's two readings, `noneReading` and `fullReading`.
  The same in every sketch except the earthworm's (3c), which reads two sensors and has
  its own (`OWN_TABS` in `sync_shared.py` keeps the sync off it).
- **Wheel** eases the wheel, makes the jelly's pushes when `PULSE_DRIVE` is on, and
  sends the angle to the Atom Motion over `Wire`. The same in every sketch.

The face, the setup screens, the button, finding which sensor is in which port, and
remembering the setup are kept out of sight in **ValBox**, in each sketch's own
`src/ValBox/` folder. The Arduino IDE compiles everything in a sketch's `src/` folder but
opens only the files beside the `.ino` as tabs, so a student sees just the three tabs, and
there is nothing to install. ValBox talks to the sketch only in plain numbers: the
sketch hands it readings and the button; its setup screens fill in the sketch's own
`wireSign`, `noneReading`, `fullReading` and `wheelDirection`. For light the setup's
two pictures are the moon and the sun; for distance, a small square (far) and a big
square (near).

## Building

Open the `.ino` in the Arduino IDE and upload, as for any sketch. Needs FastLED and the
M5Stack board package (M5Atom), as the other sketches do. No library to install: the
ToF library is in `src/`.

Everything in `src/` and the two shared tabs are copies, kept in step by
`firmware/sync_shared.py` (`--check` reports drift). Edit the originals (`common/` and
`firmware/shared/`), never the copies. A new waypoint sketch: copy a sketch's folder,
rename the folder and its main tab, and add it to `WAYPOINT_SKETCHES` in
`sync_shared.py`.

## Tested

Host tests run the sketches against fake hardware: `w1_vehicle1`, `w2_vehicle2a`
(the right half, a steady speed), `w3_vehicle3a` (a ToF and a - wire: Val slows as the
box nears and stops at the distance the big square set) and `w3_vehicle3c` (a DLight and
a Color Unit, two wires set up in turn: full speed in the light, stopped over the tape,
resting in the dark) and `w4_habituation` (the box put in Val's way five times: the
swerve narrows each time, then mostly returns after a minute's rest). 2b and 3b are 2a's and 3a's
code. The tests fake the ToF library; the real one is only checked to compile. With the
same story as Val_Vehicle (pulse drive on), W1's wheel matches within about a degree.
**None is yet built for the robot.**
