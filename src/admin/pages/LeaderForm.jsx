import React, { useState } from 'react';
import { nationalIdProps, onlyNationalId } from '../../lib/nationalId.js';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { useRouter, useSubmit, useToast } from '../lib/hooks.jsx';
import { generatePassword, reasonError } from '../lib/format.js';
import { Alert, Button, Card, LinkButton, PageHeader, TextArea, TextField } from '../components/ui.jsx';
import { detailPath } from './Leaders.jsx';
import { AkagaliSelect, IsiboSelect } from '../components/UnitSelect.jsx';

/** Shared by Akagali and Isibo leader creation. The unit is picked by name; its code is what is sent, and the server checks it and derives the Akagali itself. */
export default function LeaderForm({ route }) {
  const isAkagali = route.kind === 'AKAGALI_LEADER';
  const { navigate } = useRouter();
  const toast = useToast();
  const [v, setV] = useState({ first_name: '', last_name: '', username: '', password: '', phone: '', email: '', national_id: '', code: '', reason: '' });
  const [akagaliFilter, setAkagaliFilter] = useState('');   // Isibo form only: narrows the Isibo list, not sent
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const codeField = isAkagali ? 'akagali_code' : 'isibo_code';
  const [submit, busy] = useSubmit(async () => {
    setFail(null);
    const local = {};
    const r = reasonError(v.reason); if (r) local.reason = r;
    if (v.code === '' || !/^\d+$/.test(v.code)) local[codeField] = `Select the ${isAkagali ? 'Akagali' : 'Isibo'}`;
    setErrors(local);
    if (Object.keys(local).length) return;
    const body = { role: route.kind, first_name: v.first_name, last_name: v.last_name, username: v.username, password: v.password, phone: v.phone, reason: v.reason, [codeField]: Number(v.code) };
    if (v.email) body.email = v.email;
    if (v.national_id) body.national_id = v.national_id;
    try {
      const res = await api.post('/admin/leaders', body);
      toast('Leader account created');
      navigate(detailPath(route.kind, res.data.user_id));
    } catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  const list = `/admin/${isAkagali ? 'akagali' : 'isibo'}-leaders`;
  return (
    <>
      <PageHeader title={`New ${isAkagali ? 'Akagali' : 'Isibo'} Leader`} actions={<LinkButton to={list} variant="secondary">Cancel</LinkButton>} />
      <Card>
        <form onSubmit={(e) => { e.preventDefault(); submit(); }} autoComplete="off">
          {fail && <Alert tone="danger">{fail}</Alert>}
          <div className="adm-formgrid">
            <TextField label="First name" value={v.first_name} onChange={set('first_name')} error={errors.first_name} required />
            <TextField label="Last name" value={v.last_name} onChange={set('last_name')} error={errors.last_name} required />
            <TextField label="Phone" value={v.phone} onChange={set('phone')} error={errors.phone} required hint="Digits, optional leading +" />
            <TextField label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} />
            <TextField label="National ID" value={v.national_id} onChange={(x) => set('national_id')(onlyNationalId(x))} error={errors.national_id} hint="16 digits (optional). Stored securely and shown masked." {...nationalIdProps} />
            {isAkagali
              ? <AkagaliSelect label="Akagali" required value={v.code} onChange={set('code')} error={errors[codeField]} hint="The leader will supervise this Akagali." />
              : (
                <>
                  <AkagaliSelect label="Akagali" placeholder="All Akagali" value={akagaliFilter} onChange={(val) => { setAkagaliFilter(val); set('code')(''); }} hint="Choose the Akagali first to shorten the Isibo list." />
                  <IsiboSelect label="Isibo" required akagali={akagaliFilter} value={v.code} onChange={set('code')} error={errors[codeField]} hint="The Akagali is derived from the Isibo by the server." />
                </>)}
            <TextField label="Username" value={v.username} onChange={set('username')} error={errors.username} required autoComplete="off" />
            <TextField label="Initial password" type={showPw ? 'text' : 'password'} value={v.password} onChange={set('password')} error={errors.password} required autoComplete="new-password"
              hint="At least 10 characters with a letter and a digit. Share it securely; the leader should change it." />
          </div>
          <div className="adm-row" style={{ marginBottom: 14 }}>
            <Button variant="secondary" size="sm" onClick={() => { set('password')(generatePassword()); setShowPw(true); }}>Generate password</Button>
            <Button variant="secondary" size="sm" onClick={() => setShowPw((x) => !x)}>{showPw ? 'Hide' : 'Show'} password</Button>
          </div>
          <TextArea label="Reason / basis of appointment" required value={v.reason} onChange={set('reason')} error={errors.reason} hint="Recorded in the audit log." />
          <Button type="submit" busy={busy}>Create leader</Button>
        </form>
      </Card>
    </>);
}
