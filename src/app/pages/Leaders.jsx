import React, { useState } from 'react';
import { useT } from '../i18n.js';
import { api, qs } from '../api.js';
import { useApi, useForm, Card, Table, Badge, ErrorBox, Loading, Link, Field, query } from '../ui.jsx';

const LINE = ['Admin', 'Akagari', 'Sector', 'District', 'SystemAdmin'];

function Decide({ a, me, onDone }) {
  const t = useT();
  const [mode, setMode] = useState(null);
  const form = useForm({ note: '', reason: '' }, async (v) => {
    if (mode === 'end') await api.post(`/leadership/${a.assignment_id}/end`, { reason: v.reason });
    else await api.post(`/leadership/${a.assignment_id}/verify`, { approve: mode === 'verify', note: v.note });
    setMode(null); onDone();
  });
  // two-person rule: the appointer cannot verify (the server enforces it too)
  const canVerify = (a.status === 'pending' || (a.status === 'active' && !a.verified))
    && (a.appointed_by !== me.userId || me.role === 'SystemAdmin');
  if (!mode) {
    return (
      <span className="ums-row-actions">
        {canVerify && <button type="button" className="ums-btn ums-btn-small" onClick={() => setMode('verify')}>{t('verify')}</button>}
        {a.status === 'pending' && <button type="button" className="ums-btn ums-btn-small ums-btn-light" onClick={() => setMode('reject')}>{t('reject')}</button>}
        {a.status === 'active' && <button type="button" className="ums-btn ums-btn-small ums-btn-light" onClick={() => setMode('end')}>{t('end_term')}</button>}
      </span>);
  }
  return (
    <form className="ums-inline" onSubmit={form.submit}>
      <ErrorBox error={form.error} />
      {mode === 'end' ? <Field form={form} name="reason" label={t('reason')} required />
        : <Field form={form} name="note" label={mode === 'verify' ? t('verify_note') : t('note')} required />}
      <button className="ums-btn ums-btn-small" disabled={form.busy}>{t(mode === 'end' ? 'end_term' : mode)}</button>
      <button type="button" className="ums-btn ums-btn-small ums-btn-light" onClick={() => setMode(null)}>{t('cancel')}</button>
    </form>);
}

export default function Leaders({ me }) {
  const t = useT();
  const filter = query().filter || '';
  const list = useApi('/leadership' + qs({ status: filter === 'pending' ? 'pending' : undefined, unverified: filter === 'unverified' ? 'true' : undefined }), [filter]);
  const line = LINE.includes(me.role);
  return (
    <Card title={t('nav_leaders')} actions={line && <Link to="/app/leaders/appoint" className="ums-btn">{t('appoint')}</Link>}>
      <div className="ums-tabs">
        <Link to="/app/leaders" className={!filter ? 'active' : ''}>{t('nav_leaders')}</Link>
        <Link to="/app/leaders?filter=unverified" className={filter === 'unverified' ? 'active' : ''}>{t('unverified')}</Link>
        <Link to="/app/leaders?filter=pending" className={filter === 'pending' ? 'active' : ''}>{t('pending')}</Link>
      </div>
      <ErrorBox error={list.error} />
      {list.loading ? <Loading /> : (
        <Table rows={(list.data || []).map((a) => ({ ...a, id: a.assignment_id }))} columns={[
          { key: 'name', label: t('firstname'), render: (a) => `${a.firstname || ''} ${a.lastname || ''}`.trim() || a.username },
          { key: 'position', label: t('position') },
          { key: 'unit', label: t('unit'), render: (a) => `${a.unit.name} (${a.unit.level})` },
          { key: 'status', label: t('status'), render: (a) => <><Badge value={a.status} label={t(a.status)} />{' '}
            {a.status === 'active' && <Badge value={a.verified ? 'verified' : 'unverified'} label={t(a.verified ? 'verified' : 'unverified')} />}
            {a.source === 'legacy' && <span className="ums-muted"> · {t('source_legacy')}</span>}</> },
          { key: 'since', label: t('since'), render: (a) => a.start_date || '—' },
          { key: 'actions', label: t('actions'), render: (a) => (line && a.user_id !== me.userId ? <Decide a={a} me={me} onDone={list.reload} /> : null) },
        ]} />)}
    </Card>
  );
}
