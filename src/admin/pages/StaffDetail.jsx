import React, { useState } from 'react';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { Link, useAsync, useAuth, useSubmit, useToast } from '../lib/hooks.jsx';
import { can, RESPONSIBILITY_LABEL } from '../lib/permissions.js';
import { actionLabel, formatDateTime, fullName, reasonError } from '../lib/format.js';
import { ActionButton, Alert, Async, Badge, Button, Card, Chips, DL, PageHeader, Pagination, StatusBadge, Table, Tabs, TextArea, TextField } from '../components/ui.jsx';
import { ResponsibilityPicker, useCatalog } from './StaffForm.jsx';

export default function StaffDetail({ params }) {
  const { me } = useAuth();
  const [tab, setTab] = useState('profile');
  const s = useAsync(() => api.get(`/admin/staff/${params.id}`).then((r) => r.data), [params.id]);
  return (
    <Async state={s}>
      {(m) => {
        const self = m.user_id === me.user_id;
        return (
          <>
            <PageHeader title={fullName(m)} subtitle={`Checking Team · @${m.username}`}
              actions={<><StatusBadge kind="account" status={m.status} />{m.is_supervisor && <Badge tone="primary">Supervisor</Badge>}
                {can(me, 'staff.manage') && !self && <Controls m={m} onDone={s.reload} />}</>} />
            <Tabs value={tab} onChange={setTab} tabs={[{ key: 'profile', label: 'Profile' }, { key: 'resp', label: 'Responsibilities' },
              ...(can(me, 'staff.activity.read') ? [{ key: 'activity', label: 'Activity' }] : [])]} />
            {tab === 'profile' && <Profile m={m} canEdit={can(me, 'staff.manage')} onDone={s.reload} />}
            {tab === 'resp' && <Responsibilities m={m} canEdit={can(me, 'staff.permissions.manage') && !self} onDone={s.reload} />}
            {tab === 'activity' && <Activity id={m.user_id} />}
          </>);
      }}
    </Async>);
}

function Controls({ m, onDone }) {
  return (
    <>
      {m.status === 'ACTIVE' && !m.is_supervisor && (
        <ActionButton label="Make supervisor" variant="secondary" onDone={onDone}
          modal={{ title: 'Assign Checking Team Supervisor', intro: 'There is one supervisor at a time. Any current supervisor is replaced.', confirmLabel: 'Assign supervisor',
            onSubmit: ({ reason }) => api.post('/admin/staff/supervisor', { user_id: m.user_id, reason }) }} />)}
      {m.status === 'ACTIVE' ? (
        <ActionButton label="Deactivate" variant="warning" onDone={onDone}
          modal={{ title: 'Deactivate staff account', intro: `${fullName(m)} will be signed out and unable to sign in.${m.is_supervisor ? ' The supervisor role will be released.' : ''}`, confirmLabel: 'Deactivate', tone: 'warning',
            onSubmit: ({ reason }) => api.post(`/admin/staff/${m.user_id}/deactivate`, { reason }) }} />
      ) : (
        <ActionButton label="Activate" variant="success" onDone={onDone}
          modal={{ title: 'Activate staff account', confirmLabel: 'Activate', tone: 'success', onSubmit: ({ reason }) => api.post(`/admin/staff/${m.user_id}/activate`, { reason }) }} />)}
    </>);
}

function Profile({ m, canEdit, onDone }) {
  const toast = useToast();
  const [edit, setEdit] = useState(false);
  const [v, setV] = useState({ first_name: m.first_name, last_name: m.last_name, phone: m.phone, email: m.email || '', reason: '' });
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [save, busy] = useSubmit(async () => {
    setFail(null);
    const body = { first_name: v.first_name, last_name: v.last_name, phone: v.phone, reason: v.reason };
    if (v.email) body.email = v.email;
    try { await api.patch(`/admin/staff/${m.user_id}`, body); toast('Changes saved'); setEdit(false); onDone(); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <Card title="Account" actions={canEdit && !edit && <Button size="sm" variant="secondary" onClick={() => setEdit(true)}>Edit</Button>}>
      {edit ? (
        <form onSubmit={(e) => { e.preventDefault(); save(); }}>
          {fail && <Alert tone="danger">{fail}</Alert>}
          <TextField label="First name" value={v.first_name} onChange={set('first_name')} error={errors.first_name} required />
          <TextField label="Last name" value={v.last_name} onChange={set('last_name')} error={errors.last_name} required />
          <TextField label="Phone" value={v.phone} onChange={set('phone')} error={errors.phone} required />
          <TextField label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} />
          <TextField label="Reason for the change" value={v.reason} onChange={set('reason')} error={errors.reason} required />
          <div className="adm-row"><Button type="submit" busy={busy}>Save</Button><Button variant="secondary" onClick={() => setEdit(false)}>Cancel</Button></div>
        </form>
      ) : <DL items={[['Name', fullName(m)], ['Username', m.username], ['Phone', m.phone], ['Email', m.email], ['National ID', m.national_id], ['Status', <StatusBadge kind="account" status={m.status} />],
        ['Supervisor', m.is_supervisor ? 'Yes' : 'No'], ['Created', formatDateTime(m.created_at)]]} />}
    </Card>);
}

function Responsibilities({ m, canEdit, onDone }) {
  const toast = useToast();
  const cat = useCatalog();
  const [value, setValue] = useState(m.responsibilities);
  const [reason, setReason] = useState('');
  const [err, setErr] = useState(null);
  const same = [...value].sort().join() === [...m.responsibilities].sort().join();
  const [save, busy] = useSubmit(async () => {
    const r = reasonError(reason);
    if (r) { setErr(r); return; }
    try { await api.put(`/admin/staff/${m.user_id}/responsibilities`, { responsibilities: value, reason }); toast('Responsibilities updated'); setReason(''); setErr(null); onDone(); }
    catch (e) { setErr(fieldErrors(e).reason || errorMessage(e)); }
  });
  return (
    <Card title="Assigned responsibilities">
      <p className="adm-muted" style={{ marginTop: 0 }}>Responsibilities are the only permissions a Checking Team member has. Changes apply immediately.</p>
      {m.status !== 'ACTIVE' && <Alert tone="warning">Responsibilities can only be changed for active staff.</Alert>}
      {!canEdit ? <Chips items={m.responsibilities.map((k) => RESPONSIBILITY_LABEL[k] || k)} empty="No responsibilities assigned" /> : (
        <form onSubmit={(e) => { e.preventDefault(); save(); }}>
          <Async state={cat}>{(c) => <ResponsibilityPicker catalog={c} value={value} onChange={setValue} disabled={m.status !== 'ACTIVE'} />}</Async>
          <TextArea label="Reason for the change" required value={reason} onChange={setReason} error={err} hint="Recorded with the previous and new responsibilities." />
          <Button type="submit" busy={busy} disabled={same || m.status !== 'ACTIVE'}>Save responsibilities</Button>
        </form>)}
    </Card>);
}

function Activity({ id }) {
  const [page, setPage] = useState(1);
  const s = useAsync(() => api.get(`/admin/staff/${id}/activity`, { page, limit: 10 }).then((r) => r.data), [id, page]);
  return (
    <Async state={s}>
      {(a) => (
        <div className="adm-stack">
          <div className="adm-grid stats">
            {[['Incidents reported', a.incident_summary.reported], ['Incidents assigned', a.incident_summary.assigned], ['Assigned & open', a.incident_summary.assigned_open]]
              .map(([l, n]) => <div className="adm-card adm-stat" key={l}><span className="label">{l}</span><span className="value">{n}</span></div>)}
          </div>
          <Card title="Incident involvement" flush>
            <Table rowKey={(i) => i.id} empty="No incidents" rows={a.incidents} columns={[
              { label: 'Incident', render: (i) => <Link to={`/admin/incidents/${i.id}`}>{i.title}</Link> }, { label: 'Role', render: (i) => i.involvement.join(', ').toLowerCase().replace(/_/g, ' ') },
              { label: 'Status', render: (i) => <StatusBadge kind="incident" status={i.status} /> }, { label: 'Created', render: (i) => formatDateTime(i.created_at) }]} />
          </Card>
          <Card title="Recorded actions" flush>
            <Table rowKey={(x) => x.id} empty="No recorded actions" rows={a.actions.data} columns={[
              { label: 'When', render: (x) => formatDateTime(x.at) }, { label: 'Action', render: (x) => actionLabel(x.action) }, { label: 'Record', render: (x) => `${x.entity.type} ${x.entity.id ?? ''}` }]} />
            <Pagination pagination={a.actions.pagination} onPage={setPage} />
          </Card>
        </div>)}
    </Async>);
}
