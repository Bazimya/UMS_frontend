import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchRoute, canUsePortal, NAV, money, positionLabel } from './routes.js';

test('every sidebar entry of the specification has a page, in the specified order', () => {
  assert.deepEqual(NAV.map((n) => n.label), ['Dashboard', 'Komite Nyobozi', 'Umudugudu', 'Residents & Households', 'Community Activities',
    'Contributions', 'Infrastructure', 'Relocations', 'Reports', 'Notifications', 'Profile', 'Settings']);
  for (const n of NAV) assert.equal(matchRoute(n.to).route.key, n.key);
});

test('route matching: ids must be positive integers, trailing slash is fine, unknown paths do not match', () => {
  assert.equal(matchRoute('/akagali/umudugudu/12').params.code, 12);
  assert.equal(matchRoute('/akagali/komite/').route.key, 'komite');
  assert.equal(matchRoute('/akagali/umudugudu/abc'), null);
  assert.equal(matchRoute('/akagali/umudugudu/0'), null);
  assert.equal(matchRoute('/akagali/unknown'), null);
});

test('only accounts holding the portal permission may use the portal', () => {
  assert.equal(canUsePortal({ permissions: ['akagali.portal', 'leader.read'] }), true);
  assert.equal(canUsePortal({ permissions: ['dashboard.read'] }), false);
  assert.equal(canUsePortal(null), false);
});

test('labels and money formatting', () => {
  assert.equal(positionLabel('Admin'), 'Umudugudu Leader');
  assert.equal(money(12500), '12,500 RWF');
  assert.equal(money(null), '0 RWF');
});
