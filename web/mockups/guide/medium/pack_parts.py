# STL files (OpenSCAD's ASCII) -> parts.js: each part's triangles as base64 Int16 (0.1 mm), so
# the mock-up needs no loader.
import sys, os, re, base64, json, numpy as np
src, out = sys.argv[1], sys.argv[2]
parts = {}
for f in sorted(os.listdir(src)):
    v = np.array(re.findall(r'vertex\s+(\S+)\s+(\S+)\s+(\S+)', open(os.path.join(src, f)).read()), float)
    q = np.round(v * 10).astype('<i2')
    parts[f[:-4]] = base64.b64encode(q.tobytes()).decode()
    print(f[:-4], len(v) // 3, 'triangles')
open(out, 'w').write('/* made by export_parts.sh: Vehicle 1\'s parts, triangles in 0.1 mm, base64 Int16 */\nwindow.VAL_PARTS = ' + json.dumps(parts) + ';\n')
print(out, os.path.getsize(out) // 1024, 'KB')
