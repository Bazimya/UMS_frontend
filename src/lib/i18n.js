// English <-> Kinyarwanda for the Admin and Akagali Leader portals.
//  * English is the source text: t('Dashboard') returns the Kinyarwanda when that language is on, otherwise the same text.
//  * A text without a Kinyarwanda entry is shown in English (never blank, never an error), so untranslated pages still work.
//  * The choice is kept in localStorage under the same key as the /app pages, so one toggle applies everywhere.
import { useCallback, useSyncExternalStore } from 'react';
import { RW, RW_PATTERNS } from './rw.js';

export const LANG_KEY = 'ums.lang';
export const LANGS = ['en', 'rw'];
const listeners = new Set();
const read = () => { try { const v = localStorage.getItem(LANG_KEY); return LANGS.includes(v) ? v : null; } catch (_) { return null; } };
let chosen = read();                                   // null = the user never chose: the portal's default applies

export const getLang = (fallback = 'en') => chosen || fallback;
export function setLang(l) {
  if (!LANGS.includes(l)) return;
  chosen = l;
  try { localStorage.setItem(LANG_KEY, l); } catch (_) { /* private mode: keep it for this page only */ }
  if (typeof document !== 'undefined') document.documentElement.lang = l;
  listeners.forEach((f) => f());
}
const subscribe = (f) => { listeners.add(f); return () => listeners.delete(f); };

/** {name} placeholders */
const fill = (text, vars) => (vars ? text.replace(/\{(\w+)\}/g, (m, k) => (vars[k] === undefined ? m : String(vars[k]))) : text);

/** Pure translation (testable): exact text first, then the number patterns ("3 active" ...), else the English text unchanged. */
export function translate(lang, text, vars) {
  if (typeof text !== 'string' || lang !== 'rw') return typeof text === 'string' ? fill(text, vars) : text;
  if (Object.hasOwn(RW, text)) return fill(RW[text], vars);
  for (const [re, out] of RW_PATTERNS) if (re.test(text)) return text.replace(re, out);
  return fill(text, vars);
}

/** Current language and its setter. `fallback` is the language shown until the user chooses one. */
export function useLang(fallback = 'en') {
  const lang = useSyncExternalStore(subscribe, () => getLang(fallback), () => fallback);
  return [lang, setLang];
}

/** t(text, vars?): translates a string (anything else, such as a React element, is returned as it is). */
export function useT(fallback = 'en') {
  const [lang] = useLang(fallback);
  return useCallback((text, vars) => translate(lang, text, vars), [lang]);
}
