# Val firmware to test

A running list of firmware that has been written or changed but **not yet run on the real Val**
(started 2026-12-26, owner: "keep a log of Val firmware that needs testing"). The host tests
(`tests/host/run.py`) check the logic against fake hardware; only Val can check the rest.

How to use it: when something is tried on Val, move it to **Tried on Val** with the date and
what happened (a line is enough), and say whether anything needs changing. Newest first in each
section. Whoever changes firmware adds a line here.

## Waiting: the waypoint sketches (`firmware/waypoints/`, branch `code-simplification`)

| sketch | changed | what to check on Val | notes |
|---|---|---|---|
| `W5_Vehicle4a` (toad) | 2026-12-26 | **Reflash both Atoms** (setup changed). Sensors crossed and facing up, + wire. Setup: the cell's screen takes **one** long press and goes straight to the check. Then: drawn toward the lamp, slows near the level set, backs off when too close (circles or wavers at a distance?). Does top speed feel too slow (top speed = the level)? Serial Monitor: each line now ends with Push and Signal | **Later (owner, 2026-12-26).** Same-side wiring tried 2026-12-22: turned away, as expected. The guide's setup pages (5a) should match what Val's screen shows. 2026-12-26: comments and the Serial line only, no change to what Val does |
| `W5_Vehicle4b` (tick) | 2026-12-26 | **Reflash both Atoms.** Sensors crossed and facing up, + wire. Setup as 4a: the cell's screen, the lamp held where the light is just strong enough, one long press. Then: Val sits still in the dim; bring the lamp slowly closer: nothing, then full speed all at once, turning to the lamp. Does it stutter (go, stop, go) right at the threshold (no smoothing in the cell)? Does the guide's 5b setup page match Val's screen? | **Later (owner, 2026-12-26).** Never run on Val. 2026-12-26: comments and the Serial line only, no change to what Val does |
| `W6_Memory` (roundworm, a fading memory) | 2026-12-27 | **Flash both Atoms; ValBox changed for every waypoint sketch** (a new listening screen; the other sketches' host-test output and LED frames are unchanged). Unplug the DLights; a Color Unit in Port C on each half, looking straight down; blue tape on the floor. Setup: mount, − wire, grey block on the floor, cyan block on the tape, then the new ring screen: does a light go round the cell's edge, dim for a little and bright for a lot, and do short presses step not at all → a little → a lot? Then on "a little": Val crawls on the tape (speed 0.3, not stopped), keeps crawling about 2 to 3 s after leaving it, then speeds up. On "a lot": stays slow for good after the tape. Does the floor's flicker ever count as food (the cell's level is fixed at 0.2)? Is 0.3 s a moment a good fade length, and does `FOOD_SLOWS` 0.7 look like dwelling? Does the guide's waypoint 6 setup page match Val's screens? | Not yet run on Val (written 2026-12-27; host test `w6_memory`) |
| `W7_Field` (desert ant, a potential field) | 2026-12-27 | **ValBox changed for every waypoint sketch** (a third wire, a two-wheel mode with no mount screen; the other sketches' host-test output and LED frames are unchanged). One Atom on one Motion, on the joined frame's middle segment (its Motion mount); the side modules' Atoms and Motions come off; left servo in **S1**, right in **S2**: do both servo cables reach the middle, and the sensor cables reach their ports? DLights looking up in Ports B and C (two DLights at the same address, told apart by port: do both answer?), a ToF in Port A looking ahead. Setup: no mount screen; three wires, the top row's dot left / middle / right; + −  + with moon/sun and small/big square. Wheel directions are fixed (S1 forward = −1, S2 forward = +1, assuming the side modules' servos still face in as on the v31 frame): does Val go forward when it feels nothing (`CRUISE` 0.25)? Lamp to the front left: does it turn left? Box ahead, lamp to one side: does it go round, or stall (head-on push, PAW's finding)? Are `TURN_GAIN` 0.8 and `FORWARD_GAIN` 0.6 sensible? Do the spikes show both wheels? Does the guide's waypoint 7 setup page match Val's screens? | Not yet run on Val (written 2026-12-27; host test `w7_field`) |
| `W8_Layers` (jawless fish, layers) | 2026-12-28 | **Follow `docs/w8-bench-test.md`** (the session plan, with the bench `tools/w8_bench/`). **ValBox changed for every waypoint sketch** (`useFixedSigns()`, `showFaceOnly()`; other sketches' output unchanged). Needs the **SparkFun BMI270 library**. W7's body (one Atom in the middle; DLights B / C, ToF A) and the Atom's own motion sensor for a bump. Setup: no sign screens, only nothing / full for each sensor. Then Val waits, Unsure, until a stack arrives: type `GUESS 3 5 0 0` (Aggressive over Cruise) or `MYSTERY 7` in the Serial Monitor (115200, newline). Check: does a real knock read above `BUMP_G` 0.6, and do the wheels' own starts and stops stay below it (false bumps)? Is the side right: knocked from the right, does Val back away turning left (`SIDEWAYS_AXIS` 0 and `HIT_ON_RIGHT` +1 come from the old mount, Matrix at the back)? Does the rebound guard (`BUMP_SETTLES_MS` 300) hold? Cruise 0.5 against Explorer's full speed in the dark: easy to tell apart? Does the face stay Neutral while driving, giving nothing away? The MPU6886 path (Atom Matrix v1.0) has never run. | Not yet run on Val (written 2026-12-28; host test `w8_layers`) |
| `W3_Vehicle3c` (earthworm) | 2026-12-20 | Two senses on each Atom: a DLight looking up (+), a Color Unit looking down (−, blue tape as damp ground). Does blue / clear tell the tape from the floor at Val's height? Does the setup's second wire (a dot each on the top row) make sense? | Medium confidence on the colour reading |
| `W3_Vehicle3a` (roundworm) | 2026-12-20 | Two ToF on − wires, same side: slows as a box nears and stops at it | |
| `W3_Vehicle3b` (hummingbird) | 2026-12-20 | Two DLights, crossed − wires: slows in light, lingers at the lamp | Light sensors facing up |
| `W2_Vehicle2a` / `W2_Vehicle2b` | 2026-12-20 | Two DLights, + wires: 2a same side (turns away from the lamp), 2b crossed (turns toward it). Swapping the cables for 2b, then setting both halves up again | |
| `W1_Vehicle1` | 2026-12-16 | One module, a DLight looking up, + wire, push_glide: speeds up in the light. Setup screens as the guide's photos | Not recorded as run in its simplified form; Val_Vehicle's V1 was |
| ValBox (all waypoint sketches) | 2026-12-23 | The face, setup screens, holding 2 s to set up again, setup remembered after switching off | Every waypoint sketch uses it |

## Waiting: other firmware

From `FUTURE_WORK.md` and `docs/hardware.md`; older, lower priority while the guide comes first.

- **Bench test, polarising filters (waypoint 7b, the ant, numbered 6b until the swap; pinned 2026-12-26):** a DLight behind polariser film (`Ex7_DLight`, Port A), an LED torch behind another strip; lux with the filters lined up, then one turned a quarter turn. Crossed under a tenth of lined up: the idea works. Then with the room lights on, and over Val's floor (glare). See *Waypoint 6: polarised cues* in `FUTURE_WORK.md`.
- **Unit_Tester with a Light Unit** in Port A, then Port A empty: G32 green/red (held) with it, grey (floating) without (daily reminder).
- `SERVO_FACES_INWARD` fix for the v31 frame (the servo-side dot on the mount screen), `docs/hardware.md`.
- Val_Vehicle: `NEURONS_IN_SETUP` (neurons on the setup screens; host test `vehicle_neuron_setup`); Vehicles 4a / 4b with `Neuron`.
- Val_Field: potential fields (built 2026-11).
- Val_Brooks extras (`docs/hardware.md`, *Val_Brooks extras*).
- `MicSensor` / `Ex8` / `tools/Mic_Test` (the Mini PDM microphone).
- `tools/Color_Test`, `tools/IMU_Test`.
- Units that can't say what they are (Reflective IR, Light Unit, Key) in their settings' ports.

## Tried on Val

- **2026-12-31, `tools/Link_BLE_Test`, `Link_Picture_Test`, `Link_Light_Test`:** the owner tried all three. Bluetooth preferred; light "OK"; pictures "not great". No times or error counts recorded, nor the extra checks in `docs/link-test.md` (range on battery, joining again after switching off).

| sketch | date | what happened | follow-up |
|---|---|---|---|
| `W5_Vehicle4a` | 2026-12-22 | Two Atoms, Color Units in Port A, + wire. Setup bars reacted as expected. Same-side sensors: turned away from the lamp (expected; the sketch wants them crossed). The two long presses for the cell confused | Cell now one long press (2026-12-23): needs reflashing and trying crossed |
| `W4_Habituation` | 2026-12-21 | `SPENT_PER_SECOND` 0.3 habituated too fast; 0.1 "works nicely" (about 3 swerves one side, 2 the other). Two Atoms work: one side depletes first and the other takes over | 0.1 is now the default. Catch Val and put it back after each swerve; rest a minute if the supply runs down |
