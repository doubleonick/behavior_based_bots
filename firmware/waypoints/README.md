# Waypoint sketches (trial, branch `code-simplification`, 2026-12-16)

One sketch per waypoint of the notebook, written so a student can follow what Val
senses, decides and does without meeting a class, a pointer or a virtual function.

| sketch | waypoint | what it is |
|---|---|---|
| `W1_Vehicle1/` | 1, the jelly | one light sensor, one wire (+, - or none), one wheel, the jelly's push-and-glide drive |

Each sketch has a few tabs:

- **the main tab:** settings, the setup's choices (plain variables), `setup()`, and `loop()` as
  SENSE / PROCESS / ACT;
- **Senses:** reading the sensor with `Wire1` (or `analogRead`), and turning its number into
  "how much Val feels" (0 to 1);
- **Wheel:** the drive (easing, the jelly's pushes) and the `Wire` message to the Atom Motion.

The face, the setup screens, the button, finding which sensor is in which port, and
remembering the setup are kept out of sight in the **ValBox** library
(`firmware/libraries/ValBox/`). It talks to the sketch only in plain numbers: the
sketch hands it readings and the button; its setup screens fill in the sketch's own
`wireSign`, `darkReading`, `brightReading` and `wheelDirection`.

## Building

The Arduino IDE has to find ValBox. Either:

- set **File > Preferences > Sketchbook location** to this repo's `firmware` folder (its
  `libraries` folder is then found by itself), or
- copy `firmware/libraries/ValBox` into your own `Arduino/libraries` folder, or
- with arduino-cli: `arduino-cli compile --libraries firmware/libraries ...`.

Also needs FastLED, and the M5Stack board package (M5Atom).

ValBox's copies of the shared classes (Face, Canvas, ...) are kept in step by
`firmware/sync_shared.py`, like the sketches' copies. Edit `firmware/shared/`, never the copies.

## Tested

The host test `tests/host/w1_vehicle1` runs the sketch against fake hardware. With the
same story as Val_Vehicle (pulse drive on), the wheel's angle matches within about a
degree. The small drifts that remain come from Val_Vehicle reading the DLight only every
150 ms. **Not yet built for the robot.**
