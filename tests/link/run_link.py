"""
run_link.py - the three link tests (Bluetooth, picture, light) before they meet the real Val:
the real sketches, built for this computer, given what the page (tools/link_bench/) sends.

    python tests/link/run_link.py

Needs g++ (or clang++), Node and Playwright. What it can't check: a real radio, a real
screen in a real room, and how easy any of it is.
"""
import json
import random
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(ROOT / "tests" / "host"))
import run as host                      # noqa: E402
STUB = ROOT / "tests" / "host" / "w8_layers" / "stub"


def build(tmp, name, main, change=None):
    folder = ROOT / "firmware" / "tools" / name
    out = Path(tmp) / f"{main}_{'b' if change else 'a'}"
    out.mkdir()
    host.join_tabs(folder, out)
    text = (out / "sketch_tabs.cpp").read_text()
    if change:
        assert change[0] in text
        text = text.replace(*change)
    (out / "sketch.cpp").write_text(text)
    built = subprocess.run([host.compiler(), "-std=gnu++17", "-I", str(out), "-I", str(HERE / "stub"), "-I", str(STUB),
                            "-o", str(out / "run"), str(HERE / f"{main}.cpp")], capture_output=True, text=True)
    if built.returncode != 0:
        print(f"FAIL link: {name} does not compile\n{built.stderr}")
        return None
    return str(out / "run")


def feed(program, lines):
    return [r.split() for r in subprocess.run([program], input="\n".join(lines), capture_output=True, text=True,
                                              timeout=100).stderr.splitlines()]


def main():
    ok = True

    def check(what, good):
        nonlocal ok
        ok = ok and good
        print(f"{'ok  ' if good else 'FAIL'} link: {what}")

    js = ("const c=require(process.argv[1]);const o=[];for(let n=1;n<=64;n++)"
          "o.push({n,dots:c.dots(n).map(d=>d?1:0).join(''),b:[200,300,400].map(b=>c.blinks(n,b))});console.log(JSON.stringify(o))")
    codes = json.loads(subprocess.run(["node", "-e", js, str(ROOT / "tools/link_bench/link_code.js")],
                                      capture_output=True, text=True, check=True).stdout)
    check("64 different pictures", len({c["dots"] for c in codes}) == 64)
    with tempfile.TemporaryDirectory() as tmp:
        for change in (None, ("PRESSES_AS_IN_SETUP = true", "PRESSES_AS_IN_SETUP = false")):
            program = build(tmp, "Link_Picture_Test", "picture", change)
            if not program:
                return False
            total, right, missed = map(int, feed(program, [f"{c['n']} {c['dots']}" for c in codes])[0])
            check(f"picture{' (nine presses)' if change else ''}: {right} of {total} read; {missed} of {total * 9} "
                  "one-dot mistakes let through", right == total == 64 and missed == 0)
        program = build(tmp, "Link_Light_Test", "light")
        if not program:
            return False
        dice = random.Random(8)
        for room, screen, noise, need in ((100, 300, 0.02, 1.0), (300, 60, 0.02, 0.98), (600, 40, 0.02, None)):
            for k, beat in enumerate((200, 300, 400)):
                lines = [f"{c['n']} {room} {screen} {noise} {dice.random() * 9000:.0f} {len(c['b'][k])} "
                         + " ".join(f"{int(lit)} {ms}" for lit, ms in c["b"][k]) for c in codes]
                got = feed(program, lines)
                right = sum(a == b for a, b, _ in got)
                wrong = sum(b not in (a, "0") for a, b, _ in got)
                seconds = sorted(float(s) for _, _, s in got)[len(got) // 2]
                what = (f"light, room {room} lux + screen {screen}, beat {beat} ms: {right} of 64 read, {wrong} wrong, "
                        f"middle {seconds:.0f} s")
                if need is None:
                    print(f"     link: {what} (a hard case, for information)")
                else:
                    check(what, right >= need * 64 and wrong == 0)
        program = build(tmp, "Link_BLE_Test", "ble")
        if not program:
            return False
        page = subprocess.run(["node", str(HERE / "page.js"), program] + sys.argv[1:2] * (__name__ == "__main__"),
                              capture_output=True, text=True, timeout=100)
        print(page.stdout, end="")
        ok = ok and page.returncode == 0
    return ok


if __name__ == "__main__":
    sys.exit(0 if main() else 1)
