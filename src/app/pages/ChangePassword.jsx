import React, { useState } from 'react';
import { useT } from '../i18n.js';
import { api } from '../api.js';
import { useForm, Card, Field, ErrorBox } from '../ui.jsx';

const EMPTY = { current_password: '', new_password: '', confirm_password: '' };

/** change one's own password; the server checks the current password, the length and that both entries match */
export default function ChangePassword() {
  const t = useT();
  const [done, setDone] = useState(false);
  const form = useForm(EMPTY, async (v) => {
    setDone(false);
    await api.post('/me/password', v);
    form.setValues(EMPTY);
    setDone(true);
  });
  return (
    <Card title={t('change_password')}>
      <p className="ums-muted">{t('pw_intro')}</p>
      {done && <div className="ums-alert ums-alert-ok" role="status">{t('pw_changed')}</div>}
      <ErrorBox error={form.error} />
      <form onSubmit={form.submit} className="ums-narrow">
        <Field form={form} name="current_password" label={t('pw_current')} type="password" required autoComplete="current-password" />
        <Field form={form} name="new_password" label={t('pw_new')} type="password" required minLength={8} autoComplete="new-password" hint={t('pw_rule')} />
        <Field form={form} name="confirm_password" label={t('pw_confirm')} type="password" required autoComplete="new-password" />
        <div className="ums-actions"><button className="ums-btn" disabled={form.busy}>{t('save')}</button></div>
      </form>
    </Card>
  );
}
