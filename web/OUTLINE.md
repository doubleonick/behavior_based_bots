# Web guide: outline (draft for the owner to edit)

Status (updated 2026-11-22): **the guide is started** in `web/guide/`: the cover,
the inside cover, the map, Meet Val and Val's button, built to the design principle
below. The rest is mock-ups (`web/mockups/`). The tone is settled (an expedition, see *Decided since*). The path is
eleven stops, still tentative (each robot must work on Val before its lesson is
written). Everything here is a proposal to cut, reorder or rewrite.

This file is the guide's structure: the opening, the shape of every stop, the path,
the map, and saving progress. The reasons, corrections and dropped ideas behind it
are in `FUTURE_WORK.md` (*The web guide*), which also lists recent changes at the top.

---

## The big idea

The guide tells two stories side by side:

1. **Life's story.** How perception and action evolved: from a single cell that
   just speeds up or slows down, to bodies with two sides, to nervous systems that
   balance pulls against each other, to brains built in layers on top of older
   reflexes, to creatures that remember and learn.
2. **Val's story.** Val goes through the same steps, one wire at a time.

The lesson both stories teach: **simple parts, wired simply, give surprisingly rich
behaviour.** And the harder, more grown-up lesson: what we see as *wanting*,
*fear* or *curiosity* may be in the coupling between a body and its world, not in
a hidden plan inside it.

Two ideas from the literature to carry through every chapter:

- **Braitenberg's "uphill analysis, downhill invention."** It is easy to build a
  vehicle and hard to work out, from watching it, how it is built. Kids feel this
  directly: they predict, they are wrong, they look at the wiring, it was simple.
- **Brooks: "the world is its own best model."** Val keeps no map. It reacts to
  what its sensors give it right now, and that is enough for a lot.

Robotics informing cognitive science goes the other way too: each chapter ends with
a question about *us* (Is a moth that flies into a lamp "choosing"? When you flinch,
who decided?).

---

## Design principle: style kept apart from content and art (2026-11-22)

The notebook look should be replaceable later (another notebook, a comic, a field
guide) without rebuilding the guide. So the guide is built in three layers that
change independently:

1. **Style: one shared stylesheet of named values** (colours, fonts, paper, ink,
   borders, the leather) that every page uses. A new style is a new set of values,
   plus new rules only where the layout itself differs. Pages never set a colour or
   font of their own.
2. **Content: kept as data,** apart from the layout: the stops, creatures, places,
   promises, story text and labels. Changing the story does not touch the look, and
   changing the look does not touch the story. Placeholders live here too, marked as
   placeholders.
3. **Art: separate image files** (Val, each creature, each place, the Ci, stickers),
   referred to by name. A new style can swap in new drawings without editing pages.

What carries over and what doesn't: colours and fonts swap in minutes; drawings are
redrawn, not recoloured; the layout (two-page spreads, cards pasted on pages) only
suits styles that are also books. The mock-ups in `web/mockups/` do not follow this
(each is a standalone page with its own copies); the guide itself does.

---

## Design principles from The Hero's Journal (agreed 2026-11-26)

A gamified fantasy journal (91 days; tasks become quests, a hero moves along a
journey, colour-in art). Used as a model for coherence, not for its layout or style.
The owner has a copy; reference photos to come.

1. **One metaphor, used everywhere.** Every element is named in the expedition's
   terms, and the names are consistent (today the guide mixes stop, chapter, lesson,
   page, Handbook, notebook). A glossary to agree: started 2026-11-27 ("waypoint" for a stop; see *Waypoints*).
2. **Progress shown as a place:** the map, with the route drawn in as the child goes.
3. **The same shape every stop,** so it becomes a habit: Watch, Describe, Look inside,
   Try it, and the record.
4. **Theme, structure and free space in balance:** room on each spread for the
   child's own notes and drawings.
5. **The story unfolds with progress:** the prologue sets the quest; each stop adds a
   page of story.
6. **Mechanics, not just mood** (the journal's main criticism is that its theme is
   "vibes"): the game parts must do something. The agent checklist ticks off, the
   route unlocks stops, stickers are earned for something real, and the log holds
   the child's real results.

Not borrowed: its customisation (colouring in). The notebook already has its own:
the cover colour (superficial), and stickers that mark progress like Pokémon badges
(owner, 2026-11-26; not fully thought out yet).

---

## Visual consistency (2026-11-26, in progress)

The guide as built speaks eight visual languages (`web/mockups/guide/visual_audit.png`).
Decided by the owner:
- **Earned colour:** the notebook's own drawings stay ink (and pale wash, if chosen);
  full, bright colour belongs only to what the explorer collects or adds: stickers,
  the cover, the route.
- **Controls are notebook objects:** tabs, stamps, paper tags, pencilled boxes to tick;
  no web-app buttons.
- **One notebook, one way to turn the page (owner, 2026-11-30, after reading the guide on
  a computer):**
  - **The only ways on are the blue, underlined, handwritten links in the page corners**
    ("← back", "turn the page →" and their kin). *Dropped:* the orange buttons and the
    pale links floating above the notebook (they felt disjointed). The cover opens from a
    link written under it on the desk, or from the cover itself.
  - **Every spread is the same size:** the map's shape (917 × 632), 1040 wide, shrunk whole
    on a smaller screen so each page keeps the same words. What doesn't fit scrolls inside
    the page, and pages are written to fit. On a phone a page is at least page-shaped and
    grows rather than scrolls.
  - **No tabs:** a running head in small capitals at the top of the left page names the
    waypoint and the section (*Dropped:* the row of paper tabs in the waypoint mock-ups and
    the row of step boxes in the guide's waypoint 1; too busy).
  - **The order of the opening (owner, 2026-11-30):** cover → inside cover → prologue →
    **Meet Val → Val's button → the map**, then waypoint 1. The prologue ends by
    introducing Val as the explorer, so meeting Val follows it at once; the map came
    first before, which was jarring. Val's Workshop on the map still opens Meet Val.
  - **The arrow keys turn the page (owner, 2026-12-01):** → does what the forward corner
    link does and ← what the back link does, only when that link is on the page, so a
    step the guide holds back can't be skipped; on the cover → opens the notebook. Ignored
    while the explorer is typing. Phones and tablets keep the corner links.
  - **The ribbon bookmark (owner, 2026-12-01):** one ribbon, as in a real notebook, broad
    and red so it is noticed. It starts at the inside cover. On every page a ribbon hangs
    from the top edge of the right-hand page: only its end shows when the bookmark is
    elsewhere (tap it to put the bookmark here, as in Kindle); the whole ribbon lies down
    the page when it is here (tap to take it out, and it goes back to the inside cover).
    The ribbon out of the closed notebook opens it where the bookmark is; the cover and
    "open the notebook" still open it at the inside cover. Remembered in this browser
    only, like the rest of the explorer's progress.
  - **Builds are LEGO-style instructions made of reusable modules (owner, 2026-12-01):**
    numbered steps, each with a callout of its parts drawn to one scale; sub-assemblies in
    boxes; a turn-over mark; almost no words; setup cards are photos of Val's real screens
    with press symbols. A build is a list of modules (the base, the drive wheel, the
    counterweight, the front with its sensor and caster, a cable, the setup cards), so
    later builds reuse the common steps. Waypoint 1's build sits between its opening and
    Watch. The drawings are the CAD, sketched over (`cad/render/`).
  - **The map says where to go next:** a corner link ("go to waypoint 1, the Jelly
    Shallows →", or before Val is met, "start at Val's Workshop →") and a pencilled ring
    that breathes round the place. "Stop" is "waypoint" everywhere the reader sees it.
  - **Reference to come:** the owner is getting a dot-grid notebook, for photos of its
    pages and as the background for photos of assembling Val; the page look may change
    with it.
- **Open (owner, 2026-11-30): the round observation windows** ("petri dishes") as the way
  to watch activity. The owner is second-guessing them and has no better idea yet; they
  stay until one comes.
Open: the one drawing technique for everything in the world (Val, creatures, places,
the map, diagrams, the observation windows): ink line + soft wash, or pencil sketch in
the owner's style (`web/mockups/guide/val_two_styles.html`). Either way Val's 16-bit
pixel art leaves the pages (it can stay on Val's own 5x5 face).

**Drawing conventions (agreed 2026-11-27)**, so the owner's hand-drawn art and the
code-drawn art (Val, creatures, the map) read as one hand; the owner is redrawing
the prologue sketches with these:
- **Line:** one pen for everything (a 0.3 or 0.5 mm fineliner); a second, heavier pen
  only for outer outlines. One confident stroke per edge, no going over it (re-tracing
  is what makes a drawing sketchy). Close the shapes, so washes and hatching fit.
- **Shading:** left out of the line drawing; the chosen style adds it (washes, or
  hatching). If hatching by hand: one direction (45°, top right to bottom left) and
  one spacing.
- **Shapes and labels:** a few repeated forms (circles for worlds and cells, rounded
  rectangles for Val's parts); drawings at a similar size, so line weights match;
  short labels in the same handwriting, beside the drawing, not inside it.
- **Paper and capture:** plain or dot-grid paper; a scan or flat photo in even light.
  The cleaning step (trace to vector, remove specks) and either style can then be
  added automatically.
- **Val's lights (owner, 2026-12-26: the universal standard).** Every drawing of the Atom
  Matrix (the face, the setup screens, any new mock-up) uses one look, `web/guide/led.js`:
  a light grey case with an ink line, a black matrix, rounded-square pixels; a lit LED
  looks brighter than its level (the square root of it), with Val's glow as on the real
  matrix: a nearly white centre, the colour stronger round it, fading to the pixel's
  edges, and a thin glow round it. Chosen as "C with Val's glow" from
  `web/mockups/guide/setup_screen_styles.html`; replaces the round dots with halos
  (2026-12-23), which read washed out and dim.

---

## The opening (updated 2026-11-27)

Rebuilt to the design principles (owner, 2026-11-27), in `web/guide/`: the cover was too
much a video game's box, so it is now a field journal (a printed label with a small
ink-and-wash picture, the Ci pressed in; bright colour earned later as stickers). The
map follows the owner's own drawing (and will follow the redraw). The prologue now sits
between the inside cover and the map: cover → inside cover → prologue (3 spreads) → map
→ Meet Val. Val is drawn from above in ink and wash until the owner redraws it from the
full assembly CAD (its wheel is now under the body).

**The prologue, the owner's second draft (2026-12-09; replaces the 3 spreads of draft 3).**
Written and drawn by the owner in the notebook, four spreads (seven pages, and a last page
that only turns to Meet Val): the crash and the Moon; cooling, oceans, copying molecules
(RNA, then DNA); mutations, the membrane, the first cell ("Hi! I'm alive! I am more active
than a rock, but I cannot make my own choices, yet!"); life grown complex, and how hard
scientists find it to agree on describing behaviour; "we humans find __agency__ everywhere",
something "we imagine we can see" in cells, storms and falling things; Meet Val Brooks, not
alive, with no way yet to really be an agent (☐ navigate ☐ manipulate ☐ communicate, all
empty); "Can Val help us decide whether something that is not alive can **become** an
**agent**? Let's find out! And maybe, just maybe, learn something about **you**, too…".
Underlined: a word to learn; bold: emphasis. The owner's choices the same day: spelling
fixed only; "something we imagine we can see"; "how living things somehow came to be
agents"; the boxes all empty; the old "Val can be built, one step at a time" and the
definition of an agent dropped; the land on the new Earth is a proto-continent, no water
yet; **CRASH!** in big lettering of cracked, crumbling rock. Pictures: the owner's drawings
traced, with a wash; the cell finished (the lipid bilayer all the way round, bases along
the whole RNA, the arrow to the RNA); the thinking picture redrawn to the owner's
description (a person imagining a cell with organelles, no face; the cell imagining only
the sun) and open to the owner's own redraw; Val as Vehicle 1 where the owner drew the
face as a stand-in.
Owner's first notes (2026-12-09): CRASH! yellow and further left; the planets shaded; the cell's
words lettered over the picture instead of traced handwriting; the RNA arrow goes to the curvy line
in the middle, not between the lipid layers; green in the RNA's centre loop. The person in the
thinking picture is to be redrawn by the owner. Second notes (2026-12-09): the young Earth rust and
grey with glowing molten veins; the cell labelled as in the owner's reference picture (RNA on the
curvy line; Membrane enclosed RNA between the wall's two layers; Lipid Membrane). Third note
(2026-12-09): the wall redrawn as a clean bilayer (the owner's traced wall removed), its arrow
labelled Lipid Membrane; two labels in all, RNA and Lipid Membrane; then its heads made bigger and fewer, like
the reference. The Earth then made hotter, and the worlds and the Moon rocky and
matte rather than smooth and shiny (2026-12-09).

**Meet Val, redrafted, and physical Val or digital Val (owner, 2026-12-09).** Meet Val is the
owner's redraft, in the less stiff version they chose, over two spreads (the meeting, then
Wake Val up). It promises a choice at every waypoint, and the owner's answers settle its shape:
- The choice is made at "Can Val do that?": physical Val or digital Val, then straight on to
  the matching build and setup.
- Digital Val is built too, as a puzzle that feels like building: the view turns as you would
  turn the real robot for the next part; sub-assemblies are put together on their own first;
  pressing and holding a part in the tray is holding it, and shows a phantom of where it goes.
  (The owner's worry with plain snapping: "Why did the part jump from me? I don't feel like I
  placed it.")
- Physical Val keeps the build and setup pages; in place of the simulation come notebook tools:
  arrange the habitat to match your own table, then for each trial a numbered pin where Val
  started and a numbered flag where it stopped, and a highlighter to trace Val's path as you
  watch it (where you linger, it builds up: where Val spent its time). The highlighter replaces
  the "Val stopped" buttons.
- Physical explorers can then compare with digital Val in the same habitat (built in; the
  owner will test whether it helps).
- The two ways stay as alike as possible: digital explorers place the flags and highlight too.
A mock-up comes first: web/mockups/guide/medium/.

### Alternate (not decided): the prologue and the expedition's thread as gates (2026-12-01)

**Status: an alternate to the prologue as it stands (draft 3 in `web/guide/content/prologue.js`
and `web/mockups/guide/prologue_draft3.html`), which is kept. The owner is sure of neither
yet (2026-12-01).** Prompted by the owner: the move from early cellular life to agency is
clunky, Val comes in too early, and there is a *what* (the behaviour) and a *why* (Di
Paolo's: for the organism's own needs) with no connection between them.

**Three pieces, not two.** *What* it does (open, close, turn, stop); *how*: the rule
from sensing to doing, which is what each schema is (an action-selection strategy);
*why*: what the rule is for. The missing connection is the *how*, and the owner's
"(dis)allow" is its simplest form: **a gate.**

**The thread:**
1. *The first cell: a wall.* It keeps itself going; its wall decides what gets in.
   Always the same: alive, not yet acting.
2. *The first agent: a gate that answers a need.* It opens or closes, or swims,
   because of what it needs (Di Paolo's proto-agency: regulating what it is open or
   closed to, by its own needs; the owner's note 19, p. 87, read only in part; bacterial
   chemotaxis as the example). What, how and why are all present, and the why shaped
   the how.
3. *Val starts as a wall with no gates* (Meet Val: a face, no senses, no movement). Its
   first wire is a gate: signal let through (+), turned round (−), stopped (off), which
   are Val_Vehicle's wires (high confidence).
4. *Every waypoint adds a kind of gate:* one gate (Vehicle 1); a gate each side,
   crossed or not (Vehicles 2, 3); gates with thresholds and memory (Vehicles 4, 5);
   many gates summed (the potential field); one layer's gate overruling another's
   (subsumption, whose own terms are inhibition and suppression: high confidence).
5. *Val's why is borrowed from the explorer.* Nothing matters to Val; the child decides
   what the wiring is for. "Is Val an agent?" becomes "whose why is it?".
6. *Later, optionally:* Val sets some of its own gates (habituation, memory, learning
   with the bee) and perhaps gains a need of its own (seeking a charger, as Grey
   Walter's tortoises did, 1949). The expedition keeps raising the question rather than
   settling it.

**Its prologue order (draft lines only):** the cell keeps itself going ("its wall decides
what gets in") → things start to matter ("some things are good for it, some are bad") →
the first agents ("a door that answers a need"; no brain) → life builds better doors
(feeling, moving, choosing: the checklist) → **then Val**, after agency is introduced:
"a robot with no doors at all yet, and nothing it needs... whose need will they
answer?". Val's name then does its work: Braitenberg's wires (gates), Brooks's layers
(gates that overrule gates).

**Notes:** the gate as the thread across the schemas is a synthesis made here, not Di
Paolo's. It sits beside the existing checklist (navigate, communicate, manipulate: what
an agent *does*), which robotics uses; Di Paolo's sense is about *why*. Either version
can keep both. Check note 19 against the owner's scan (pp. 41-75) before quoting pages.

### Earlier notes on the opening (2026-11-22)

In the order a child meets it; mock-up `web/mockups/guide/opening_game.html`.

1. **The cover promises a game,** like a video game's box. Two options: an adventure
   picture pasted on the notebook's leather (Val in front, the creatures, a light to
   chase), or a cover covered in stickers of Val and the creatures. The notebook
   itself is modelled on the owner's real one (dot-grid pages; six cover colours the
   child may choose; the Ci mark).
2. **The inside cover expands the promise:** "On this journey you will…" (build a
   robot that grows, meet the creatures, find out how a brain can be made of a few
   wires, a challenge at every stop, a sticker for every place, write what you
   discover), and "This notebook belongs to".
3. **The map is the first spread,** as in a fantasy book: the places and their
   creatures, with no path yet; the route is drawn in as the child travels. The
   owner is drawing the geography (see *The map* below).
4. **Meet Val** (stop 0), then on to Vehicle 1.

Decided 2026-11-22 and built in `web/guide/`: the cover is a **mix, leaning on the
stickers** (the adventure picture as a postcard among them; both pure options kept,
`?cover=stickers` / `?cover=picture`); the map is drawn from the owner's river
sketch until the redraw; **the setup cards teach the button** (Meet Val hands over
to a "Val's button" spread with the touch glow); **Meet Val leads back to the map**,
where the route to stop 1 is drawn in. Still open: the promises' wording, and all
story text. The full
list is under *The opening sequence* in `FUTURE_WORK.md`.

---

## The story: your expedition, Val your companion (owner, 2026-12-02)

**Decided (owner, 2026-12-02); the checklist's rungs are tentative.**

**The flow, in the owner's words (2026-12-02):**
1. Earth's formation is interrupted with a CRASH. That event helps create the
   conditions for life.
2. Life goes from self-replicating molecules to cells distinct from their environment.
   Something new has happened! Now we can ask a question: are these cells agents?
3. Agents have unique relationships with their environments. They're not just passive
   matter: they communicate, navigate and manipulate within their environments. What
   lifeforms in Earth's history are agents? Val Brooks is a robot companion here to
   help answer that question. Val is awake now, but like early cells, Val cannot yet do
   what agents can do.
4. Will Val become an agent? Let's learn about some of life's evolutionary journey.
   Simple creatures will look complex. At every step we'll ask: is it an agent? Can Val
   do that? Is Val an agent?

Each waypoint then runs the same loop: here's a new creature; here's what it can teach
us; can Val do that? Have we seen any agents yet? What creature do we meet next, and
what new thing does it show us?

**Roles.** The expedition is the reader's; the notebook is theirs. **Val is the reader's
companion, not a guide:** a guide would already know the answers, and Val knows
nothing; it does exactly what it is wired to do, which makes it the reader's way of
testing their ideas about each creature. (Replaces earlier wording that made it Val's
expedition, and the Meet Val pages' tour of Val's mechanics, to be trimmed.)

**One notebook (owner, 2026-12-02).** No separate Handbook: two documents is confusing.
What a grown-up needs stays inside the notebook (as a pocket or envelope of notes at the
back, as real field notebooks have; to design). *Superseded:* *The Expedition Handbook*
as an appendix (2026-11, see *Decided since this outline*).

**The story's question and its evidence (comments, 2026-12-02).** Two questions compete
in the flow: "which lifeforms are agents?" (sorting; no natural ending) and "will Val
become an agent?" (about the companion the child built; it has an ending). The second is
the story's question, the first its evidence: each creature is a clue to what an agent
is, and each clue becomes a test for Val. Point 2 asks "are these cells agents?" before
agency is defined in point 3: show what is new, define agent, then ask (the order of the
gates alternate above). "The very first cells only kept themselves going" is the story's
starting line, not settled science (bacteria swim toward food); an early waypoint or side
trail can say so.

**In the guide (2026-12-02):** Meet Val is a short meeting: the companion, building Val's
body (the base module), waking it up, and the question "Will Val become an agent?"; the
tour of Val's parts and the button page are gone (the setup cards carry the presses).
Waypoint 1 runs the loop: arrive and the mystery; 1 Watch (two jellies, + and −, and the
woodlouse); 2 What are they doing?; 3 Can Val do that? (a prediction, before building);
the build and setup; 4 Try it (trials on the real Val, with a simulated Val for anyone
without one); 5 Look inside; 6 the Creature Report (is the jelly / the woodlouse an agent?
can Val do what they do? is Val an agent?) and the sticker.

### The waypoint structure (owner, 2026-12-02: decided; replaces the loop's steps above)

From the owner's notebook page "Waypoint Structure, 02 Dec '26", and answers the same day.
Mock-up of steps 3 and 4: `web/mockups/guide/waypoint1_flow.html`.

1. **Overview of the creature** (arrive; the mystery).
2. **How does *x* behaviour happen?** (the waypoint's question).
3. **Watch: one target creature, one target behaviour** (owner, 2026-12-02: waypoint 1
   shows only the jelly with the + rule; Jelly B and the woodlouse are not shown here).
   In the creature's own habitat, not an abstract tray: the jellies from the
   side in a column of sea (light from the surface, dim below), the woodlouse from above
   on a forest floor (a log's damp shade, a dry sunny patch). The round frame stays, to
   organise the page. No label names the rule, so nothing gives the answer.
4. **What is it doing? Rank the cards.** There is **one target behaviour** (waypoint 1:
   the jelly with the + rule); an alternate, if any, comes in step 5.
   - The hand: the right card and two or three decoys, not the whole deck.
   - Three rows: **Well suited**, **Somewhat fits**, **Definitely not**. Any number of cards
     in a row; ties share a row. A card left in the hand counts as "I don't know".
   - Submit with cards left unranked: "Some cards have not been ranked; if you want to rank
     them now, press Back, otherwise press Continue."
   - First Submit: a nudge (chosen by what is in Well suited), and a chance to re-rank.
   - Second Submit: "Did you rank this way because [a plausible reason]? Here is what
     scientists who study [jellies] say: [the official answer]." Always *scientists*, and
     always name what they study (owner, 2026-12-02: a rule for every waypoint).
5. **Can Val do that?** Predict before building; build; set up; run; observe the target
   behaviour. The answer is settled.
   **Then, if and only if there is an alternate behaviour or creature that is not solely
   another waypoint's** (owner, 2026-12-02), and only after the main experiment: "We just
   saw [this wiring lead to this behaviour], and Val performed its version. You said Val
   can[not] perform the [target] behaviour. What if we [make this change]? What do you think
   Val will do now?" Predict; build and/or set up; run; a follow-up response. Waypoint 1's
   alternate: the inhibitory (−) wire instead of the excitatory (+); the jelly that does it
   and its card (*Lazy*, a placeholder; no better name yet) come after. Where the woodlouse
   (the same + trick, a modern cousin) goes is to place by the same rule.
   **The simulated Val can be set up (owner, 2026-12-08; built the same day).** Each Try
   window's first Play is the usual run, set as the waypoint's words describe. After it
   (Val set down again, or 20 s of play), "set it up yourself" appears under the window,
   and stays for that window from then on. Then: drag Val, drag the little ring on the
   dotted line in front of Val to turn it (the owner chose this, mode A of
   `web/mockups/guide/try_sandbox.html`, over tap-then-buttons); drag the sources; one tag
   per kind, "− lamp +": + adds one, − takes away the last one the child added (owner,
   2026-12-08: anything added can be removed one at a time); drag any one out of the window
   to take it away; "put Val back", "the first setup". **Only the kinds of source the waypoint has** (owner): waypoint 1
   only Val (the lit half stays), 2 and 3a/3b, 5, 6b lamps, 3c lamps and damp tape, 4
   boxes, 6a and 8 lamps and boxes, 7 only Val; at most three of each (two strips of
   tape; 5b one lamp, the one a hand brings closer). The wiring stays the waypoint's. These
   runs are not counted in any tally. `web/guide/setup.js`.
6. **Look inside** (flip the cards) **and finish answering "Can Val do that?"**
7. **The Field Entry** (owner, 2026-12-02; it is a field notebook). *Superseded:* "Creature
   Report", the Octonauts' term (IP). Renamed in the guide the same day.
8. **Earn the badge → click it to see the checklist** (and the gold bookmark, above).

**The jargon, introduced gently (owner):** + is an *excitatory* connection, − an
*inhibitory* one; on the cards' backs, *same side (ipsilateral)* and *crossed
(contralateral)*, so the words are met beside what they mean.

*Superseded:* the loop's Describe as "pick the word that fits best, two tries" (stop1.js),
and Watch labels that named each jelly's rule.

**In the guide (2026-12-02, after the owner's answers):** waypoint 1 now runs this
structure in `web/guide/`: arrive and the question (one jelly); 1 Watch (the jelly in its
sea, `tray.js`); 2 What is it doing? (rank Restless, Lazy, Afraid, Explorer in three rows,
`cards.js`); 3 Can Val do that? (predict); the build; 4 Try it (the + wire); 5 What if?
(the − wire: predict, set up, run, then the follow-up, the second jelly and its card);
6 Look inside (flip the two cards; "So: can Val do what the jelly does?"); 7 the Field
Entry, with a parting footnote (an aquarium's jellies; a woodlouse under a log, owner's
words) and the badge, which opens the checklist (`checklist.js`). The woodlouse is no longer
watched in waypoint 1 (owner: it made it heavy). The gold checklist bookmark is not built.

**Waypoint 2 in the guide (2026-12-02).** The owner: waypoint 2 has both 2a and 2b, the
same structure as waypoint 1 but "an explicit 2a and 2b, not just a bonus". So the loop
runs twice, then one Field Entry:
- **2a, the flatworm** (same-side + wires): arrive (two eyespots, a left and a right; the
  question gives the factors); Watch (a stream bed from above, a sunbeam, a flat stone's
  shade); rank Restless, Aggressive, Afraid, In love (best: Afraid); Can Val do that? (two
  Val 1 modules side by side; which wheel does each sensor drive: same side or crossed?);
  the build (placeholder pages); Try it (lamp ahead, to the left / to the right: turned
  toward, turned away, straight on); Look inside (flip Afraid).
- **2b, the sea turtle hatchling** (crossed + wires): arrive (two eyes; the sky over the
  sea a little brighter at night); Watch (the beach at night from above, dunes, nest,
  sea); rank In love, Afraid, Aggressive, Explorer (best: Aggressive); Can Val do that?
  (no new parts: the answer is in the wires); Try it (swap the cables); Look inside (flip
  Afraid and Aggressive: crossing two wires turns one into the other).
- **Field Entry** for both (is the flatworm / the hatchling an agent? can Val do what they
  do? is Val an agent?), the flatworm badge (the checklist's "turns toward or away"), and
  a drafted footnote for the owner to rewrite.
**Waypoint 2's build (owner, 2026-12-02):** the left side is Vehicle 1 (refer to waypoint
1); then the right side, its mirror (servo on the right); then the two joined [the join is
not designed yet]; then setup ×2 (each module: its servo's side, a + wire, dark and bright).
For 2b the DLights stay in Port B, so the two DLight cables are swapped across (each to
the other module's Port B), then both are set up again.
**Less repeating (owner, 2026-12-02, second pass):** the right side is "build a second
Vehicle 1, with one change: its servo on the right": only that step is drawn, then the
pair. Waypoint 2's build is two spreads (was five): since 2026-12-03 the setup is shown
once, marked "do this twice, once on each Atom", with the right module's servo side in one line. No links back to other builds:
they led out of the waypoint.

**Waypoints 3 to 8 in basic form (2026-12-03).** Every waypoint to the ethology one now
exists in the guide in the waypoint structure, with placeholders where content is still
to come (moving windows, builds, stories, waypoint 5's creature). Waypoint 3c leaves out
"What is it doing?"; waypoint 8 replaces Watch and "What is it doing?" with Watch and
count (the ethogram, and its time budget as a bar) and "What's inside this Val?" (the
cards ranked into four layers). Details in `FUTURE_WORK.md`.

**Waypoint 0 has no build (owner, 2026-12-02).** The builds repeated each other, and
building Val's body before it could do anything stalled the opening. Meet Val and Wake
Val up are now one spread: predict, then switch Val on on the page, and its face says
"Hello, my name is, Val" with the words in a speech bubble (the real mouth shapes and
timing of the firmware's `sayHello()`, `web/guide/face.js`), then the promise and "Will
Val become an agent?". Vehicle 1's build at waypoint 1 builds the whole module, body
first (steps 1–9, six spreads), and ends "Switch Val on. Does it say hello, the way it did
when you met it?" Mock-up: `web/mockups/guide/waypoint0_hello.html`.
Not asked, so chosen as defaults for the owner to change: the hands of cards; the
habitats; the build as placeholder pages (not yet rendered from the CAD); the trial
outcomes. The waypoint 1 and 2 pages are now made by one file (`web/guide/waypoint.js`).

**The question gives the factors, not the answer (owner, 2026-12-02).** The arrival page
first told where the jelly ends up (the dim water) and then asked how; the watching only
explained an answer already given. Now it says what the creature can sense and do, and
asks how it responds: "The jelly's network of nerves can let it feel how much light is
around it, and pulse its bell in response. How does the jelly respond to different levels
of light?" The rule for later waypoints: name what goes into the creature's choice (what
it feels, what it can do), never the behaviour the explorer is sent to watch for.

### The agent checklist and badges (concept 2026-12-02; rungs tentative)

A page in the notebook: Val's own checklist, filled in pencil as the expedition goes, so
the answer can be seen approaching; the same checklist in each Creature Report, for the
creature. Each rung is earned at a waypoint and has a badge (the sticker system). Three
headings alone would be ticked too soon ("navigate" at waypoint 1), so each is broken
into rungs, plus a strand for what happens inside.

| strand | rungs, in order (tentative) | where Val might earn it (tentative) |
|---|---|---|
| **Navigate** | moves more or less with what it senses (kinesis) | 1, the jellies |
| | turns toward or away (taxis) | 2, flatworm / hatchling |
| | arrives and stays, or visits and leaves | 3, roundworm / hummingbird |
| | balances many pulls at once | potential field (desert ants) |
| | puts one goal ahead of another | subsumption (jawless fish) |
| **Manipulate** | pushes things out of its way | a side trail |
| | grabs and carries | an ant, with M5Stack's Catch Unit (a gripper on one more servo port; owner, 2026-12-02) |
| | changes its world for later: leaves a trail | Val laying trails |
| **Communicate** | shows what's going on inside (its face) | from Meet Val |
| | follows another's signal (a trail, a song) | ant trail; crickets, with microphones |
| | sends a signal that changes another's behaviour | two Vals, or Val and the child |
| **Inside** | gets used to things (habituation) | sea hare |
| | remembers | Vehicle 5 |
| | learns | bee, Vehicle 7 |
| | **needs something of its own** | left blank: the uncharted frontier |

Ten or so waypoints can't hold every rung, so some badges may be side trails. The last
rung stays empty on purpose: it is where the frontier begins.

**Badge → checklist, and a gold bookmark (owner, 2026-12-02; proposal, not built).**
Finishing the Creature Report gives the badge; clicking the badge opens the checklist,
updated. The checklist gets a bookmark of its own: **a gold ribbon**, beside the reader's
movable one, that jumps to it from anywhere. Gold marks it as the page tracking the story's
progress toward the foreshadowed ending. (It joins the ribbon bookmark of 2026-11; the two
must look different at a glance, and the gold one never moves.)

**Cards in the loop (owner, 2026-12-02: decided).** Describe is choosing a card's front;
Look inside is flipping it.

### Proposal: an ethology variant of the loop (2026-12-02; not decided)

For the hierarchy (subsumption) waypoint, and in small doses before it (owner's idea,
2026-12-02). Ethology is disciplined looking: describe what an animal does, not what it
feels; count it; then ask what lies behind it, which is the Braitenberg lesson done
properly. Tinbergen's model of instinct (1951) is itself a hierarchy of behaviours, one
blocking or releasing another, close kin to Brooks's layers (high confidence on Tinbergen's
model; medium on calling Brooks's layers its descendant). PAW-Robotics' *Robot Ethology*
already tests the mechanic (infer a robot's hidden hierarchy by watching it; `FUTURE_WORK.md`
FW-006, FW-008 there): an idea borrowed informally, nothing copied.

**The variant reverses the loop's direction.** Waypoints 1 to 3 go forward (creature,
predict, build, test). Here a creature (the jawless fish: forage below, escape above) is
watched as a field study, and a Val arrives **already wired with a hidden hierarchy**:
observe, record, infer the layers, rebuild to check. The checklist rung ("puts one goal
ahead of another"), the badges and the Creature Report stay the same.

| loop step | at the ethology waypoint |
|---|---|
| Watch | an **ethogram**: the creature's behaviours in neutral words, ticked as seen |
| Describe | a **time budget**: how often each happens, what comes before it |
| Can Val do that? | **What's inside this Val?** the same study of a Val with hidden wiring |
| Build | rebuild the guessed hierarchy and compare |

**The tools come in gradually,** so this waypoint is a culmination, not a jump: waypoint 1's
Describe says plainly that ethologists write what they see, not what they think the animal
feels; the trays' orange trails are named a time budget; waypoints 2 and 3 tick a small
ethogram. Tinbergen's four questions, cut to two for this age, could frame the Creature
Report: how does it do it? how does it help? Keep sheets to ticks and tallies, not prose.

**A field guide of twelve behaviour cards (owner, 2026-12-02).** An ethologist gets no
list; this audience gets one, as a small field guide at the back of the notebook. With
the Color, ToF and Key units, light and up to three colours:

| sense | approach | avoid |
|---|---|---|
| light (Color Unit) | approach light | avoid light |
| colour 1, 2, 3 (Color Unit) | approach colour (x3) | avoid colour (x3) |
| objects (ToF) | approach object | avoid object |
| touch (Key) | | escape front |
| (nothing felt) | cruise | |

Twelve cards: ten in approach/avoid pairs, plus **escape front** (the Key) and **cruise**
(what Val does when nothing else fires) unpaired. The task: which cards is this Val using,
and which wins when two fire at once? Mystery wirings use 2 or 3 layers from what is
plugged in (ordering 3 of 12 freely gives 1,320 possibilities: far too many). The cards'
names would naturally match PAW's `verb_target` behaviour names (`approach_light`,
`avoid_object`, `escape_front`, `cruise_straight`): a chance of a matching format to point
out, not to force.

**What the cards are (clarified 2026-12-02).** Pages in the notebook, on screen like
the rest of it: a field guide at the back, one card per behaviour, each with its name, a
small drawing of what it looks like from outside (Val's path curving toward a lamp), the
sense it uses, and the face symbol Val shows on a hint. Each card may carry a short looping
animation of that behaviour alone, drawn like the observation windows, to help match what
is seen on the floor to a card; the mystery itself is always the real Val.
- **It should feel like moving playing cards around on the page (owner).** The mechanics
  are a hierarchy builder's, with the tokens changed to cards: a hand of cards (the pool)
  and Val's stack (the hierarchy, top card wins); cards are dragged from the hand onto the
  stack, reordered by dragging, and dragged back. In PAW-Robotics the same mechanics are
  the Hierarchy Builder (`games/ethology/hierarchy_builder.py`: a behaviour pool, an
  ordered hierarchy, move and reorder). The owner means PAW's **web hierarchy builder**, a
  lab tool for a real-life ethology exercise (not in the checkout seen 2026-12-02). Borrow
  the mechanics; nothing copied.
- **What PAW's web hierarchy builder does** (Vassar-IRRL/RE_Hierarchy_Builder, `index.html`,
  read 2026-12-02; nothing copied):
  - Two lists, a behaviour pool and the hierarchy (numbered, top first). Click to select;
    arrow buttons move a behaviour between the lists or up and down. No drag: a double-click
    shortcut was removed because the lists are rebuilt on every change, so the element a
    second click lands on had been replaced (a lesson for dragging cards: don't rebuild the
    hand or the stack while a card is being moved).
  - Keyboard: → / ← move between the lists, Alt+↑ / ↓ reorder, scoped to the lists. The
    guide's ← / → already turn pages, so card keys must be scoped to the card area too.
  - Each behaviour has a category colour (escape, avoid, seek, cruise): a natural edge
    colour for the cards' mundane side.
  - Feedback as you build, in plain words: no cruise ("with every guard failing, the robot
    stops and stays stopped"); cruise not last ("a cruise behaviour always fires, so the N
    behaviours below it can never run"); more than the robot accepts. Good teaching lines
    for the card stack.
  - Nothing on the page suggests what a hierarchy should contain; the tooltips describe the
    action and no more. The robot validates the names and rejects a hierarchy whole, and
    reports which rung fired (the HUD): the same job as Val's "show me what you're doing".
  - The guide differs on purpose: cards are dragged like playing cards (owner), on a
    notebook page, with names a child reads.
- **Physical or NFC cards: a later option.** Printed cards could double as the way to load
  a wiring onto Val (the NFC idea in `FUTURE_WORK.md`): stack the cards and tap the stack
  onto Val; a mystery is a sealed "specimen card" a grown-up taps. It needs an NFC reader on
  Val and new firmware. Draw the notebook's cards so they can be printed later.

**Cards everywhere, two-sided (owner, 2026-12-02; proposal).** Behaviour cards could be
the guide's token for behaviour at every waypoint, not just the hierarchy one. **Front:
the word it looks like** (Braitenberg's psychological words); **back: the mundane
description** ("Aggressive" = one way of approaching something). Flipping a card is the
"Look inside" moment: uphill analysis, then downhill invention.
- Waypoint 1: *restless in the light* / more light, more pushes (+ wire, one wheel).
- Waypoint 2: *afraid* / turns away from it (uncrossed +); *aggressive* / turns toward it,
  faster as it gets closer (crossed +).
- Waypoint 3: *loves* / slows and stays facing it (uncrossed −); *explorer* / slows near
  it, then turns away and moves on (crossed −).
- Later: Vehicles 4 and 5 (the neurons), the potential field, and the twelve hierarchy
  cards (*hungry*? / approach colour; *startled* / escape front; *bored* / cruise).
How it fits: Describe becomes choosing a front; Look inside becomes flipping it; the
Creature Report lists the cards met; the cards collected along the way become the hand
dealt at the hierarchy waypoint, so earlier waypoints build the later one's vocabulary.
It is one notebook object used throughout (*Visual consistency*: controls are notebook
objects), and a deck that could be printed later. Risks: the deck grows (keep each
waypoint to two or three cards); the fronts are meant to tempt the anthropomorphic
reading, so the flip must always come (high confidence the flip is what makes it teach).

**The cards' look (owner, 2026-12-02, after the mock-up `web/mockups/guide/vehicle_cards.html`).**
- **Nothing on a card may give it away.** No waypoint mark and no colour by kind: "W1"
  on one card and "W2", "W3" on the others gives a waypoint-1 prediction away. Every card
  is the same ink with the same corner pip. Where a card was met is pencilled on its back
  (*found at ____*) once it has been met, so later waypoints have the reminder.
  *Superseded:* waypoint marks and kind colours in the corners (the first mock-up).
- **A source, not a light.** Braitenberg's sun stands for any stimulus. The cards say
  *source* and draw a generic one (a dot giving off rings, in a fading field), with a key:
  anything Val's sensors notice (light, a colour, a sound, a wall up close). Rather than a
  deck per sense, a waypoint about one sense could add a small mark beside the source
  (proposal). The paths are simulated from each wiring, a dot per tick of time.
- *When and how the cards are used in the loop:* the owner has ideas from playing
  waypoint 1; to settle with the flow.

**Val plays charades (owner, 2026-12-02): it becomes more helpful only if asked.** A hint
ladder (puzzle-game style, medium-high confidence it suits the age):
1. Watch: no help; fill the ethogram.
2. "Which cards could it be?": Val's face shows which senses are plugged in, ruling cards out.
3. "Act one out": Val runs one layer alone for a few seconds.
4. "Show me what you're doing": while driving, Val's face shows a symbol for the behaviour
   winning right now, so the hierarchy can be seen switching (this is the checklist's
   Communicate rung, "shows what's going on inside": Val helping is Val communicating).
5. Reveal: the wiring, drawn as the card stack.
The notebook can note which hint an answer needed, without scoring it ("How confident are
you?").

**Needs from the firmware (later; a design question):** hidden preset hierarchies a
grown-up chooses without seeing them (a setup screen or NFC cards); a hint press; running
one behaviour alone; a face symbol for each of the twelve. Val_Brooks has the behaviours and
the arbitration; presets, hints and symbols are new.

### The ending (owner's words, 2026-12-02)

> We finished our checklist. Val can now behave like creatures we would feel pretty
> confident calling agents. But, is this just cheap imitation? Would Val's namesake warn
> us that our robot companion may appear to be an agent while being a simple, cleverly
> designed machine with no real ability to [do things on the checklist]?
>
> Before we explore some uncharted territory, let's make one more notebook entry. Do you
> think Val is an agent? What evidence tells you "yes", or "no"? How confident are you?
> And, what might Val Brooks need to more convincingly be called an agent? Take a few
> minutes to write when you're ready. Then let's take Val to the uncharted frontier!

**Comments (2026-12-02).**
- It passes the story test: the question posed at the start ("will Val become an
  agent?") is answered (the checklist is full), and the reader is left with a judgement
  to make rather than a missing ending. "How confident are you?" ends on grading one's
  own certainty, a habit worth leaving with a child (high confidence that it works).
- **Val's namesakes disagree, and that is the ending's engine.**
  - **Braitenberg would warn us.** His "law of uphill analysis and downhill invention":
    machines built from simple wiring look far more complex than they are, and we read
    fear, love and aggression into them. It is what the reader has seen at every "Look
    inside" (high confidence).
  - **Brooks would likely push back.** His argument was that intelligence can arise from
    simple layers acting in the world, without an inner model ("the world is its own best
    model"); he might say what Val does *is* the real thing (medium-high confidence on
    characterising him this way).
  - **Di Paolo** (if he stays in the guide) asks about the why: does anything matter *to*
    Val? Val has no needs of its own, which is the checklist's blank last rung (medium).
  So the final entry has evidence on both sides and people the reader has met to argue
  with; "Val's namesake" in the owner's text can become "Val's namesakes".
- It pays off the prologue's "maybe learn something about **you**, too" if the last
  entry turns the question on the reader as well (what makes *you* an agent?), a choice
  for the owner.
- The frontier is the guide's end, not the robot's: what comes next (Vehicles 8 to 14,
  combined ideas, a need of Val's own) is uncharted on the map.

## Every chapter has the same shape

| part | for | what it is |
|---|---|---|
| **Story** | child | A short scene: where we are in life's history and what Val gets next. |
| **Build** | child + adult | What to plug in or move. One picture per step. |
| **Predict** | child | "What will Val do?" Written or drawn in the notebook *before* trying. |
| **Try** | child | Run it. The face reacts to what the sensors notice. |
| **Notice** | child | Prompts: was the prediction right? What surprised you? |
| **Name it** | child | The scientific word, after they've seen it (kinesis, taxis, inhibition...). |
| **Wonder** | both | A question about animals or people. No answer given. |
| **Grown-up notes** | adult | Setup, what's being learned, questions to ask, what usually goes wrong, going further. |

Since then (2026-11): each stop may also end in a **challenge** with that stop's
robot, and **open-ended play** in a home-made version of where its creatures live;
the child collects a **sticker** per place, like passport stamps; **setup cards**
show each screen Val will show (Vehicle 1 drafted). Grown-up notes become the
stop's page in *The Expedition Handbook*.

Predict-before-try is the core habit. It is the lab-notebook part, and the
notebook is what gets saved (see *Progress* below).

**Teaching the code: a second pass (owner, 2026-12-26).** So far the guide teaches the
logic only, on the behaviour cards. Reading and changing the waypoint sketches (each one
Vehicle 1's program with a few lines marked `NEW AT WAYPOINT n`) gets its own pass over the
waypoints after the first pass works well end to end. Where it goes in each chapter is
undecided (likely after *Name it*, or in the grown-up notes first).

---

## The progression

### The path (tentative, 2026-11-12; updated here 2026-11-22)

| stop | robot | body | firmware |
|---|---|---|---|
| 0 | Meet Val | one module, no sensors | exists |
| 1 | Vehicle 1 | one module, one wheel, one sensor | `Val_Vehicle`, exists; lesson filmed |
| 2 | Vehicles 2a / 2b | two modules joined, one wheel each | `Val_Vehicle` on each half; confirmed convincing on the robot by the owner |
| 3 | Vehicles 3a / 3b, ending on 3c (several senses, mixed wires) | as 2 | as 2 |
| 4 | Habituation | two modules, a ToF on a crossed − wire with a supply | the trial sketch `firmware/waypoints/W4_Habituation` (2026-12-21): the wire's supply is spent by carrying a signal and refilled by rest; not yet run on Val |
| 5 | Vehicle 4 (4a a favourite level, 4b a threshold) | one module; the orbit needs two | `Neuron` in `Val_Vehicle` (branch `expanded_vehicles`); first run on the robot recognisable |
| 6 | A fading memory (Vehicle 5 an optional side trail) | two modules, a Color Unit looking down on each | `Neuron` listening to itself; first run recognisable; fading and the off switch not yet in a waypoint sketch (swapped with 7, 2026-12-26) |
| 7 | Potential field | one module, two wheels, up to 3 sensors | `Val_Field`, exists (swapped with 6, 2026-12-26) |
| 8 | Subsumption | one module, two wheels, PaHub | `Val_Brooks`, a test bench (hierarchy set in the sketch, not yet on the robot) |
| 9 | Vehicle 7 (learning by association) | to decide | not built |
| 10 | Vehicle 6 (selection) | probably a web game | not built |

Vehicles 8 to 14 go in the appendix; a "frontier" of explorations that combine
ideas may follow stop 10.

**Creatures (decided 2026-11):** each stop shows a living animal from as old a
lineage as possible; the Handbook names the ancient ancestor. Body plans: no sides
(radial: jellies, Vehicle 1), then bilateral from Vehicle 2. Decided so far: the
jellies. Candidates from the owner's notes: the roundworm (dwelling and roaming),
ants (following a trail), the woodlouse. Floor colour stands for taste and smell
(chemicals on the ground), not colour vision.

### Depth at each waypoint (principle, owner, 2026-11-28; details not decided)

The waypoints felt too shallow. Depth should come from investigating, not from more
explaining: not a game woven into a textbook. Explanations arrive after the child has
seen something and has a question; the text stays short. Ideas to draw on (proposals,
not decided):
- a mystery that opens the waypoint, too big for one run;
- several field trials, each changing one thing (wire, lamp, drive, start, floor),
  predicted, run and recorded, each adding a clue;
- the child's own measurements (tallies, timings, hand-drawn charts);
- a real animal where possible (the woodlouse choice chamber, a classic school
  experiment), alongside Val;
- a challenge that needs the understanding to solve (park Val in the shade);
- optional deeper side trails for keen explorers; later waypoints look back at earlier.

**Each waypoint ends with a Creature Report** (owner, 2026-11-28; after the Octonauts'
creature reports): what the explorer observed, with options to choose from, and room
and encouragement for free writing. Then the expedition's question: **"Is Val an
agent?"** And the same question asked of the creatures Val imitates. The answers can
differ: a jelly regulates its own life (Di Paolo's sense of agency, see the prologue
notes) where Val, acting with no needs of its own, may not; and from waypoint to
waypoint the answers can change, which is the expedition's thread (the checklist:
navigate, communicate, manipulate).

### Waypoints: robots paired with creatures (2026-11-27)

**"Waypoint" is the guide's word for a stop on the expedition** (agreed with the owner,
2026-11-27; the first entry of the expedition glossary). Older text says "stop".
As far as the current proposals go; firmness as in the section below.

| # | waypoint | robot (what Val is) | creature(s) | how firm |
|---|---|---|---|---|
| 0 | Meet Val | a face only: it can't feel or move | none: the prologue's cell ("alive, but not agentic") | place decided |
| 1 | Vehicle 1 | one sensor, one wheel, no sides; pulse drive | jellies (pulse drive), the ancient stage; woodlouse (smooth drive), the living cousin; roundworm on a food patch, a floor-colour variant | jellies decided; pulse drive accepted 2026-11-24; pairing of drives decided 2026-11-25 |
| 2 | Vehicles 2a / 2b | two joined modules, uncrossed / crossed + wires: turns away or towards | **2a: flatworm** (planarian, an invertebrate: turns away from light); **2b: sea turtle hatchling** (a vertebrate: crawls towards the bright horizon); also ants on a scent trail, crickets to song if Val gets microphones | **decided 2026-11-29** (2a, 2b); others recorded ideas |
| 3 | Vehicles 3a / 3b / 3c | − wires: slows near and stays (love) or turns away (explorer); 3c mixes senses | **3a: roundworm** (*C. elegans*, a bilateral invertebrate: moves up the smell of its food, slows and stays; Val on **two ToF**, approaching a box and stopping at the distance the child set); **3b: hummingbird** (a vertebrate: visits a flower, lingers, moves on; Val on **two DLights**, several lamps as flowers); **3c: earthworm** (avoids light, seeks damp; Val on a **DLight and a Color Unit pointing down** each side, cyan or blue tape as damp ground) | **decided 2026-11-29** |
| 4 | Habituation | a wire with a supply: carrying a signal spends it, resting refills it (decided 2026-12-21; the connection changes, before a cell appears on it at Vehicle 4) | sea hare (*Aplysia*) | placeholder |
| 5 | Vehicle 4 | a nerve cell on the wire: threshold (4b), favourite level (4a) | 5a toad (favourite size; Picky), 5b tick (threshold; Patient) | decided 2026-12-03 |
| 6 | A fading memory | the nerve cell listens to itself a little: on food (blue tape) it slows Val, and keeps slowing a while after; Vehicle 5 (a cell that holds, another sense switches it off) an optional side trail beside the report | roundworm: dwelling lingers after food, then roaming | decided 2026-12-26 (owner); moved from 7 to 6 the same day |
| 7 | Potential field | two wheels, pushes and pulls summed; perhaps a literal hill via the IMU | desert ants (Wehner: a weighted sum of cues); 7a round a rock (Attracted, Repulsed), 7b between two cues (Equally attracted) | decided 2026-12-03; moved from 6 to 7 2026-12-26 (owner) |
| 8 | Subsumption | behaviours in layers (`Val_Brooks`) | an early jawless fish (Long's fish robot) | proposed |
| 9 | Vehicle 7 (association) | learns to link two sensors | **bee**, learning which flowers pay | **decided 2026-11-29**; no source yet in the owner's collection |
| 10 | Vehicle 6 (selection) | probably a web game: wirings copied with mistakes | none yet | open |
| beyond | the frontier | combined ideas; Vehicles 8 to 14 in the appendix | | |

**Decided 2026-11-29 (owner):**
- **Invertebrate against vertebrate:** uncrossed wiring is paired with an invertebrate,
  crossed with a vertebrate (2a flatworm, 2b sea turtle hatchling; 3a an invertebrate,
  3b the hummingbird), after Kinsbourne (the owner's source 04: uncrossed is the
  invertebrate plan, crossed the vertebrate one). For the Handbook: Braitenberg's
  crossed wires and the crossing of nerves in vertebrate brains are not the same
  thing; the pairing is an analogy that invites the question (medium confidence that
  invertebrate wiring is mostly uncrossed, as Kinsbourne argues).
- **The flower visitor, approximated twice:** at waypoint 3 the hummingbird's
  visit-linger-move-on by simple wiring (3b); at Vehicle 7 (waypoint 9) the bee
  learning which flowers pay. The same behaviour, explained two ways, by two animals.
  *Dropped:* the bee at 3b (it would break the contrast).

**Waypoint 4 (decided 2026-12-21):** habituation stays before Vehicle 4, as *the
connection changing over time*, not as a neuron: the wire has a supply (0 to 1); what
reaches the wheel is what is felt times the supply; carrying a signal spends it and
resting refills it. That is the sea hare's mechanism, simplified (synaptic depression),
and single cells habituate without nerves, so it belongs before the cell on the wire
(Vehicle 4) and memory (Vehicle 5). How this was placed, and how to make the same kind
of parallel elsewhere in the notebook: `web/parallels.md`.

**Waypoint 3 (decided 2026-11-29):** 3a the roundworm smells its food, Val measures
distance: different senses, the same wiring and the same "love", so it is the wiring,
not the sense. (Handbook: the worm compares by swinging its head over time, Val with
two sensors at once.) The roundworm returns at the memory waypoint (dwell and roam), a
second approximation, like the bee. *Dropped:* settling larvae for 3a (the owner wants
a bilateral invertebrate; barnacles would qualify, coral larvae would not).

Gaps: waypoints 5 and 10 have no creature; 4 is a placeholder.

**Sensors for the two-module waypoints (owner's units, 2026-11-29):** two DLights, two
Light Units, two Color Units, two ToF, two Keys, and soon two microphones.
- **Waypoints 2 and 3: the two DLights,** one per module (each module runs Val_Vehicle
  with its own sensor; the DLight is found in any port by itself). A matched pair, so
  Val doesn't veer from mismatched sensors. Two Light Units (each on its module's Port A)
  are the fallback.
- **3c (the earthworm: avoids light, seeks damp):** each side a DLight (light, − or +)
  and a Color Unit pointing down at a damp patch (cyan or blue tape), so the two senses
  are the earthworm's own.
- **Side trail at waypoint 2: ants on a scent trail,** the two Color Units pointing down
  at coloured tape.
- **The microphones:** crickets turning to song (phonotaxis), a sound version of 2b, as
  a later side trail; needs a microphone sensor class and a `Mic_Test` tool first (and
  servo noise checked).
- **Keys:** bumpers for subsumption, as now.
DLight inside Val_Vehicle is host-tested but not yet confirmed on the robot (the
owner's test of Ex7 was the standalone example).

### Waypoints 0 to 3c settled (2026-11-29)

**Decided (owner, 2026-11-29):** the creatures and robots of waypoints 0 to 3c are
settled. What is left to lock down is how Val senses at each, and that is decided on
the robot, not on paper.

| # | creature | Val | why this pairing |
|---|---|---|---|
| 0 | none (the prologue's cell) | a face only | alive is not yet agentic; Val can't feel or move yet |
| 1 | jellies (pulse drive); woodlouse (smooth drive) | one sensor, one wheel | no front, no sides: kinesis, speed only; the jellies are the ancient stage, the woodlouse the living cousin |
| 2a | flatworm | two DLights, uncrossed + | an invertebrate turning away from light |
| 2b | sea turtle hatchling | two DLights, crossed + | a vertebrate turning towards the bright horizon |
| 3a | roundworm | two ToF, uncrossed − | the worm smells, Val measures distance: the same wiring and the same "love", so it is the wiring, not the sense |
| 3b | hummingbird | two DLights, crossed − | a vertebrate visiting a flower, lingering, moving on; the bee at Vehicle 7 explains the same visit by learning |
| 3c | earthworm | DLight + Color Unit down, each side | several senses at once, and both are the earthworm's own (light, damp) |

**The chain on the cover label (2026-11-29).** The label's bottom path runs oldest to
newest: a single cell, the jellies, then **it forks.** Below, the animals without a
backbone (flatworm, roundworm, earthworm); above, those with one (sea turtle hatchling,
hummingbird); both branches run on, dotted, to "?", with *backbone* and *no backbone*
lettered small at their ends. Why:
- **It foreshadows the waypoints' contrast** (uncrossed wires with invertebrates,
  crossed with vertebrates, after Kinsbourne) without saying it: a child sees two kinds
  of animal on two paths before meeting the wiring that matches them.
- **The fork sits where it belongs:** the jellies have no front or sides, so they stay
  on the trunk; the split comes with the first animals that have a left and a right,
  which is also where Val first needs two modules. (Biology: the bilaterian split into
  protostomes and deuterostomes is older than backbones; the label simplifies to
  "backbone or not" for the reader, medium-high confidence that the simplification
  misleads no one at this level; the Handbook can say more.)
- **It grows:** later creatures join their branch (the bee below at Vehicle 7, the
  jawless fish above at subsumption), so the cover keeps up with the path.
*Dropped:* the single line cell, jelly, flatworm, ant, jawless fish (draft 3): the ant
and the fish belong to waypoints not yet decided.
Mock-up: `web/mockups/guide/cover_label_draft.html` (made by `make_cover_label.py`).
**On the guide's cover (owner, 2026-11-29):** the ribbon scroll replaces the printed
label of 2026-11-27 on the journal cover; the explorer's name and start date move to a
small slip below it, since the scroll has no room for them. No elastic strap on the journal cover
(owner, 2026-11-29): the label is centred on the face instead of offset to clear it.

**The map (stand-in, 2026-11-29).** Until the owner's redraw, the places are set on the
owner's map drawing in its own pixels, with placeholder names in brackets:
- **[Hatchling Beach]** (waypoint 2), on the upper shore past the Jelly Shallows: the
  hatchling's beach, with the flatworm beside it. The path climbs the coast from the
  sea, as the creatures do.
- **[The Lake Meadow]** (waypoint 3), past the ridge, below the lake: damp ground for the
  earthworm, soil for the roundworm, flowers for the hummingbird. The route crosses the
  ridge from the shore to the land.
Both show on the map with their creatures and "Not yet" until they are reached; their
routes are recorded in `web/guide/content/opening.js` and drawn only once reached.
The owner names the places on the redraw.

**Mock-up (2026-11-29):** `web/mockups/guide/waypoint3.html`, the same shape as waypoints
1 and 2 with two Watch spreads (3a coming to stay, 3b visiting) and a 3c spread (two
senses at once) after Look inside. Its simulated windows use a turning gain closer to a
real wheelbase than waypoint 2's; with waypoint 2's gain the hummingbird turned away
before it reached a flower. Pure crossed − wiring visits only by passing close (about
20 short visits a minute in the simulation), which is why the Wonder hands the real
flower-finding on to the bee.

**Left to lock down: the sensor setups, on the robot.** Each is unverified on Val:
- **2a / 2b, 3b:** two DLights, one per module (Val_Vehicle; found in any port). To
  check: the pair reads alike under one lamp, so Val doesn't veer (medium confidence;
  they are the same part). Fallback: two Light Units on Port A.
- **3a:** two ToF, one per module (Val_Vehicle, Port B). To check: the distance Val
  stops at is set on the setup screens; the two beams don't confuse each other at an
  angle (medium-low confidence, VL53L0X units can see each other's light).
- **3c:** each side a DLight and a Color Unit pointing down, both on one module, in two
  ports (Val_Vehicle looks for every sensor in every port and wires several to its one
  wheel). To check: both are found together, the Color Unit sees cyan or blue tape from
  Val's height, and the mix of + light and − damp (corrected 2026-12-03; it read − light and + damp) gives an earthworm-like run (medium
  confidence; this is the least tested setup).

### Creatures: where the decisions stand (2026-11-23)

Rebuilt from the repo, the session's history (mostly 2026-11-10 to 2026-11-12) and the
readthrough of the owner's sources (2026-11-10; the summaries, synthesis and gaps
files are kept outside the repo). Creature choices have waited on purpose: the robots
come first (owner, 2026-11-12).

**The rules (firm, the owner's):**
1. A living animal per stop, from as old a lineage as possible; the ancient ancestor
   in the Handbook. Some choices serve both (2026-11-10).
2. Body plans: radial first (jellies), then bilateral from Vehicle 2, which "opens
   doors" for more complex nervous systems (2026-11-10).
3. The robots are a coarse sampling of the tree; the appendix gives the depth
   (2026-11-11).
4. Creatures, habitats and the map are chosen after the robots (2026-11-12).
5. The Seminal Sea is the start. The owner names the places. If the woodlouse is the
   first creature, woods come down to the sea (2026-11-10).
6. Floor colour is taste and smell, not vision; the light-based creature ideas are
   to be revisited with that in mind (2026-11-18).

**Firmness:** *decided* (the owner said so or agreed); *recorded idea* (in
`FUTURE_WORK.md`, not confirmed); *proposed* (suggested, never answered);
*superseded*; *placeholder* (only on a mock-up or the guide's map).

| stop | creature(s) | firmness | notes |
|---|---|---|---|
| 0 Meet Val | none: chemistry in the early sea; energy before sensing (Lane); a living thing regulating what it lets in (Di Paolo) | place decided (Seminal Sea); no creature proposed | |
| 1 Vehicle 1 | jellies, as the stage and body plan | decided | Owner: "I don't have a jelly-analog in my robots." Proposed: three roles (jellies the stage; Val V1 the robot, "no sides yet"; the woodlouse the living animal to test). Not confirmed. |
| 1 | woodlouse | built into the V1 lesson mock-ups; as the stop's creature, unsettled (it is bilateral) | Early mock-ups called stop 1 "The Tide Pools". |
| 1 | roundworm (*C. elegans*) slowing on food (a − wire on a floor colour); bacteria as the oldest version | recorded idea | biology: high confidence |
| 2 Vehicles 2a/2b | flatworm (planarian): old bilateral lineage, two eyespots, turns from light ("coward") | proposed (2026-11-10) | |
| 2 | cockroach (2a), moth (2b) | superseded | |
| 2–3 | ants following a scent trail with two antennae (floor strip, a Color Unit per module) | recorded idea | trail following high confidence; left/right comparison the whole story: medium |
| 2 | Kinsbourne (source 04): uncrossed is the invertebrate plan, crossed the chordate, the crossing perhaps a by-product | a framing, not a creature | |
| 2–3 | crickets turning to song (Webb's robot crickets), if Val gets microphones | proposed (2026-11-23) | |
| 3 Vehicles 3a/3b/3c | basking turtle or lizard ("love"), bee ("explorer") | proposed, then effectively superseded by the radial/bilateral rework | |
| 4 Habituation | sea hare (*Aplysia*) | placeholder (map only) | sources: habituation is ancient, even in single cells |
| 5 Vehicle 4 | 5a toad (Ewert: prey by size), 5b tick (von Uexküll: drops at a smell) | decided 2026-12-03 | |
| 6 Potential field | desert ants (Wehner): a weighted sum of cues, no central decider | proposed as the best sourced match (2026-11-10) | replaced salmon (a metaphor only); ideas: a literal hill via the IMU, a wolf's long-range scent |
| 7 Vehicle 5 (memory) | roundworm: lasting dwell / roam states, ended by a change in what it senses | recorded idea (memory's off switch) | rat in a maze, in caves: superseded when memory moved earlier |
| 8 Subsumption | an early jawless fish (Long's fish robot, source 15: forage underneath, escape on top) | proposed (2026-11-10) | mountain goat earlier (unsourced); Gaveau's two reaching pathways for the Wonder; no Brooks source in the collection |
| 9 Vehicle 7 (association) | bees learning colours | placeholder (map only) | no source on associative learning |
| 10 Vehicle 6 (selection) | none | | probably a web game |

Not a stop, decided: gravity is a sense Val has from early on; jellies and comb jellies
(source 05) steer by gravity organs.

**Holding the rest up:** the corrected synthesis from the owner's terminal session
(asked for 2026-11-10: four errors, and the stages rebuilt as a real timeline); the
unbuilt robots (habituation, Vehicles 5, 6, 7); gaps in the sources (kinesis in real
animals, jellyfish themselves, Brooks, potential fields, associative learning).

In short: the rules are firm; the only creature fixed to a stop is the jellies at
Vehicle 1, with an open question of how the robot stands in for them.

**Vehicle 1 as the jellies (owner, 2026-11-23):** the jellies are the imperfect
ancient version; Vehicle 1 is the jelly principle with steering taken out (one
feeling, one push, no sides; the world picks the heading). Val gets both a regular
(smooth) drive and a pulse drive, in which the light sets how often it pushes; which
one a lesson uses is **not set yet**. Mock-up: `web/mockups/v1-lesson/pulse_drive.html`.
**Decided 2026-11-24:** stop 1 uses the pulse drive (push and glide), tested on Val.
**Built 2026-11-25** in `web/guide/` (owner's choices): the woodlouse is the living
cousin a child can watch; the stop is the lesson's four steps as spreads (Watch, What
are they doing?, Look inside, Try it), after an opening spread with the jellies and
what to build; Val in the windows is simulated (pulse drive) until real runs, filmed
from above with Val running straight, replace it.

The chapters below were written for the first six stops (2026-10) and are kept as
they were; stops 4, 5, 7, 9 and 10 have no chapter yet.

Hardware needed changes along the way, so each chapter lists it.

### 0. Meet Val

- **Life:** before there was anything that sensed, there was only chemistry.
- **Val:** Val wakes up. It has a face and nothing else: it can't feel or move yet.
- **Build/try:** (in the guide since 2026-12-02: no build; Val says hello on the page,
  and the real Val says it at the end of Vehicle 1's build) power on, see "Hello, my name is, Val", learn the button
  (short = change, long = confirm, hold 2 s = setup). Look at every face.
- **Grown-up notes:** flashing the firmware (once, by an adult), charging, what
  the face's expressions mean, safety around servos and small parts.
- **Hardware:** one Matrix + Motion. **Firmware:** exists.

### 1. Vehicle 1: Getting around (one sensor, one motor)

- **Life:** the first single cells. A bacterium doesn't steer; it just goes
  faster or slower depending on what it senses. That's **kinesis**.
- **Val:** gets one sense (light or distance) wired to one wheel.
- **Try:** + wire (more light → faster), then − wire (more light → slower). Where
  does Val end up spending its time?
- **Name it:** sensor, motor, excitatory, inhibitory, kinesis.
- **Wonder:** Val has no idea where the light is. So how does it end up in the dark?
- **Grown-up notes:** calibration (low/high points in setup); why a straight
  line of behaviour can still look purposeful; friction and wobble make V1 look
  "alive" (Braitenberg's own point).
- **Hardware:** one Matrix + Motion, one servo (S1), one sensor.
  **Firmware:** `Val_Vehicle`, exists.

### 2. Vehicles 2a and 2b: Fear and aggression (two sides, + wires)

- **Life:** bodies with a left and a right (bilateral animals, early worms). Two
  eyes, two sides, and now you can *turn*. That's **taxis**.
- **Val:** two sensors, two wheels. Same + wires as before, but now it matters
  *which* side goes to *which* wheel.
- **2a, straight (uncrossed):** turns away from the light, and speeds off. "Coward."
- **2b, crossed:** turns toward it and charges. "Aggressor."
- **Try:** predict both before trying. Swap the cables and watch the personality
  change.
- **Name it:** taxis, phototaxis, ipsilateral/contralateral (optional, for keen ones).
- **Wonder:** we called one "scared" and one "angry". Did we build fear?
- **Hardware:** as currently conceived, **two Matrix + Motion units**, one per
  side, each running `Val_Vehicle` with one sensor and one wheel. Crossed vs
  straight = which sensor is plugged into which half.
  **Firmware:** exists for each half (my reading; see open questions).

### 3. Vehicles 3a and 3b: Love and the explorer (− wires)

- **Life:** neurons that *calm* other neurons. Inhibition is how nervous systems
  settle, stay, and stop.
- **Val:** same two halves, now with − wires (Val starts at full speed and
  slows as the stimulus grows).
- **3a, straight:** approaches, slows, stops facing the source. "Love."
- **3b, crossed:** approaches, slows, then turns away to wander off. "Explorer."
- **Try:** mix them: light on +, distance on −. Now there are values in conflict.
- **Name it:** inhibition, attraction vs. avoidance, "emergent" behaviour.
- **Wonder:** Val 3a stays by the lamp. Does it like the lamp?
- **Hardware/firmware:** as chapter 2.

### 4. Potential fields: many pulls at once

- **Life:** animals with many senses at once, each pulling a little: smell this
  way, danger that way. The body goes where the pulls add up.
- **Val:** back to **one** Val with two wheels. Each sensor pushes or pulls in
  the direction it points, and the arrows add.
- **Try:** a light that pulls and a wall that pushes: where does Val go? Draw the
  arrows first.
- **Name it:** vector, field, sum, gradient.
- **Wonder:** if you're pulled toward cake and away from the dog next to it, what
  do you do? What does Val do?
- **Hardware:** one Matrix + Motion, servos S1 (left) and S2 (right), up to three
  sensors. **Firmware:** `Val_Field`, exists.

### 5. Subsumption: layers on layers

- **Life:** evolution doesn't redesign brains; it adds new layers on top of old
  ones. The old reflexes are still there underneath (the blink, the flinch), and
  newer layers can override them, but only sometimes.
- **Val:** behaviours stacked in layers: "don't hit things" at the bottom,
  "wander" above it, "go to the light" on top. A higher layer can quiet a
  lower one; a lower one can still take over when it matters.
- **Try:** build one layer at a time, each tested before the next. Predict what
  happens when two layers disagree.
- **Name it:** layer, suppression, inhibition (again, at a bigger scale),
  subsumption, arbitration.
- **Wonder:** when you pull your hand off a hot pan before you feel the pain,
  which "you" decided?
- **Hardware:** **one** Matrix + Motion (pick one of the two from chapters 2–3),
  with a PaHub for more sensors than three ports allow.
- **Firmware:** ~~not built~~ *(stale since 2026-10-23)*: `Val_Brooks` is a test
  bench with PaHub support and a fixed hierarchy, chosen by editing one line and
  reflashing. Setting the hierarchy on the robot is mocked up, not built.

### Where state machines and ANNs could fit

*Settled by the path (2026-11-12):* state enters as Vehicle 5 (a neuron that holds
its state), before subsumption; learning enters as Vehicle 7 (association), and
evolution as Vehicle 6 (selection), last. The options below are kept as the
reasoning.

Two candidate placements for each, to choose between.

**State machines (memory: Val is in a mood, a mode)**

- **Option A, before subsumption (as "chapter 4½").** Val gets an internal state
  that changes which wiring is active, e.g. *hungry* (3b, explores) vs. *fed* (3a,
  stays). Life parallel: motivation, sleep/wake. It's a small step from the
  vehicles and makes subsumption easier, because...
- **Option B, inside subsumption.** Brooks built his layers out of small state
  machines (his "augmented finite state machines"). So state machines could be
  introduced as *what a layer is made of*.
- Either way, Val's face is already a state machine kids have been watching all
  along (asleep → surprised → happy), which is a nice "you've seen this already"
  moment.
- Braitenberg's own Vehicle 5 (threshold units that hold a state) is the bridge
  from the vehicles to memory, if a book link is wanted.

**ANNs (learning: the wiring changes itself)**

- The vehicles already **are** tiny neural networks: each wire is a weight of +1,
  −1 or 0, set by hand. So ANNs can be a thread that runs through the guide
  ("Look, it's a network!") and a final chapter where the weights stop being set
  by hand and start being *learned*.
- **Option A, last chapter: learning.** Val learns which wiring works (e.g. a
  simple Hebbian or perceptron rule, so that wires that fire together strengthen).
  Life parallel: learning within one lifetime, vs. evolution across many.
- **Option B, a parallel track.** An "under the hood" sidebar in every chapter
  redraws that chapter's wiring as a network diagram, so the ANN chapter is
  familiar when it arrives.
- Braitenberg's Vehicles 6 (selection / evolution) and 7 (association) map onto
  this too.

My suggestion, for discussion only: A then A (state machines just before
subsumption, learning last), **plus** the network sidebar from the ANN Option B,
since it costs one drawing per chapter.

---

## Progress that travels between machines

Your point from Amazed Kingdoms: a child moves between a parent's laptop, another
parent's tablet, a grandparent's, a club's. Progress on one browser is lost on the
others. Options, which can be combined:

| option | how | carries notebook text? | needs accounts/server? | works on GitHub Pages? |
|---|---|---|---|---|
| **Save file** | "Save to file" downloads `val-progress.json`; "Load" opens it. Thumb drive, email, cloud folder. | yes | no | yes |
| **Save code** | A short code (like old game passwords) or QR that encodes chapters done. Write it on paper, type it in elsewhere. | no (too long) | no | yes |
| **Browser memory** | Auto-saves on that browser, as a convenience on top of the above. | yes | no | yes |
| **Accounts / sync** | Sign in; progress on a server. | yes | yes | no, needs a backend |

Suggested start: **browser memory + save file + save code**, no accounts. The save
file holds everything (chapters, predictions, notes); the code is the fallback
when there's no thumb drive to hand. Accounts can come later if it's worth running
a server. A printed notebook page per chapter also works offline and for
homeschool records.

---

## The map (2026-11-22, being drawn)

The first spread. A first mock-up put the sea on the left page and the land on the
right (oldest life to newest), with no path. The owner's sketch (2026-11-22) adds a
river from the mountains, through a lake, to the sea. Notes given on it:

- **The river is the path without being drawn:** the journey goes upstream, from the
  sea to the source, which is also oldest life to newest.
- **Bands of country order the stops:** sea, shore, a ridge, grassland, the lake,
  forest, mountains. The ridge can be a gate (onto land, or from vehicles to fields
  and layers); the lake a midway hub (fits the potential field); the mountains the
  end, with "Uncharted" beyond.
- **Watch:** room for eleven places along the river (bends, a ford, a waterfall,
  reed beds); Val's Workshop at the river mouth, so the way upstream is clear;
  nothing important in the spread's fold (the coast or ridge could run along it);
  the sea's share should match the number of water stops.

The owner will redraw it with these notes.

**Decided (owner, 2026-12-07): the map serves the journey, not the other way round.**
- The waypoints, creatures and content are not changed to suit the map. The journey is
  the one that tells the best story; the geography is changed to fit it: habitat
  *kinds* are moved, added or taken away so the path runs as linearly as possible
  along the river.
- Decluttered: a place shows only once it has been visited, as a red pin and its name
  (no creatures), and the pin opens that waypoint. No pin where the explorer has not
  been. Only the current leg of the route is drawn (to the furthest place reached); the
  next place has no pin yet, only the breathing ring and "Next: waypoint n". Built in
  `web/guide/app.js` (2026-12-07).
- The journey between the current waypoint and the next may be animated: three ways in
  `web/mockups/guide/map_journey.html` (the line draws itself; Val travels with the
  line behind; Val travels and the child's tap drops the pin and writes the name).
  **Chosen (owner, 2026-12-07): C.** "It feels like Val is standing in for you, and going
  on the journey, and I like the element of discovery." Built in `app.js`: Val travels
  each new leg once, drawing the dashes behind it, and waits at the ring; the tap (or
  the corner link, which no longer names the place) drops the pin, writes the name and
  opens the waypoint.
- **Val on the map is drawn in the form it had at the end of the last waypoint
  finished** (owner, 2026-12-07: "another way to show progress. You see Val progress to
  new forms along the way"): the face before any build, Vehicle 1 after waypoint 1, the
  two modules after waypoint 2 (`map.valForms` in `content/opening.js`; later forms
  come with their builds).
- **No Workshop on the map (owner, 2026-12-07):** "Val is with you. You have the
  notebook you are filling in as you work with Val. The workshop is wherever you are."
  Removed; waypoint 1's leg still starts where it stood, by the river mouth, where the
  journey upstream begins. (This replaces "Val's Workshop at the river mouth" in the
  notes above.)
- **A second ribbon (owner, 2026-12-07):** the map is the notebook's table of contents,
  so it must always be one tap away. A green ribbon on every page marks the map; on the
  map it lies down the page and goes back to the page you came from. The red ribbon
  stays the movable bookmark.

**Two ways to turn pages (owner, 2026-12-07).** The page arrow (→) turns one page. The
section arrow (⇥, "next section", above it) skips a chunk already seen: the rest of the
current section, or, from a section's last page, the whole next section when it is more
than one spread. Narration counts as a chunk (owner, 2026-12-07: "I've seen the setup
story for the waypoint a bunch: skip. I've seen the prologue a dozen times: skip"):
from the inside cover or any prologue page it goes to Meet Val. A waypoint's setup story
is on its one arrival spread, so the page arrow already passes it. A section is one step of a waypoint; a step of several
spreads is named `<step>-1`, `<step>-2`, ... (builds: `build-<name>-1`, ...), so any step
that grows past one spread is skipped the same way. It shows only where the pages it
passes over have all been seen (the first time through, every page is turned), and only
where the page's own forward arrow shows (a page that holds back, such as a prediction,
can't be skipped from). Built in `web/guide/app.js`; pages seen are remembered in the
browser (`seen`).

---

## Decided since this outline (2026-11)

- **Tone: expedition.** An old travel map (Indiana Jones style) with a red route;
  each chapter is a stop with a short story scene, and the guide opens with a
  prologue. The game feel carries the narrative; the notebook experiments are the
  player's part in the story (they fill "My expedition journal").
- **Everything is written to the child.** *(Superseded 2026-12-02: one notebook, no Handbook; see *The story*.)* Adult material moves to an appendix, *The
  Expedition Handbook*, for helpers and for older or more advanced explorers, which
  the player can open any time. (So the "Grown-up notes" part of each chapter
  becomes that chapter's Handbook page.)
- Mock-ups: `web/mockups/v1-lesson/` (`Expedition.dc.html`, `Handbook.dc.html`,
  `Lesson.dc.html`).

## Open questions for the owner

*Status (2026-11-22):* 1 is settled (expedition, with the notebook as the player's
part); 2 is confirmed (two joined modules give convincing 2a/2b and 3a/3b); 3 is
answered by `Val_Brooks` (one module, two wheels, PaHub); 4 is settled by the path;
5 is settled (real living animals, with the ancestor in the Handbook); 6 is open.
The opening's own open decisions are under *The opening*.

1. **Tone and frame.** Three you like, and they may combine rather than compete:
   - *Stranger in a strange land*: Val is newly arrived and gets its senses in
     life's order. Gives the **story**.
   - *Lab notebook*: predict / try / notice in every chapter. Gives the **habit**.
   - *Expedition*: the chapter map is a "tree of life" or timeline that lights up
     as chapters are done. Gives the **game**.
   A next step could be a mock-up of one chapter (chapter 1) in two or three tones
   to choose from.
2. **Two-controller vehicles (chapters 2–3).** Is my reading right: each half runs
   `Val_Vehicle` with one sensor and one wheel, and crossing = swapping which
   sensor goes on which half? (`FUTURE_WORK.md` also lists a one-controller
   two-wheel vehicle with a "which wheel" step; is that dropped, or a later
   alternative for families with one kit?)
3. **Subsumption on one controller with a PaHub:** confirm that's the plan, and
   whether the two-wheel Val from chapter 4 is the body.
4. **Placement of state machines and ANNs** (above).
5. **How much biology to name.** Real organisms (E. coli, planaria, moths, frogs)
   or keep it general ("the first cells", "the first worms")?
6. **Reading level.** Same text for an 8-year-old and a 12-year-old, or a short and
   a longer version of each story?
