"""
sync_shared.py - keep the shared classes identical in every Val sketch.

Arduino needs every .cpp a sketch uses to be inside that sketch's own folder,
so the shared classes are copied into each sketch. The copies in shared/ are
the originals: edit those, then run this script.

    python firmware/sync_shared.py           copy shared/ into every sketch that uses each file
    python firmware/sync_shared.py --check   report drift without changing anything
                                             (exit code 1 if any copy differs)

A sketch gets a shared file only if it already has a copy, so a sketch that
doesn't need (say) DistanceSensor isn't given one.

The waypoint sketches (firmware/waypoints/) also share whole tabs: the originals of
Senses.ino, Wheel.ino and the libraries in src/ are in waypoints/common/, copied into
every waypoint sketch that has a copy, except a tab a sketch has its own version of
(OWN_TABS: the earthworm's Senses). Their ValBox comes from shared/, into src/ValBox.
"""
import filecmp
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SHARED = ROOT / "shared"
# the waypoint sketches, in route order (code-simplification trial)
WAYPOINTS = ROOT / "waypoints"
WAYPOINT_COMMON = WAYPOINTS / "common"
WAYPOINT_SKETCHES = ["W1_Vehicle1", "W2_Vehicle2a", "W2_Vehicle2b", "W3_Vehicle3a", "W3_Vehicle3b",
                     "W3_Vehicle3c", "W4_Habituation", "W5_Vehicle4a", "W5_Vehicle4b", "W6_Memory", "W7_Field", "W8_Layers"]
# tabs a waypoint sketch has its own version of, never overwritten from common/
OWN_TABS = {"W3_Vehicle3c": {"Senses.ino"},   # the earthworm reads two senses
            "W6_Memory": {"Senses.ino"},      # the roundworm reads how blue the ground is
            "W7_Field": {"Senses.ino", "Wheel.ino"},   # the ant: three senses, two wheels
            "W8_Layers": {"Senses.ino", "Wheel.ino"}}  # the fish: the ant's, and a bump

SKETCHES = ["Val_Vehicle", "Val_Field", "Val_Brooks"]
# a waypoint sketch's ValBox lives in src/ValBox, where the Arduino IDE compiles it
# without showing it as tabs
SKETCHES += [f"waypoints/{name}/src/ValBox" for name in WAYPOINT_SKETCHES]


def main():
    check_only = "--check" in sys.argv
    drift = 0
    pairs = []                       # (original, copy, what to call it)
    for sketch in SKETCHES:
        folder = ROOT / sketch
        if not folder.is_dir():
            continue
        for original in sorted(SHARED.iterdir()):
            pairs.append((original, folder / original.name, f"{sketch}/{original.name}"))
    for name in WAYPOINT_SKETCHES:
        for original in sorted(p for p in WAYPOINT_COMMON.rglob("*") if p.is_file()):
            relative = original.relative_to(WAYPOINT_COMMON)
            if str(relative) in OWN_TABS.get(name, set()):
                continue
            pairs.append((original, WAYPOINTS / name / relative, f"waypoints/{name}/{relative}"))
    for original, copy, label in pairs:
        if not copy.exists():
            continue
        if filecmp.cmp(original, copy, shallow=False):
            continue
        drift += 1
        if check_only:
            print(f"DRIFT  {label}")
        else:
            shutil.copy2(original, copy)
            print(f"synced {label}")
    if check_only:
        if drift:
            print(f"{drift} file(s) differ from their originals")
            sys.exit(1)
        print("all copies match their originals")


if __name__ == "__main__":
    main()
