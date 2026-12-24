/* The sprite lab's starting project (2026-12-24): the explorer from the map trip mock-up
   (web/mockups/guide/map_trip.html), split into whole frames so each can be edited.

   A project is plain data, saved as JSON by the lab's "Save project":
     sprites: [ { name, w, h,
       slots:  [ { key, name, colors: [...], pick } ]   a slot is one colour letter; a slot
                with more than one colour is a choice the kid makes (skin, hair, ...)
       frames: [ { name, rows: ['....KK..', ...] } ]    '.' is see-through
               or { name, mirrorOf: 'right-a' }         drawn as that frame flipped
       anims:  { down: ['down-a', 'down-b', ...], ... } a walk cycle, frame names in order
     } ]
     camera: the camera stage's settings (see index.html, CAMERA_DEFAULTS) */

(function () {
  // the mock-up's parts: bodies 14 rows, legs 4 rows
  const LEGS = {
    a: ['...KPPPKPPPK....', '...KPPK.KPPK....', '...KBBK.KBBK....', '....KK...KK.....'],
    b: ['...KPPPKPPPK....', '...KPPK.KPPK....', '...KBBK..KK.....', '....KK..........'],
    c: ['...KPPPKPPPK....', '...KPPK.KPPK....', '....KK..KBBK....', '.........KK.....']
  };
  const FRONT = ['......KKKK......', '....KKHHHHKK....', '...KHHHHHHHHK...', '...KHHHHHHHHK...', '...KHSSSSSSHK...',
    '...KSSESSESSK...', '...KSSSSSSSSK...', '....KSSSSSSK....', '...KTTGTTTTTK...', '..KTTTTGTTTTTK..',
    '..KSTTTTGTTTSK..', '..KSTTTTTGANNK..', '...KTTTTTKANWK..', '...KPPPPPPKKKK..'];
  const BACK = ['......KKKK......', '....KKHHHHKK....', '...KHHHHHHHHK...', '...KHHHHHHHHK...', '...KHHHHHHHHK...',
    '...KHHHHHHHHK...', '...KSHHHHHHSK...', '....KSSSSSSK....', '...KTTTTTGTTK...', '..KTTTTTGTTTTK..',
    '..KSTTTGTTTTSK..', '..KNNAGTTTTTSK..', '..KWNAKTTTTK....', '...KKKPPPPPPK...'];
  const SIDE = ['.....KKKK.......', '....KHHHHKK.....', '...KHHHHHHHK....', '...KHHHHSSSK....', '...KHHHSSESK....',
    '...KHHSSSSSK....', '....KHSSSSK.....', '.....KSSSK......', '....KTTTTTK.....', '...KGTTTTTTK....',
    '..KANGTTSTTK....', '..KNWKTTSTTK....', '..KNWKTTTTK.....', '...KKKPPPPK.....'];
  const SIDELEGS = {
    a: ['.....KPPPPK.....', '.....KPKPPK.....', '....KBBKBBK.....', '.....KK.KK......'],
    b: ['....KPPKPPK.....', '...KPPK..KPK....', '...KBBK..KBBK...', '....KK....KK....'],
    c: ['.....KPPPPK.....', '.....KPPKPK.....', '.....KBBKBK.....', '......KK.K......']
  };
  const frames = [];
  for (const k of ['a', 'b', 'c']) { frames.push({ name: 'down-' + k, rows: FRONT.concat(LEGS[k]) }); }
  for (const k of ['a', 'b', 'c']) { frames.push({ name: 'up-' + k, rows: BACK.concat(LEGS[k]) }); }
  for (const k of ['a', 'b', 'c']) { frames.push({ name: 'right-' + k, rows: SIDE.concat(SIDELEGS[k]) }); }
  for (const k of ['a', 'b', 'c']) { frames.push({ name: 'left-' + k, mirrorOf: 'right-' + k }); }
  const cycle = (d) => [d + '-a', d + '-b', d + '-a', d + '-c'];

  window.SPRITELAB_DEFAULT = {
    sprites: [{
      name: 'explorer', w: 16, h: 18,
      slots: [
        { key: 'K', name: 'outline', colors: ['#1c1612'], pick: 0 },
        { key: 'E', name: 'eyes', colors: ['#1c1612'], pick: 0 },
        { key: 'S', name: 'skin', colors: ['#f2c9a0', '#d9a273', '#a86b43', '#6e4529'], pick: 0 },
        { key: 'H', name: 'hair', colors: ['#2b1d14', '#7a4a22', '#d8a64a', '#b8452c', '#3d6fb8'], pick: 1 },
        { key: 'T', name: 'top', colors: ['#2f7d5b', '#c0392b', '#e3b23c', '#4a5fb0'], pick: 0 },
        { key: 'P', name: 'trousers', colors: ['#3b4a6b'], pick: 0 },
        { key: 'B', name: 'boots', colors: ['#4a2f1d'], pick: 0 },
        { key: 'G', name: 'satchel strap', colors: ['#6b4a2a'], pick: 0 },
        { key: 'A', name: 'satchel', colors: ['#8a6236'], pick: 0 },
        { key: 'N', name: 'notebook cover', colors: ['#1f5fa8', '#7a3b8f', '#c46a1f', '#2e6b3a', '#a0262e'], pick: 0 },
        { key: 'W', name: 'notebook pages', colors: ['#fbf6ea'], pick: 0 }
      ],
      frames,
      anims: { down: cycle('down'), up: cycle('up'), right: cycle('right'), left: cycle('left') }
    }],
    camera: null
  };
})();
