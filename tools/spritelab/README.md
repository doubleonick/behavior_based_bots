# Sprite lab

A development tool (2026-12-24), not part of the guide: draw the 16-bit sprites, try every
colour a kid could choose, play the walk, and put the sprites on the map under a camera you
can tilt and zoom, to find the settings for the map trip (`web/mockups/guide/map_trip.html`).

**Open `index.html` in a browser** (double-click it; no server, nothing to install). It reads
the guide's map (`web/guide/art/notebook/map-owner.jpg`), its routes (`web/guide/content/opening.js`)
and Val's picture (`web/guide/art/val/v1-above-rear.png`), so keep it where it is in the repo.

It starts with the explorer from the map trip mock-up (`default_project.js`). Your work is kept
in the browser as you go; **Save project** downloads it as JSON (put it in the repo to keep
it), **Load project** opens one again, **Start over** goes back to the mock-up's explorer.

## Draw

- **Frames** down the left: click one to draw it. A frame can be a **mirror** of another
  (`left-a` is `right-a` flipped), so it follows the one it mirrors. `[` and `]` step through.
- **Tools:** Pen (B), Eraser (E, or right-click), Fill (G), Pick colour (I); Undo / Redo
  (Ctrl+Z / Ctrl+Y). Shift moves the whole frame a pixel; Flip turns it round. **Onion skin**
  shows another frame faintly underneath (the one above in the list, or one you name).
- **Colours:** each slot is one letter in the drawing (K outline, S skin, H hair...). Click
  the letter to paint with it. A slot with more than one colour is a **choice** the kid makes:
  `+` adds a colour, clicking one previews it, the colour box changes it, double-click removes it.
- **Walk:** each walk is a list of frame names (`down-a, down-b, down-a, down-c`), played
  side by side. The camera uses the walks named `down`, `up`, `left` and `right`.
- **Size** (top bar) crops or pads every frame. **New sprite** starts another (a creature, Val).

## Parts: hair styles (and later hats, glasses)

The explorer's body is drawn once without hair; each **hair style** is drawn over it, once for
each way the explorer faces (front, back, side; facing left is the right-facing drawing
flipped), whatever the legs are doing. A style can have a part **in front** of the body and a
part **behind** it: a ponytail seen from the front peeks out behind the head.

- **Parts** (left, under Frames): click a style to show it everywhere (walk, camera, export).
  New / Copy / Delete / Rename styles; **New part** starts another layer (a hat, glasses).
- **Drawing on** (over the drawing): the body, or the picked style in front or behind. While
  drawing a style the rest shows faintly; what you draw shows on every frame facing that way.
- Starting styles, named by how they look so any kid can choose any of them: short, cropped,
  long, ponytail, bunches, braids, bun, curly, headscarf. Hair bands (`R`) and the headscarf
  (`F`) are colour choices of their own; the hair colour (`H`) goes with every style.
- **Every choice** can put the styles down the side or across the top (say styles across,
  hair colours down). **Export every style** writes one sheet: a row per style, a column per frame.

Work saved in a browser before hair styles keeps its old explorer (a note says so):
**Save project**, then **Start over**, to get the new one.

## Every choice

Every combination of two choices (say skin down the side, hair across the top) for one frame,
the other choices as picked. For checking that each one reads.

## Camera

The sprite and Val walking a leg of the route on the map, the camera following. Sliders for
tilt, zoom, perspective, the sprites' sizes (in map pixels), how far Val walks behind and to
the side, walking speed, and how far ahead the camera looks. Drag "where on the leg" to stop
anywhere. **Preset** is the settings as JSON, to copy into the map trip.

## Export sheet

Downloads `<sprite>_sheet.png` (every frame, with the colours and styles as picked, at the size
you ask) and `<sprite>_sheet.json` (where each frame is in the sheet, the walks, the colours,
the styles). To make one sheet per colour choice, pick the colours and export again.
**Export every style** does every style of the part shown in Parts, in one sheet.
