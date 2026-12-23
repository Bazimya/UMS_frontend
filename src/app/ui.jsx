// Shared building blocks of the new UMS pages: routing, data loading, forms, tables, badges, unit picker.
import { nationalIdProps, onlyNationalId } from '../lib/nationalId.js';
import React, { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { api, ApiError } from './api.js';
import { useT } from './i18n.js';

/* ---------------------------------------------------------------- routing (history API, paths under /app) */
const routeListeners = new Set();
const notify = () => routeListeners.forEach((f) => f());
window.addEventListener('popstate', notify);
export function navigate(to) { window.history.pushState({}, '', to); notify(); window.scrollTo(0, 0); }
export function usePath() {
  return useSyncExternalStore((f) => { routeListeners.add(f); return () => routeListeners.delete(f); }, () => window.location.pathname + window.location.search);
}
export function Link({ to, children, className }) {
  return <a href={to} className={className} onClick={(e) => { if (e.ctrlKey || e.metaKey || e.button !== 0) return; e.preventDefault(); navigate(to); }}>{children}</a>;
}
/** match('/app/households/:id', path) -> { id } | null */
export function match(pattern, path) {
  const p = pattern.split('/'); const a = path.split('?')[0].replace(/\/$/, '').split('/');
  if (p.length !== a.length) return null;
  const out = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(':')) out[p[i].slice(1)] = decodeURIComponent(a[i]);
    else if (p[i] !== a[i]) return null;
  }
  return out;
}
export const query = () => Object.fromEntries(new URLSearchParams(window.location.search));

/* ---------------------------------------------------------------- data */
export function useApi(path, deps = []) {
  const [state, setState] = useState({ loading: true, data: null, error: null });
  const load = useCallback(() => {
    if (!path) { setState({ loading: false, data: null, error: null }); return; }
    setState((s) => ({ ...s, loading: true }));
    api.get(path).then((data) => setState({ loading: false, data, error: null }), (error) => setState({ loading: false, data: null, error }));
  }, [path, ...deps]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(load, [load]);
  return { ...state, reload: load };
}

/** form state + submit with server-side validation errors mapped to fields */
export function useForm(initial, onSubmit) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e }));
  const submit = async (e) => {
    if (e) e.preventDefault();
    setBusy(true); setErrors({}); setError(null);
    try { await onSubmit(values); return true; } catch (err) {
      if (err instanceof ApiError && err.details && typeof err.details === 'object') setErrors(err.details);
      setError(err);
      return false;
    } finally { setBusy(false); }
  };
  return { values, setValues, set, errors, error, busy, submit };
}

/* ---------------------------------------------------------------- components */
export function ErrorBox({ error }) {
  const t = useT();
  if (!error) return null;
  const msg = error.status === 403 ? t('forbidden') : error.message || t('error');
  return <div className="ums-alert ums-alert-error" role="alert">{msg}</div>;
}
export function Loading() { const t = useT(); return <p className="ums-muted">{t('loading')}</p>; }
export function Empty() { const t = useT(); return <p className="ums-muted">{t('none')}</p>; }

export function Field({ label, name, form, type = 'text', options, hint, required, ...rest }) {
  const t = useT();
  const err = form.errors[name];
  const id = 'f_' + name;
  const isNid = name === 'nid';   // National ID: digits only, 16 at most
  const onChange = isNid ? (e) => { e.target.value = onlyNationalId(e.target.value); form.set(name)(e); } : form.set(name);
  const common = { id, name, value: form.values[name] ?? '', onChange, 'aria-invalid': Boolean(err), required, ...(isNid ? nationalIdProps : {}), ...rest };
  return (
    <div className={'ums-field' + (err ? ' has-error' : '')}>
      <label htmlFor={id}>{label}{required ? ' *' : ''}</label>
      {options ? (
        <select {...common}><option value="">—</option>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
      ) : type === 'textarea' ? <textarea rows={4} {...common} /> : <input type={type} {...common} />}
      {err ? <span className="ums-field-error">{err === 'required' ? t('required') : err}</span> : hint ? <span className="ums-hint">{hint}</span> : null}
    </div>
  );
}

export function Table({ columns, rows, empty }) {
  if (!rows || rows.length === 0) return empty || <Empty />;
  return (
    <div className="ums-table-wrap"><table className="ums-table">
      <thead><tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={r.id ?? i}>{columns.map((c) => <td key={c.key} data-label={c.label}>{c.render ? c.render(r) : r[c.key]}</td>)}</tr>)}</tbody>
    </table></div>
  );
}

const TONE = { active: 'ok', verified: 'ok', completed: 'ok', pending: 'warn', unverified: 'warn', submitted: 'warn',
  awaiting_acknowledgement: 'warn', draft: 'muted', ended: 'muted', cancelled: 'muted', moved: 'muted', revoked: 'bad', rejected: 'bad', deceased: 'muted' };
export function Badge({ value, label }) { return <span className={'ums-badge ums-badge-' + (TONE[value] || 'muted')}>{label || value}</span>; }

export function Card({ title, actions, children }) {
  return <section className="ums-card">{(title || actions) && <header className="ums-card-head"><h2>{title}</h2><div>{actions}</div></header>}{children}</section>;
}

/** walks down the jurisdiction tree: shows the path and the children of the current unit */
export function UnitPicker({ rootId, value, onChange, level }) {
  const t = useT();
  const [trail, setTrail] = useState([]);
  const current = trail.length ? trail[trail.length - 1] : { unit_id: rootId };
  const kids = useApi(current.unit_id ? `/units/${current.unit_id}/children` : null, [current.unit_id]);
  return (
    <div className="ums-unitpicker">
      <div className="ums-crumbs">
        <button type="button" className="ums-link" onClick={() => setTrail([])}>{t('my_area')}</button>
        {trail.map((u, i) => <span key={u.unit_id}> / <button type="button" className="ums-link" onClick={() => setTrail(trail.slice(0, i + 1))}>{u.name}</button></span>)}
      </div>
      {kids.loading ? <Loading /> : (
        <ul className="ums-unitlist">
          {(kids.data || []).map((u) => (
            <li key={u.unit_id}>
              <label>
                <input type="radio" name="unit" checked={Number(value) === u.unit_id} disabled={level && u.level !== level}
                  onChange={() => onChange(u.unit_id, u)} /> {u.name} <span className="ums-muted">({u.name_rw} {u.code})</span>
              </label>
              {u.children > 0 && <button type="button" className="ums-link" onClick={() => setTrail([...trail, u])}>›</button>}
            </li>))}
          {kids.data && kids.data.length === 0 && <li className="ums-muted">{t('none')}</li>}
        </ul>)}
    </div>
  );
}
