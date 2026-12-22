import { test } from 'node:test';
import assert from 'node:assert/strict';
import { api, ApiError, buildQuery, errorMessage, fieldErrors, setUnauthorizedHandler } from './api.js';
import { can, canDecideApproval, visibleNav, landingPath } from './permissions.js';
import { matchRoute } from './routeMatch.js';
import { localToIso, isoToLocal, rowsToObject, objectToRows, linesToList, generatePassword, reasonError, toneOf, statusLabel } from './format.js';
import { donutArcs } from './charts.js';

const me = (perms, id = 1, roles = []) => ({ user_id: id, permissions: perms, roles });
const stubFetch = (status, body) => { globalThis.fetch = async () => ({ ok: status < 400, status, json: async () => body }); };

test('buildQuery drops empty values and encodes the rest', () => {
  assert.equal(buildQuery({ a: 1, b: '', c: undefined, d: null, e: false, f: 'x y' }), '?a=1&f=x+y');
  assert.equal(buildQuery({}), '');
});

test('api: success returns the JSON; errors become ApiError with code, message and details', async () => {
  stubFetch(200, { data: 1 });
  assert.deepEqual(await api.get('/x'), { data: 1 });
  stubFetch(422, { error: { code: 'VALIDATION_FAILED', message: 'bad', details: { reason: 'is required' } } });
  await assert.rejects(api.post('/x', {}), (e) => e instanceof ApiError && e.status === 422 && e.details.reason === 'is required');
  assert.deepEqual(fieldErrors(new ApiError(422, 'V', 'm', { a: 'b' })), { a: 'b' });
  assert.deepEqual(fieldErrors(new ApiError(500, 'X', 'm')), {});
  globalThis.fetch = async () => { throw new TypeError('fetch failed'); };
  await assert.rejects(api.get('/x'), (e) => e.status === 0 && /could not be reached/.test(e.message));
  stubFetch(500, null);
  await assert.rejects(api.get('/x'), (e) => e.status === 500);
});

test('api: a 401 triggers the session-expired handler, except for the login call itself', async () => {
  let n = 0;
  setUnauthorizedHandler(() => { n += 1; });
  stubFetch(401, { error: { code: 'UNAUTHENTICATED', message: 'Authentication required' } });
  await assert.rejects(api.get('/admin/leaders'));
  assert.equal(n, 1);
  await assert.rejects(api.post('/auth/login', {}));
  assert.equal(n, 1);
  setUnauthorizedHandler(null);
});

test('api: request bodies are JSON, credentials stay same-origin, nothing is sent for GET', async () => {
  let seen;
  globalThis.fetch = async (url, opts) => { seen = { url, opts }; return { ok: true, status: 200, json: async () => ({}) }; };
  await api.post('/auth/login', { username: 'a' });
  assert.equal(seen.url, '/api/auth/login');
  assert.equal(seen.opts.credentials, 'same-origin');
  assert.equal(seen.opts.headers['content-type'], 'application/json');
  await api.get('/admin/leaders', { page: 2 });
  assert.equal(seen.url, '/api/admin/leaders?page=2');
  assert.equal(seen.opts.body, undefined);
});

test('errorMessage never leaks non-API errors', () => {
  assert.equal(errorMessage(new Error('secret stack')), 'Something went wrong. Please try again.');
  assert.equal(errorMessage(new ApiError(422, 'V', 'x')), 'Please correct the highlighted fields.');
  assert.equal(errorMessage(new ApiError(409, 'C', 'Already pending')), 'Already pending');
});

test('can / navigation follow the permissions returned by the server', () => {
  assert.ok(can(me(['a', 'b']), 'x', 'b'));
  assert.ok(!can(me([]), 'a'));
  assert.ok(!can(null, 'a'));
  const staff = me(['ELECTION_MONITORING']);
  assert.deepEqual(visibleNav(staff).map((n) => n.key), ['elections', 'settings', 'profile']);
  assert.equal(landingPath(staff), '/admin/elections');
  const nobody = me([]);
  assert.deepEqual(visibleNav(nobody).map((n) => n.key), ['settings', 'profile']);
  assert.equal(landingPath(nobody), '/admin/settings');
  assert.equal(landingPath(me(['dashboard.read'])), '/admin');
  const akagali = me(['leader.read', 'approval.read', 'leader.suspension.decide', 'isibo.read']);
  assert.deepEqual(visibleNav(akagali).map((n) => n.key), ['akagali', 'isibo', 'approvals', 'settings', 'profile']);
});

test('canDecideApproval: needs the approver permission, a pending request and a different requester', () => {
  const req = { status: 'PENDING', requested_by: { user_id: 5 }, approver: { permission: 'leader.suspension.decide' } };
  assert.ok(canDecideApproval(me(['leader.suspension.decide'], 9), req));
  assert.ok(!canDecideApproval(me(['leader.suspension.decide'], 5), req), 'own request');
  assert.ok(!canDecideApproval(me(['leader.suspension.decide_senior'], 9), req), 'wrong permission');
  assert.ok(!canDecideApproval(me(['leader.suspension.decide'], 9), { ...req, status: 'APPROVED' }));
  assert.ok(!canDecideApproval(null, req));
});

test('route matching: literals beat params, ids must be positive integers, unknown paths do not match', () => {
  assert.equal(matchRoute('/admin').route.key, 'dashboard');
  assert.equal(matchRoute('/admin/').route.key, 'dashboard');
  assert.equal(matchRoute('/admin/isibo-leaders/new').route.key, 'isibo-new');
  const d = matchRoute('/admin/isibo-leaders/42');
  assert.equal(d.route.key, 'isibo-detail');
  assert.deepEqual(d.params, { id: 42 });
  assert.equal(matchRoute('/admin/approvals/7').route.key, 'approval-detail');
  assert.equal(matchRoute('/admin/elections/new').route.key, 'election-new');
  assert.equal(matchRoute('/admin/election-review/3').route.key, 'review-detail');
  for (const bad of ['/admin/elections/abc', '/admin/elections/0', '/admin/elections/-1', '/admin/elections/1/2', '/admin/nothing', '/other', '/admin/elections/1e3']) {
    assert.equal(matchRoute(bad), null, bad);
  }
});

test('format helpers: datetime round trip, eligibility rows, evidence lines, status tones', () => {
  const iso = '2030-05-04T08:30:00.000Z';
  assert.equal(localToIso(isoToLocal(iso)), iso);
  assert.equal(localToIso(''), '');
  assert.equal(localToIso('garbage'), '');
  assert.deepEqual(rowsToObject([{ key: 'min_age', value: '18' }, { key: 'note', value: 'Residents only' }, { key: 'flag', value: 'true' }, { key: ' ', value: 'x' }]),
    { min_age: 18, note: 'Residents only', flag: true });
  assert.deepEqual(objectToRows({ a: 1, b: 'x' }), [{ key: 'a', value: '1' }, { key: 'b', value: 'x' }]);
  assert.deepEqual(rowsToObject(objectToRows({ a: 1, b: 'x', c: false })), { a: 1, b: 'x', c: false }, 'values keep their type through an edit');
  assert.deepEqual(linesToList(' a \n\n b\n'), ['a', 'b']);
  assert.equal(toneOf('account', 'SUSPENDED'), 'danger');
  assert.equal(toneOf('election', 'CLOSED'), 'warning');
  assert.equal(toneOf('incident', 'CLOSED'), 'secondary');
  assert.equal(toneOf('x', 'Y'), 'secondary');
  assert.equal(statusLabel('election', 'RESULTS_APPROVED'), 'Results approved');
  assert.equal(statusLabel('incident', 'UNDER_REVIEW'), 'Under review');
});

test('generated passwords satisfy the server policy; reason rule matches the server', () => {
  for (let i = 0; i < 50; i += 1) {
    const p = generatePassword();
    assert.ok(p.length >= 10 && p.length <= 72 && /[A-Za-z]/.test(p) && /\d/.test(p), p);
  }
  assert.ok(reasonError('abcd'));
  assert.ok(reasonError('   '));
  assert.equal(reasonError('abcde'), null);
});

test('donut arcs add up to the circle and ignore empty segments', () => {
  const arcs = donutArcs([{ label: 'a', value: 3 }, { label: 'b', value: 1 }, { label: 'c', value: 0 }]);
  assert.equal(arcs.length, 2);
  assert.deepEqual(arcs.map((a) => a.pct), [75, 25]);
  const c = 2 * Math.PI * 40;
  assert.ok(Math.abs(parseFloat(arcs[0].dash) - 0.75 * c) < 1e-9);
  assert.equal(arcs[1].offset, -parseFloat(arcs[0].dash));
  assert.deepEqual(donutArcs([{ label: 'z', value: 0 }]), []);
});
