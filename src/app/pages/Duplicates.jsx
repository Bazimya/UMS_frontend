import React, { useState } from 'react';
import { useT } from '../i18n.js';
import { api } from '../api.js';
import { useApi, useForm, Card, Table, ErrorBox, Loading, Field, Link } from '../ui.jsx';

function Review({ d, onDone }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const form = useForm({ decision: d.decision || '', note: '' }, async (v) => { await api.post(`/residents/duplicates/${d.nid}/review`, v); setOpen(false); onDone(); });
  if (!open) return <button type="button" className="ums-btn ums-btn-small" onClick={() => setOpen(true)}>{t('decision')}</button>;
  return (
    <form className="ums-inline" onSubmit={form.submit}>
      <ErrorBox error={form.error} />
      <Field form={form} name="decision" label={t('decision')} required
        options={['different_people', 'same_person', 'data_error'].map((x) => [x, t(x)])} />
      <Field form={form} name="note" label={t('note')} required />
      <button className="ums-btn ums-btn-small" disabled={form.busy}>{t('save')}</button>
    </form>);
}

export default function Duplicates() {
  const t = useT();
  const list = useApi('/residents/duplicates');
  return (
    <Card title={t('nav_duplicates')}>
      <p className="ums-muted">{t('duplicates_intro')}</p>
      <ErrorBox error={list.error} />
      {list.loading ? <Loading /> : (
        <Table rows={(list.data || []).map((d) => ({ ...d, id: d.nid }))} columns={[
          { key: 'nid', label: t('nid') },
          { key: 'resident_nos', label: t('resident_no'), render: (d) => d.resident_nos.join(', ') },
          { key: 'households', label: t('household'), render: (d) => d.households.map((h) => <Link key={h} to={`/app/households/${h}`}>#{h} </Link>) },
          { key: 'decision', label: t('decision'), render: (d) => (d.decision ? t(d.decision) : '—') },
          { key: 'actions', label: t('actions'), render: (d) => <Review d={d} onDone={list.reload} /> },
        ]} />)}
    </Card>
  );
}
