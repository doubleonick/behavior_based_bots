# Habitats and trials: the two shared formats (draft, 2026-12-15)

**Status: a draft for the owner to check.** Part of Phase 1 of `docs/waypoints-plan.md`.
Both Vals, the guide, the habitat card and the drawing use these. The values in the
waypoint 1 examples are **stand-ins** taken from the mock-up (`web/mockups/guide/medium/`)
until the owner's reference habitat is measured (`docs/measuring-val.md`, H).

## Units and directions

- Lengths in **mm**, angles in **degrees**, times in **ms** (as `config/robot_config.json`).
- Positions are measured from the floor's **back-left corner** as seen from where the explorer
  stands: **x** to the right, **y** towards the explorer. (The same way round as the screen.)
- A heading of **0° faces right** (+x), and headings grow **clockwise** seen from above:
  90° faces the explorer, 180° faces left, 270° faces the back.

## 1. The habitat definition

One per waypoint for the reference habitat (`web/guide/content/habitats/` when built), and
one per explorer for their own adjusted copy (kept with their progress).

```json
{
  "id": "wp1-reference",
  "waypoint": 1,
  "status": "stand-in",
  "source": "the mock-up habitat (2026-12-11); to be replaced by the owner's reference habitat",
  "floor": {
    "width_mm": 1200,
    "depth_mm": 750,
    "surface": "wood",
    "edge": "wall"
  },
  "lamps": [
    {
      "id": "lamp1",
      "kind": "desk lamp",
      "x_mm": 975, "y_mm": 375,
      "height_mm": null,
      "tilt_deg": 0,
      "pool": { "model": "glow", "spread_mm": 238, "lit_level": 0.45 }
    }
  ],
  "objects": [],
  "room": { "other_lights": "off" },
  "photos": []
}
```

- **floor.edge:** what's at the edge: `wall` (Val stops against it) or `drop` (Val would drive
  off; trials end at the edge).
- **lamps[].pool:** how bright the floor is round the lamp, as digital Val feels it. `glow` is
  the mock-up's model: full brightness under the lamp, fading with distance (half-strength
  at about 1.2 x `spread_mm`). `lit_level` is where "in the light" starts. **Measured
  pools replace this** once the lamp sheets are filled in (a table of readings by distance
  and angle, `model: "measured"`).
- **objects[]** (later waypoints): `{ "kind": "box" | "tape" | "wall", "x_mm", "y_mm",
  "width_mm", "depth_mm", "height_mm", "angle_deg", "colour" }`.
- **An explorer's copy** adds what they adjusted: the lamp's position, the floor's size,
  and `"pool_edge": [[x_mm, y_mm], ...]`, the edge of their visible pool of light as they
  traced it.

## 2. The trial record

The same whichever Val ran it.

```json
{
  "waypoint": 1,
  "trial": 1,
  "val": "physical",
  "habitat": "wp1-reference",
  "lamps_at_end": [{ "id": "lamp1", "x_mm": 975, "y_mm": 375 }],
  "wiring": { "wire": "+", "drive": "pulse", "pulse_shape": "push_glide" },
  "prediction": "in the dark",
  "start": { "x_mm": 900, "y_mm": 400, "heading_deg": 180 },
  "end": { "x_mm": 420, "y_mm": 380 },
  "outcome": "in the dark",
  "judged_by": "traced edge",
  "trace": [[900, 400], [860, 398]],
  "locked": true,
  "when": "2026-12-15T16:20:00"
}
```

A digital trial also keeps its whole run:

```json
"digital_run": {
  "model": "val-digital 0.1",
  "config": "robot_config 2026-12-16",
  "every_ms": 100,
  "path": [[900, 400, 180], [891, 400, 181], [880, 399, 183]]
}
```

- **val:** `digital` or `physical`. Every trial says which, so an explorer can change Val
  at any step, and the two can be compared later.
- **lamps_at_end:** where the lamps were when the end pin went in. Moving a lamp afterwards
  doesn't change a recorded trial (the mock-up's lock, 2026-12-11).
- **outcome is worked out, never chosen** (owner, 2026-12-15), from the end pin:
  1. **at the wall:** the end pin is within Val's half-length plus a little (about 70 mm)
     of the floor's edge;
  2. otherwise **in the light** or **in the dark**: for digital Val, by the pool's
     `lit_level`; for physical Val, by the explorer's traced `pool_edge` (inside = light),
     or by the pool if they haven't traced it. `judged_by` says which.
- **trace:** the highlighter's line, if drawn.
- **locked:** set when the explorer goes on to the next trial.
- **wiring.pulse_shape:** `push_glide` (owner, 2026-12-16): the more lifelike pulse, used
  for waypoint 1 by both Vals and now the firmware's default too.
- **digital_run** (digital Val only): the whole run, `[x_mm, y_mm, heading_deg]` every
  100 ms, with the model and config versions that made it. The owner's rule (2026-12-16):
  rerun if a rerun is certain to give the same run, otherwise keep the run. Today's
  digital Val would rerun the same, but it won't once its numbers change (a new
  measurement in `config/robot_config.json`) or once its sensors get real noise (realism
  level 3), so the run is kept. A 30 s run is about 300 points, a few kilobytes.

## Decided

- The pulse shape: `push_glide` (owner, 2026-12-16).
- Digital Val's run is kept, not rerun (owner's rule, 2026-12-16; see `digital_run`).
