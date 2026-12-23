import React, { useState } from 'react';
import { nationalIdProps, onlyNationalId } from '../../lib/nationalId.js';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { useAsync, useAuth, useRouter, useSubmit, useToast } from '../lib/hooks.jsx';
import { can } from '../lib/permissions.js';
import { generatePassword, reasonError } from '../lib/format.js';
import { Alert, Button, Card, Field, LinkButton, PageHeader, TextArea, TextField, Async } from '../components/ui.jsx';

export function ResponsibilityPicker({ catalog, value, onChange, disabled }) {
  const toggle = (code) => onChange(value.includes(code) ? value.filter((c) => c !== code) : [...value, code]);
  return (
    <div role="group" aria-label="Responsibilities">
      {catalog.map((c) => (
        <label className="adm-check" key={c.code}>
          <input type="checkbox" checked={value.includes(c.code)} disabled={disabled} onChange={() => toggle(c.code)} />
          <span><strong>{c.code.replace(/_/g, ' ').toLowerCase().replace(/^\w/, (x) => x.toUpperCase())}</strong><br /><span className="adm-muted adm-small">{c.description}</span></span>
        </label>))}
    </div>);
}
export const useCatalog = () => useAsync(() => api.get('/admin/staff/responsibilities').then((r) => r.data), []);

export default function StaffForm() {
  const { me } = useAuth();
  const { navigate } = useRouter();
  const toast = useToast();
  const cat = useCatalog();
  const [v, setV] = useState({ first_name: '', last_name: '', username: '', password: '', phone: '', email: '', national_id: '', reason: '' });
  const [resp, setResp] = useState([]);
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const mayAssign = can(me, 'staff.permissions.manage');
  const [submit, busy] = useSubmit(async () => {
    setFail(null);
    const r = reasonError(v.reason);
    if (r) { setErrors({ reason: r }); return; }
    const body = { first_name: v.first_name, last_name: v.last_name, username: v.username, password: v.password, phone: v.phone, reason: v.reason, responsibilities: resp };
    if (v.email) body.email = v.email;
    if (v.national_id) body.national_id = v.national_id;
    try { const res = await api.post('/admin/staff', body); toast('Staff account created'); navigate(`/admin/checking-team/${res.data.user_id}`); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <>
      <PageHeader title="New Checking Team member" actions={<LinkButton to="/admin/checking-team" variant="secondary">Cancel</LinkButton>} />
      <Card>
        <form onSubmit={(e) => { e.preventDefault(); submit(); }} autoComplete="off">
          {fail && <Alert tone="danger">{fail}</Alert>}
          <div className="adm-formgrid">
            <TextField label="First name" value={v.first_name} onChange={set('first_name')} error={errors.first_name} required />
            <TextField label="Last name" value={v.last_name} onChange={set('last_name')} error={errors.last_name} required />
            <TextField label="Phone" value={v.phone} onChange={set('phone')} error={errors.phone} required />
            <TextField label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} />
            <TextField label="National ID" value={v.national_id} onChange={(x) => set('national_id')(onlyNationalId(x))} error={errors.national_id} hint="16 digits (optional)" {...nationalIdProps} />
            <TextField label="Username" value={v.username} onChange={set('username')} error={errors.username} required autoComplete="off" />
            <TextField label="Initial password" type={showPw ? 'text' : 'password'} value={v.password} onChange={set('password')} error={errors.password} required autoComplete="new-password" hint="At least 10 characters with a letter and a digit." />
          </div>
          <div className="adm-row" style={{ marginBottom: 14 }}>
            <Button variant="secondary" size="sm" onClick={() => { set('password')(generatePassword()); setShowPw(true); }}>Generate password</Button>
            <Button variant="secondary" size="sm" onClick={() => setShowPw((x) => !x)}>{showPw ? 'Hide' : 'Show'} password</Button>
          </div>
          <Field label="Responsibilities" error={errors.responsibilities} hint={mayAssign ? 'A new member has no access until responsibilities are assigned.' : 'You do not have permission to assign responsibilities.'}>
            <Async state={cat}>{(c) => <ResponsibilityPicker catalog={c} value={resp} onChange={setResp} disabled={!mayAssign} />}</Async>
          </Field>
          <TextArea label="Reason" required value={v.reason} onChange={set('reason')} error={errors.reason} hint="Recorded in the audit log." />
          <Button type="submit" busy={busy}>Create staff account</Button>
        </form>
      </Card>
    </>);
}
