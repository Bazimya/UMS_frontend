import React, { useState } from 'react';
import { useT } from '../i18n.js';
import { api } from '../api.js';
import { useApi, useForm, Card, Table, Field, Badge, ErrorBox, Loading } from '../ui.jsx';

function AddMember({ householdId, insurances, onDone }) {
  const t = useT();
  const [notice, setNotice] = useState(null);
  const form = useForm({ firstname: '', lastname: '', gender: '', dob: '', relationship: '', insurance_id: '', nid: '', phone: '' }, async (v) => {
    const r = await api.post(`/households/${householdId}/members`, Object.fromEntries(Object.entries(v).filter(([, x]) => x !== '')));
    setNotice(r.adult_without_nid ? t('adult_without_nid') : `${t('saved')}: ${r.resident_no}`);
    form.setValues({ firstname: '', lastname: '', gender: '', dob: '', relationship: '', insurance_id: '', nid: '', phone: '' });
    onDone();
  });
  return (
    <Card title={t('add_member')}>
      {notice && <div className="ums-alert">{notice}</div>}
      <ErrorBox error={form.error} />
      <form className="ums-grid" onSubmit={form.submit}>
        <Field form={form} name="firstname" label={t('firstname')} required />
        <Field form={form} name="lastname" label={t('lastname')} required />
        <Field form={form} name="gender" label={t('gender')} options={[['male', t('male')], ['female', t('female')]]} required />
        <Field form={form} name="dob" label={t('dob')} type="date" required />
        <Field form={form} name="relationship" label={t('relationship')} required />
        <Field form={form} name="insurance_id" label={t('insurance')} options={insurances.map((i) => [i.id, i.name])} required />
        <Field form={form} name="nid" label={t('nid')} inputMode="numeric" maxLength={16} hint={t('child_no_nid')} />
        <Field form={form} name="phone" label={t('phone')} inputMode="tel" />
        <div className="ums-actions"><button className="ums-btn" disabled={form.busy}>{t('save')}</button></div>
      </form>
    </Card>
  );
}

function StatusChange({ resident, onDone }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const form = useForm({ status: resident.status, reason: '' }, async (v) => {
    await api.patch(`/residents/${resident.resident_no}`, v); setOpen(false); onDone();
  });
  if (!open) return <button type="button" className="ums-link" onClick={() => setOpen(true)}>{t('change_status')}</button>;
  return (
    <form className="ums-inline" onSubmit={form.submit}>
      <ErrorBox error={form.error} />
      <Field form={form} name="status" label={t('status')} options={['active', 'moved', 'deceased'].map((s) => [s, t(s)])} required />
      <Field form={form} name="reason" label={t('reason')} required />
      <button className="ums-btn" disabled={form.busy}>{t('save')}</button>
      <button type="button" className="ums-btn ums-btn-light" onClick={() => setOpen(false)}>{t('cancel')}</button>
    </form>
  );
}

export default function Household({ params, me }) {
  const t = useT();
  const hh = useApi(`/households/${params.id}`, [params.id]);
  const ref = useApi('/reference');
  const canEdit = ['Isibo', 'Admin', 'SystemAdmin'].includes(me.role);
  if (hh.loading && !hh.data) return <Loading />;
  if (hh.error) return <ErrorBox error={hh.error} />;
  const d = hh.data;
  return (
    <>
      <Card title={`${t('household')} #${d.household_id}`}>
        <dl className="ums-dl">
          <dt>{t('house')}</dt><dd>{d.house}</dd><dt>{t('village')}</dt><dd>{d.village_code}</dd>
          <dt>{t('isibo')}</dt><dd>{d.isibo_code ?? '—'}</dd><dt>{t('category')}</dt><dd>{d.category || d.category_code}</dd>
        </dl>
      </Card>
      <Card title={t('members')}>
        <Table rows={d.members.map((m) => ({ ...m, id: m.resident_no }))} columns={[
          { key: 'resident_no', label: t('resident_no') },
          { key: 'name', label: t('firstname'), render: (r) => `${r.firstname} ${r.lastname}` },
          { key: 'relationship', label: t('relationship'), render: (r) => (r.relationship === 'head' ? t('head') : r.relationship) },
          { key: 'dob', label: t('dob') }, { key: 'nid', label: t('nid'), render: (r) => r.nid || '—' },
          { key: 'insurance', label: t('insurance') },
          { key: 'status', label: t('status'), render: (r) => <><Badge value={r.status} label={t(r.status)} /> {canEdit && <StatusChange resident={r} onDone={hh.reload} />}</> },
        ]} />
      </Card>
      {canEdit && ref.data && <AddMember householdId={d.household_id} insurances={ref.data.insurances} onDone={hh.reload} />}
    </>
  );
}
