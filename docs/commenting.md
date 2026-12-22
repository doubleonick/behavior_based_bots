# Commenting Val's code

How comments are written in the sketches students read (the waypoint sketches first,
`firmware/waypoints/`). Written 2026-12-18 with the owner. The general rules for student
code (braces, constants, SENSE / PROCESS / ACT) are in the `student-arduino-style` skill;
this guide adds what is particular to Val and the expedition.

## Who reads the comments

- **A child of about 8 to 12**, who may never have seen code.
- **An adult beside them who may not be able to write "Hello World"** and can't explain
  the code. The comments are often the only help in the room.

So every comment has to make sense to both, on its own, without the guide open.

## Two jobs, kept apart

| | says | words |
|---|---|---|
| **the expedition** | *what* Val is doing and *why* it matters: the creature, its behaviour | the notebook's: the jelly, a wire, feeling, pushing |
| **plain words + the term** | *how* the code does it | everyday words, then the real programming term |

The expedition never replaces a programming term. "The function goes back to its burrow"
is friendly but teaches nothing the child can use outside the notebook. Say what really
happens, in plain words, and name it.

## Plain words, then the term

Say what happens in everyday words, with the real term in the sentence:

```cpp
// "return" hands the answer back and ends the function at once,
// so the checks below it are skipped.
```

- **Explain each term the first time it appears in a sketch**, then use it plainly. Every
  sketch explains its own terms, because a family may start at waypoint 3.
- **Explain it the same way everywhere.** Use the wording in *Standard explanations* below,
  so a child meets one explanation, not five.
- A term gets one short explanation, not a lesson. The guide's adult notes can go further.

## Three layers

| where | job | expedition |
|---|---|---|
| **the header** (top of the main tab) | what this creature does; the hardware and wiring; how to set Val up; the tabs | the most |
| **above a function** | what it does and why, in 1 to 3 sentences, naming the term | a nod where it is accurate |
| **beside a line** | only *why*, or what a number means; never repeat the line | none |

Other tabs start with a short header of their own: what the tab is for, in one or two sentences.

## Where expedition comparisons fit

**Fits** (the comparison is true of the code):
- SENSE / PROCESS / ACT: what an animal does, too: feel, decide, move.
- a **wire**: like a nerve from the sensor to the wheel; its sign says which way it pulls.
- **push and glide**: how a jelly swims, and exactly what `jellyPush()` does.
- **felt**: how much of the stimulus Val feels, 0 to 1.

**Doesn't fit** (say it plainly instead): `return`, variables, types, I2C, registers,
`millis()`, `#include`. These are how computers work, not how animals do.

## Invite experiments

An adult who can't explain code can still run an experiment with the child. Comments
that invite one make them a fellow explorer rather than a stuck helper:

```cpp
const float PUSHES_A_SECOND_AT_FULL = 1.6;  // try 3: what will Val do? Predict, then try
```

This is the guide's predict-then-try habit. Put invitations on settings and numbers that
are safe to change, never on hardware facts.

**Mark what is safe to change.** Settings are grouped under one of two headings:
- `CHANGE THESE AND SEE`: settings for experiments;
- `THESE MUST MATCH THE HARDWARE`: pins, addresses, registers. Changing them stops Val
  working, not a lesson.

## Tone

- Short sentences, plain words, about the level of a 10 to 12 year old.
- Never "simply", "just", "obviously", "easy": they make a stuck reader feel worse.
- Calm, not cute. No jokes or exclamation marks in code comments; the story belongs in
  the guide and the header.
- One name for one thing, the same as the guide's: wire (not connection), felt, push,
  Val (not "the robot"). Programming terms are always the real ones.
- Say what is uncertain: "about 120 ms", not a false exact number.
- Numbers keep their units: ms, s, lux, degrees.

## Standard explanations

Use these words the first time a term appears in a sketch (adjust the grammar, keep the
meaning). Add to this table rather than inventing a new explanation.

| term | explanation |
|---|---|
| comment | `//` starts a comment: a note for people. The computer skips it. |
| tab | each tab is a file; the Arduino IDE joins them into one program |
| `#include` | brings in code from another file |
| variable | a named box that holds a value, which can change |
| `const` | a value that never changes while Val runs |
| `int` / `long` | a whole number (`long` holds bigger ones) |
| `unsigned long` | a whole number that can't go below 0, big enough for `millis()` |
| `float` | a number with a decimal point, like 0.5 |
| `bool` | `true` or `false` |
| `char` | one letter, in single quotes: `'A'` |
| array | a row of values under one name; `ports[0]` is the first |
| function | a named set of steps. You call it by its name; it can hand back an answer |
| `void` | the function hands nothing back |
| `return` | hands the answer back and ends the function at once |
| `setup()` | runs once, when Val is switched on |
| `loop()` | runs again and again, many times a second, for as long as Val is on |
| `if` / `else if` / `else` | do this only when the test is true; otherwise check the next |
| `for` | repeat the steps in `{ }`, counting with `i` |
| `millis()` | how many milliseconds since Val was switched on (1000 ms = 1 s) |
| `0x23` | a number written in hexadecimal (base 16), the way chip makers write addresses and registers |
| I2C, `Wire` / `Wire1` | I2C is the way the Atom talks to its sensors and the Motion over two wires, a bit like a phone line where each chip has its own number. `Wire` and `Wire1` are the Atom's two I2C lines |
| address | a chip's own number on the I2C line |
| register | a numbered setting or reading inside a chip |
| byte | a whole number from 0 to 255; bigger numbers are sent as two bytes |
| pin | one of the Atom's metal connections; the number is its name (G32 is pin 32) |
| `analogRead()` | measures the voltage on a pin, as a number from 0 to 4095 |
| `Serial` | text Val sends to the computer, shown in the Arduino IDE's Serial Monitor (115200 baud) |
| servo | a motor that turns to an angle; a *continuous* servo turns that into a speed |
| `constrain(x, low, high)` | keeps `x` between `low` and `high` |
| library | code someone else wrote and shared, for a job many sketches need |
| state | a variable kept from one time round `loop()` to the next, so what Val does can depend on what happened before |
| depleted | used up, run low: a supply that has been spent faster than it refills (waypoint 4's wire; in the sea hare, the chemical a nerve cell passes on). Not "tired", which names no quantity (`web/parallels.md`) |
| object, `tof.init()` | a variable that also has its own functions; a dot asks it to do one of its jobs |

## Checklist for a sketch

- [ ] Header: the creature and what it does, hardware and wiring, setup on Val, the tabs.
- [ ] Each tab starts with a short header saying what it is for.
- [ ] Every function has a comment above it: what it does and why.
- [ ] Every term is explained at its first use in the sketch, in the standard wording.
- [ ] Settings are under `CHANGE THESE AND SEE` or `THESE MUST MATCH THE HARDWARE`.
- [ ] At least one invitation to predict and try, on a safe setting.
- [ ] Line comments say why, never what the line already says.
- [ ] No "simply", "just", "obviously"; no exclamation marks.
- [ ] Read it as an adult who has never coded: is there a sentence you couldn't follow?
