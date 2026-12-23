// A Rwandan National ID is exactly 16 digits. This keeps anything else out of the input while typing and pasting.
export const NATIONAL_ID_LENGTH = 16;
export const onlyNationalId = (v) => String(v ?? '').replace(/\D/g, '').slice(0, NATIONAL_ID_LENGTH);
/** Props for a National ID <input>: digit keyboard on phones, hard length limit. */
export const nationalIdProps = { inputMode: 'numeric', maxLength: NATIONAL_ID_LENGTH, autoComplete: 'off' };

/**
 * Legacy (generated) pages: every text input named "nid" or "id" holds a National ID. One capture-phase listener cleans the value
 * before anything else reads it, so no generated form has to be edited.
 */
const LEGACY_SELECTOR = 'input[name="nid"], input[name="id"]';
const isLegacyNid = (el) => el && el.tagName === 'INPUT' && el.type === 'text' && el.matches(LEGACY_SELECTOR);
export function guardLegacyNationalIds(doc = document) {
  doc.addEventListener('input', (e) => {
    if (!isLegacyNid(e.target)) return;
    const clean = onlyNationalId(e.target.value);
    if (clean !== e.target.value) e.target.value = clean;
  }, true);
  doc.addEventListener('focusin', (e) => {
    if (!isLegacyNid(e.target)) return;
    e.target.maxLength = NATIONAL_ID_LENGTH; e.target.inputMode = 'numeric'; e.target.autocomplete = 'off';
  });
}
