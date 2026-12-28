"""
run_w8.py - waypoint 8 tested before it meets the real Val:

  1. the mystery numbers: the sketch (W8_Layers.ino's useMystery) and the notebook
     (web/brain/w8Layers.js) must make the same stack of each of 1..24, all different,
     and every one a stack the notebook would allow;
  2. the cable: the real sketch, built for this computer against fake hardware
     (fake_val.cpp), talked to by the W8 bench page in a browser whose USB is faked
     (bench_e2e.js): connect, wait for ready, ASK, a guess, refusals, a mystery (Val
     must never say which layer drives it), STOP, and Val restarting as the port opens.

    python tests/w8/run_w8.py

Needs g++ (or clang++), Node and Playwright (pre-installed here).
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(ROOT / "tests" / "host"))
import run as host                      # noqa: E402  (join_tabs, compiler)

SKETCH = ROOT / "firmware" / "waypoints" / "W8_Layers"
STUB = ROOT / "tests" / "host" / "w8_layers" / "stub"


def build(main, out):
    """The sketch, joined as the IDE does, with this main and the host test's fakes"""
    tmp = out.parent
    host.join_tabs(SKETCH, tmp)
    sources = []
    for library in sorted(p for p in (SKETCH / "src").glob("*") if p.is_dir()):
        if (STUB / (library.name + ".h")).exists():
            fake = tmp / "src" / library.name / (library.name + ".h")
            fake.parent.mkdir(parents=True, exist_ok=True)
            fake.write_text(f"#pragma once\n#include <{library.name}.h>\n")
            continue
        sources += [str(p) for p in sorted(library.rglob("*.cpp"))]
    cmd = [host.compiler(), "-std=gnu++17", "-I", str(STUB), "-I", str(SKETCH), "-I", str(tmp),
           "-o", str(out), str(HERE / main)] + sources
    built = subprocess.run(cmd, capture_output=True, text=True)
    if built.returncode != 0:
        print(f"FAIL w8: {main} does not compile\n{built.stderr}")
        return False
    return True


def mysteries(tmp):
    exe = tmp / "mysteries"
    if not build("mysteries.cpp", exe):
        return False
    out = subprocess.run([str(exe)], capture_output=True, text=True, timeout=60).stderr
    sketch = {}
    for line in out.strip().split("\n"):
        n, *stack = [int(x) for x in line.split()]
        sketch[n] = [c for c in stack if c]
    js = subprocess.run(["node", "-e",
                         "const L=require(process.argv[1]);const o={};"
                         "for(let n=1;n<=24;n++){o[n]={stack:L.stackOf(n),problem:L.problem(L.stackOf(n))};}"
                         "console.log(JSON.stringify(o))",
                         str(ROOT / "web" / "brain" / "w8Layers.js")], capture_output=True, text=True)
    notebook = json.loads(js.stdout)
    bad = []
    for n in range(1, 25):
        if sketch.get(n) != notebook[str(n)]["stack"]:
            bad.append(f"  {n}: sketch {sketch.get(n)}, notebook {notebook[str(n)]['stack']}")
        if notebook[str(n)]["problem"]:
            bad.append(f"  {n}: the notebook wouldn't allow its own mystery: {notebook[str(n)]['problem']}")
    if len({tuple(s) for s in sketch.values()}) != 24:
        bad.append("  two mystery numbers make the same stack")
    easy = sum(1 for s in sketch.values() if len(s) == 3)
    if easy != 12:
        bad.append(f"  {easy} easy stacks, not 12")
    if bad:
        print("FAIL w8 mysteries:\n" + "\n".join(bad))
        return False
    print("ok   w8 mysteries: 24 stacks, sketch and notebook agree (12 easy, 12 hard)")
    return True


def cable(tmp):
    exe = tmp / "fake_val"
    if not build("fake_val.cpp", exe):
        return False
    result = subprocess.run(["node", str(HERE / "bench_e2e.js"), str(exe), str(ROOT)],
                            capture_output=True, text=True, timeout=300)
    print(result.stdout.rstrip())
    if result.returncode != 0:
        print(result.stderr.rstrip())
        return False
    return True


def main():
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        results = [mysteries(tmp), cable(tmp)]
    return all(results)


if __name__ == "__main__":
    sys.exit(0 if main() else 1)
