# Measuring the real Val (2026-12-15)

What the digital Val needs to know about the real one, and how to find it out with a
phone, a ruler, a tape measure and a computer with the Arduino IDE. Part of
`docs/reality-gap-plan.md`, Stage 1. Every result goes into `config/robot_config.json`
with its date and where it came from.

Do them on the floor kids will use if you can: carpet against a smooth floor probably
changes speed more than anything else.

| | what | needs | time |
|---|---|---|---|
| A | speed at nine settings | `SPEED_STEPS 1`, ruler, phone | 15 min |
| B | the light round the lamp | the lamp sheets, tape measure, Val_Vehicle | 15 min |
| C | how jumpy the readings are | Light_Test (or the sensor's example) | 5 min |
| D | how straight Val runs | phone, 1 m of floor | 5 min |
| E | the two pulse drives | `PULSE_DRIVE 1`, ruler, phone | 10 min |
| H | a reference habitat | tape measure, phone, the lamp sheets | 20 min |

---

## Filming against a ruler (A, D, E)

As for IMG_2287:

- Phone **still** if you can (propped on books), looking down. A hand-held clip is fine:
  the script can steady it against the ruler.
- The ruler beside Val's path, in view the whole time. Val's **blue battery in view**:
  the script finds Val by it.
- Plain floor, no blue things in the picture.
- Start filming, then press. A second or two of Val standing still at each end helps.

Then on a computer (Python 3 with `pip install numpy opencv-python`, and ffmpeg):

```
tools/video/convert_clip.sh IMG_1234.MOV step3.mp4          # phone clip -> ordinary MP4
python tools/video/ruler_speed.py step3.mp4 --still still.png --at 1.0
```

Open `still.png`. It has a grid every 50 pixels, numbered every 200. Find Val's back edge
and the front of its sensor and note their x, y (Val is 110 mm from one to the other).
Then:

```
python tools/video/ruler_speed.py step3.mp4 --scale 622,420,1228,420
python tools/video/ruler_speed.py step3.mp4 --scale 622,420,1228,420 --steady 250,60,960,240   # hand-held
```

`--steady` is a box round the ruler's printing in the first frame. It prints the top
speed, the ramp up and down, the distance and average, and for the pulse drive the pushes
a second. It also writes a `.csv` and a speed graph `.png`. Or just send the clip and the
still's two points, and Claude runs it.

Why Val's own length and not the ruler: the phone is close, so Val's top is nearer the
camera than the floor and looks bigger. Measured with the floor ruler, Val came out about
a fifth too fast (IMG_2287, 2026-12-11). The script checked IMG_2287 at 118 mm/s, which
agrees with the 115 in the config.

## A. Speed at nine settings

1. In `Val_Vehicle.ino`, set `#define SPEED_STEPS 1` and flash. Val says hello, then
   shows **one white dot**: step 1 is next. (It drives the way the last setup's mount
   screen said. If it goes backwards, run setup once with `SPEED_STEPS 0` first.)
2. Put Val at the start of the ruler, start filming, **short press**. Val waits 1 s
   (dots turn amber), drives for 3 s, then stops. The dots show the next step.
3. Put Val back, short press again. Steps: 5, 10, 15, 20, 30, 40, 50, 70, 100%.
   A **long press** goes back to step 1. Serial says which step ran and the servo angle.
4. One clip per step is easiest (name them step1.mp4 ...). At 100% Val goes about 35 cm,
   so a 30 cm ruler plus a bit of floor is enough.
5. Set `SPEED_STEPS 0` again afterwards.

This finds whether half the command gives half the speed (the digital Val assumes so) and
the smallest setting that moves Val at all (the digital Val guesses 5%).

## B. The light round the lamp

1. Print `docs/measuring/lamp_sheets_letter.pdf` (or `_a4`) at **100% / actual size**.
   Check the bars on page 3 with a ruler.
2. Tape the lamp card (page 1) to the floor with the cross straight under the bulb.
   Write down the bulb's height.
3. Flash Val_Vehicle as normal and set Val up (mount, wire, dark and bright points) as
   for a real run. Plug in the USB cable and open the Serial Monitor at 115200. Twice a
   second it prints each port's raw reading and, in brackets, its 0..1.
4. Stand Val with the **front of its sensor** at each distance along each line, facing the
   lamp. Wait 2 s, then write the raw number and the 0..1 on the record sheet (page 2).
   Keep your shadow off the sensor.
5. At 20 cm on the 0° line, turn Val four ways and write those too.

A photo of the filled-in sheet is enough. This replaces the drawn pool of light in the
habitat with a measured one.

## C. How jumpy the readings are

Flash the sensor's own test (`tools/Light_Test` for the Light Unit, `examples/Ex7_DLight`
for the DLight), tick "Show timestamp" in the Serial Monitor, and leave Val still for 10 s
at 10 cm from the lamp, then 10 s in a dark corner. Copy the Serial text into a file (or
just the lowest and highest numbers onto the record sheet).

## D. How straight Val runs

Film from above while Val drives about 1 m at full speed (`SPEED_STEPS 1`, step 9, or a
+ wire in bright light). Put a straight edge or tape line along the start. How far it has
drifted sideways at the end is the number. The digital Val assumes it goes dead straight.

## E. The two pulse drives

Film each as in A, from a stop, in bright light (full speed), and if you can once more in
dim light:

- `#define PULSE_DRIVE 1` and `#define PULSE_SHAPE PulseDrive::ON_OFF`
- `#define PULSE_DRIVE 1` and `#define PULSE_SHAPE PulseDrive::PUSH_GLIDE`

Leave `PULSE_BEATS_AT_FULL` at 1.6. The script reports pushes a second and the speed in and
between pushes, for the guide's Try windows.

## H. Recording a reference habitat (added 2026-12-15)

Each waypoint has one reference habitat, built in the development space (see
`docs/waypoints-plan.md`). Its record becomes the waypoint's habitat definition: what digital
Val lives in, and what the habitat card asks a household to build. Measure in cm from one
corner of the floor area (call it the back-left corner, as seen from where you stand).

**The floor**
- The usable area, width x depth, and what bounds it (boards, books, a wall, nothing: Val
  drives off).
- What it's made of (wood, tile, carpet, paper, a mat) and its colour.

**Each lamp**
- What it is (desk lamp, clip lamp, torch), the bulb (LED or not, watts or lumens if printed,
  warm or cool white).
- Where: the spot on the floor straight under the bulb (from the corner), the bulb's height
  above the floor, and whether it points straight down or tilts (and which way).

**Each object** (box, tape, wall)
- What it is, its size, where its corners are, and its colour.

**The room**
- Other lights on or off; a window, and whether the curtains are drawn; the time of day.

**Photos**
- One straight down over the whole area (stand on a chair or tape the phone to a broom
  handle), one from the side showing the lamp's height. Put a ruler or the lamp card in each.

**The light**
- Page 1 of the lamp sheets under the lamp, and B above (the readings at each distance and
  angle).
- The edge of the visible pool of light: a piece of tape where it fades, on the 0° and 90°
  lines and their opposites, with each distance from the cross.

**The trials you ran**
- Where Val started and which way it faced, and where it stopped (a photo of the floor
  with tape marks works). These become the reference trials digital Val is checked against.

A photo of a filled-in page is fine; so is a voice-note typed up. Claude turns it into the
habitat definition and a drawing for you to check.
