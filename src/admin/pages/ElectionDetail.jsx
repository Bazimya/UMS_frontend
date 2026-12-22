import React, { useState } from 'react';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { useAsync, useAuth, useSubmit, useToast } from '../lib/hooks.jsx';
import { can } from '../lib/permissions.js';
import { formatDateTime, isoToLocal, localToIso, objectToRows, reasonError, rowsToObject, humanize } from '../lib/format.js';
import { ActionButton, Alert, Async, Button, Card, DL, LinkButton, PageHeader, Pagination, StatusBadge, Table, Tabs, TextArea, TextField } from '../components/ui.jsx';
import { CriteriaEditor } from './ElectionForm.jsx';
import { scopeLabel } from './Elections.jsx';

const FLOW = {
  DRAFT: [['schedule', 'Schedule', 'Mark the configuration as final and schedule the election.']],
  SCHEDULED: [['open', 'Open voting', 'Voting opens now.'], ['suspend', 'Suspend', 'Voting is paused until the election is resumed.']],
  OPEN: [['close', 'Close voting', 'No more votes are accepted. The election then awaits review.'], ['suspend', 'Suspend', 'Voting is paused until the election is resumed.']],
  SUSPENDED: [['resume', 'Resume', 'The election returns to the status it had before suspension.']],
};

export default function ElectionDetail({ params }) {
  const { me } = useAuth();
  const [tab, setTab] = useState('overview');
  const s = useAsync(() => api.get(`/admin/elections/${params.id}`).then((r) => r.data), [params.id]);
  return (
    <Async state={s}>
      {(e) => {
        const manage = can(me, 'election.status.manage');
        const pre = ['DRAFT', 'SCHEDULED'].includes(e.status);
        return (
          <>
            <PageHeader title={e.title} subtitle={`${scopeLabel(e.scope)} · ${formatDateTime(e.opens_at)} → ${formatDateTime(e.closes_at)}`}
              actions={<><StatusBadge kind="election" status={e.status} />
                {manage && (FLOW[e.status] || []).map(([act, label, intro]) => (
                  <ActionButton key={act} label={label} variant={act === 'suspend' ? 'warning' : ''} onDone={s.reload}
                    modal={{ title: `${label} election`, intro, confirmLabel: label, tone: act === 'suspend' ? 'warning' : '', onSubmit: ({ reason }) => api.post(`/admin/elections/${e.id}/${act}`, { reason }) }} />))}
                {e.status === 'CLOSED' && can(me, 'election.report.read', 'election.integrity.read', 'election.results.approve') && <LinkButton to={`/admin/election-review/${e.id}`} variant="secondary">Open review</LinkButton>}</>} />
            {e.status === 'INVALIDATED' && <Alert tone="danger">This election was invalidated: {e.invalidation_reason}. All original records are preserved.</Alert>}
            <Tabs value={tab} onChange={setTab} tabs={[{ key: 'overview', label: 'Overview' }, ...(can(me, 'election.candidates.manage', 'CANDIDATE_VERIFICATION') ? [{ key: 'cand', label: 'Candidates' }] : []),
              ...(can(me, 'election.integrity.read', 'VOTE_AUDIT', 'VOTER_AUDIT') ? [{ key: 'integrity', label: 'Integrity' }] : [])]} />
            {tab === 'overview' && <Overview e={e} pre={pre} canEdit={can(me, 'election.create')} onDone={s.reload} />}
            {tab === 'cand' && <Candidates e={e} pre={pre} me={me} />}
            {tab === 'integrity' && <Integrity id={e.id} />}
          </>);
      }}
    </Async>);
}

function Overview({ e, pre, canEdit, onDone }) {
  const [edit, setEdit] = useState(false);
  const crit = Object.entries(e.eligibility || {});
  return (
    <div className="adm-grid c2">
      <Card title="Configuration" actions={canEdit && pre && !edit && <Button size="sm" variant="secondary" onClick={() => setEdit(true)}>Edit</Button>}>
        {edit ? <EditForm e={e} onClose={(saved) => { setEdit(false); if (saved) onDone(); }} /> : (
          <DL items={[['Title', e.title], ['Description', e.description], ['Jurisdiction', scopeLabel(e.scope)], ['Opens', formatDateTime(e.opens_at)], ['Closes', formatDateTime(e.closes_at)],
            ['Status', <StatusBadge kind="election" status={e.status} />], ['Status note', e.status_reason], ['Created', formatDateTime(e.created_at)]]} />)}
        {!pre && <p className="adm-muted adm-small" style={{ marginBottom: 0 }}>The configuration can no longer be changed once the election has opened.</p>}
      </Card>
      <Card title="Eligibility criteria">
        {crit.length ? <DL items={crit.map(([k, v]) => [humanize(k), String(v)])} /> : <p className="adm-muted" style={{ margin: 0 }}>No criteria recorded.</p>}
      </Card>
    </div>);
}

function EditForm({ e, onClose }) {
  const toast = useToast();
  const [v, setV] = useState({ title: e.title, description: e.description || '', opens_at: isoToLocal(e.opens_at), closes_at: isoToLocal(e.closes_at), reason: '' });
  const [rows, setRows] = useState(objectToRows(e.eligibility));
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [save, busy] = useSubmit(async () => {
    setFail(null);
    const r = reasonError(v.reason);
    if (r) { setErrors({ reason: r }); return; }
    const body = { title: v.title, opens_at: localToIso(v.opens_at), closes_at: localToIso(v.closes_at), eligibility: rowsToObject(rows), reason: v.reason };
    if (v.description) body.description = v.description;
    try { await api.patch(`/admin/elections/${e.id}`, body); toast('Election updated'); onClose(true); }
    catch (err) { setErrors(fieldErrors(err)); setFail(err.status === 422 ? null : errorMessage(err)); }
  });
  return (
    <form onSubmit={(ev) => { ev.preventDefault(); save(); }}>
      {fail && <Alert tone="danger">{fail}</Alert>}
      <TextField label="Title" value={v.title} onChange={set('title')} error={errors.title} required />
      <TextArea label="Description" value={v.description} onChange={set('description')} error={errors.description} />
      <TextField label="Opens" type="datetime-local" value={v.opens_at} onChange={set('opens_at')} error={errors.opens_at} />
      <TextField label="Closes" type="datetime-local" value={v.closes_at} onChange={set('closes_at')} error={errors.closes_at} />
      <CriteriaEditor rows={rows} onChange={setRows} error={errors.eligibility} />
      <TextArea label="Reason for the change" required value={v.reason} onChange={set('reason')} error={errors.reason} hint="Recorded with the previous and new configuration." />
      <div className="adm-row"><Button type="submit" busy={busy}>Save</Button><Button variant="secondary" onClick={() => onClose(false)} disabled={busy}>Cancel</Button></div>
    </form>);
}

export function Candidates({ e, pre, me }) {
  const [page, setPage] = useState(1);
  const s = useAsync(() => api.get(`/admin/elections/${e.id}/candidates`, { page, limit: 25 }), [e.id, page]);
  const manage = can(me, 'election.candidates.manage');
  const verify = can(me, 'CANDIDATE_VERIFICATION');
  return (
    <Card title="Candidates" flush actions={manage && pre && (
      <>
        <ActionButton label="Record application" size="sm" onDone={s.reload}
          modal={{ title: 'Record candidate application', needReason: false, confirmLabel: 'Record application',
            fields: [{ name: 'member_id', label: 'Resident ID', type: 'number', required: true, hint: 'The resident (household member) identifier. The Admin API has no resident search yet.' },
              { name: 'statement', label: 'Candidate statement (optional)', type: 'textarea' }],
            onSubmit: ({ member_id, statement }) => api.post(`/admin/elections/${e.id}/candidates`, { member_id: Number(member_id), ...(statement ? { statement } : {}) }) }} />
        <ActionButton label="Publish approved candidates" size="sm" variant="secondary" onDone={s.reload}
          modal={{ title: 'Publish approved candidates', intro: 'Approved candidates become publicly listed and can no longer be changed.', confirmLabel: 'Publish',
            onSubmit: ({ reason }) => api.post(`/admin/elections/${e.id}/candidates/publish`, { reason }) }} />
      </>)}>
      <Async state={s}>
        {(r) => {
          const done = r.data.filter((c) => c.verifications.length).length;
          return (
            <>
              <p className="adm-muted" style={{ padding: '12px 18px', margin: 0 }}>Verification progress: {done} of {r.pagination.total} candidates have at least one report.</p>
              <Table rowKey={(c) => c.id} empty="No candidate applications yet" rows={r.data} columns={[
                { label: 'Resident', render: (c) => <>{c.member.name}<div className="adm-muted adm-small">ID {c.member.id}</div></> },
                { label: 'Status', render: (c) => <><StatusBadge kind="candidate" status={c.status} />{c.published_at && <div className="adm-small adm-muted">Published</div>}</> },
                { label: 'Verification', render: (c) => (c.verifications.length ? <><StatusBadge kind="verification" status={c.verifications.at(-1).outcome} /><div className="adm-small adm-muted">{c.verifications.length} report(s)</div></> : <span className="adm-muted">No report</span>) },
                { label: 'Reports', render: (c) => c.verifications.map((v) => <div key={v.id} className="adm-small" style={{ marginBottom: 4 }}><strong>{humanize(v.outcome)}</strong>: {v.findings}{v.evidence.length > 0 && ` (evidence: ${v.evidence.join(', ')})`}</div>) },
                { label: 'Actions', render: (c) => (
                  <div className="adm-row">
                    {verify && pre && <ActionButton label="Add report" size="sm" variant="secondary" onDone={s.reload}
                      modal={{ title: `Verification report – ${c.member.name}`, needReason: false, confirmLabel: 'Submit report',
                        fields: [{ name: 'outcome', label: 'Outcome', type: 'select', required: true, placeholder: 'Choose…', options: [{ value: 'VERIFIED', label: 'Verified' }, { value: 'NOT_VERIFIED', label: 'Not verified' }, { value: 'INCONCLUSIVE', label: 'Inconclusive' }] },
                          { name: 'findings', label: 'Findings', type: 'textarea', required: true }, { name: 'evidence', label: 'Evidence references (one per line)', type: 'lines' }],
                        onSubmit: ({ outcome, findings, evidence }) => api.post(`/admin/elections/${e.id}/candidates/${c.id}/verification`, { outcome, findings, evidence }) }} />}
                    {manage && pre && !c.published_at && ['APPROVE', 'REJECT'].map((d) => (
                      <ActionButton key={d} label={d === 'APPROVE' ? 'Approve' : 'Reject'} size="sm" variant={d === 'APPROVE' ? 'success' : 'danger'} onDone={s.reload}
                        modal={{ title: `${d === 'APPROVE' ? 'Approve' : 'Reject'} candidate`, intro: d === 'APPROVE' ? 'Approval requires a latest verification report with outcome “Verified”.' : undefined, confirmLabel: d === 'APPROVE' ? 'Approve' : 'Reject', tone: d === 'APPROVE' ? 'success' : 'danger',
                          onSubmit: ({ reason }) => api.post(`/admin/elections/${e.id}/candidates/${c.id}/decision`, { decision: d, reason }) }} />))}
                  </div>) }]} />
              <Pagination pagination={r.pagination} onPage={setPage} />
            </>);
        }}
      </Async>
    </Card>);
}

export function Integrity({ id }) {
  const s = useAsync(() => api.get(`/admin/elections/${id}/integrity`).then((r) => r.data), [id]);
  return (
    <Card title="Integrity audit">
      <Async state={s}>
        {(i) => (
          <>
            <div className="adm-grid stats">
              <div className="adm-card adm-stat"><span className="label">Voters who participated</span><span className="value">{i.voters_participated}</span></div>
              <div className="adm-card adm-stat"><span className="label">Ballots cast</span><span className="value">{i.ballots_cast}</span></div>
            </div>
            <div style={{ marginTop: 14 }}>{i.consistent ? <Alert tone="success">The number of ballots matches the number of voters who participated.</Alert>
              : <Alert tone="danger">The ballot count does not match the participation count. Results cannot be approved until this is explained.</Alert>}</div>
            <p className="adm-muted adm-small" style={{ marginBottom: 0 }}>Only totals are shown. Ballots are secret: no screen links a voter to a choice.</p>
          </>)}
      </Async>
    </Card>);
}
