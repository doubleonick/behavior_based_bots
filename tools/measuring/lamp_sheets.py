"""
lamp_sheets.py - the printed sheets for measuring the light round the lamp.

    python tools/measuring/lamp_sheets.py            writes both paper sizes into docs/measuring/
    python tools/measuring/lamp_sheets.py --paper a4

Three pages:
  1. the lamp card, true size: a cross to put straight under the bulb, rings at 5 and
     10 cm, and lines at 0, 30, 60 and 90 degrees to lay a tape measure along
  2. the record sheet: the reading at each distance and angle, Val facing the lamp;
     at 20 cm, Val facing four ways; and 10 s standing still in the light and in the dark
  3. a scale check: print at 100% ("actual size"), then measure the bars

How it's used is in docs/measuring-val.md. Needs Python 3 with reportlab
(pip install reportlab).
"""
import argparse
import math
from pathlib import Path

from reportlab.lib.pagesizes import A4, letter
from reportlab.lib.units import cm, inch
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / "docs" / "measuring"
INK = (0.15, 0.13, 0.12)
PENCIL = (0.55, 0.52, 0.48)
ANGLES = [0, 30, 60, 90]
DISTANCES_CM = [10, 20, 30, 40, 60, 80]
HEADINGS = ["facing the lamp", "facing left", "facing away", "facing right"]


def ink(c, grey=False):
    colour = INK
    if grey:
        colour = PENCIL
    c.setStrokeColorRGB(*colour)
    c.setFillColorRGB(*colour)


def lamp_card(c, w, h):
    ink(c)
    c.setFont("Helvetica-Bold", 16)
    c.drawString(1.5 * cm, h - 2 * cm, "Lamp card (print at 100%, actual size)")
    c.setFont("Helvetica", 10)
    c.drawString(1.5 * cm, h - 2.6 * cm, "Tape it to the floor with the cross straight under the bulb (hang a thread from it to check).")
    c.drawString(1.5 * cm, h - 3.1 * cm, "Lay a tape measure along each line from the cross, carrying on past the paper's edge.")
    c.drawString(1.5 * cm, h - 3.6 * cm, "Distances are to the FRONT of Val's sensor. Ticks every 1 cm, long ticks every 5 cm.")

    # The cross near the bottom left, so the lines have room
    cx, cy = 3 * cm, 3 * cm
    reach = min(w - cx, h - cy - 4.5 * cm) - 0.8 * cm
    c.setLineWidth(1.2)
    c.line(cx - 1 * cm, cy, cx + 1 * cm, cy)
    c.line(cx, cy - 1 * cm, cx, cy + 1 * cm)
    c.circle(cx, cy, 0.25 * cm)
    c.setFont("Helvetica-Bold", 9)
    c.drawString(cx - 1.2 * cm, cy - 1.5 * cm, "under the bulb")

    ink(c, grey=True)
    c.setLineWidth(0.6)
    for r in (5, 10):
        c.arc(cx - r * cm, cy - r * cm, cx + r * cm, cy + r * cm, 0, 90)
        c.setFont("Helvetica", 8)
        c.drawString(cx + r * cm + 0.1 * cm, cy + 0.15 * cm, f"{r} cm")

    ink(c)
    c.setLineWidth(1.0)
    for a in ANGLES:
        rad = math.radians(a)
        x2, y2 = cx + reach * math.cos(rad), cy + reach * math.sin(rad)
        c.line(cx, cy, x2, y2)
        # Ticks every centimetre, longer every 5
        for k in range(1, int(reach / cm) + 1):
            tick = 0.15 * cm
            if k % 5 == 0:
                tick = 0.35 * cm
            px, py = cx + k * cm * math.cos(rad), cy + k * cm * math.sin(rad)
            nx, ny = -math.sin(rad), math.cos(rad)
            c.line(px - nx * tick, py - ny * tick, px + nx * tick, py + ny * tick)
        c.setFont("Helvetica-Bold", 12)
        lx, ly = cx + (reach - 1.6 * cm) * math.cos(rad), cy + (reach - 1.6 * cm) * math.sin(rad)
        c.saveState()
        c.translate(lx, ly)
        c.rotate(a)
        c.drawString(0, 0.3 * cm, f"{a}°")
        c.restoreState()
    c.showPage()


def boxes(c, x, y, cols, rows, col_w, row_h, col_heads, row_heads, head_w):
    ink(c)
    c.setLineWidth(0.6)
    c.setFont("Helvetica-Bold", 9)
    for j, text in enumerate(col_heads):
        c.drawCentredString(x + head_w + (j + 0.5) * col_w, y + 0.2 * cm, text)
    c.setFont("Helvetica", 9)
    for i, text in enumerate(row_heads):
        top = y - i * row_h
        c.drawString(x + 0.1 * cm, top - row_h + 0.25 * cm, text)
        for j in range(cols):
            c.rect(x + head_w + j * col_w, top - row_h, col_w, row_h)
    return y - rows * row_h


def record_sheet(c, w, h):
    ink(c)
    left = 1.5 * cm
    c.setFont("Helvetica-Bold", 16)
    c.drawString(left, h - 2 * cm, "Light round the lamp: record sheet")
    c.setFont("Helvetica", 9.5)
    lines = [
        "Date ____________   Floor ______________________   Sensor (Light Unit / DLight / Color) ______________",
        "Lamp and bulb ____________________________   Bulb height above the floor ______ cm   Room lights on / off",
        "Val_Vehicle's setup: dark point ________   bright point ________   (or use Light_Test / Ex7_DLight: raw only)",
        "Write two numbers in each box: the raw reading, and the 0..1 Val_Vehicle prints after it, e.g. 2310 / 0.62.",
    ]
    y = h - 2.8 * cm
    for text in lines:
        c.drawString(left, y, text)
        y -= 0.55 * cm

    c.setFont("Helvetica-Bold", 11)
    y -= 0.3 * cm
    c.drawString(left, y, "1. Val facing the lamp, its sensor's front at each distance along each line")
    y -= 0.8 * cm
    y = boxes(c, left, y, len(ANGLES), len(DISTANCES_CM), 3.8 * cm, 0.85 * cm,
              [f"{a}°" for a in ANGLES], [f"{d} cm" for d in DISTANCES_CM], 2.0 * cm)

    c.setFont("Helvetica-Bold", 11)
    y -= 0.9 * cm
    c.drawString(left, y, "2. At 20 cm on the 0° line, Val turned four ways (sensor's front on the mark)")
    y -= 0.8 * cm
    y = boxes(c, left, y, len(HEADINGS), 1, 3.8 * cm, 0.85 * cm, HEADINGS, ["20 cm"], 2.0 * cm)

    c.setFont("Helvetica-Bold", 11)
    y -= 0.9 * cm
    c.drawString(left, y, "3. Standing still for 10 s: lowest and highest reading (or paste the Serial text)")
    y -= 0.8 * cm
    y = boxes(c, left, y, 2, 2, 3.8 * cm, 0.85 * cm, ["lowest", "highest"],
              ["at 10 cm, 0°", "dark corner"], 2.6 * cm)

    c.setFont("Helvetica", 9)
    y -= 0.8 * cm
    c.drawString(left, y, "Wait about 2 s at each spot before writing: the reading settles. Keep your shadow off the sensor.")
    c.showPage()


def scale_check(c, w, h):
    ink(c)
    left = 2 * cm
    c.setFont("Helvetica-Bold", 16)
    c.drawString(left, h - 2 * cm, "Scale check")
    c.setFont("Helvetica", 10)
    c.drawString(left, h - 2.7 * cm, "Measure these bars with a ruler. If they're not exactly right, print again at 100% / \"actual size\"")
    c.drawString(left, h - 3.2 * cm, "(not \"fit to page\"). The lamp card's ticks are only right when these are.")
    y = h - 6 * cm
    c.setLineWidth(2)
    c.line(left, y, left + 10 * cm, y)
    c.setLineWidth(1)
    for k in range(11):
        c.line(left + k * cm, y - 0.2 * cm, left + k * cm, y + 0.2 * cm)
    c.drawString(left, y - 0.8 * cm, "10 cm")
    y -= 3 * cm
    c.setLineWidth(2)
    c.line(left, y, left + 4 * inch, y)
    c.setLineWidth(1)
    for k in range(5):
        c.line(left + k * inch, y - 0.2 * cm, left + k * inch, y + 0.2 * cm)
    c.drawString(left, y - 0.8 * cm, "4 inches")
    c.showPage()


def make(paper):
    size = letter
    if paper == "a4":
        size = A4
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / f"lamp_sheets_{paper}.pdf"
    c = canvas.Canvas(str(path), pagesize=size)
    c.setTitle("Val: measuring the light round the lamp")
    w, h = size
    lamp_card(c, w, h)
    record_sheet(c, w, h)
    scale_check(c, w, h)
    c.save()
    print(f"wrote {path.relative_to(ROOT)}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--paper", choices=["letter", "a4"], help="one size only (default: both)")
    args = ap.parse_args()
    if args.paper:
        make(args.paper)
    else:
        make("letter")
        make("a4")


if __name__ == "__main__":
    main()
