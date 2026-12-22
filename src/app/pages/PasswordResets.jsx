// Leaders: password reset requests of people in their jurisdiction. Check the person's identity in person, then
// issue a one-time code and give it to them (it is shown only once), or reject the request.
import React, { useState } from 'react';
import { useT } from '../i18n.js';
import { api } from '../api.js';
import { useApi, useForm, Card, Table, Badge, ErrorBox, Loading, Field } from '../ui.jsx';

function Act({ r, onDone, onCode }) {
  const t = useT();
  const [mode, setMode] = useState(null);
  const form = useForm({ note: '' }, async (v) => {
    const res = await api.post(`/password-resets/${r.reset_id}/${mode}`, { note: v.note });
    if (mode === 'issue') onCode({ ...res, name: `${r.firstname || ''} ${r.lastname || ''}`.trim() || r.username });
    setMode(null); onDone();
  });
  if (!mode) {
    return (
      <span className="ums-row-actions">
        <button type="button" className="ums-btn ums-btn-small" onClick={() => setMode('issue')}>{t(r.status === 'issued' ? 'reset_reissue' : 'reset_issue')}</button>
        <button type="button" className="ums-btn ums-btn-small ums-btn-light" onClick={() => setMode('reject')}>{t('reject')}</button>
      </span>);
  }
  return (
    <form className="ums-inline" onSubmit={form.submit}>
      <ErrorBox error={form.error} />
      <Field form={form} name="note" label={mode === 'issue' ? t('reset_identity_note') : t('reason')} required />
      <button className="ums-btn ums-btn-small" disabled={form.busy}>{t(mode === 'issue' ? 'reset_issue' : 'reject')}</button>
      <button type="button" className="ums-btn ums-btn-small ums-btn-light" onClick={() => setMode(null)}>{t('cancel')}</button>
    </form>);
}

export default function PasswordResets() {
  const t = useT();
  const list = useApi('/password-resets');
  const [issued, setIssued] = useState(null);
  return (
    <Card title={t('nav_resets')}>
      <p className="ums-muted">{t('reset_intro')}</p>
      {issued && (
        <div className="ums-alert ums-alert-ok" role="status">
          {t('reset_code_for')} <strong>{issued.name}</strong> ({issued.username}):
          <div className="ums-code">{issued.code}</div>
          {t('reset_code_note').replace('{m}', issued.valid_minutes)}
          {' '}<button type="button" className="ums-link" onClick={() => setIssued(null)}>{t('reset_hide')}</button>
        </div>)}
      <ErrorBox error={list.error} />
      {list.loading ? <Loading /> : (
        <Table rows={(list.data || []).map((r) => ({ ...r, id: r.reset_id }))} columns={[
          { key: 'name', label: t('firstname'), render: (r) => `${r.firstname || ''} ${r.lastname || ''}`.trim() || '—' },
          { key: 'username', label: t('username') },
          { key: 'role', label: t('role') },
          { key: 'unit', label: t('unit'), render: (r) => (r.unit ? `${r.unit.name} (${r.unit.level})` : '—') },
          { key: 'requested_at', label: t('reset_requested'), render: (r) => new Date(r.requested_at).toLocaleString() },
          { key: 'status', label: t('status'), render: (r) => <Badge value={r.status === 'issued' ? 'pending' : 'unverified'} label={t(r.status === 'issued' ? 'reset_issued' : 'reset_requested_status')} /> },
          { key: 'actions', label: t('actions'), render: (r) => <Act r={r} onDone={list.reload} onCode={setIssued} /> },
        ]} />)}
    </Card>);
}
