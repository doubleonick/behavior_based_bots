"""
ruler_speed.py - how fast Val goes, from a clip of it driving past a ruler.

Two steps:

1.  Save a still with a pixel grid on it, to read two points from:

        python tools/video/ruler_speed.py CLIP.mp4 --still still.png [--at 0.5]

    On the still, find Val's back edge and the front of its sensor (or any two points
    a known distance apart AT VAL'S HEIGHT) and note their x, y.

2.  Measure:

        python tools/video/ruler_speed.py CLIP.mp4 --scale X1,Y1,X2,Y2[,MM] [--out NAME]
                                          [--steady X0,Y0,X1,Y1] [--smooth 0.1]

    --scale    the two points, and how far apart they are in mm (110 = Val's length,
               back of the frame to the front of the sensor; the default)
    --steady   for a hand-held clip: a box around something that doesn't move (the
               ruler's printing); each frame is shifted back to line it up
    --smooth   seconds to average over before working out speed (0.1 keeps pulses)
    --out      writes NAME.csv (time, position, speed) and NAME.png (a speed graph);
               default: the clip's name

Why the scale comes from Val and not the ruler: with the phone close, Val's top is
nearer the camera than the floor, so it looks bigger. A floor ruler then makes Val
look about a fifth faster than it is (IMG_2287, 2026-12-11).

It prints:
    top speed      the middle value while Val is near its fastest (mm/s)
    ramp up/down   seconds from 10% to 90% of top speed, and back
    distance       from the first to the last movement (mm)
    average        over the whole moving part (mm/s)
    pushes         for the pulse drive: how many speed peaks a second, if it pulses

Val is found by its blue battery, as in track_clip.py, so the clip needs a plain floor
and the battery in view. Needs Python 3 with numpy and opencv-python
(pip install numpy opencv-python).
"""
import argparse
import csv
import sys
from pathlib import Path

import cv2
import numpy as np

VAL_LENGTH_MM = 110          # config/robot_config.json: VAL_LENGTH_MM
GRID_PX = 50


def read_frames(clip):
    cap = cv2.VideoCapture(str(clip))
    if not cap.isOpened():
        sys.exit(f"can't open {clip}")
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    frames = []
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        frames.append(frame)
    if not frames:
        sys.exit(f"no frames in {clip}")
    return frames, fps


def save_still(frame, path):
    """The frame with a labelled grid every 50 px, for reading points off."""
    img = frame.copy()
    h, w = img.shape[:2]
    for x in range(0, w, GRID_PX):
        strong = x % (GRID_PX * 4) == 0
        cv2.line(img, (x, 0), (x, h), (0, 255, 255) if strong else (0, 160, 160), 1)
        if strong:
            cv2.putText(img, str(x), (x + 2, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
    for y in range(0, h, GRID_PX):
        strong = y % (GRID_PX * 4) == 0
        cv2.line(img, (0, y), (w, y), (0, 255, 255) if strong else (0, 160, 160), 1)
        if strong:
            cv2.putText(img, str(y), (2, y - 3), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
    cv2.imwrite(str(path), img)
    print(f"wrote {path} ({w} x {h}); grid every {GRID_PX} px, numbered every {GRID_PX * 4}")


def edges(frame):
    g = cv2.GaussianBlur(cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY), (3, 3), 0)
    m = cv2.magnitude(cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1))
    return m / (m.max() + 1e-6)


def camera_shift(frames, box):
    """How far the camera moved in each frame, by matching the steady box."""
    x0, y0, x1, y1 = box
    template = edges(frames[0])[y0:y1, x0:x1]
    shifts = []
    for frame in frames:
        result = cv2.matchTemplate(edges(frame), template, cv2.TM_CCOEFF_NORMED)
        _, _, _, loc = cv2.minMaxLoc(result)
        shifts.append((loc[0] - x0, loc[1] - y0))
    return np.array(shifts, float)


def battery(frame):
    """The box (x, y, w, h) round the biggest strongly blue patch, or None."""
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    h, s, v = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]
    mask = ((h > 100) & (h < 125) & (s > 150) & (v > 70)).astype(np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, _, stats, centres = cv2.connectedComponentsWithStats(mask)
    if n < 2:
        return None
    biggest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    if stats[biggest, cv2.CC_STAT_AREA] < 50:
        return None
    return stats[biggest, :4].astype(float)


def smooth(values, width):
    if width < 2:
        return values
    kernel = np.ones(width) / width
    padded = np.pad(values, (width // 2, width - 1 - width // 2), mode="edge")
    return np.convolve(padded, kernel, mode="valid")


def first_crossing(t, v, level, start, step):
    """Walking from start (forwards, or backwards if step is -1): the first time at or above level."""
    i = start
    while 0 <= i < len(v):
        if v[i] >= level:
            return t[i]
        i += step
    return None


def summarise(t, pos, speed):
    top_guess = np.percentile(speed, 98)
    moving = np.where(speed > 0.1 * top_guess)[0]
    if len(moving) == 0 or top_guess <= 0:
        print("Val doesn't seem to move in this clip")
        return
    first, last = moving[0], moving[-1]
    near_top = speed[speed > 0.8 * top_guess]
    top = float(np.median(near_top))
    up_10 = first_crossing(t, speed, 0.1 * top, first, 1)
    up_90 = first_crossing(t, speed, 0.9 * top, first, 1)
    down_90 = first_crossing(t, speed, 0.9 * top, last, -1)
    down_10 = first_crossing(t, speed, 0.1 * top, last, -1)
    distance = abs(pos[last] - pos[first])
    duration = t[last] - t[first]
    print(f"top speed    {top:6.1f} mm/s  ({top / VAL_LENGTH_MM:.2f} Val lengths a second)")
    if up_10 is not None and up_90 is not None:
        print(f"ramp up      {up_90 - up_10:6.2f} s  (10% to 90% of top speed)")
    if down_90 is not None and down_10 is not None:
        print(f"ramp down    {down_10 - down_90:6.2f} s  (90% to 10%; the clip may end first)")
    print(f"distance     {distance:6.0f} mm in {duration:.2f} s")
    if duration > 0:
        print(f"average      {distance / duration:6.1f} mm/s while moving")
    # Pulses: peaks above half the top speed, with a dip below a third between them
    peaks = 0
    armed = True
    for v in speed[first:last + 1]:
        if armed and v > 0.5 * top:
            peaks += 1
            armed = False
        elif not armed and v < 0.33 * top:
            armed = True
    if peaks >= 3 and duration > 0:
        print(f"pushes       {peaks} in {duration:.1f} s = {peaks / duration:.2f} a second")
    else:
        print("pushes       steady (no clear pulses)")


def speed_graph(t, speed, path):
    w, h, m = 900, 360, 50
    img = np.full((h, w, 3), 255, np.uint8)
    top = max(float(speed.max()), 1.0)
    span = max(float(t[-1] - t[0]), 0.1)

    def px(tt, vv):
        return int(m + (tt - t[0]) / span * (w - 2 * m)), int(h - m - vv / top * (h - 2 * m))

    for s in range(0, int(span) + 1):
        x, _ = px(t[0] + s, 0)
        cv2.line(img, (x, m), (x, h - m), (225, 225, 225), 1)
        cv2.putText(img, f"{s}s", (x - 8, h - m + 18), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (80, 80, 80), 1)
    for mm in range(0, int(top) + 1, 20):
        _, y = px(t[0], mm)
        cv2.line(img, (m, y), (w - m, y), (235, 235, 235), 1)
        cv2.putText(img, str(mm), (5, y + 4), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (80, 80, 80), 1)
    points = np.array([px(tt, vv) for tt, vv in zip(t, speed)], np.int32)
    cv2.polylines(img, [points], False, (30, 30, 30), 2)
    cv2.putText(img, "speed, mm per second", (m, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (30, 30, 30), 1)
    cv2.imwrite(str(path), img)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("clip")
    ap.add_argument("--still", help="save a still with a grid, to read points from")
    ap.add_argument("--at", type=float, default=0.0, help="seconds into the clip for the still")
    ap.add_argument("--scale", help="X1,Y1,X2,Y2[,MM]: two points MM apart at Val's height")
    ap.add_argument("--steady", help="X0,Y0,X1,Y1: a box around something still (the ruler)")
    ap.add_argument("--smooth", type=float, default=0.1, help="seconds to average over")
    ap.add_argument("--out", help="name for the .csv and .png (default: the clip's name)")
    args = ap.parse_args()

    frames, fps = read_frames(args.clip)
    if args.still:
        index = min(int(args.at * fps), len(frames) - 1)
        save_still(frames[index], args.still)
        return
    if not args.scale:
        sys.exit("give --still to read points, or --scale to measure (see the top of this file)")

    numbers = [float(v) for v in args.scale.split(",")]
    if len(numbers) == 4:
        numbers.append(VAL_LENGTH_MM)
    if len(numbers) != 5:
        sys.exit("--scale wants X1,Y1,X2,Y2 or X1,Y1,X2,Y2,MM")
    x1, y1, x2, y2, mm = numbers
    px_per_mm = np.hypot(x2 - x1, y2 - y1) / mm
    print(f"{len(frames)} frames at {fps:.1f} a second; scale {px_per_mm:.2f} px per mm at Val's height")

    shifts = np.zeros((len(frames), 2))
    if args.steady:
        shifts = camera_shift(frames, [int(v) for v in args.steady.split(",")])
        print(f"camera moved up to {np.abs(shifts).max():.0f} px (taken away)")

    found = []
    for i, frame in enumerate(frames):
        box = battery(frame)
        if box is not None:
            x, y, w, h = box
            found.append((i / fps, x + w / 2 - shifts[i][0], y + h / 2 - shifts[i][1], w, h))
    if len(found) < 10:
        sys.exit("couldn't find Val's blue battery in enough frames")
    data = np.array(found)

    # When a bright lamp washes out part of the battery, the blue patch shrinks and its
    # middle jumps. Keep only frames where the battery's whole length shows along the
    # way Val drives (mostly across the picture, or mostly up and down it).
    across = np.ptp(data[:, 1]) >= np.ptp(data[:, 2])
    length = data[:, 3] if across else data[:, 4]
    whole = length >= 0.85 * np.median(length)
    left_out = int((~whole).sum())
    data = data[whole]
    if left_out:
        print(f"{left_out} of {len(whole)} frames left out (battery partly washed out); filled in evenly")
    # One position every frame, filling gaps in a straight line
    t = np.arange(data[0, 0], data[-1, 0] + 1e-9, 1 / fps)
    xy = np.column_stack([np.interp(t, data[:, 0], data[:, 1]), np.interp(t, data[:, 0], data[:, 2])])

    # Position along the line Val drives (its main direction), in mm
    centre = xy.mean(axis=0)
    _, _, vt = np.linalg.svd(xy - centre)
    direction = vt[0]
    pos = (xy - centre) @ direction / px_per_mm
    if pos[-1] < pos[0]:
        pos = -pos

    width = max(1, int(round(args.smooth * fps)))
    pos_s = smooth(pos, width)
    speed = np.gradient(pos_s, t)
    speed = np.clip(speed, 0, None)
    speed_s = smooth(speed, width)

    out = Path(args.out) if args.out else Path(args.clip).with_suffix("")
    with open(out.with_suffix(".csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["time_s", "position_mm", "speed_mm_per_s"])
        for row in zip(t, pos_s, speed_s):
            w.writerow([f"{row[0]:.3f}", f"{row[1]:.1f}", f"{row[2]:.1f}"])
    speed_graph(t, speed_s, out.with_suffix(".png"))
    print(f"wrote {out.with_suffix('.csv')} and {out.with_suffix('.png')}")
    summarise(t, pos_s, speed_s)


if __name__ == "__main__":
    main()
