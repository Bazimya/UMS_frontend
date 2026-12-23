import React from 'react';
import { useT } from '../../lib/i18n.js';
import { donutArcs } from '../lib/charts.js';

const COLORS = { success: '#1abc9c', danger: '#e7515a', warning: '#e2a03f', info: '#2196f3', primary: '#4361ee', secondary: '#888ea8', purple: '#805dca' };
export const toneColor = (t) => COLORS[t] || COLORS.secondary;

/** Donut with a text legend (values are always printed, colour is never the only signal). */
export function Donut({ segments, centerLabel, emptyText = 'No data yet' }) {
  const t = useT();
  const arcs = donutArcs(segments.map((s) => ({ ...s, color: toneColor(s.tone) })));
  const total = segments.reduce((a, s) => a + s.value, 0);
  if (!total) return <p className="adm-muted" style={{ margin: 0 }}>{t(emptyText)}</p>;
  return (
    <div className="adm-donut">
      <svg viewBox="0 0 100 100" role="img" aria-label={segments.map((s) => `${t(s.label)}: ${s.value}`).join(', ')}>
        <g transform="rotate(-90 50 50)">
          {arcs.map((a) => <circle key={a.label} cx="50" cy="50" r="40" fill="none" stroke={a.color} strokeWidth="14" strokeDasharray={a.dash} strokeDashoffset={a.offset} />)}
        </g>
        <text x="50" y="50" textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="800" fill="currentColor">{total}</text>
        {centerLabel && <text x="50" y="64" textAnchor="middle" fontSize="6" fill="currentColor" opacity=".6">{t(centerLabel)}</text>}
      </svg>
      <ul className="adm-legend">
        {segments.map((s) => <li key={s.label}><i style={{ background: toneColor(s.tone) }} />{t(s.label)}: <strong>{s.value}</strong></li>)}
      </ul>
    </div>);
}

export function BarList({ items, emptyText = 'No data yet' }) {
  const t = useT();
  const max = Math.max(1, ...items.map((i) => i.value));
  if (!items.some((i) => i.value > 0)) return <p className="adm-muted" style={{ margin: 0 }}>{t(emptyText)}</p>;
  return (
    <div className="adm-bars">
      {items.map((i) => (
        <div className="adm-bar" key={i.label}>
          <div className="top"><span>{t(i.label)}</span><span>{i.value}</span></div>
          <div className="track"><div className="fill" style={{ width: `${(i.value / max) * 100}%`, '--c': toneColor(i.tone) }} /></div>
        </div>))}
    </div>);
}
