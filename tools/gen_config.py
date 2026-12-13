"""
gen_config.py - one set of numbers for the real Val and the digital Val.

The numbers live in config/robot_config.json. This script writes them out in
the two languages that need them:

    firmware/shared/robot_config.h        C++, for the sketches (then synced into each)
    web/guide/robot_config.js             JavaScript, for the guide
    web/mockups/guide/medium/robot_config.js   the same, for the mock-up

The JavaScript also gets every colour from firmware/shared/Palette.h, so the
screen and the LEDs use the same colours. (Palette.h stays where colours are
changed: it is already "every colour in one place".)

    python tools/gen_config.py           write the files, then sync the sketches
    python tools/gen_config.py --check   exit 1 if any written file is out of date

Never edit the written files: the next run overwrites them.
"""
import json
import re
import subprocess
import sys
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "config" / "robot_config.json"
PALETTE = ROOT / "firmware" / "shared" / "Palette.h"
HEADER = ROOT / "firmware" / "shared" / "robot_config.h"
WEB_FILES = [ROOT / "web" / "guide" / "robot_config.js",
             ROOT / "web" / "mockups" / "guide" / "medium" / "robot_config.js"]
SYNC = ROOT / "firmware" / "sync_shared.py"

TYPES = {"float", "int", "uint32_t"}
TARGETS = {"firmware", "web"}
WIDTH = 88

MADE_BY = ("MADE BY tools/gen_config.py FROM config/robot_config.json. Don't edit this file:\n"
           "change the JSON, then run  python tools/gen_config.py")


def load():
    """Read the JSON and check every entry is complete, so a mistake stops here."""
    data = json.loads(CONFIG.read_text())
    seen = set()
    problems = []
    for group in data["groups"]:
        for v in group["values"]:
            name = v.get("name", "?")
            if not re.fullmatch(r"[A-Z][A-Z0-9_]*", name):
                problems.append(f"{name}: names are UPPER_SNAKE_CASE")
            if name in seen:
                problems.append(f"{name}: used twice")
            seen.add(name)
            for key in ("type", "value", "unit", "why", "source", "for"):
                if key not in v:
                    problems.append(f"{name}: missing '{key}'")
            if v.get("type") not in TYPES:
                problems.append(f"{name}: type must be one of {sorted(TYPES)}")
            if not set(v.get("for", [])) <= TARGETS or not v.get("for"):
                problems.append(f"{name}: 'for' lists firmware and/or web")
            if v.get("type") in ("int", "uint32_t") and not float(v.get("value", 0)).is_integer():
                problems.append(f"{name}: a whole-number type needs a whole number")
    if problems:
        sys.exit("config/robot_config.json:\n  " + "\n  ".join(problems))
    return data


def wrap(text, prefix):
    return "\n".join(textwrap.wrap(text, WIDTH, initial_indent=prefix, subsequent_indent=prefix))


def cpp_value(v):
    if v["type"] == "float":
        number = float(v["value"])
        if number.is_integer():
            return f"{number:.1f}f"
        return f"{number!r}f"
    return str(int(v["value"]))


def js_value(v):
    number = float(v["value"])
    if number.is_integer():
        return str(int(number))
    return repr(number)


def make_header(data):
    out = ["/*",
           "  robot_config.h - numbers the real Val and the digital Val share.",
           "",
           "  " + MADE_BY.replace("\n", "\n  "),
           "*/",
           "#pragma once",
           "#include <Arduino.h>",
           ""]
    for group in data["groups"]:
        values = [v for v in group["values"] if "firmware" in v["for"]]
        if not values:
            continue
        out.append(f"// ---- {group['name']} ----")
        for v in values:
            out.append(wrap(v["why"], "// "))
            out.append(wrap(f"Unit: {v['unit']}. Source: {v['source']}.", "// "))
            out.append(f"const {v['type']} {v['name']} = {cpp_value(v)};")
            out.append("")
    return "\n".join(out)


def read_palette():
    """Every colour in Palette.h, as [r, g, b]. A colour named after another (EYE = BLUE) is looked up."""
    colours = {}
    for line in PALETTE.read_text().splitlines():
        m = re.match(r"\s*const Color (\w+)\s*=\s*\{\s*(\d+),\s*(\d+),\s*(\d+)\s*\};", line)
        if m:
            colours[m.group(1)] = [int(m.group(2)), int(m.group(3)), int(m.group(4))]
            continue
        m = re.match(r"\s*const Color (\w+)\s*=\s*(\w+);", line)
        if m:
            colours[m.group(1)] = colours[m.group(2)]
    if not colours:
        sys.exit("found no colours in firmware/shared/Palette.h")
    return colours


def make_js(data, colours):
    out = ["// robot_config.js - numbers the real Val and the digital Val share.",
           "//",
           "// " + MADE_BY.replace("\n", "\n// "),
           "",
           "const ROBOT = Object.freeze({"]
    for group in data["groups"]:
        values = [v for v in group["values"] if "web" in v["for"]]
        if not values:
            continue
        out.append(f"  // ---- {group['name']} ----")
        for v in values:
            out.append(wrap(v["why"], "  // "))
            out.append(wrap(f"Unit: {v['unit']}. Source: {v['source']}.", "  // "))
            out.append(f"  {v['name']}: {js_value(v)},")
        out.append("")
    out.append("  // ---- Colours: the matrix's own, from firmware/shared/Palette.h, as [red, green, blue] 0..255 ----")
    out.append("  PALETTE: Object.freeze({")
    for name, rgb in colours.items():
        out.append(f"    {name}: [{rgb[0]}, {rgb[1]}, {rgb[2]}],")
    out.append("  }),")
    out.append("});")
    out.append("")
    return "\n".join(out)


def main():
    check_only = "--check" in sys.argv
    data = load()
    wanted = {HEADER: make_header(data)}
    js = make_js(data, read_palette())
    for path in WEB_FILES:
        wanted[path] = js

    stale = 0
    for path, text in wanted.items():
        current = path.read_text() if path.exists() else None
        if current == text:
            continue
        stale += 1
        rel = path.relative_to(ROOT)
        if check_only:
            print(f"OUT OF DATE  {rel}")
        else:
            path.write_text(text)
            print(f"wrote {rel}")

    if check_only:
        synced = subprocess.run([sys.executable, str(SYNC), "--check"]).returncode == 0
        if stale or not synced:
            sys.exit(1)
        print("config: all written files are up to date")
    else:
        subprocess.run([sys.executable, str(SYNC)], check=True)


if __name__ == "__main__":
    main()
