# Physical Val or digital Val: mock-up (2026-12-09)

The owner's plan (web/OUTLINE.md, *Meet Val, redrafted, and physical Val or digital Val*), to try
before it goes into the guide. Open `index.html` through a local web server (the 3D view loads
three.js as a module, which browsers refuse from a `file://` page), e.g. from the repository's top
folder: `python3 -m http.server`, then http://localhost:8000/web/mockups/guide/medium/.

| tab | shows |
|---|---|
| 3 · Can Val do that? | the choice of physical Val or digital Val, then straight on to that build |
| Build digital Val | Vehicle 1 built as a 3D puzzle from the real CAD parts: press and hold a part in the tray to hold it; a blue phantom shows where it goes; the closer you bring it, the more it settles toward its place (drawn in, never snatched); let go near it and it clicks in. The view turns by itself at each step, Val turns over for the parts underneath, and the wheel, the counterweight and the front are put together on their own first. Then (2026-12-10) switch Val on: slide the switch on the Atom Motion, right under the Matrix (owner: centred left to right, its top flush with the base's top), Val says hello, and the camera comes in to the Matrix for the setup screens, answered by pressing Val's screen (on the bench, or the big one in the corner; short changes, long keeps, hold 2 s sets up again): which way is forward (the wheel turns, a stripe on its hub), the wire (+, −, x), dark (a hand over the DLight), bright (a lamp), the check. Then into the habitat, with the wire chosen |
| 4 · Try it: record | the habitat set up like your table (lamps added, taken away, moved); for each trial a numbered start pin, a numbered end pin (it was a flag; changed on the published page, 2026-12-09), and a highlighter that builds up where Val spent its time; "Val stopped" read from the flag; physical Val can be compared with digital Val, run from the same pins. A mock-up-only switch shows the digital way: the same tools, with digital Val playing in the habitat |

| file | |
|---|---|
| `index.html` | the mock-up |
| `parts.scad` | picks one of Vehicle 1's parts from cad/render/val_v1_build.scad, placed where it sits on Val |
| `export_parts.sh`, `pack_parts.py` | export every part as an STL and pack them into `parts.js` (takes about 3 minutes) |
| `parts.js` | the parts' triangles (0.1 mm, base64) |
| `vendor/three.module.min.js` | three.js 0.160.0 (MIT, `vendor/three-LICENSE.txt`) |
| `art/` | the build's ink-and-wash drawings, for the tray (copies from web/guide/art/notebook/build/v1) |

Simplified for the mock-up: the caster comes ready-made (in the guide it has its own
sub-assembly); one colour per part (the CAD's colours are lost in STL); digital Val's run is the regular drive, as on the owner's Val (2026-12-11): speed follows what
the sensor feels, eased in as MotionServo.cpp does, up to about 11.5 cm a second, measured from the
owner's run against a ruler (IMG_2287; Val is 11 cm from the back of the frame to the front of the
sensor). These numbers, the servo's easing and the button times come from `robot_config.js`,
written by `tools/gen_config.py` from `config/robot_config.json`, the same numbers the firmware
uses (2026-12-13). One wheel, so it goes straight and never turns; it stops at the wall, or where it feels
nothing (more light, faster with +; slower with −; still with x). The habitat is taken as about
120 cm across. Val is placed and turned as in the guide's Try windows (setup.js):
drag Val, and drag the magenta ring in front of it (magenta to show on the lit floor and in the
dark). "Put Val back" undoes a false start: the trial's run, end pin and highlighter are cleared,
the prediction stays. Not the guide's scenes.js. Which way the switch slides to switch on is a guess. The wrong side on "which way is forward" is not kept (a hint instead), where the real Val would keep it and drive backwards.
