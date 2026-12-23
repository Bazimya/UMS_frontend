import React from 'react';
import { api } from '../lib/api.js';
import { Link, useAsync, useAuth } from '../lib/hooks.jsx';
import { can } from '../lib/permissions.js';
import { formatDateTime, humanize } from '../lib/format.js';
import { ActionButton, Alert, Async, Card, Chips, DL, LinkButton, PageHeader, StatusBadge } from '../components/ui.jsx';

export default function IncidentDetail({ params }) {
  const { me } = useAuth();
  const s = useAsync(() => api.get(`/admin/incidents/${params.id}`).then((r) => r.data), [params.id]);
  const staff = useAsync(() => (can(me, 'incident.assign') && can(me, 'staff.read') ? api.get('/admin/staff', { responsibility: 'INCIDENT_REVIEW', status: 'ACTIVE', limit: 100 }).then((r) => r.data) : Promise.resolve([])), []);
  return (
    <Async state={s}>
      {(i) => {
        const open = !['RESOLVED', 'CLOSED'].includes(i.status);
        const assigned = i.assigned_to && i.assigned_to.user_id === me.user_id && can(me, 'INCIDENT_REVIEW');
        const manager = can(me, 'incident.assign', 'incident.decide');
        const work = assigned || manager;
        const id = i.id;
        const done = s.reload;
        const moves = { REPORTED: ['UNDER_REVIEW'], UNDER_REVIEW: ['INVESTIGATING'], INVESTIGATING: ['UNDER_REVIEW'], ESCALATED: ['INVESTIGATING'], RESOLVED: ['INVESTIGATING'] }[i.status] || [];
        const evid = { name: 'evidence', label: 'Evidence references (one per line, optional)', type: 'lines' };
        return (
          <>
            <PageHeader title={i.title} subtitle={`${humanize(i.category)} · reported ${formatDateTime(i.created_at)}`}
              actions={<><StatusBadge kind="incident" status={i.status} />
                {open && can(me, 'incident.assign') && (
                  <ActionButton label={i.assigned_to ? 'Reassign' : 'Assign reviewer'} variant="secondary" onDone={done}
                    modal={{ title: 'Assign investigation', needReason: false, confirmLabel: 'Assign',
                      fields: [{ name: 'assignee_id', label: 'Reviewer', type: 'select', required: true, placeholder: 'Choose a reviewer…', options: (staff.data || []).map((m) => ({ value: m.user_id, label: `${m.first_name} ${m.last_name}` })),
                        hint: 'Only active staff with the Incident review responsibility can be assigned.' }, { name: 'note', label: 'Note (optional)', type: 'text' }],
                      onSubmit: ({ assignee_id, note }) => api.post(`/admin/incidents/${id}/assign`, { assignee_id: Number(assignee_id), ...(note ? { note } : {}) }) }} />)}
                {work && (manager || !['ESCALATED', 'RESOLVED'].includes(i.status)) && moves.filter((m) => !(i.status === 'RESOLVED' && !can(me, 'incident.decide'))).map((m) => (
                  <ActionButton key={m} label={`Move to ${humanize(m).toLowerCase()}`} variant="secondary" onDone={done}
                    modal={{ title: `Move to ${humanize(m).toLowerCase()}`, needReason: false, confirmLabel: 'Update status', fields: [{ name: 'note', label: 'Note', type: 'textarea', required: true }],
                      onSubmit: ({ note }) => api.post(`/admin/incidents/${id}/status`, { status: m, note }) }} />))}
                {work && open && (
                  <ActionButton label="Add finding" variant="secondary" onDone={done}
                    modal={{ title: 'Record a finding', needReason: false, confirmLabel: 'Record finding', fields: [{ name: 'note', label: 'Finding', type: 'textarea', required: true }, evid],
                      onSubmit: ({ note, evidence }) => api.post(`/admin/incidents/${id}/findings`, { note, evidence }) }} />)}
                {['UNDER_REVIEW', 'INVESTIGATING', 'ESCALATED'].includes(i.status) && (assigned || can(me, 'incident.assign')) && i.status !== 'ESCALATED' && (
                  <ActionButton label="Escalate to supervisor" variant="warning" onDone={done}
                    modal={{ title: 'Escalate to the Checking Team Supervisor', confirmLabel: 'Escalate', tone: 'warning', onSubmit: ({ reason }) => api.post(`/admin/incidents/${id}/escalate`, { to: 'SUPERVISOR', reason }) }} />)}
                {can(me, 'incident.escalate_senior') && ['UNDER_REVIEW', 'INVESTIGATING', 'ESCALATED'].includes(i.status) && i.escalated_to !== 'SENIOR_ADMIN' && (
                  <ActionButton label="Escalate to Senior Admin" variant="danger" onDone={done}
                    modal={{ title: 'Escalate to Senior Admin', intro: 'Use this for serious incidents that need a final decision.', confirmLabel: 'Escalate', tone: 'danger', onSubmit: ({ reason }) => api.post(`/admin/incidents/${id}/escalate`, { to: 'SENIOR_ADMIN', reason }) }} />)}
                {can(me, 'incident.decide') && ['UNDER_REVIEW', 'INVESTIGATING', 'ESCALATED'].includes(i.status) && (
                  <ActionButton label="Record final decision" variant="success" onDone={done}
                    modal={{ title: 'Final decision', needReason: false, confirmLabel: 'Resolve incident', tone: 'success',
                      fields: [{ name: 'decision', label: 'Decision', type: 'textarea', required: true }, { name: 'corrective_actions', label: 'Corrective actions', type: 'textarea' }],
                      onSubmit: ({ decision, corrective_actions }) => api.post(`/admin/incidents/${id}/decision`, { status: 'RESOLVED', decision, ...(corrective_actions ? { corrective_actions } : {}) }) }} />)}
                {can(me, 'incident.decide') && i.status === 'RESOLVED' && (
                  <ActionButton label="Close incident" onDone={done}
                    modal={{ title: 'Close incident', needReason: false, confirmLabel: 'Close incident', fields: [{ name: 'decision', label: 'Closing note', type: 'textarea', required: true }],
                      onSubmit: ({ decision }) => api.post(`/admin/incidents/${id}/decision`, { status: 'CLOSED', decision }) }} />)}
                <LinkButton to="/admin/incidents" variant="secondary">Back</LinkButton></>} />
            {i.status === 'ESCALATED' && <Alert tone="danger">Escalated to {humanize(i.escalated_to)} on {formatDateTime(i.escalated_at)}.{!can(me, 'incident.decide') && ' The final decision is reserved for Senior Admin.'}</Alert>}
            <div className="adm-grid c2">
              <Card title="Details">
                <DL items={[['Description', i.description], ['Evidence', i.evidence.length ? <Chips items={i.evidence} /> : 'None'], ['Reported by', i.reported_by.name],
                  ['Assigned to', i.assigned_to ? i.assigned_to.name : 'Unassigned'], ['Related election', i.election_id ? <Link to={`/admin/elections/${i.election_id}`}>Election #{i.election_id}</Link> : null]]} />
              </Card>
              <Card title="Decision">
                {i.decision ? <DL items={[['Decision', i.decision], ['Corrective actions', i.corrective_actions], ['Decided', formatDateTime(i.decided_at)]]} />
                  : <p className="adm-muted" style={{ margin: 0 }}>No final decision yet. Final decisions are recorded by Senior Admin.</p>}
              </Card>
            </div>
            <div style={{ marginTop: 16 }}>
              <Card title="Investigation timeline">
                <ul className="adm-timeline">
                  {i.timeline.map((t) => (
                    <li key={t.id}><strong>{humanize(t.type)}</strong>{t.to_status && <> → <StatusBadge kind="incident" status={t.to_status} /></>}
                      <div className="adm-muted adm-small">{t.actor.name} · {formatDateTime(t.at)}</div>
                      {t.note && <div>{t.note}</div>}{t.evidence.length > 0 && <Chips items={t.evidence} />}</li>))}
                </ul>
              </Card>
            </div>
          </>);
      }}
    </Async>);
}
