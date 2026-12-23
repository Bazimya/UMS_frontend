import React, { useEffect, useRef, useState } from 'react';
import { Link, useSubmit } from '../lib/hooks.jsx';
import { errorMessage, fieldErrors } from '../lib/api.js';
import { REASON_MIN, reasonError, toneOf, statusLabel, linesToList } from '../lib/format.js';
import { useT } from '../../lib/i18n.js';

const ICONS = {
  home: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z', users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'user-circle': 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6.2 19a6 6 0 0 1 11.6 0',
  check: 'M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20', shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', vote: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h9',
  clipboard: 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 2h6v4H9z', alert: 'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  chart: 'M18 20V10M12 20V4M6 20v-6', list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  menu: 'M3 12h18M3 6h18M3 18h18', logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9', moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' };
export const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name] || ICONS.list} /></svg>
);

// Text passed to these components is English; each one translates its own text through useT() (a no-op in English).
export const Button = ({ variant = '', size = '', busy = false, children, ...rest }) => {
  const t = useT();
  return <button type="button" className={`adm-btn ${variant} ${size}`} disabled={busy || rest.disabled} {...rest}>{busy ? t('Please wait…') : t(children)}</button>;
};
export const LinkButton = ({ to, variant = '', size = '', children }) => { const t = useT(); return <Link to={to} className={`adm-btn ${variant} ${size}`}>{t(children)}</Link>; };
export const Badge = ({ tone = 'secondary', children }) => { const t = useT(); return <span className={`adm-badge ${tone}`}>{t(children)}</span>; };
export const StatusBadge = ({ kind, status }) => <Badge tone={toneOf(kind, status)}>{statusLabel(kind, status)}</Badge>;

export const PageHeader = ({ title, subtitle, actions }) => {
  const t = useT();
  return <div className="adm-pagehead"><div><h1>{t(title)}</h1>{subtitle && <p>{t(subtitle)}</p>}</div>{actions && <div className="adm-row no-print">{actions}</div>}</div>;
};
export const Card = ({ title, actions, flush, children }) => {
  const t = useT();
  return (
    <section className="adm-card">
      {(title || actions) && <header><h2>{t(title)}</h2>{actions && <div className="adm-row">{actions}</div>}</header>}
      <div className={`body${flush ? ' flush' : ''}`}>{children}</div>
    </section>);
};
export const StatCard = ({ label, value, sub, to, unavailable }) => {
  const t = useT();
  const inner = (
    <div className={`adm-card adm-stat${unavailable ? ' unavailable' : ''}`}>
      <span className="label">{t(label)}</span>
      <span className="value">{unavailable ? t('Not available') : value}</span>
      {sub && <span className="sub">{t(sub)}</span>}
    </div>);
  return to ? <Link to={to} className="cover">{inner}</Link> : inner;
};

export const Loading = ({ label = 'Loading…' }) => { const t = useT(); return <div className="adm-loading" role="status"><span className="adm-spin" />{t(label)}</div>; };
export const Alert = ({ tone = 'info', children }) => { const t = useT(); return <div className={`adm-alert ${tone}`} role={tone === 'danger' ? 'alert' : undefined}>{t(children)}</div>; };
export const Empty = ({ title = 'Nothing to show', children }) => { const t = useT(); return <div className="adm-empty"><strong>{t(title)}</strong>{t(children)}</div>; };
export function ErrorState({ error, onRetry, compact }) {
  const t = useT();
  const forbidden = error && error.status === 403;
  return (
    <div className="adm-empty" role="alert">
      <strong>{forbidden ? t('Access restricted') : t('This could not be loaded')}</strong>
      {t(errorMessage(error))}
      {onRetry && !forbidden && <div style={{ marginTop: compact ? 8 : 14 }}><Button variant="secondary" size="sm" onClick={onRetry}>Try again</Button></div>}
    </div>);
}
/** Shows loading / error / empty / content for an useAsync result. */
export function Async({ state, empty, children }) {
  if (state.loading && !state.data) return <Loading />;
  if (state.error) return <ErrorState error={state.error} onRetry={state.reload} />;
  if (empty && empty(state.data)) return <Empty title={empty.title || 'Nothing to show'} />;
  return children(state.data);
}

export const Pagination = ({ pagination, onPage }) => {
  const t = useT();
  if (!pagination) return null;
  const { page, pages, total } = pagination;
  return (
    <nav className="adm-pager" aria-label={t('Pagination')}>
      <span>{t(total === 1 ? '{total} record · page {page} of {pages}' : '{total} records · page {page} of {pages}', { total, page, pages })}</span>
      <span className="adm-row">
        <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button>
        <Button variant="secondary" size="sm" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next</Button>
      </span>
    </nav>);
};

export const Table = ({ columns, rows, rowKey, empty = 'No records found' }) => {
  const t = useT();
  return rows.length === 0 ? <Empty title={empty} /> : (
    <div className="adm-tablewrap">
      <table className="adm-table">
        <thead><tr>{columns.map((c) => <th key={c.key || c.label} scope="col">{t(c.label)}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={rowKey(r)}>{columns.map((c) => <td key={c.key || c.label}>{c.render(r)}</td>)}</tr>)}</tbody>
      </table>
    </div>);
};

export const DL = ({ items }) => {
  const t = useT();
  return <dl className="adm-dl">{items.filter(Boolean).map(([k, v]) => <React.Fragment key={k}><dt>{t(k)}</dt><dd>{typeof v === 'string' ? t(v) : (v ?? '—')}</dd></React.Fragment>)}</dl>;
};
export const Tabs = ({ tabs, value, onChange }) => {
  const t = useT();
  return <div className="adm-tabs" role="tablist">{tabs.map((x) => <button key={x.key} role="tab" aria-selected={value === x.key} onClick={() => onChange(x.key)}>{t(x.label)}</button>)}</div>;
};
export const Chips = ({ items, empty = 'None' }) => { const t = useT(); return (items && items.length ? <>{items.map((i) => <span className="adm-chip" key={i}>{t(i)}</span>)}</> : <span className="adm-muted">{t(empty)}</span>); };

/* ---------------------------------------------------------------- form fields */
export function Field({ label, error, hint, htmlFor, children }) {
  const t = useT();
  return (
    <div className="adm-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && !error && <span className="hint">{t(hint)}</span>}
      {error && <span className="err" role="alert">{t(error)}</span>}
    </div>);
}
let uid = 0;
export function TextField({ label, name, value, onChange, error, hint, type = 'text', required, ...rest }) {
  const t = useT();
  const [id] = useState(() => `f${(uid += 1)}`);
  return (
    <Field label={required ? `${t(label)} *` : t(label)} error={error} hint={hint} htmlFor={id}>
      <input id={id} name={name} type={type} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={error ? 'invalid' : ''} aria-invalid={Boolean(error)} {...rest} />
    </Field>);
}
export function TextArea({ label, value, onChange, error, hint, required, ...rest }) {
  const t = useT();
  const [id] = useState(() => `f${(uid += 1)}`);
  return (
    <Field label={required ? `${t(label)} *` : t(label)} error={error} hint={hint} htmlFor={id}>
      <textarea id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={error ? 'invalid' : ''} aria-invalid={Boolean(error)} {...rest} placeholder={t(rest.placeholder)} />
    </Field>);
}
export function Select({ label, value, onChange, options, error, hint, required, placeholder }) {
  const t = useT();
  const [id] = useState(() => `f${(uid += 1)}`);
  return (
    <Field label={required ? `${t(label)} *` : t(label)} error={error} hint={hint} htmlFor={id}>
      <select id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={error ? 'invalid' : ''}>
        {placeholder !== undefined && <option value="">{t(placeholder)}</option>}
        {options.map((o) => <option key={o.value} value={o.value}>{t(o.label)}</option>)}
      </select>
    </Field>);
}

/* ---------------------------------------------------------------- modal */
export function Modal({ title, onClose, children, footer, busy }) {
  const t = useT();
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const first = ref.current && ref.current.querySelector('input,textarea,select,button');
    if (first) first.focus();
    const onKey = (e) => { if (e.key === 'Escape' && !busy) onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); if (prev && prev.focus) prev.focus(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="adm-modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onClose(); }}>
      <div className="adm-modal" role="dialog" aria-modal="true" aria-label={t(title)} ref={ref}>
        <header><h2>{t(title)}</h2></header>
        <div className="body">{children}</div>
        <footer>{footer}</footer>
      </div>
    </div>);
}

/**
 * Confirmation dialog for sensitive actions. Always asks for the reason the backend requires (>= 5 characters) unless
 * `needReason` is false. `fields` adds extra inputs: { name, label, type: 'text'|'textarea'|'select'|'lines', options, required, hint }.
 * onSubmit(values) must return a promise; server validation errors are shown next to the fields, other errors in the dialog.
 */
export function ActionModal({ title, intro, confirmLabel = 'Confirm', tone = '', needReason = true, reasonLabel = 'Reason', fields = [], initial = {}, onSubmit, onClose }) {
  const t = useT();
  const [values, setValues] = useState({ reason: '', ...initial });
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (v) => setValues((s) => ({ ...s, [k]: v }));
  const [submit, busy] = useSubmit(async () => {
    const local = {};
    if (needReason) { const e = reasonError(values.reason); if (e) local.reason = e; }
    for (const f of fields) if (f.required && !String(values[f.name] ?? '').trim()) local[f.name] = 'This field is required';
    setErrors(local);
    if (Object.keys(local).length) return;
    setFail(null);
    const out = { ...values };
    for (const f of fields) if (f.type === 'lines') out[f.name] = linesToList(values[f.name]);
    try { await onSubmit(out); onClose(true); } catch (err) {
      setErrors(fieldErrors(err));
      setFail(Object.keys(fieldErrors(err)).length ? null : errorMessage(err));
    }
  });
  return (
    <Modal title={title} onClose={onClose} busy={busy}
      footer={<><Button variant="secondary" onClick={() => onClose(false)} disabled={busy}>Cancel</Button><Button variant={tone} busy={busy} onClick={submit}>{confirmLabel}</Button></>}>
      {intro && <p style={{ marginTop: 0 }}>{t(intro)}</p>}
      {fail && <Alert tone="danger">{fail}</Alert>}
      {fields.map((f) => {
        const p = { key: f.name, label: f.label, value: values[f.name], onChange: set(f.name), error: errors[f.name], hint: f.hint, required: f.required };
        if (f.type === 'select') return <Select {...p} options={f.options} placeholder={f.placeholder} />;
        if (f.type === 'textarea' || f.type === 'lines') return <TextArea {...p} placeholder={f.placeholder} />;
        return <TextField {...p} type={f.type || 'text'} />;
      })}
      {needReason && <TextArea label={reasonLabel} required value={values.reason} onChange={set('reason')} error={errors.reason}
        hint={t('Recorded in the audit log (at least {n} characters).', { n: REASON_MIN })} />}
    </Modal>);
}

/** Button that opens an ActionModal; refreshes the page data through onDone after success. */
export function ActionButton({ label, variant = '', size = '', modal, onDone }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} size={size} onClick={() => setOpen(true)}>{label}</Button>
      {open && <ActionModal {...modal} onClose={(ok) => { setOpen(false); if (ok && onDone) onDone(); }} />}
    </>);
}
