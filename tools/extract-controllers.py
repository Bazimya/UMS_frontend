#!/usr/bin/env python3
"""Reads the ORIGINAL CodeIgniter controllers (read-only) and writes a manifest of every
public controller method: name, URL arguments (with defaults), whether it is session-guarded,
and which view files it renders (in order, with the data variable passed)."""
import re, json, sys, os
SRC = sys.argv[1]            # .../uums/application/controllers
OUT = sys.argv[2]
manifest = {}
for fn in sorted(os.listdir(SRC)):
    if not fn.endswith('.php') or fn == 'index.html': continue
    src = open(os.path.join(SRC, fn), encoding='utf-8', errors='replace').read()
    cm = re.search(r'class\s+(\w+)\s+extends\s+CI_Controller', src)
    if not cm: continue
    cls = cm.group(1)
    if cls.lower() != fn[:-4].lower(): continue   # Umuduguduu.php declares class Umudugudu: CI can never route to it
    parts = re.split(r'\n(?=\s*(?:public\s+)?function\s)', src)
    methods = {}
    for p in parts[1:]:
        m = re.match(r'\s*(?:public\s+)?function\s+(\w+)\s*\(([^)]*)\)', p)
        if not m: continue
        name, args = m.group(1), m.group(2)
        if name.startswith('_') or name == '__construct': continue
        params = []
        for a in [x.strip() for x in args.split(',') if x.strip()]:
            pm = re.match(r'\$(\w+)\s*(?:=\s*(.*))?$', a)
            d = pm.group(2)
            if d is not None:
                d = d.strip().strip("'\"")
                if d == 'null': d = None
            params.append({'name': pm.group(1), 'default': d, 'hasDefault': pm.group(2) is not None})
        views = [{'view': v, 'var': var or None}
                 for v, var in re.findall(r"load->view\('([^']*)'(?:\s*,\s*(\$\w+(?:\[[^\]]*\])?))?\)", p)]
        # a method that renders the same view set in several if/else branches (e.g. "find" submitted or not) shows it once
        for k in range(2, 5):
            names = [v['view'] for v in views]
            if len(views) % k == 0 and names == names[:len(names)//k] * k:
                views = views[:len(views)//k]; break
        methods[name.lower()] = {
            'name': name, 'params': params,
            'guarded': bool(re.search(r'\$sessionData\s*!=\s*""', p)),
            'views': views,
            'posts': sorted(set(re.findall(r"input->post\('(\w+)'\)", p))),
        }
    manifest[cls.lower()] = {'class': cls, 'methods': methods}
json.dump(manifest, open(OUT, 'w'), indent=1)
print({k: len(v['methods']) for k, v in manifest.items()})
