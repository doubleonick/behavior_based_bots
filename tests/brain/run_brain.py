"""
run_brain.py - one brain, written twice: check the real Val's (C++) and digital Val's
(JavaScript) give the same wheel speed for every story in cases.json.

    python tests/brain/run_brain.py

tests/host/run.py runs this too. Needs g++ (or clang++) and Node. Each step must match
its "expect" within 0.0001 on both sides (C++ float and JS numbers round differently).
"""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SKETCH = ROOT / "firmware" / "Val_Vehicle"
STUB = ROOT / "tests" / "host" / "vehicle" / "stub"      # a fake Arduino.h, for Sensor.h
TOLERANCE = 0.0001
PLACES = {"none": 0, "in_the_wire": 1, "against_the_wire": 2}


def as_lines(cases):
    """cases.json as the plain lines brain_cases.cpp reads"""
    out = []
    for case in cases:
        out.append(f"case {len(case['wires'])}")
        for w in case["wires"]:
            out.append("wire {} {} {} {} {} {} {}".format(
                w["weight"], PLACES[w.get("place", "none")], w.get("threshold", 0.5), w.get("gain", 1),
                w.get("time_ms", 100), w.get("self", 0), w.get("against", 2)))
        for step in case["steps"]:
            values = " ".join(f"{int(u)} {int(b)} {f}" for u, b, f in step["readings"])
            out.append(f"step {step['ms']} {values}")
    return "\n".join(out) + "\n"


def run_cpp(cases):
    compiler = shutil.which("g++") or shutil.which("clang++")
    if not compiler:
        return None, "no C++ compiler"
    with tempfile.TemporaryDirectory() as tmp:
        exe = Path(tmp) / "brain"
        built = subprocess.run([compiler, "-std=gnu++17", "-I", str(STUB), "-I", str(SKETCH), "-o", str(exe),
                                str(HERE / "brain_cases.cpp"), str(SKETCH / "VehicleBrain.cpp")],
                               capture_output=True, text=True)
        if built.returncode != 0:
            return None, "does not compile\n" + built.stderr
        ran = subprocess.run([str(exe)], input=as_lines(cases), capture_output=True, text=True, timeout=30)
        return [float(x) for x in ran.stdout.split()], None


def run_js():
    node = shutil.which("node")
    if not node:
        return None, "Node not found"
    ran = subprocess.run([node, str(HERE / "brain_cases.js"), str(HERE / "cases.json")],
                         capture_output=True, text=True, timeout=30)
    if ran.returncode != 0:
        return None, ran.stderr
    return [float(x) for x in ran.stdout.split()], None


def main():
    cases = json.loads((HERE / "cases.json").read_text())["cases"]
    cpp, cpp_error = run_cpp(cases)
    js, js_error = run_js()
    if cpp is None or js is None:
        print(f"FAIL brain: C++ {cpp_error or 'ok'}; JS {js_error or 'ok'}")
        return False
    ok = True
    n = 0
    for case in cases:
        for s, step in enumerate(case["steps"]):
            want = step["expect"]
            for side, got in (("C++", cpp), ("JS", js)):
                if n >= len(got) or abs(got[n] - want) > TOLERANCE:
                    value = got[n] if n < len(got) else "nothing"
                    print(f"FAIL brain ({side}): \"{case['story']}\" step {s + 1}: expected {want}, got {value}")
                    ok = False
            n += 1
    if ok:
        print(f"ok   brain ({n} steps in {len(cases)} stories, C++ and JS agree)")
    return ok


if __name__ == "__main__":
    sys.exit(0 if main() else 1)
