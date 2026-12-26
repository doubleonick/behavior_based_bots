/* The guide's content for the prologue: words only. The owner's second draft (2026-12-09),
   from the owner's notebook pages, with the owner's own drawings (traced; the cell's wall
   and RNA finished, and the thinking picture redrawn, as the owner asked). Underlined
   (__word__) is a word to learn; bold (**word**) is emphasis. Four spreads; the last
   right-hand page only turns to Meet Val.
   Superseded: the third draft (web/mockups/guide/prologue_draft3.html, 2026-11-26). */

window.GUIDE = window.GUIDE || {};
window.GUIDE.prologue = {
  spreads: [
    {
      left: [
        { p: 'Billions of years ago, Earth was a planet of dull grey rock. Then' },
        { crash: 'prologue/crash.svg', alt: 'CRASH!' },
        { p: 'another young world slammed into it.' },
        { art: 'prologue/collision.svg', alt: 'Two grey young worlds crashing together, cracks glowing orange across them' }
      ],
      right: [
        { p: "The crash boiled Earth's oceans away. Deep inside, Earth grew hotter and began to churn." },
        { p: 'Pieces of the merging worlds flew out into space, and slowly gathered into something new: the Moon.' },
        { art: 'prologue/earth-after.svg', alt: 'The new Earth, glowing hot, with the rough shape of its first land, and the Moon beside it' }
      ]
    },
    {
      left: [
        { p: 'Slowly the new Earth cooled. Rain fell for a very long time, filling new oceans.' },
        { p: 'In that warm ocean water, some __molecules__ __evolved__ the ability to do something amazing: make copies of themselves.' },
        { art: 'prologue/rna-dna.svg', alt: 'A single twisted strand labelled RNA, and a double twisted strand labelled DNA' },
        { p: 'First __RNA__, then __DNA__. They are the chemical codes of life.' }
      ],
      right: [
        { p: 'The copies were never quite perfect. Most tiny mistakes, called __mutations__, were neutral; they changed nothing. A few made things worse. And a few made things better.' },
        { p: 'In time, a thin wall, or __membrane__, wrapped around some of these self-replicating molecules and kept the rest of the ocean out. That wall turned those replicators into the first true living things: __cells__.' },
        // the words on the picture are lettered by the guide, not traced (owner, 2026-12-09:
        // the traced handwriting looked bad); x, y, w are percentages of the picture
        { fig: 'prologue/cell.svg', ratio: 1.353, h: 230,   // h: smaller, so the page doesn't scroll (2026-12-26)
          alt: 'The first cell: a wall of lipid membrane, two rows of lipids with their tails meeting in the middle, around a long, curvy strand of RNA',
          labels: [
            { t: "Hi! I'm alive! I am more active than a rock, but I cannot make my own choices, yet!", x: 75.7, y: 5.4, w: 22.9, say: true },
            { t: 'Lipid Membrane', x: 76.1, y: 66.6, w: 22 },
            { t: 'RNA', x: 65.9, y: 83.9, w: 10 }
          ] }
      ]
    },
    {
      left: [
        { p: "It took ages, but these early cells evolved into lifeforms more familiar to us. The more complex life has become, the greater difficulty __scientists__ have had agreeing upon how to describe an __organism's__ __behaviour__, or how it acts in the world in response to how the world acts on it. Sometimes we see more of our own nature in other beings than is really there." },
        { art: 'prologue/thinker.svg', alt: 'A person, chin on hand, imagines a cell; the cell, in turn, imagines the sun' }
      ],
      right: [
        { p: 'We humans find __agency__ everywhere. The ability to act in the world, instead of just floating in it, is something we imagine we can see in the simplest of cells, in storms (we say bad ones are "raging"), and even something like falling objects that "want" to get to the surface of the Earth.' },
        { art: 'build/v1/s9.webp', alt: 'Val Brooks, Vehicle 1: a small robot with a battery, a face screen, a light sensor at the front and a wheel underneath', small: true },
        { p: 'Meet Val Brooks, named after two scientists who built machines to help understand living things.' },
        { p: 'Val is a robot. Val is not alive. Like the first cells, Val starts with no way to **really** be an agent: to' },
        { checks: ['navigate', 'manipulate', 'communicate'] },
        { p: 'But Val is here to help us understand' }
      ]
    },
    {
      left: [
        { p: 'how living things somehow came to be agents.' },
        { big: 'Can Val help us decide whether something that is not alive can **become** an **agent**?' },
        { p: "Let's find out! And maybe, just maybe, learn something about **you**, too…" }
      ],
      right: [
        { onward: true }
      ]
    }
  ],
  turn: 'turn the page',
  toVal: 'turn the page to meet Val'
};
