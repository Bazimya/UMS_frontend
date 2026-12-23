import { test } from 'node:test';
import assert from 'node:assert/strict';
import { translate } from './i18n.js';
import { RW, RW_PATTERNS } from './rw.js';
import { NAV as AKAGALI_NAV } from '../akagali/lib/routes.js';
import { NAV as ADMIN_NAV } from '../admin/lib/permissions.js';

test('the sidebar uses the terms supplied in Translations.md, word for word', () => {
  const rw = (label) => translate('rw', label);
  const akagali = { 'Residents & Households': 'Imiryango', 'Community Activities': 'Ibikorwa bya societte', Contributions: 'Umusanzu', Infrastructure: 'Ibikorwa remezo',
    Relocations: 'Kwimuka', Reports: 'Raporo', Notifications: 'Kumenyesha', Profile: 'Profile', Settings: 'Settings' };
  const admin = { 'Akagali Leaders': "Abayobozi b'utugali", 'Isibo Leaders': "Abayobozi b'amasibo", 'Approval Requests': 'Gusaba kwemererwa', 'Checking Team': 'Kureba Team',
    'Election Management': "Imicungire y'amatora", 'Election Review': "Isuzuma ry'amatora", 'Incidents & Investigations': "Ibyabaye n'iperereza", Reports: 'Raporo',
    'Audit Logs': "Inyandiko z'igenzura", Settings: 'Settings', 'My Profile': 'Profile yange' };
  for (const [en, want] of Object.entries({ ...akagali, ...admin })) assert.equal(rw(en), want, en);
});

test('every menu entry of both portals has a Kinyarwanda label', () => {
  for (const n of [...AKAGALI_NAV, ...ADMIN_NAV]) assert.ok(Object.hasOwn(RW, n.label), `no Kinyarwanda for the menu entry "${n.label}"`);
});

test('English is untouched; text without a translation falls back to English; non-text is passed through', () => {
  assert.equal(translate('en', 'Dashboard'), 'Dashboard');
  assert.equal(translate('rw', 'A sentence nobody translated'), 'A sentence nobody translated');
  const el = { type: 'span' };
  assert.equal(translate('rw', el), el);
  assert.equal(translate('rw', undefined), undefined);
});

test('placeholders are filled in both languages and numbers patterns work', () => {
  assert.equal(translate('en', '{total} records · page {page} of {pages}', { total: 3, page: 1, pages: 1 }), '3 records · page 1 of 1');
  assert.equal(translate('rw', '{total} records · page {page} of {pages}', { total: 3, page: 1, pages: 2 }), '3 byanditswe · urupapuro 1 muri 2');
  assert.equal(translate('rw', '3 active · 1 suspended'), '3 bakora · 1 bahagaritswe');
  assert.equal(translate('rw', 'Overview of all Umudugudu in Kabuye'), 'Incamake y’imidugudu yose muri Kabuye');
  assert.equal(translate('rw', 'Contributions 2026'), 'Umusanzu 2026');
});

test('dictionary hygiene: no stray whitespace, no empty values, every {placeholder} of the English text is kept', () => {
  for (const [en, rw] of Object.entries(RW)) {
    assert.equal(en, en.trim(), `key has stray whitespace: "${en}"`);
    assert.ok(rw && rw === rw.trim(), `bad Kinyarwanda for "${en}"`);
    for (const ph of en.match(/\{\w+\}/g) || []) assert.ok(rw.includes(ph), `"${en}" loses ${ph}`);
  }
  assert.ok(RW_PATTERNS.every(([re, out]) => re instanceof RegExp && typeof out === 'string'));
});
