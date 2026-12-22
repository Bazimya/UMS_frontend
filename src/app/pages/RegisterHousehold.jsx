import React from 'react';
import { useT } from '../i18n.js';
import { api } from '../api.js';
import { useApi, useForm, Card, Field, ErrorBox, UnitPicker, navigate } from '../ui.jsx';

export default function RegisterHousehold({ me }) {
  const t = useT();
  const ref = useApi('/reference');
  const here = me.unit[me.unit.length - 1];
  const isiboHere = here && here.level === 'isibo';
  const form = useForm({ isibo_code: isiboHere ? here.code : '', house: '', category_code: '', insurance_id: '', firstname: '', lastname: '', gender: '',
    dob: '', nid: '', phone: '', email: '', username: '', password: '' }, async (v) => {
    const r = await api.post('/households', Object.fromEntries(Object.entries(v).filter(([, x]) => x !== '')));
    navigate(`/app/households/${r.household_id}`);
  });
  return (
    <Card title={t('register_household')}>
      <ErrorBox error={form.error} />
      <form onSubmit={form.submit}>
        <h3>{t('isibo')}</h3>
        {isiboHere ? <p>{here.name}</p> : (
          <UnitPicker rootId={here.unit_id} level="isibo" value={null}
            onChange={(id, u) => form.setValues((v) => ({ ...v, isibo_code: u.code }))} />)}
        {form.errors.isibo_code && <span className="ums-field-error">{form.errors.isibo_code}</span>}
        <div className="ums-grid">
          <Field form={form} name="house" label={t('house')} required />
          <Field form={form} name="category_code" label={t('category')} options={(ref.data ? ref.data.categories : []).map((c) => [c.code, c.name])} required />
          <Field form={form} name="insurance_id" label={t('insurance')} options={(ref.data ? ref.data.insurances : []).map((c) => [c.id, c.name])} required />
        </div>
        <h3>{t('head')}</h3>
        <div className="ums-grid">
          <Field form={form} name="firstname" label={t('firstname')} required maxLength={20} />
          <Field form={form} name="lastname" label={t('lastname')} required maxLength={20} />
          <Field form={form} name="gender" label={t('gender')} options={[['male', t('male')], ['female', t('female')]]} required />
          <Field form={form} name="dob" label={t('dob')} type="date" required />
          <Field form={form} name="nid" label={t('nid')} inputMode="numeric" maxLength={16} required />
          <Field form={form} name="phone" label={t('phone')} inputMode="tel" required />
          <Field form={form} name="email" label={t('email')} type="email" />
          <Field form={form} name="username" label={t('username')} required autoComplete="off" />
          <Field form={form} name="password" label={t('password')} type="password" required autoComplete="new-password" />
        </div>
        <div className="ums-actions">
          <button className="ums-btn" disabled={form.busy}>{t('save')}</button>
        </div>
      </form>
    </Card>
  );
}
