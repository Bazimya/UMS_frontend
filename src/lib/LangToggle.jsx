import React from 'react';
import { useLang } from './i18n.js';

/** Top-bar button: shows the language you would switch TO ("Kinyarwanda" while the page is English, "English" while it is Kinyarwanda). */
export default function LangToggle({ fallback = 'en' }) {
  const [lang, setLang] = useLang(fallback);
  const next = lang === 'rw' ? 'en' : 'rw';
  return (
    <button type="button" className="adm-btn secondary sm" onClick={() => setLang(next)} aria-label={lang === 'rw' ? 'Switch to English' : 'Hindura mu Kinyarwanda'}
      title={lang === 'rw' ? 'English' : 'Kinyarwanda'} data-testid="lang-toggle">
      <span aria-hidden="true">🌐</span> {next === 'rw' ? 'Kinyarwanda' : 'English'}
    </button>);
}
