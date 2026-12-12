#!/usr/bin/env python3
"""Rewrite the `const HUB = [...]` block in hub/index.html from projects.json.

projects.json is the source of truth. The hub keeps its data inline so the page
has no runtime fetch and works even if deployed on its own.

    python3 tools/sync-hub.py
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(ROOT, 'projects.json')))
HTML = os.path.join(ROOT, 'hub', 'index.html')

GM, ORDER = d['gradeMeta'], ['6', '7', '8', 'SO', 'All']

def esc(s):
    return (s or '').replace('\\', '\\\\').replace('"', '\\"')

out = ['const HUB = [']
for g in ORDER:
    ps = [p for p in d['projects'] if p['grade'] == g and p.get('url')]
    if not ps:
        continue
    m = GM[g]
    out.append('  {')
    out.append(f'    name: "{esc(m["name"])}", num: "{g}", color: "{m["color"]}", tint: "{m["tint"]}",')
    out.append('    units: [')
    units = []
    for p in ps:
        if p['unit'] not in units:
            units.append(p['unit'])
    ublocks = []
    for u in units:
        up = [p for p in ps if p['unit'] == u]
        rows = [('        { title: "%s", topic: "%s", type: "%s", url: "%s" }'
                 % (esc(p['title']), esc(p['topic']), esc(p['type']), p['url'])) for p in up]
        ublocks.append('      {\n        name: "%s",\n        projects: [\n%s\n        ]\n      }'
                       % (esc(u), ',\n'.join(rows)))
    out.append(',\n'.join(ublocks))
    out.append('    ]')
    out.append('  },')
if out[-1].endswith(','):
    out[-1] = out[-1][:-1]
out.append('];')
block = '\n'.join(out)

t = open(HTML, encoding='utf-8').read()
start = t.index('const HUB')
end = t.index('\n];', start) + 3
new = t[:start] + block + t[end:]
if new != t:
    open(HTML, 'w', encoding='utf-8').write(new)
    print('hub/index.html updated from projects.json')
else:
    print('hub/index.html already in sync')
