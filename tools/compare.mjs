// Visual/DOM parity check: renders the same URL in the ORIGINAL CodeIgniter app (http://127.0.0.1:8000) and in the
// migrated React app (http://127.0.0.1:5173), after logging in as the same user, and compares the resulting DOM.
//   node compare.mjs <username> <password> <path> [<path> ...]      (set SHOT=1 to save screenshots)
import puppeteer from 'puppeteer-core';
import fs from 'fs';

const ORIG = 'http://127.0.0.1:8000';
const MINE = 'http://127.0.0.1:5173';
const [user, pass, ...paths] = process.argv.slice(2);
const OUTDIR = process.env.OUT || '/tmp/ums-compare';
fs.mkdirSync(OUTDIR, { recursive: true });

const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--window-size=1400,1000'] });

const contexts = {};
async function login(base) {
  contexts[base] = await browser.createBrowserContext();       // separate cookie jars: both apps use a cookie named ci_session on 127.0.0.1
  const page = await contexts[base].newPage();
  await page.setViewport({ width: 1400, height: 1000 });
  await page.goto(base + '/Login', { waitUntil: 'networkidle2' });
  await page.type('input[name=username]', user);
  await page.type('input[name=password]', pass);
  page.on('dialog', (d) => d.dismiss());
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), page.click('[type=submit], button')]);
  return page;
}

// canonical DOM string: tag, sorted attributes (minus volatile ones), collapsed text; scripts/styles reduced to their src/href
const SERIALIZE = () => {
  const skipAttr = new Set(['data-reactroot']);
  const norm = (v) => v.replace(/Svgjs\w+?\d+/g, 'SvgjsX').replace(/Mask[a-z0-9]{6,10}/g, 'MaskX').replace(/Marker[a-z0-9]{8,10}/g, 'MarkerX').replace(/apexcharts[a-z0-9]{6,10}/g, 'apexchartsX').replace(/https?:\/\/127\.0\.0\.1:(8000|5173)/g, '').replace(/\s+/g, ' ').trim();
  const walk = (node, out) => {
    if (node.nodeType === 3) { const t = node.nodeValue.replace(/\s+/g, ' '); if (t.trim() || (out.length && out[out.length - 1].startsWith('\u0001'))) { if (out.length && out[out.length - 1].startsWith('\u0001')) out[out.length - 1] += t; else out.push('\u0001' + t); } return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (node.id === 'root' && node.parentElement === document.body && !node.attributes.length === 0) {}
    if (tag === 'span' && node.getAttribute('style') === 'display: contents;') { for (const c of node.childNodes) walk(c, out); return; }   // wrapper for raw HTML echoes
    if (tag === 'script') return;
    if (tag === 'svg' && /apexcharts-svg/.test(node.getAttribute('class') || '')) { out.push('<apexchart-svg>'); return; }   // animated chart internals
    if (tag === 'iframe' && /chartjs-hidden-iframe/.test(node.className)) return;   // Chart.js helper, appended at a different moment than in the original                                   // scripts are compared through their effects (the DOM they build)
    if (/\bps__rail-[xy]\b/.test(node.className || '') || /resize-triggers|expand-trigger|contract-trigger/.test(node.className || '')) return;      // perfect-scrollbar internals (timing dependent)
    if (tag === 'style' || tag === 'noscript') { return; }
    const attrs = [...node.attributes].filter((a) => !skipAttr.has(a.name) && !(a.name === 'selected' || a.name === 'checked' || /^on[a-z]+$/.test(a.name)) && /^[A-Za-z_:][\w:.-]*$/.test(a.name)).map((a) => (a.name === 'style' ? `style=${norm(((tag === 'th' || tag === 'td') ? node.style.cssText.replace(/width:[^;]*;/g, '') : node.style.cssText).replace(/opacity:\s*[0-9.]+;?\s*/g, ''))}` : a.name === 'class' ? `class=${norm(a.value.replace(/\bps--[\w-]+/g, ''))}` : `${a.name}=${norm(a.value)}`)).sort();
    out.push(`<${tag} ${attrs.join(' ')}>`);
    for (const c of node.childNodes) walk(c, out);
    out.push(`</${tag}>`);
  };
  const out = [];
  // the React app renders into #root (display: contents): descend through it transparently
  const body = document.body;
  const kids = [...body.childNodes].flatMap((c) => (c.id === 'root' ? [...c.childNodes] : (c.nodeType === 1 && (/\btox\b/.test(c.className || '') || (c.tagName === 'svg' && c.getAttribute('height') === '0'))) ? [] : [c]));
  for (const c of kids) walk(c, out);
  return out.map((x) => (x.startsWith('\u0001') ? norm(x.slice(1)).replace(/\s+/g, ' ') : x));
};

const CONC = Number(process.env.CONC || 4);
const sessions = {};
for (const [name, base] of [['orig', ORIG], ['mine', MINE]]) { const lp = await login(base); sessions[name] = lp; }
const results = [];
async function one(p) {
  const rec = { path: p };
  const doms = {};
  for (const [name, base] of [['orig', ORIG], ['mine', MINE]]) {
    const page = await contexts[base].newPage();
    await page.setViewport({ width: 1400, height: 1000 });
    page.on('dialog', (d) => d.dismiss());
    await page.goto(base + p, { waitUntil: 'networkidle2', timeout: 60000 }).catch((e) => { rec.err = String(e); });
    await new Promise((r) => setTimeout(r, 1500));
    doms[name] = await page.evaluate(SERIALIZE);
    if (process.env.SHOT) await page.screenshot({ path: `${OUTDIR}/${p.replace(/\W+/g, '_')}_${name}.png`, fullPage: true });
    rec[name + 'Url'] = page.url().replace(base, '');
    await page.close();
  }
  // diff
  const a = doms.orig; const b = doms.mine;
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  rec.same = a.length === b.length && i === a.length;
  rec.origNodes = a.length; rec.mineNodes = b.length;
  if (!rec.same) rec.firstDiff = { at: i, orig: a.slice(Math.max(0, i - 2), i + 3), mine: b.slice(Math.max(0, i - 2), i + 3) };
  results.push(rec);
  console.log(rec.same ? 'SAME ' : 'DIFF ', p, `(${a.length} vs ${b.length} nodes)`, rec.origUrl !== rec.mineUrl ? `url: ${rec.origUrl} vs ${rec.mineUrl}` : '');
  if (!rec.same) console.log('   first diff @', i, '\n   orig:', JSON.stringify(rec.firstDiff.orig).slice(0, 600), '\n   mine:', JSON.stringify(rec.firstDiff.mine).slice(0, 600));
}
const queue = [...paths];
await Promise.all(Array.from({ length: CONC }, async () => { while (queue.length) await one(queue.shift()); }));
console.log(`\n${results.filter((r) => r.same).length}/${results.length} identical`);
await browser.close();
