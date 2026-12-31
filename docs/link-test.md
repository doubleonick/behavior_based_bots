# Three ways to give Val a number (2026-12-31)

For waypoint 8, each stack of cards could be a number from 1 to 64. This compares three ways
of getting that number from the notebook into Val. About 30 minutes. Nothing here has run on
the real Val yet.

| | sketch (`firmware/tools/`) | plugged into Val | needs |
|---|---|---|---|
| **Bluetooth** | `Link_BLE_Test` | nothing | Chrome or Edge on a computer; library **NimBLE-Arduino, version 2** (Library Manager) |
| **Picture** | `Link_Picture_Test` | nothing | nothing more |
| **Light** | `Link_Light_Test` | a DLight Unit, any port | a bright screen |

## Before

1. In the repository's folder: `python -m http.server 8000`
2. In Chrome or Edge: `http://localhost:8000/tools/link_bench/` (Bluetooth doesn't work from a
   file, or from another computer's address).

## For each way

1. Upload its sketch, then choose the same way on the page.
2. Do **five rounds**. Press *Start a round*, get the number into Val, and type the number Val
   shows. The page doesn't tell you the number until then. Not working after a minute?
   *It didn't work*.
3. Write a note: what was easy, annoying, or fun? A child trying it is worth more than the times.

**Bluetooth:** press *Find my Val*; the name in the browser's list should match the two blue
figures on Val. Then also try:
- [ ] Unplug the cable, run Val on its battery, and join again. How far away does it still work?
- [ ] Switch Val off while joined: does the page say Val has gone? Switch it on: can you join again?
- [ ] Serial Monitor: how much memory is left once Bluetooth is on?

**Picture:** five rounds as it is, then set `PRESSES_AS_IN_SETUP` to `false`, upload, choose
*nine presses* on the page, and do five more.
- [ ] Make a mistake on purpose: does the red cross come up?

**Light:** the square blinks about twice a second; **leave this one out if flashing lights bother
anyone in the room.** Screen brightness up, the DLight a few centimetres from the square.
- [ ] Five rounds at 300 ms. All right? Try 200. Not right? Try 400.
- [ ] Is a bright room a problem? Does a phone or tablet screen work?

## After

*Save the results* and send the file.

## What is known so far

- **Checked here** (`python tests/link/run_link.py`): the real sketches, built for this computer.
  All 64 pictures read, and every single-dot mistake caught, with both kinds of presses. Light: at
  least 63 of 64 read within three times round, no wrong numbers, with a pretend sensor in room
  light up to 300 lux and a screen adding 60 or more; in 600 lux with a dim screen (40) it mostly
  fails, but gives no answer rather than a wrong one. Bluetooth: the page and the sketch
  understand each other over a pretend radio.
- **Built for the Atom's chip** (ESP32 Arduino core 2.0.17, NimBLE-Arduino 2.6.1, FastLED 3.9.0):
  all three. Bluetooth fits: `W8_Layers` takes 29% of the program space, and 52% with it added.
  A newer board package may give somewhat bigger numbers.
- **Not known:** the real radio, the real screen and room, and which one a child likes.
