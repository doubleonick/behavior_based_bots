# Waypoint sketches (trial, branch `code-simplification`, 2026-12-16)

One sketch per waypoint of the notebook, written so a student can follow what Val
senses, decides and does without meeting a class, a pointer or a virtual function.

| sketch | waypoint | what it is |
|---|---|---|
| `W1_Vehicle1/` | 1, the jelly | one light sensor, one wire (+, - or none), one wheel, the jelly's push-and-glide drive |
| `W2_Vehicle2/` | 2a the flatworm, 2b the hatchling | one half of Val: upload to both Atoms, the arrow screen picks the side; a steady speed (`PULSE_DRIVE` false); 2a and 2b differ only in the cables (swap the sensors between the modules to cross the wires) |

Each sketch has a few tabs:

- **the main tab:** settings, the setup's choices (plain variables), `setup()`, and `loop()` as
  SENSE / PROCESS / ACT;
- **Senses:** reading the sensor with `Wire1` (or `analogRead`), and turning its number into
  "how much Val feels" (0 to 1);
- **Wheel:** the drive (easing, the jelly's pushes) and the `Wire` message to the Atom Motion.

The face, the setup screens, the button, finding which sensor is in which port, and
remembering the setup are kept out of sight in **ValBox**, in each sketch's own
`src/ValBox/` folder. The Arduino IDE compiles everything in a sketch's `src/` folder but
opens only the files beside the `.ino` as tabs, so a student sees just the three tabs, and
there is nothing to install. It talks to the sketch only in plain numbers: the
sketch hands it readings and the button; its setup screens fill in the sketch's own
`wireSign`, `darkReading`, `brightReading` and `wheelDirection`.

## Building

Open the `.ino` in the Arduino IDE and upload, as for any sketch. Needs FastLED and the
M5Stack board package (M5Atom), as the other sketches do. No library to install.

Everything in `src/ValBox/` is a copy, kept in step by `firmware/sync_shared.py`
(originals in `firmware/shared/`, including `ValBox.h` / `.cpp`). Edit the originals,
never the copies. A new waypoint sketch gets its own `src/ValBox/` (copy it in once, add
the folder to `SKETCHES` in `sync_shared.py`).

## Tested

The host test `tests/host/w1_vehicle1` runs the sketch against fake hardware. With the
same story as Val_Vehicle (pulse drive on), the wheel's angle matches within about a
degree. The small drifts that remain come from Val_Vehicle reading the DLight only every
150 ms. **Not yet built for the robot.**
