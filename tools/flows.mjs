// Form / navigation flow checks through the real UI (original vs migrated).  Read-only flows run on both apps;
// flows that write are only run on the migrated app (never against the original's live MySQL).
import puppeteer from 'puppeteer-core';
const ORIG = 'http://127.0.0.1:8000', MINE = 'http://127.0.0.1:5173';
// credentials come from the environment (never stored in the repository)
const STAFF = [process.env.UMS_STAFF_USER, process.env.UMS_STAFF_PASS], FAMILY = [process.env.UMS_FAMILY_USER, process.env.UMS_FAMILY_PASS];
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(base) {
  const ctx = await browser.createBrowserContext(); const page = await ctx.newPage(); await page.setViewport({ width: 1400, height: 1000 });
  page.dialogs = []; page.on('dialog', async (d) => { page.dialogs.push(d.message()); await d.dismiss(); });
  return page;
}
async function login(page, base, u, p) {
  await page.goto(base + '/Login', { waitUntil: 'networkidle2' }); await sleep(2500);
  await page.type('input[name=username]', u); await page.type('input[name=password]', p);
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), page.click('[type=submit], button')]);
  await sleep(2500);
}
const text = (page) => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
const report = (name, a, b) => console.log(a === b ? 'SAME ' : 'DIFF ', name, a === b ? '' : `\n   orig: ${a.slice(0, 300)}\n   mine: ${b.slice(0, 300)}`);

// 1. wrong password
const res = {};
for (const [n, base] of [['orig', ORIG], ['mine', MINE]]) {
  const page = await open(base);
  await login(page, base, 'admin', 'nope');
  res[n] = `dialogs=${JSON.stringify(page.dialogs)} url=${page.url().replace(base, '')}`;
}
report('wrong password', res.orig, res.mine);

// 2. find form (read-only POST that re-renders the page with data)  - Family user has village 2 which has leaders
for (const [path, fields] of [['/Umudugudu/isuku', { year: '2022', month: 'January' }], ['/Umudugudu/igiceri', { year: '2022', month: 'January' }], ['/Umudugudu/umutekano', { year: '2022', month: 'March' }]]) {
  const r2 = {};
  for (const [n, base] of [['orig', ORIG], ['mine', MINE]]) {
    const page = await open(base);
    await login(page, base, ...FAMILY);
    await page.goto(base + path, { waitUntil: 'networkidle2' }); await sleep(2000);
    await page.select('select[name=year]', fields.year); await page.select('select[name=month]', fields.month);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), page.click('input[name=find]')]);
    await sleep(2500);
    r2[n] = `url=${page.url().replace(base, '')} | ` + (await text(page)).replace(/.*(Abishyuye|Abatarishyura)/, '$1').slice(0, 260);
  }
  report(`find form ${path}`, r2.orig, r2.mine);
}

// 3. Akagari/umuganda village filter (read-only)
{
  const r3 = {};
  for (const [n, base] of [['orig', ORIG], ['mine', MINE]]) {
    const page = await open(base);
    await login(page, base, ...STAFF);
    await page.goto(base + '/Akagari/umuganda', { waitUntil: 'networkidle2' }); await sleep(2000);
    const opt = await page.$eval('select[name=umu]', (s) => [...s.options].map((o) => o.value).find((v) => v) );
    await page.select('select[name=umu]', opt);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), page.click('input[name=submitt]')]);
    await sleep(2500);
    r3[n] = `url=${page.url().replace(base, '')} | ` + (await text(page)).slice(-250);
  }
  report('Akagari/umuganda filter', r3.orig, r3.mine);
}

// 4. logout link
{
  const r4 = {};
  for (const [n, base] of [['orig', ORIG], ['mine', MINE]]) {
    const page = await open(base);
    await login(page, base, ...STAFF);
    await page.goto(base + '/logout', { waitUntil: 'networkidle2' }); await sleep(2000);
    const afterUrl = page.url().replace(base, '');
    await page.goto(base + '/Umudugudu/abashyitsi', { waitUntil: 'networkidle2' }); await sleep(2000);
    r4[n] = `after logout: ${afterUrl} ; protected page -> ${page.url().replace(base, '')}`;
  }
  report('logout + protected page', r4.orig, r4.mine);
}

// 5. (migrated app only, writes) guest registration: alert + relative redirect
{
  const base = MINE; const page = await open(base);
  await login(page, base, ...FAMILY);
  await page.goto(base + '/Family/kwandika_umushyitsi', { waitUntil: 'networkidle2' }); await sleep(2000);
  await page.type('input[name=firstname]', 'Flow'); await page.type('input[name=lastname]', 'Test');
  await page.type('input[name=phone]', '0780000002'); await page.type('input[name=nid]', '1199000000000002');
  const addr = await page.$('[name=address]'); await addr.type('Kigali');
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), page.click('[name=register]')]);
  await sleep(2500);
  console.log('mine only: guest registration ->', JSON.stringify(page.dialogs), page.url().replace(base, ''), '|', (await text(page)).includes('Flow') ? 'new guest listed' : 'NOT listed');
}
await browser.close();
