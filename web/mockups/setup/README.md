# Setup and display mock-ups (the 5x5 matrix)

Single web pages that pretend to be Val's matrix and one button, made to choose a
design before any firmware is written. Open a file in a browser; nothing else is
needed. **They are mock-ups, not firmware:** the maths in them copies the sketches',
but nothing here runs on the robot.

| file | what it tries out | state |
|---|---|---|
| `neuron_setup_mockup.html` | setting up a wire's nerve cell on Val (Vehicles 4 and 5): Place, Threshold (show Val, then "Try it"), Strength, Self, then driving | **agreed (2026-11), not built** |
| `neuron_display_mockup.html` | two views of a cell while driving: the wiring view (where the cell sits) and a zoomed-in cell (nine squares for how hard it fires, a loop for memory) | an idea on the table; the driving view is not decided |
| `colour_setup_mockup.html` | the Color Unit as light or one colour: Val_Vehicle (choose one channel) and Val_Field (light plus up to three colour wires), a pretend RGBW flashlight, and the fuzzy-hue tuning (also published as a private artifact) | Val_Vehicle and Val_Field **built (2026-11)** |
| `memory_off_mockup.html` | what switches a memory cell off: another wire on the module (cyan dot = the memory's own wire, red dot and spikes = the one that switches it off; outline = off, filled = on), with a pretend light, colour and Key (also a private artifact) | agreed (2026-11), not built |
| `w8_mystery_mockup.html` | waypoint 8, as chosen: Val draws its own layer order (Explorer always at the bottom; 2 cards easy, 3 hard); the last setup screen keeps it, draws a new one, or shows the answer as coloured rows (the sense's colour, as Val_Brooks); the key for the guide's reveal page (2026-12-27) | waiting on the owner |
| `w8_hiding_mockup.html` | waypoint 8: where a hidden layer order is chosen: (1) one line in the sketch, (2) presets listed in the sketch, a number on Val, (3) each layer set on Val by a secret way into setup (2026-12-27) | superseded the same day by Val drawing its own order |
| `subsumption_setup_mockup.html` | choosing Val_Brooks' layers: (A) on Val, bottom-up with the one button; (B) planned in the guide, with a prediction | A is workable; B waits on the guide talking to Val (tentative, over USB) |

Decisions and open questions are recorded in `FUTURE_WORK.md`.
