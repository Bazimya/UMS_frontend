// node debug-page.mjs <user> <pass> <path> : prints console errors / failed requests of the migrated app for that page
import puppeteer from 'puppeteer-core';
const [user, pass, p] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const pg = await b.newPage();
pg.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log('console.' + m.type(), m.text().slice(0, 300)); });
pg.on('pageerror', (e) => console.log('pageerror', String(e).slice(0, 400)));
pg.on('requestfailed', (r) => console.log('requestfailed', r.url().slice(0, 120), r.failure()?.errorText));
pg.on('response', (r) => { if (r.status() >= 400) console.log('http', r.status(), r.url().slice(0, 120)); });
pg.on('dialog', (d) => { console.log('dialog:', d.message()); d.dismiss(); });
await pg.goto('http://127.0.0.1:5173/Login', { waitUntil: 'networkidle2' });
await pg.type('input[name=username]', user); await pg.type('input[name=password]', pass);
await Promise.all([pg.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), pg.click('[type=submit], button')]);
await pg.goto('http://127.0.0.1:5173' + p, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 1500));
console.log('url', pg.url(), '| body text:', (await pg.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').slice(0, 300));
if (process.env.SHOT) await pg.screenshot({ path: process.env.SHOT, fullPage: true });
await b.close();
