/* Val's agent checklist (owner, 2026-12-02; the rungs are tentative): the page tracking the
   story's progress toward its ending. Reached by clicking a waypoint's badge on its Field
   Entry. Mock-up: web/mockups/guide/checklist.html. Each rung: what it is, the sticker of
   the creature that showed it, or a list of two (null: no drawing yet), the waypoint that earns it (0: Meet
   Val; 9: later; waypoint 5's rung waits on its creature), and where. */
window.GUIDE = window.GUIDE || {};
window.GUIDE.checklist = {
  runhead: 'Your expedition · the checklist',
  heading: 'Is Val an agent?',
  seen: 'seen in a creature',
  valCan: 'Val can do it too',
  of: 'of', soFar: 'so far',
  back: 'back to the Field Entry',
  toMap: 'back to the map',
  strands: [
    ['Navigate', [
      ['moves more or less with what it senses', 'jelly', 1, 'waypoint 1 · jelly'],
      ['turns toward or away', ['flatworm', 'turtle-hatchling'], 2, 'waypoint 2 · flatworm, hatchling'],
      ['arrives and stays, or visits and leaves', ['roundworm', 'hummingbird', 'earthworm'], 3, 'waypoint 3 · roundworm, hummingbird, earthworm'],
      ['is pulled and pushed, and balances the pulls', 'ant', 6, 'waypoint 6 · desert ant'],
      ['puts one goal ahead of another', 'lamprey', 8, 'waypoint 8 · jawless fish']]],
    ['Manipulate', [
      ['pushes things out of its way', null, 9, 'a side trail'],
      ['grabs and carries', 'ant', 9, 'ants (with a claw)'],
      ['changes its world for later: leaves a trail', null, 9, 'Val lays a trail']]],
    ['Communicate', [
      ["shows what's going on inside", 'val-badge', 0, 'Meet Val · its face'],
      ["follows another's signal", 'moth', 9, 'a trail, a song'],
      ["sends a signal that changes another's behaviour", 'frog', 9, 'two Vals']]],
    ['Inside', [
      ['gets used to things', 'seahare', 4, 'waypoint 4 · sea hare'],
      ['likes one thing best, or waits until it is strong enough', ['toad', 'tick'], 5, 'waypoint 5 · toad, tick'],
      ['remembers', 'roundworm', 7, 'waypoint 7 · roundworm, again'],
      ['learns', 'bee', 9, 'bee']]]
  ],
  last: ['needs something of its own', 'uncharted']
};
