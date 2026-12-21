// For every view: which elements are still open at its end (they wrap the following parts of the page),
// and which closing tags at its start have no opening tag inside the same file (they close elements opened by earlier parts).
import fs from 'fs';
import { Parser } from 'htmlparser2';
const V = '/home/debugger/Documents/Huska/Work_/UMS/uums/application/views/';
const manifest = JSON.parse(fs.readFileSync('controllers.manifest.json', 'utf8'));
const views = new Set();
for (const c of Object.values(manifest)) for (const m of Object.values(c.methods)) for (const v of m.views) views.add(v.view);
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr','param']);
function analyze(src) {
  src = src.replace(/<\?[\s\S]*?(\?>|$)/g, (m) => (m.startsWith('<?=') ? 'X' : ''));   // php echoes -> text, blocks dropped (structure approximated)
  const stack = []; const orphans = [];
  const p = new Parser({
    onopentag(name) { stack.push(name); },
    onclosetag(name, implied) { if (implied) { /* implied close at EOF handled below */ } const i = stack.lastIndexOf(name); if (i >= 0 && !implied) stack.length = i; },
  }, { lowerCaseTags: false });
  // orphan closers: track via manual regex pass
  const tagRe = /<(\/?)([A-Za-z][\w:-]*)([^>]*?)(\/?)>/g; const st = []; let m;
  const body = src.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  while ((m = tagRe.exec(body))) {
    const [, close, name, , self] = m; const n = name.toLowerCase();
    if (VOID.has(n) || self) continue;
    if (!close) st.push(n);
    else { const i = st.lastIndexOf(n); if (i >= 0) st.length = i; else orphans.push(n); }
  }
  return { open: st, orphans };
}
const rows = {};
for (const v of [...views].sort()) {
  const f = V + v + '.php'; if (!fs.existsSync(f)) continue;
  const a = analyze(fs.readFileSync(f, 'utf8'));
  const key = `open=[${a.open.join(',')}] orphanClosers=[${a.orphans.join(',')}]`;
  (rows[key] ||= []).push(v);
}
for (const [k, v] of Object.entries(rows)) console.log(v.length, k, v.length < 8 ? v.join(' ') : v.slice(0, 5).join(' ') + ' ...');
