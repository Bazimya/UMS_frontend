import React, { useState } from 'react';
import { useT } from '../i18n.js';
import { api, qs } from '../api.js';
import { useApi, useForm, Card, Field, ErrorBox, UnitPicker, navigate, query } from '../ui.jsx';

const POSITIONS = { isibo: ['Isibo'], village: ['Admin', 'Imibereho', 'Iterambere', 'Umutekano'], cell: ['Akagari'], sector: ['Sector'], district: ['District'] };

export default function Appoint({ me }) {
  const t = useT();
  const q = query();
  const [unit, setUnit] = useState(null);
  const handover = useApi(q.handover ? `/handovers/${q.handover}` : null, [q.handover]);
  const here = me.unit[me.unit.length - 1];
  const form = useForm({ position: '', firstname: '', lastname: '', nid: '', phone: '', username: '', password: '', note: '' }, async (v) => {
    const target = handover.data ? { unit_id: handover.data.unit_id, position: handover.data.position } : { unit_id: unit && unit.unit_id, position: v.position };
    await api.post('/leadership/appointments', { ...v, ...target, handover_id: handover.data ? handover.data.handover_id : undefined });
    navigate('/app/leaders' + qs({ filter: 'pending' }));
  });
  const positions = unit ? POSITIONS[unit.level] || [] : [];
  return (
    <Card title={handover.data ? `${t('successor')} · ${t('handover')} #${handover.data.handover_id}` : t('appoint')}>
      <p className="ums-alert">{t('two_person')}</p>
      <ErrorBox error={form.error} />
      <form onSubmit={form.submit}>
        {handover.data ? <p>{handover.data.unit_name} · {handover.data.position}</p> : (
          <>
            <h3>{t('choose_unit')}</h3>
            <UnitPicker rootId={here.unit_id} value={unit && unit.unit_id} onChange={(id, u) => { setUnit(u); form.setValues((v) => ({ ...v, position: '' })); }} />
            {form.errors.unit_id && <span className="ums-field-error">{form.errors.unit_id}</span>}
            {unit && <Field form={form} name="position" label={t('position')} options={positions.map((p) => [p, p])} required />}
          </>)}
        <div className="ums-grid">
          <Field form={form} name="firstname" label={t('firstname')} required />
          <Field form={form} name="lastname" label={t('lastname')} required />
          <Field form={form} name="nid" label={t('nid')} inputMode="numeric" maxLength={16} required />
          <Field form={form} name="phone" label={t('phone')} inputMode="tel" required />
          <Field form={form} name="username" label={t('username')} required autoComplete="off" />
          <Field form={form} name="password" label={t('password')} type="password" required autoComplete="new-password" />
        </div>
        <Field form={form} name="note" label={t('note')} type="textarea" />
        <div className="ums-actions"><button className="ums-btn" disabled={form.busy || (!handover.data && !unit)}>{t('save')}</button></div>
      </form>
    </Card>
  );
}
