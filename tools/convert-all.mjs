// Converts every view reachable from the original controllers into frontend/src/views/**.jsx
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { convertView } from './php2jsx.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');   // frontend/
const V = process.env.UMS_ORIGINAL_VIEWS || '/home/debugger/Documents/Huska/Work_/UMS/uums/application/views/';
const OUT = path.join(ROOT, 'src', 'views');
const manifest = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'controllers.manifest.json'), 'utf8'));

// Source adjustments for the only views whose PHP control structures are not balanced against their HTML.
// (The PHP loop opens <div><form><div> and closes after the loop; with exactly one record - the only case that ever
// produced valid markup - the output is identical to closing the loop after </form></div>.)
const PATCHES = {
  'umudugudu/edit_umuyobozi': [[/(<\?php \}\s*\}\s*\?>)(\s*<\/div>\s*<\/form>\s*<\/div>)/, '$2\n<?php } } ?>']],
};

const views = new Set(['loader', 'pay/comfirmPay']);
for (const c of Object.values(manifest)) for (const m of Object.values(c.methods)) for (const v of m.views) views.add(v.view);

fs.rmSync(OUT, { recursive: true, force: true });
const byHash = new Map();
const fails = []; const warns = []; const missing = [];
let ok = 0;
for (const name of [...views].sort()) {
  const file = V + name + '.php';
  if (!fs.existsSync(file)) { missing.push(name); continue; }
  // views whose behaviour is implemented elsewhere (server-side / hand-written)
  if (['pay/calc', 'pay/one1', 'pay/cashin', 'isibo/soma', 'umudugudu/soma'].includes(name)) continue;
  try {
    let src = fs.readFileSync(file, 'utf8');
    for (const [re, rep] of PATCHES[name] || []) { const out = src.replace(re, rep); if (out === src) throw new Error('patch did not apply'); src = out; }
    const { code, warnings } = convertView(src, name);
    const hash = crypto.createHash('sha1').update(code.replace(/^\/\/ Generated.*\n/, '')).digest('hex').slice(0, 10);
    const target = path.join(OUT, name + '.jsx');
    fs.mkdirSync(path.dirname(target), { recursive: true });
    if (byHash.has(hash)) {
      const first = byHash.get(hash);
      fs.writeFileSync(target, `// Identical to ${first}\nexport { default } from './${path.relative(path.dirname(target), path.join(OUT, first)).replace(/\\/g, '/')}';\n`);
    } else { byHash.set(hash, name + '.jsx'); fs.writeFileSync(target, code); }
    warnings.forEach((w) => warns.push(`${name}: ${w}`));
    ok++;
  } catch (e) { fails.push(`${name}: ${e.message.split('\n').join(' // ')}`); }
}
fs.writeFileSync(path.join(import.meta.dirname, 'missing-views.json'), JSON.stringify(missing, null, 1));
console.log(`converted ${ok} (${byHash.size} unique) | failed ${fails.length} | warnings ${warns.length} | missing in original ${missing.length}`);
fails.forEach((f) => console.log('FAIL', f));
warns.slice(0, 60).forEach((w) => console.log('WARN', w));
