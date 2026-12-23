import React, { useState } from 'react';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { Link, useAsync, useAuth, useRouter, useSubmit, useToast } from '../lib/hooks.jsx';
import { can } from '../lib/permissions.js';
import { actionLabel, approvalTypeLabel, formatDateTime, fullName } from '../lib/format.js';
import { ActionButton, Alert, Async, Button, Card, DL, ErrorState, PageHeader, Pagination, StatusBadge, Table, Tabs, TextField } from '../components/ui.jsx';
import { detailPath } from './Leaders.jsx';

export default function LeaderDetail({ route, params }) {
  const { me } = useAuth();
  const { navigate } = useRouter();
  const [tab, setTab] = useState('profile');
  const s = useAsync(() => api.get(`/admin/leaders/${params.id}`).then((r) => r.data), [params.id]);
  if (s.error) return <ErrorState error={s.error} onRetry={s.reload} />;
  const l = s.data;
  if (l && l.role !== route.kind) { navigate(detailPath(l.role, l.user_id), { replace: true }); return null; }
  return (
    <Async state={s}>
      {(l2) => (
        <>
          <PageHeader title={fullName(l2)} subtitle={`${l2.role === 'AKAGALI_LEADER' ? 'Akagali' : 'Isibo'} Leader · @${l2.username}`}
            actions={<><StatusBadge kind="account" status={l2.status} /><Actions leader={l2} me={me} onDone={s.reload} /></>} />
          {l2.status === 'SUSPENDED' && <Alert tone="danger">This account is suspended and cannot sign in. It can only be restored through an approved reactivation request.</Alert>}
          <Tabs value={tab} onChange={setTab} tabs={[{ key: 'profile', label: 'Profile' }, { key: 'history', label: 'History & actions' }]} />
          {tab === 'profile' ? <Profile leader={l2} canEdit={can(me, 'leader.update')} onDone={s.reload} /> : <History id={l2.user_id} />}
        </>)}
    </Async>);
}

function Actions({ leader, me, onDone }) {
  const toast = useToast();
  const id = leader.user_id;
  const evid = { name: 'evidence', label: 'Supporting evidence (one reference per line, optional)', type: 'lines', hint: 'Document names, case numbers or report references.' };
  const note = (m) => () => toast(m);
  return (
    <>
      {can(me, 'leader.status.manage') && leader.status === 'ACTIVE' && (
        <ActionButton label="Deactivate" variant="secondary" onDone={onDone}
          modal={{ title: 'Deactivate account', intro: `${fullName(leader)} will no longer be able to sign in until the account is activated again.`, confirmLabel: 'Deactivate', tone: 'warning',
            onSubmit: async ({ reason }) => { await api.post(`/admin/leaders/${id}/deactivate`, { reason }); note('Account deactivated')(); } }} />)}
      {can(me, 'leader.status.manage') && leader.status === 'INACTIVE' && (
        <ActionButton label="Activate" variant="success" onDone={onDone}
          modal={{ title: 'Activate account', confirmLabel: 'Activate', tone: 'success', onSubmit: async ({ reason }) => { await api.post(`/admin/leaders/${id}/activate`, { reason }); note('Account activated')(); } }} />)}
      {can(me, 'leader.suspension.request') && leader.status !== 'SUSPENDED' && (
        <ActionButton label="Request suspension" variant="danger" onDone={onDone}
          modal={{ title: 'Request suspension', confirmLabel: 'Submit request', tone: 'danger', fields: [evid],
            intro: leader.role === 'ISIBO_LEADER' ? 'The request goes to the Akagali Leader of this Akagali, who approves or rejects it. Nothing changes until it is approved.' : 'The request must be approved by a different Senior Admin. Nothing changes until it is approved.',
            onSubmit: async ({ reason, evidence }) => { await api.post(`/admin/leaders/${id}/suspension-requests`, { reason, evidence }); note('Suspension request submitted for approval')(); } }} />)}
      {can(me, 'leader.suspension.request') && leader.status === 'SUSPENDED' && (
        <ActionButton label="Request reactivation" variant="success" onDone={onDone}
          modal={{ title: 'Request reactivation', confirmLabel: 'Submit request', fields: [evid], intro: 'The same approver who handles suspensions for this account must approve the reactivation.',
            onSubmit: async ({ reason, evidence }) => { await api.post(`/admin/leaders/${id}/reactivation-requests`, { reason, evidence }); note('Reactivation request submitted for approval')(); } }} />)}
    </>);
}

function Profile({ leader, canEdit, onDone }) {
  const [edit, setEdit] = useState(false);
  const j = leader.jurisdiction;
  return (
    <div className="adm-grid c2">
      <Card title="Account" actions={canEdit && !edit && <Button size="sm" variant="secondary" onClick={() => setEdit(true)}>Edit</Button>}>
        {edit ? <EditForm leader={leader} onClose={(saved) => { setEdit(false); if (saved) onDone(); }} /> : (
          <DL items={[['Name', fullName(leader)], ['Username', leader.username], ['Phone', leader.phone], ['Email', leader.email], ['National ID', leader.national_id],
            ['Status', <StatusBadge kind="account" status={leader.status} />], ['Status reason', leader.status_reason], ['Last status change', formatDateTime(leader.status_changed_at)], ['Created', formatDateTime(leader.created_at)]]} />)}
      </Card>
      <Card title="Jurisdiction">
        <DL items={[['Role', leader.role === 'AKAGALI_LEADER' ? 'Akagali Leader' : 'Isibo Leader'], ['Akagali', `${j.akagali.name} (code ${j.akagali.code})`],
          j.isibo && ['Isibo', `${j.isibo.name} (code ${j.isibo.code})`], j.village && ['Village', j.village]]} />
        <p className="adm-muted adm-small" style={{ marginBottom: 0 }}>A leader's jurisdiction is fixed at creation and cannot be changed here.</p>
      </Card>
    </div>);
}

function EditForm({ leader, onClose }) {
  const toast = useToast();
  const [v, setV] = useState({ first_name: leader.first_name, last_name: leader.last_name, phone: leader.phone, email: leader.email || '', reason: '' });
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [save, busy] = useSubmit(async () => {
    setFail(null);
    const body = { first_name: v.first_name, last_name: v.last_name, phone: v.phone, reason: v.reason };
    if (v.email) body.email = v.email;
    try { await api.patch(`/admin/leaders/${leader.user_id}`, body); toast('Changes saved'); onClose(true); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <form onSubmit={(e) => { e.preventDefault(); save(); }}>
      {fail && <Alert tone="danger">{fail}</Alert>}
      <TextField label="First name" value={v.first_name} onChange={set('first_name')} error={errors.first_name} required />
      <TextField label="Last name" value={v.last_name} onChange={set('last_name')} error={errors.last_name} required />
      <TextField label="Phone" value={v.phone} onChange={set('phone')} error={errors.phone} required />
      <TextField label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} />
      <TextField label="Reason for the change" value={v.reason} onChange={set('reason')} error={errors.reason} required hint="Recorded with the previous and new values." />
      <div className="adm-row"><Button type="submit" busy={busy}>Save</Button><Button variant="secondary" onClick={() => onClose(false)} disabled={busy}>Cancel</Button></div>
    </form>);
}

function History({ id }) {
  const [page, setPage] = useState(1);
  const s = useAsync(() => api.get(`/admin/leaders/${id}/history`, { page, limit: 10 }).then((r) => r.data), [id, page]);
  return (
    <Async state={s}>
      {(h) => (
        <div className="adm-stack">
          <Card title="Approval requests" flush>
            <Table rowKey={(a) => a.id} empty="No approval requests for this account" rows={h.approvals} columns={[
              { label: 'Request', render: (a) => <Link to={`/admin/approvals/${a.id}`}>{approvalTypeLabel(a.type)} #{a.id}</Link> },
              { label: 'Requested by', render: (a) => a.requested_by.name }, { label: 'Submitted', render: (a) => formatDateTime(a.created_at) },
              { label: 'Decided by', render: (a) => (a.decided_by ? a.decided_by.name : '—') }, { label: 'Status', render: (a) => <StatusBadge kind="approval" status={a.status} /> }]} />
          </Card>
          <Card title="Administrative history (read-only)" flush>
            <Table rowKey={(a) => a.id} empty="No recorded actions" rows={h.history.data} columns={[
              { label: 'When', render: (a) => formatDateTime(a.at) }, { label: 'Action', render: (a) => actionLabel(a.action) },
              { label: 'By', render: (a) => a.actor.name || 'system' }, { label: 'Reason', render: (a) => a.reason || '—' }]} />
            <Pagination pagination={h.history.pagination} onPage={setPage} />
          </Card>
        </div>)}
    </Async>);
}
