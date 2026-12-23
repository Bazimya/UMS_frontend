import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onlyNationalId } from './nationalId.js';

test('only digits are kept, at most 16', () => {
  assert.equal(onlyNationalId('1 1990-8 0012345678'), '1199080012345678');
  assert.equal(onlyNationalId('abc123def'), '123');
  assert.equal(onlyNationalId('11990800123456789999'), '1199080012345678', 'cut at 16 digits');
  assert.equal(onlyNationalId('٣٤5'), '5', 'non-ASCII digits are not accepted');
  assert.equal(onlyNationalId(null), '');
  assert.equal(onlyNationalId(1199080012345678), '1199080012345678');
});

import { guardLegacyNationalIds } from './nationalId.js';

test('legacy pages: typing or pasting into a National ID text input is cleaned; other inputs are left alone', () => {
  const handlers = {};
  guardLegacyNationalIds({ addEventListener: (type, fn) => { handlers[type] = fn; } });
  const el = (name, type, value) => ({ tagName: 'INPUT', type, value, matches: (sel) => sel.includes(`name="${name}"`) });
  const nid = el('nid', 'text', '1199-0800 abc12345678999');
  handlers.input({ target: nid });
  assert.equal(nid.value, '1199080012345678');
  const id = el('id', 'text', 'x1y2');
  handlers.input({ target: id });
  assert.equal(id.value, '12');
  const hidden = el('id', 'hidden', 'ABC-7');            // the hidden household id of the same forms must not be touched
  handlers.input({ target: hidden });
  assert.equal(hidden.value, 'ABC-7');
  const phone = { tagName: 'INPUT', type: 'text', value: '+250 788', matches: () => false };
  handlers.input({ target: phone });
  assert.equal(phone.value, '+250 788');
  const focused = el('nid', 'text', '');
  handlers.focusin({ target: focused });
  assert.equal(focused.maxLength, 16); assert.equal(focused.inputMode, 'numeric');
});
