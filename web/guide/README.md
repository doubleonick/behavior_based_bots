# The guide (web/guide)

The web guide itself, as far as it is built: the notebook's cover, the inside
cover, the map, Meet Val (stop 0) and Val's button. Started 2026-11-22. Open
`index.html` in a browser; nothing to install (fonts come from Google Fonts).

It follows the design principle in `web/OUTLINE.md`: style, content and art are kept
apart, so any one can change without touching the others.

| layer | where | holds |
|---|---|---|
| style | `style/notebook.css` | every colour, font and layout rule (the notebook look). A new look is a new stylesheet. |
| content | `content/opening.js`, `content/stop1.js`, `content/stop2.js` | every word, the places on the map, which creatures go where, the stops and the route. `[Square brackets]` mark placeholders. |
| art | `art/notebook/` | the notebook look's drawings, one file each: the Ci and its tile, the wordmark's gear and bulb, creatures (ink), stickers, icons, the cover picture, the map. `make_art.py` writes them. |
| art | `art/val/` | Val's avatar (from `cad/render/`), shared by every look |
| layout | `index.html`, `app.js`, `waypoint.js`, `stop1.js`, `stop2.js`, `tray.js`, `scenes.js`, `setup.js`, `face.js` | empty frames, and the code that fills them from the content and art (`app.js` the opening; `waypoint.js` the pages every waypoint's loop shares; `stop1.js` and `stop2.js` waypoints 1 and 2; `tray.js` the round observation windows and habitats; `scenes.js` the same for waypoints 3 to 8, creatures and a simulated Val (since 2026-12-03); `setup.js` lets the child set up a Try window's simulated Val after its first run (2026-12-08); `face.js` Val's face on the page, the firmware's hello and resting face). No words, no colours. |

## Pages

Since 2026-11-30: `#cover` → `#inside` → `#prologue1` → … → `#prologue4` (four spreads since 2026-12-09) →
`#meet-val` → `#button` → `#map` → … (the map shows waypoints 2 and 3 as not reached yet, since 2026-11-29). The cover is a field journal (since 2026-11-29 the ribbon-scroll label, `art/notebook/cover-label.svg`,
made by `web/mockups/guide/make_cover_label.py` with the lettering as outlines, and the explorer's
name on a slip below; the Ci pressed into the leather; stickers are earned later; the earlier printed
label comes back if `cover.label.scroll` is removed from the content); the
earlier covers stay available with `?cover=mix`, `stickers` or `picture`. The map is the
owner's own drawing (`art/notebook/map-owner.jpg`, cleaned: ruled lines removed, pen and
pencil kept), with places set on it in its own pixels; more places come with the owner's
redraw. Val everywhere is the ink-and-wash drawing from above (`art/val/val-top.svg`),
until the owner's redraw from the full assembly CAD.

Stop 1 (added 2026-11-25): `#stop1` (the jellies, and what to build) → `#watch` → `#describe` → `#look` → `#try`, carried over from the Vehicle 1 lesson mock-up. Val in the windows is simulated with the pulse drive, until real runs filmed from above replace it; the woodlouse is the living cousin. Stop 1 opens from the map once Val has been met.


`#cover` → `#inside` → `#map` → `#meet-val` → `#button` → back to `#map`, where the
route to stop 1 is now drawn in. The view is kept in the address, so any page can be
linked to.

- **The cover:** the mix chosen by the owner (2026-11-22): stickers lead, with the
  adventure picture as a postcard among them. Both pure options are kept: add
  `?cover=stickers` or `?cover=picture` to the address to see them. The explorer
  chooses the cover's colour (six).
- **The map:** drawn from the owner's sketch (sea, shore, ridge, grass, a river from
  the mountains through a lake to the sea) until the owner's redraw replaces
  `art/notebook/map.svg`. Since 2026-12-07: no Workshop; a place shows only once
  visited (a red pin and its name, which opens it); only the current leg is drawn. Val,
  in its latest form (`map.valForms`), travels each new leg once and waits at the
  ring; tapping the ring drops the pin, writes the name and opens the waypoint.
- **Two ribbons:** the red one is the movable bookmark; the green one always marks the
  map (on the map, it goes back to the page you came from).
- **Two arrows:** "turn the page →" and "next section ⇥", which skips a chunk of pages
  already seen (the prologue, a build, the rest of a section).
- **Remembered in this browser only:** the explorer's name, the day it was begun, the
  cover colour, the prediction on Meet Val, and whether Val has been met. Add
  `?reset` to the address to start again.
- **For testing (2026-12-21):** add `?test` to the address (`index.html?test`) and every
  place on the map shows its pin, and a "jump to (testing)" list in the bottom corner
  opens any page, grouped by waypoint. Any page also opens from its name after `#`
  (`index.html#w4a-try`). Both together: `index.html?reset&test#map`.

**Since 2026-11-30:** every spread is one size (the map's shape, 1040 wide, shrunk whole
on a smaller screen; `app.js` puts each page's writing in a `.pagebody` that scrolls if it
must); the only ways on are the blue links in the page corners; waypoint 1's steps are a
running head, not a row of boxes; the map's corner link and a pencilled ring say where to
go next; "stop" is "waypoint" in everything the reader sees.

**Builds (2026-12-01):** LEGO-style build instructions, made of reusable modules.
`content/builds.js` holds the parts (each once), the modules (the base, the drive wheel,
the counterweight, the front with its sensor and caster, a cable, the setup cards: each a
list of pages of steps, sub-assemblies, turn-over marks and setup cards) and the builds
(a build = its drawings folder, a parts overview and a list of modules). `builds.js`
lays a build out as spreads (`#build-v1-1` to `-6` for waypoint 1, between its opening
spread and Watch), numbering the steps through the build. Page numbers are counted in
reading order (`app.js`), so added spreads renumber what follows. The drawings come from
`cad/render/render_build_v1.sh` and `cad/render/package_build.py` (into
`art/notebook/build/v1/`); the setup photos from `web/reference/setup_v1/` (into
`art/notebook/setup/v1/`). A new build reuses the modules and gives its own drawings.

**Since 2026-12-02 (*The story* in `web/OUTLINE.md`):** `#prologue4` → `#meet-val` (Meet
Val and Wake Val up: predict, switch Val on, its face says hello; `face.js`) → `#map` →
`#stop1` (arrive) → `#watch` → `#describe` → `#canval` → `#build-v1-1`…`-6` (the whole
module, body first) → `#try` → `#look` → `#report` → `#map`. The button tour is gone; so is
waypoint 0's build (old addresses `#wake` and `#build-v0-…` open `#meet-val`).

**Since 2026-12-03 (basic form):** waypoints 3 to 8 (`content/waypoints.js`, laid out by
`stops.js`, which makes their sections): `#stop3` → `#w3a-watch` … `#w3a-look` → `#stop3b` …
→ `#stop3c` … → `#report3`, and on to `#report8`. Waypoint 8 is the ethology variant
(`#w8a-ethogram`, `#w8a-layers`). Placeholders: still drawings in the watch windows, one
build spread per part. Waypoint 5 is the toad and the tick, waypoint 6 two parts with the desert ant (2026-12-03). See `FUTURE_WORK.md`, *Waypoints 3 to 8,
basic form*.

## Checking it

`node tests/web/clickthrough.js` (and `... 390` for a phone) clicks from the cover to
the map and back, then through waypoints 1 to 8 and their builds, as a reader would, and fails if any step can't be clicked. It lists pages whose words scroll inside the page.

## Not yet

Saving that travels between machines; the sticker collecting; the Handbook; the moving
windows and builds from waypoint 3 on; Vehicle 1's setup cards inside the guide; Val's real runs in the windows; the
story text (all placeholders).
