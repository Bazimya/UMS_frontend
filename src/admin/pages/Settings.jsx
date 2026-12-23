import React, { useState } from 'react';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { useAsync, useAuth, useSubmit, useToast } from '../lib/hooks.jsx';
import { can, ROLE_LABEL } from '../lib/permissions.js';
import { fullName, formatDate, reasonError } from '../lib/format.js';
import { ActionButton, Alert, Async, Button, Card, Chips, DL, PageHeader, Pagination, Select, StatusBadge, Table, Tabs, TextArea, TextField } from '../components/ui.jsx';
import { generatePassword } from '../lib/format.js';

export default function Settings() {
  const { me } = useAuth();
  const [tab, setTab] = useState('access');
  return (
    <>
      <PageHeader title="Settings" subtitle="Administrative settings that are available in this version" />
      <Tabs value={tab} onChange={setTab} tabs={[{ key: 'access', label: 'My access' }, ...(can(me, 'admin.account.read') ? [{ key: 'admins', label: 'Administrators' }] : [])]} />
      {tab === 'access' && (
        <Card title="Roles and permissions">
          <DL items={[['Roles', <Chips items={me.roles.map((r) => ROLE_LABEL[r.role] || r.role)} />], ['Permissions', <Chips items={me.permissions} empty="No permissions assigned" />]]} />
          <p className="adm-muted adm-small" style={{ marginBottom: 0 }}>These are the permissions the server granted to your account. The server enforces them on every request.
            No other system settings are configurable from the Admin API yet.</p>
        </Card>)}
      {tab === 'admins' && <Admins me={me} />}
    </>);
}

function Admins({ me }) {
  const [page, setPage] = useState(1);
  const [create, setCreate] = useState(false);
  const s = useAsync(() => api.get('/admin/admins', { page, limit: 20 }), [page]);
  const manage = can(me, 'admin.account.manage');
  return (
    <Card title="Administrator accounts" flush actions={manage && <Button size="sm" onClick={() => setCreate(true)}>New administrator</Button>}>
      {create && <CreateAdmin onClose={(ok) => { setCreate(false); if (ok) s.reload(); }} />}
      <Async state={s}>
        {(r) => (
          <>
            <Table rowKey={(x) => x.user_id} empty="No administrators" rows={r.data} columns={[
              { label: 'Name', render: (x) => fullName(x) }, { label: 'Username', render: (x) => x.username }, { label: 'Role', render: (x) => ROLE_LABEL[x.role] || x.role },
              { label: 'Created', render: (x) => formatDate(x.created_at) }, { label: 'Status', render: (x) => <StatusBadge kind="account" status={x.status} /> },
              ...(manage ? [{ label: 'Actions', render: (x) => (x.user_id === me.user_id ? <span className="adm-muted adm-small">You</span> : (
                <div className="adm-row">{['ACTIVE', 'INACTIVE', 'SUSPENDED'].filter((st) => st !== x.status).map((st) => (
                  <ActionButton key={st} size="sm" variant="secondary" label={{ ACTIVE: 'Activate', INACTIVE: 'Deactivate', SUSPENDED: 'Suspend' }[st]} onDone={s.reload}
                    modal={{ title: `${{ ACTIVE: 'Activate', INACTIVE: 'Deactivate', SUSPENDED: 'Suspend' }[st]} ${fullName(x)}`, confirmLabel: 'Confirm', tone: st === 'ACTIVE' ? 'success' : 'danger',
                      onSubmit: ({ reason }) => api.patch(`/admin/admins/${x.user_id}/status`, { status: st, reason }) }} />))}</div>)) }] : [])]} />
            <Pagination pagination={r.pagination} onPage={setPage} />
          </>)}
      </Async>
    </Card>);
}

function CreateAdmin({ onClose }) {
  const toast = useToast();
  const [v, setV] = useState({ role: 'ADMIN', first_name: '', last_name: '', username: '', password: '', phone: '', reason: '' });
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [save, busy] = useSubmit(async () => {
    setFail(null);
    const r = reasonError(v.reason);
    if (r) { setErrors({ reason: r }); return; }
    try { await api.post('/admin/admins', v); toast('Administrator account created'); onClose(true); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <form style={{ padding: 18, borderBottom: '1px solid var(--border)' }} onSubmit={(e) => { e.preventDefault(); save(); }} autoComplete="off">
      {fail && <Alert tone="danger">{fail}</Alert>}
      <div className="adm-formgrid">
        <Select label="Role" required value={v.role} onChange={set('role')} options={[{ value: 'ADMIN', label: 'Admin' }, { value: 'SENIOR_ADMIN', label: 'Senior Admin' }]} error={errors.role} />
        <TextField label="First name" value={v.first_name} onChange={set('first_name')} error={errors.first_name} required />
        <TextField label="Last name" value={v.last_name} onChange={set('last_name')} error={errors.last_name} required />
        <TextField label="Phone" value={v.phone} onChange={set('phone')} error={errors.phone} required />
        <TextField label="Username" value={v.username} onChange={set('username')} error={errors.username} required autoComplete="off" />
        <TextField label="Initial password" type="text" value={v.password} onChange={set('password')} error={errors.password} required autoComplete="new-password" hint="At least 10 characters with a letter and a digit." />
      </div>
      <Button variant="secondary" size="sm" onClick={() => set('password')(generatePassword())}>Generate password</Button>
      <TextArea label="Reason" required value={v.reason} onChange={set('reason')} error={errors.reason} />
      <div className="adm-row"><Button type="submit" busy={busy}>Create administrator</Button><Button variant="secondary" onClick={() => onClose(false)}>Cancel</Button></div>
    </form>);
}
