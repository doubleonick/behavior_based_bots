"""The cover label as a ribbon scroll (owner, 2026-11-27): a banner whose ends fold back
into notched tails; "Val's Expedition!" on top; Val's face in the centre; beside each roller an upright
picture that finishes the frame (left: the sun above the moon, a figure-of-eight between
them and a moth where the loops cross; right: a tree, a rock and a log, a slalom path
weaving up between them); along the bottom, the path's creatures, oldest to newest, forking into animals
without a backbone (below) and with one (above).
Sepia ink only."""
import math, re, os, sys
# The lettering is IM Fell English (OFL, Google Fonts). Given the font files, it is
# drawn as outlines, so the label looks the same as a plain image (where web fonts don't
# load), e.g. on the guide's cover. Without them it falls back to <text>.
#   python make_cover_label.py [folder with IMFeENrm28P.ttf and IMFeENit28P.ttf] [out.svg]
FONTS = sys.argv[1] if len(sys.argv) > 1 else ''
OUT = sys.argv[2] if len(sys.argv) > 2 else 'scroll.svg'

def lettering(text, x, y, size, italic=False, anchor='start'):
    """Text at (x, y) on its baseline, as outlines if the font is to hand, else <text>."""
    name = 'IMFeENit28P.ttf' if italic else 'IMFeENrm28P.ttf'
    path = os.path.join(FONTS, name)
    if not (FONTS and os.path.exists(path)):
        st = ' font-style="italic"' if italic else ''
        return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="IM Fell English, Georgia, serif"'
                f'{st} font-size="{size}" fill="{INK}">{text}</text>')
    from fontTools.ttLib import TTFont
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    f = TTFont(path)
    cmap, gs, hmtx = f.getBestCmap(), f.getGlyphSet(), f['hmtx']
    k = size / f['head'].unitsPerEm
    width = sum(hmtx[cmap[ord(ch)]][0] for ch in text) * k
    pen_x = x - {'start': 0, 'middle': width / 2, 'end': width}[anchor]
    parts = []
    for ch in text:
        g = cmap[ord(ch)]
        sp = SVGPathPen(gs)
        gs[g].draw(TransformPen(sp, (k, 0, 0, -k, pen_x, y)))
        parts.append(sp.getCommands())
        pen_x += hmtx[g][0] * k
    d = re.sub(r'-?\d+\.\d+', lambda m: f'{float(m.group()):.1f}', ' '.join(parts))   # 0.1 is plenty
    return f'<path d="{d}" fill="{INK}"/>'

INK = '#4e3b26'; PAPER = '#efe6cf'; SHADE = '#e2d6b8'
C = '/home/user/behavior_based_bots/web/guide/art/notebook/creatures/'
W, H = 620, 300

def creature(name, x, y, size, turn=0):
    body = re.search(r'<svg[^>]*>(.*)</svg>', open(C + name + '.svg').read(), re.S).group(1)
    return f'<g transform="translate({x - size/2} {y - size/2}) rotate({turn} {size/2} {size/2}) scale({size/100})">{body}</g>'

o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">']
# ---- the ribbon scroll: a wide banner whose ends fold back behind it into notched
# (swallowtail) tails, the folds shaded as the back of the ribbon ----
L, R, T, B = 52, W - 52, 26, H - 26
BACK = '#d8caa6'
for side in (-1, 1):
    x = L if side < 0 else R                    # the banner's edge, where it folds back
    ox = x - side * 0                           # the fold line
    tail = x + side * 40                        # how far the tail reaches out
    # the tail behind, lower than the banner, with a notch cut in its end
    o.append(f'<path d="M{x - side*6} {T+30} L{tail} {T+30} L{tail - side*16} {(T+B)/2 + 14} L{tail} {B+12} L{x - side*6} {B+12}Z" '
             f'fill="{SHADE}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>')
    # the fold: a small triangle of the ribbon's back where it turns under
    o.append(f'<path d="M{x} {B-2} L{x - side*6} {B+12} L{x - side*6} {B-2}Z" fill="{BACK}" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round"/>')
o.append(f'<path d="M{L} {T} C{W*0.3} {T-7} {W*0.7} {T+7} {R} {T} L{R} {B-2} C{W*0.7} {B+5} {W*0.3} {B-9} {L} {B-2}Z" fill="{PAPER}" stroke="{INK}" stroke-width="2"/>')
# ---- the title ----
o.append(lettering('Val’s Expedition!', W/2, 68, 36, anchor='middle'))
o.append(f'<path d="M192 80 H296 M324 80 H440" stroke="{INK}" stroke-width="1"/>')   # broken under the p's stem (owner, 2026-11-29)
# ---- Val's face ----
fx, fy, fs = W/2, 146, 84
o.append(f'<rect x="{fx-fs/2}" y="{fy-fs/2}" width="{fs}" height="{fs}" rx="15" fill="{SHADE}" stroke="{INK}" stroke-width="2"/>')
o.append(f'<rect x="{fx-fs/2+9}" y="{fy-fs/2+9}" width="{fs-18}" height="{fs-18}" rx="6" fill="#f6efdc" stroke="{INK}" stroke-width="1.3"/>')
lit = {(1, 1), (3, 1), (0, 3), (1, 4), (2, 4), (3, 4), (4, 3)}
cell, gap = 9, 3
g0x, g0y = fx - (5*cell + 4*gap)/2, fy - (5*cell + 4*gap)/2
for r in range(5):
    for c in range(5):
        o.append(f'<rect x="{g0x + c*(cell+gap):.1f}" y="{g0y + r*(cell+gap):.1f}" width="{cell}" height="{cell}" rx="1.4" '
                 f'fill="{INK if (c, r) in lit else "none"}" stroke="{INK}" stroke-width="0.85"/>')
# ---- left, upright beside the roller: the sun above, the moon below, a figure-of-eight ----
lx, sy, my = 92, 88, 208
o.append(f'<path d="M{lx-30} {sy} C{lx-30} {sy+40} {lx+30} {my-40} {lx+30} {my} C{lx+30} {my+36} {lx-30} {my+36} {lx-30} {my} '
         f'C{lx-30} {my-40} {lx+30} {sy+40} {lx+30} {sy} C{lx+30} {sy-36} {lx-30} {sy-36} {lx-30} {sy}Z" '
         f'fill="none" stroke="{INK}" stroke-width="1.3" stroke-dasharray="2 5" stroke-linecap="round"/>')
o.append(f'<circle cx="{lx}" cy="{sy}" r="11" fill="{SHADE}" stroke="{INK}" stroke-width="1.6"/>')
for k in range(10):
    a = 2 * math.pi * k / 10
    o.append(f'<path d="M{lx + 15*math.cos(a):.1f} {sy + 15*math.sin(a):.1f} L{lx + 20*math.cos(a):.1f} {sy + 20*math.sin(a):.1f}" stroke="{INK}" stroke-width="1.3" stroke-linecap="round"/>')
# the moon: a full disc with a smaller disc taken out of its right side
o.append(f'<mask id="moonbite"><rect x="0" y="0" width="{W}" height="{H}" fill="#fff"/><circle cx="{lx+9}" cy="{my-4}" r="13" fill="#000"/></mask>'
         f'<circle cx="{lx}" cy="{my}" r="15" fill="{SHADE}" stroke="{INK}" stroke-width="1.6" mask="url(#moonbite)"/>'
         f'<path d="M{lx+2.3} {my-14.8} A13 13 0 0 0 {lx+11.6} {my+8.4}" fill="none" stroke="{INK}" stroke-width="1.6"/>')
o.append(creature('moth', lx, (sy + my) / 2, 22, 10))
# ---- right, upright beside the roller: a tree, a rock and a log; the path weaves up ----
rx = W - 92
o.append(f'<g stroke="{INK}" stroke-width="1.6" fill="{SHADE}">'
         f'<path d="M{rx} 108 V122" fill="none"/><path d="M{rx-13} 110 L{rx} 76 L{rx+13} 110Z"/>'
         f'<path d="M{rx-19} 168 C{rx-21} 152 {rx-5} 144 {rx+5} 147 C{rx+16} 149 {rx+22} 160 {rx+19} 168Z"/>'
         f'<rect x="{rx-21}" y="204" width="38" height="15" rx="7.5"/><ellipse cx="{rx+14}" cy="211.5" rx="3.5" ry="7.5" fill="{PAPER}"/></g>')
o.append(f'<path d="M{rx+2} 252 C{rx-36} 246 {rx-38} 226 {rx-30} 212 C{rx-20} 194 {rx+34} 196 {rx+32} 172 '
         f'C{rx+30} 150 {rx-34} 152 {rx-32} 128 C{rx-30} 102 {rx+26} 108 {rx+22} 84 C{rx+20} 70 {rx+6} 66 {rx} 64" '
         f'fill="none" stroke="{INK}" stroke-width="1.3" stroke-dasharray="2 5" stroke-linecap="round"/>')
o.append(f'<path d="M{rx+8} 254 m-5 0 a5 5 0 1 0 10 0 a3.5 3.5 0 1 0 -7 0 a2 2 0 1 0 4 0" fill="none" stroke="{INK}" stroke-width="1.3"/>')
# ---- bottom: the path's creatures, oldest to newest (2026-11-29) ----
# One trunk (the cell, then the jellies, which have no front or sides), then the path
# forks: animals with a front and two sides split into those without a backbone (below:
# the flatworm, the roundworm, the earthworm: uncrossed wires) and those with one (above:
# the sea turtle hatchling, the hummingbird: crossed wires). Both branches run on, dotted,
# to the "?". The fork foreshadows the waypoints' invertebrate / vertebrate contrast.
TY, UY, DY = 226, 205, 243                          # trunk, upper (backbone), lower (no backbone)
FK = 224                                            # where the path forks
o.append(f'<path d="M134 {TY} C160 {TY-8} 176 {TY+8} 200 {TY} S216 {TY-4} {FK} {TY}" fill="none" stroke="{INK}" stroke-width="1.4"/>')
o.append(f'<path d="M{FK} {TY} C{FK+12} {TY} {FK+14} {UY} {FK+30} {UY} S380 {UY-5} 420 {UY}" fill="none" stroke="{INK}" stroke-width="1.4"/>')
o.append(f'<path d="M{FK} {TY} C{FK+12} {TY} {FK+14} {DY} {FK+30} {DY} S380 {DY+4} 420 {DY}" fill="none" stroke="{INK}" stroke-width="1.4"/>')
for y in (UY, DY):                                  # both run on, dotted, to the question
    o.append(f'<path d="M420 {y} C436 {y} 440 {TY} 456 {TY}" fill="none" stroke="{INK}" stroke-width="1.4" stroke-dasharray="2 5" stroke-linecap="round"/>')
o.append(f'<circle cx="{FK}" cy="{TY}" r="2.6" fill="{INK}"/>')
bx, by = 150, TY - 2                                # a single cell, with its tail
o.append(f'<g stroke="{INK}" stroke-width="1.3" fill="{SHADE}"><path d="M{bx-11} {by} C{bx-11} {by-10} {bx+11} {by-10} {bx+11} {by} C{bx+11} {by+9} {bx-11} {by+9} {bx-11} {by}Z"/>'
         f'<path d="M{bx-11} {by} c-7 -5 -9 5 -16 0" fill="none"/>'
         + ''.join(f'<path d="M{bx + 9*math.cos(a):.1f} {by + 7*math.sin(a):.1f} l{3.5*math.cos(a):.1f} {3.5*math.sin(a):.1f}" fill="none" stroke-width="0.8"/>' for a in [i*0.8 - 1.3 for i in range(6)])
         + f'<circle cx="{bx+2}" cy="{by}" r="2.3" fill="{INK}" stroke="none"/></g>')
o.append(creature('jelly', 196, TY - 8, 30))                # waypoint 1: the jellies
# above: with a backbone
o.append(creature('turtle-hatchling', 294, UY - 4, 30, 90))  # 2b
o.append(creature('hummingbird', 362, UY - 7, 32))          # 3b
# below: without one
o.append(creature('flatworm', 264, DY, 28, 90))             # 2a
o.append(creature('roundworm', 324, DY - 2, 32))            # 3a
o.append(creature('earthworm', 382, DY - 1, 34))            # 3c
o.append(lettering('backbone', 410, UY - 6, 9.5, italic=True))
o.append(lettering('no backbone', 410, DY + 11, 9.5, italic=True))
o.append(lettering('?', 474, TY + 10, 28, anchor='middle'))
o.append('</svg>')
open(OUT, 'w').write('\n'.join(o))
print('ok')
