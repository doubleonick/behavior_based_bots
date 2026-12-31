"""
run.py - run the firmware's host tests.

Each test compiles a REAL sketch (firmware/<Sketch>/*.ino + .cpp) together with fake
Arduino libraries (tests/host/<test>/stub/) and a scripted story (main.cpp) that
presses the button and moves sensor readings over time. Its Serial output is then
compared with expected.txt.

    python tests/host/run.py            run all tests, compare with expected output
    python tests/host/run.py --update   accept the current output as the new expected

It also runs tests/brain/run_brain.py: Val_Vehicle's brain in C++ and its JavaScript twin
(web/brain/vehicleBrain.js) against the same stories (needs Node).

Needs a C++17 compiler (g++ or clang++). This checks LOGIC (setup flow, detection,
calibration, wiring sums, potential field); it cannot check timing on the real
ESP32, LED colours, or anything electrical. Say so when reporting results.
"""
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
FIRMWARE = HERE.parent.parent / "firmware"
TESTS = {"vehicle": "Val_Vehicle", "vehicle_emotions": "Val_Vehicle", "vehicle_units": "Val_Vehicle", "vehicle_light": "Val_Vehicle", "vehicle_neuron_step": "Val_Vehicle", "vehicle_neuron_favourite": "Val_Vehicle", "vehicle_neuron_memory": "Val_Vehicle", "vehicle_color": "Val_Vehicle", "vehicle_no_sensor": "Val_Vehicle", "vehicle_neuron_setup": "Val_Vehicle", "vehicle_dlight": "Val_Vehicle", "vehicle_pulse": "Val_Vehicle", "vehicle_speed_steps": "Val_Vehicle", "vehicle_mic": "Val_Vehicle",
         "field": "Val_Field",
         "field_hub": "Val_Field", "field_color": "Val_Field", "brooks": "Val_Brooks", "brooks_keys": "Val_Brooks", "unit_tester": "tools/Unit_Tester",
         "w1_vehicle1": "waypoints/W1_Vehicle1",
         "w2_vehicle2a": "waypoints/W2_Vehicle2a",
         "w3_vehicle3a": "waypoints/W3_Vehicle3a",
         "w3_vehicle3c": "waypoints/W3_Vehicle3c",
         "w4_habituation": "waypoints/W4_Habituation",
         "w5_vehicle4a": "waypoints/W5_Vehicle4a",
         "w5_vehicle4b": "waypoints/W5_Vehicle4b",
         "w6_memory": "waypoints/W6_Memory",
         "w7_field": "waypoints/W7_Field",
         "w8_layers": "waypoints/W8_Layers"}


def normalise(text):
    # "-0.00" and "0.00" are the same number; don't fail on the sign of zero
    return text.replace("-0.00", "0.00")


def compiler():
    for name in ("g++", "clang++"):
        if shutil.which(name):
            return name
    sys.exit("No C++ compiler found (need g++ or clang++)")


def prototype_problems(sketch_dir):
    """The Arduino IDE writes a declaration for every function in a .ino above the first
    function it finds. A function whose return type or parameters use a type the .ino
    declares further down then fails to compile on the robot, though it compiles here.
    Report every such function."""
    problems = []
    for ino in sorted(sketch_dir.glob("*.ino")):
        lines = ino.read_text().split("\n")
        types = {}                        # type name -> line it is declared on
        first_function = None
        signature = re.compile(r"^([A-Za-z_][\w:<>\*& ]*?)\b([A-Za-z_]\w*)\s*\(([^;{]*)\)\s*(const)?\s*\{")
        for n, line in enumerate(lines):
            m = re.match(r"^(?:enum|struct|class)\s+(\w+)", line)
            if m:
                types[m.group(1)] = n
            if first_function is None and not line.startswith((" ", "\t", "#", "//")):
                if signature.match(line) and not re.match(r"^(if|for|while|switch|else|return)\b", line):
                    first_function = n
        if first_function is None:
            continue
        for n, line in enumerate(lines):
            m = signature.match(line)
            if not m or line.startswith((" ", "\t")):
                continue
            used = set(re.findall(r"\w+", m.group(1) + " " + m.group(3)))
            for t in used:
                if t in types and types[t] > first_function:
                    problems.append(f"{ino.name}:{n + 1}: {m.group(2)}() uses {t}, declared on line "
                                    f"{types[t] + 1}, after the first function (line {first_function + 1})")
    return problems


def join_tabs(sketch_dir, out_dir):
    """A sketch with several .ino tabs, joined as the Arduino IDE does: the main tab
    first, then the others in alphabetical order, with a declaration for every function
    put in after the main tab's #includes. Tests then #include "sketch_tabs.cpp"."""
    main_tab = sketch_dir / (sketch_dir.name + ".ino")
    others = sorted(p for p in sketch_dir.glob("*.ino") if p != main_tab)
    text = main_tab.read_text() + "\n"
    for tab in others:
        text += f"// ---- tab {tab.name} ----\n" + tab.read_text() + "\n"
    signature = re.compile(r"^([A-Za-z_][\w:<>\*& ]*?\b[A-Za-z_]\w*\s*\([^;{]*\))\s*\{", re.M)
    prototypes = [m.group(1) + ";" for m in signature.finditer(text)
                  if not re.match(r"^(if|for|while|switch|else|return)\b", m.group(1))]
    lines = text.split("\n")
    # (as the IDE does: after the #includes that come before the first function, so a
    # library #included further down, in another tab, doesn't push them past their use)
    first = signature.search(text)
    first_line = text[:first.start()].count("\n") if first else len(lines)
    last_include = max([n for n, line in enumerate(lines[:first_line]) if line.startswith("#include")],
                       default=-1)
    lines.insert(last_include + 1, "\n".join(prototypes))
    (out_dir / "sketch_tabs.cpp").write_text("\n".join(lines))


def run(test, sketch, update):
    folder = HERE / test
    sketch_dir = FIRMWARE / sketch
    problems = prototype_problems(sketch_dir)
    if problems:
        print(f"FAIL {test}: would not compile in the Arduino IDE (move the type up, above every function)")
        for p in problems:
            print("  " + p)
        return False
    sources = [str(p) for p in sorted(sketch_dir.glob("*.cpp"))]
    includes = ["-I", str(folder / "stub"), "-I", str(sketch_dir)]
    with tempfile.TemporaryDirectory() as tmp:
        # The IDE also compiles everything in the sketch's src/ folder (not shown as tabs).
        # A library there that the test fakes (stub/<Name>.h, for src/<Name>/) is left out,
        # and the sketch's #include "src/<Name>/<Name>.h" is pointed at the fake.
        for library in sorted(p for p in (sketch_dir / "src").glob("*") if p.is_dir()):
            if (folder / "stub" / (library.name + ".h")).exists():
                fake = Path(tmp) / "src" / library.name / (library.name + ".h")
                fake.parent.mkdir(parents=True, exist_ok=True)
                fake.write_text(f"#pragma once\n#include <{library.name}.h>   // the test's fake\n")
                continue
            sources += [str(p) for p in sorted(library.rglob("*.cpp"))]
        exe = Path(tmp) / "test"
        if len(list(sketch_dir.glob("*.ino"))) > 1:
            join_tabs(sketch_dir, Path(tmp))
            includes += ["-I", tmp]
        cmd = [compiler(), "-std=gnu++17"] + includes + ["-o", str(exe), str(folder / "main.cpp")] + sources
        built = subprocess.run(cmd, capture_output=True, text=True)
        if built.returncode != 0:
            print(f"FAIL {test}: does not compile\n{built.stderr}")
            return False
        output = subprocess.run([str(exe)], capture_output=True, text=True, timeout=120).stdout
    expected_file = folder / "expected.txt"
    if update or not expected_file.exists():
        expected_file.write_text(output)
        print(f"wrote {expected_file.relative_to(HERE.parent.parent)}")
        return True
    if normalise(output) == normalise(expected_file.read_text()):
        print(f"ok   {test}")
        return True
    actual_file = folder / "actual.txt"
    actual_file.write_text(output)
    print(f"FAIL {test}: output differs; compare {expected_file.name} with {actual_file.name}")
    return False


def main():
    update = "--update" in sys.argv
    results = [run(test, sketch, update) for test, sketch in TESTS.items()]
    # One brain, written twice: the real Val's (C++) and digital Val's (JS) must agree
    sys.path.insert(0, str(HERE.parent / "brain"))
    import run_brain
    results.append(run_brain.main())
    # Waypoint 8: the mystery numbers (sketch and notebook agree), and the cable (the bench
    # page talking to the real sketch, built for this computer)
    sys.path.insert(0, str(HERE.parent / "w8"))
    import run_w8
    results.append(run_w8.main())
    # The three ways to give Val a number (Bluetooth, picture, light)
    sys.path.insert(0, str(HERE.parent / "link"))
    import run_link
    results.append(run_link.main())
    if not all(results):
        sys.exit(1)


if __name__ == "__main__":
    main()
