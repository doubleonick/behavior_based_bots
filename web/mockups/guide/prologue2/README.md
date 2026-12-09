# The prologue's pictures, second draft (2026-12-09)

How the pictures in `web/guide/art/notebook/prologue/` were made from the owner's notebook
photos (`web/reference/notebook/prologue_draft2_2.jpg` and `_3.jpg`). Kept so they can be
made again; the paths in the scripts point at a working folder, so set them before running.

| script | does |
|---|---|
| `ink.py` | a crop of a photo → the pen lines alone (paper, shadows and ruled lines taken out) |
| `cellfix.py` | finishes the cell: keeps the owner's RNA strand with bases (ticks) all along it, replaces the owner's wall with a drawn lipid bilayer (two rows of heads, tails meeting in the middle), takes out the handwriting (the guide letters the words over the picture), draws a new speech bubble and two arrows: RNA (to the curvy line) and Lipid Membrane (into the wall) |
| `tosvg.py` | ink + wash → the guide's ink-and-wash SVG (potrace for the ink; the wash an image under a watery filter) |
| `build.py` | the four traced pictures with their washes: `collision.svg`, `earth-after.svg`, `rna-dna.svg`, `cell.svg` |
| `thinker.py` | the thinking picture (a person imagining a cell, the cell imagining the sun), drawn to the owner's description in the same pen weight: `thinker.svg` |
| `crash.py` | CRASH! in yellow letters of cracked, crumbling rock: `crash.svg` |

Needs numpy, scipy, scikit-image, Pillow and potrace.

`spreads.png`: the four spreads as the guide shows them at 1100 px (2026-12-09, first version).
`spreads_1_2.png`: spreads 1 and 2 after the owner's first notes (2026-12-09): yellow CRASH!, shaded planets, the cell's words lettered, the arrow to the RNA line, green in the centre loop.
