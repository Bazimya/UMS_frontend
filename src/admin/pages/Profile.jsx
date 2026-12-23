import React, { useState } from 'react';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { useAuth, useSubmit, useToast } from '../lib/hooks.jsx';
import { ROLE_LABEL } from '../lib/permissions.js';
import { Alert, Button, Card, DL, PageHeader, StatusBadge, TextField, Chips } from '../components/ui.jsx';

export default function Profile() {
  const { me, refresh } = useAuth();
  return (
    <>
      <PageHeader title="My Profile" />
      <div className="adm-grid c2">
        <Card title="Account"><DL items={[['Username', me.username], ['Status', <StatusBadge kind="account" status={me.status} />],
          ['Roles', <Chips items={me.roles.map((r) => `${ROLE_LABEL[r.role] || r.role}${r.scope_type !== 'PLATFORM' ? ` (${r.scope_type.toLowerCase()} ${r.scope_id})` : ''}`)} />]]} /></Card>
        <Details me={me} onSaved={refresh} />
        <Password />
      </div>
    </>);
}

function Details({ me, onSaved }) {
  const toast = useToast();
  const [v, setV] = useState({ first_name: me.first_name, last_name: me.last_name, phone: me.phone, email: me.email || '' });
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [save, busy] = useSubmit(async () => {
    setFail(null);
    const body = { first_name: v.first_name, last_name: v.last_name, phone: v.phone };
    if (v.email) body.email = v.email;
    try { await api.patch('/auth/me', body); toast('Profile updated'); setErrors({}); onSaved(); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <Card title="Personal information">
      <form onSubmit={(e) => { e.preventDefault(); save(); }}>
        {fail && <Alert tone="danger">{fail}</Alert>}
        <TextField label="First name" value={v.first_name} onChange={set('first_name')} error={errors.first_name} required />
        <TextField label="Last name" value={v.last_name} onChange={set('last_name')} error={errors.last_name} required />
        <TextField label="Phone" value={v.phone} onChange={set('phone')} error={errors.phone} required />
        <TextField label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} />
        <Button type="submit" busy={busy}>Save changes</Button>
      </form>
    </Card>);
}

function Password() {
  const toast = useToast();
  const { refresh } = useAuth();
  const [v, setV] = useState({ current: '', next: '', again: '' });
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [save, busy] = useSubmit(async () => {
    setFail(null);
    if (v.next !== v.again) { setErrors({ again: 'The two new passwords do not match' }); return; }
    try {
      await api.post('/auth/me/password', { current_password: v.current, new_password: v.next });
      toast('Password changed'); setErrors({}); setV({ current: '', next: '', again: '' }); refresh();
    } catch (e) {
      const d = fieldErrors(e);
      setErrors({ current: d.current_password, next: d.new_password }); setFail(e.status === 422 ? null : errorMessage(e));
    }
  });
  return (
    <Card title="Change password">
      <form onSubmit={(e) => { e.preventDefault(); save(); }} autoComplete="off">
        {fail && <Alert tone="danger">{fail}</Alert>}
        <TextField label="Current password" type="password" value={v.current} onChange={set('current')} error={errors.current} autoComplete="current-password" required />
        <TextField label="New password" type="password" value={v.next} onChange={set('next')} error={errors.next} autoComplete="new-password" required hint="At least 10 characters with a letter and a digit." />
        <TextField label="Repeat new password" type="password" value={v.again} onChange={set('again')} error={errors.again} autoComplete="new-password" required />
        <Button type="submit" busy={busy}>Change password</Button>
      </form>
    </Card>);
}
