import { test } from 'node:test';
import assert from 'node:assert/strict';
import { akagaliOptions, isiboOptions } from './units.js';

test('Akagali options show names; the code appears only to tell two equal names apart', () => {
  assert.deepEqual(akagaliOptions([{ code: 1, name: 'Kabuye' }, { code: 2, name: 'Nyacyonga' }]), [{ value: '1', label: 'Kabuye' }, { value: '2', label: 'Nyacyonga' }]);
  assert.deepEqual(akagaliOptions([{ code: 7, name: 'Kabuye' }, { code: 9, name: 'Kabuye' }]).map((o) => o.label), ['Kabuye (code 7)', 'Kabuye (code 9)']);
});

test('Isibo options show Isibo and Umudugudu, and the Akagali only when the list spans several', () => {
  const a = { code: 1, name: 'Kabuye' }; const b = { code: 2, name: 'Nyacyonga' };
  assert.deepEqual(isiboOptions([{ code: 5, name: 'Ubumwe', village: 'Amasangano', akagali: a }]), [{ value: '5', label: 'Ubumwe · Amasangano' }]);
  assert.deepEqual(isiboOptions([{ code: 5, name: 'Ubumwe', village: 'Amasangano', akagali: a }, { code: 6, name: 'Ubumwe', village: 'Ndera', akagali: b }]).map((o) => o.label),
    ['Ubumwe · Amasangano · Kabuye', 'Ubumwe · Ndera · Nyacyonga']);
});
