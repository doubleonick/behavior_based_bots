# Making parallels in the notebook

How to place a new idea so it makes sense: the way habituation was settled with the
owner (2026-12-21). It worked for the owner when a looser version hadn't, and some
version of it should work for the explorer, for the grown-up beside them, and for
anyone reading the code. Use it whenever a waypoint brings in a mechanism, and
whenever two waypoints could be confused or their order questioned.

## The four moves

1. **Name what changes, as a quantity.** Not "the wire gets tired" but "the wire has
   a *supply*, a number from 0 to 1". A vague word leaves nothing to predict with;
   a named quantity does. Say what raises it and what lowers it.
2. **Show the rule in a few lines.** Three or four lines anyone can follow, in the
   words of the quantity: what reaches the wheel is what the sensor feels times the
   supply; carrying a signal spends supply; resting refills it. The same lines appear
   in the sketch (marked `NEW AT WAYPOINT n`), so the notebook and the code agree.
3. **Check that the picture is the biology, not a metaphor over it.** The sea hare's
   nerve cell really does run short of the chemical it passes on, and really does
   make more while resting. If the picture is only a metaphor, say so; if it is the
   mechanism (simplified), say that, and give the grown-up the real term (synaptic
   depression) with a confidence.
4. **Place it on a ladder: what changes, and where it lives.** Every waypoint
   changes one thing about what sits between sense and action. Line them up and the
   order explains itself, and so does the difference between neighbours.

## The ladder (as it stands, 2026-12-21)

| waypoint | what changes | where it lives |
|---|---|---|
| 1 | there is a wire: what Val feels sets how fast its wheel goes | the connection |
| 2 | the **body**: two halves, the wires straight or crossed; the code doesn't change | the body |
| 3 | the wire's **sign** (+ or −); 3c: two wires into one wheel, **summed** | the connection |
| 4 | the wire **changes with use, over time** (its supply) | the connection (a synapse) |
| 5 (Vehicle 4) | a **cell** on the wire: a threshold, a favourite level | the neuron |
| 7 (Vehicle 5) | a cell that **holds** a state: memory | the neuron |

Waypoints 6 (potential field) and 8 (layers, the ethology waypoint) add rows of their
own when they are written; a proposal, not decided: 6 "many pulls, added by direction:
the body's two wheels share them", 8 "one behaviour can silence another: the order of
the layers".

What the ladder showed for habituation: it isn't "neurons early". It is the last
thing a plain connection can do before a cell appears on it, and it brings time in
before neurons and memory. It is also the honest order: single cells habituated long
before there were nerve cells (Jennings' *Stentor*, 1906; high confidence).

## Versions for different readers

- **The explorer (8 and up):** the quantity as something they can picture and
  predict: "each wire has a supply; using it spends some; resting fills it up". The
  ladder as a page that fills in as waypoints are reached: one row each, in the
  notebook's hand, the new word circled.
- **The grown-up:** the same rows with the real terms (synapse, synaptic
  depression, neuron, threshold) and a confidence for each biological claim, in the
  grown-up notes.
- **A reader of the code:** the `NEW AT WAYPOINT n` lines are the ladder in code.
  Comparing two sketches shows exactly one rung. Waypoint 4 is also a programming
  rung: the first PROCESS step that keeps a variable (the supply) from one time
  round `loop()` to the next: state.

## Places it could go in the notebook (proposals)

- The *Inside* spread of each waypoint: the four moves in order (the quantity, the
  rule, "is this how the animal really does it?", the ladder with the new row).
- A ladder page near the back, filled in one row per waypoint, so the route reads as
  one growing machine.
- The grown-up notes: the term, the source, the confidence.

## Pitfalls

- A word that sounds technical but names no quantity ("tired", "learns", "wants").
  Use it for colour only after the quantity is named.
- A picture that fits the behaviour but not the mechanism. Check before using it;
  say when it is only a picture.
- Two rungs at once. If a waypoint seems to change two things, split it, or say
  which one is the lesson and mark the other as following along (as waypoint 2's
  steady speed follows the new body).
