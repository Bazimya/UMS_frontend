import React from 'react';
import { api } from '../lib/api.js';
import { Link, useAsync, useAuth } from '../lib/hooks.jsx';
import { can } from '../lib/permissions.js';
import { formatDateTime, humanize } from '../lib/format.js';
import { ActionButton, Alert, Async, Card, DL, LinkButton, PageHeader, StatusBadge, Table } from '../components/ui.jsx';
import { BarList } from '../components/charts.jsx';
import { Candidates, Integrity } from './ElectionDetail.jsx';
import { scopeLabel } from './Elections.jsx';

export default function ElectionReviewDetail({ params }) {
  const { me } = useAuth();
  const e = useAsync(() => api.get(`/admin/elections/${params.id}`).then((r) => r.data), [params.id]);
  const mayReport = can(me, 'election.report.read');
  const report = useAsync(() => (mayReport ? api.get(`/admin/elections/${params.id}/report`).then((r) => r.data) : Promise.resolve(null)), [params.id]);
  const inc = useAsync(() => (can(me, 'incident.read_all') ? api.get('/admin/incidents', { election_id: params.id, limit: 25 }) : Promise.resolve(null)), [params.id]);
  const reload = () => { e.reload(); report.reload(); inc.reload(); };
  return (
    <Async state={e}>
      {(el) => {
        const senior = (perm) => can(me, perm);
        const closed = el.status === 'CLOSED';
        return (
          <>
            <PageHeader title={el.title} subtitle={`Review · ${scopeLabel(el.scope)}`}
              actions={<><StatusBadge kind="election" status={el.status} />
                {closed && senior('election.results.approve') && (
                  <ActionButton label="Approve results" variant="success" onDone={reload}
                    modal={{ title: 'Approve results for official publication', intro: 'Only do this after the integrity audit and incident review. The server refuses approval while the ballot count and participation count differ.', confirmLabel: 'Approve results', tone: 'success',
                      onSubmit: ({ reason }) => api.post(`/admin/elections/${el.id}/approve-results`, { reason }) }} />)}
                {['OPEN', 'CLOSED', 'RESULTS_APPROVED', 'SUSPENDED'].includes(el.status) && senior('election.invalidate') && (
                  <ActionButton label="Invalidate election" variant="danger" onDone={reload}
                    modal={{ title: 'Invalidate election', intro: 'Use this only when the results cannot be trusted. The election becomes permanently invalid; all original records (candidates, participation, ballots) are preserved.', confirmLabel: 'Invalidate election', tone: 'danger', reasonLabel: 'Reason for invalidation',
                      onSubmit: ({ reason }) => api.post(`/admin/elections/${el.id}/invalidate`, { reason }) }} />)}
                <LinkButton to="/admin/election-review" variant="secondary">Back</LinkButton></>} />
            {el.status === 'INVALIDATED' && <Alert tone="danger">Invalidated: {el.invalidation_reason}</Alert>}
            {closed && !senior('election.results.approve') && <Alert tone="info">Final approval and invalidation are reserved for Senior Admin accounts.</Alert>}
            <div className="adm-stack">
              <div className="adm-grid c2">
                {can(me, 'election.integrity.read', 'VOTE_AUDIT', 'VOTER_AUDIT') && <Integrity id={el.id} />}
                <Card title="Results and reports">
                  <Async state={report}>
                    {(r) => (r === null ? <p className="adm-muted" style={{ margin: 0 }}>You do not have access to election reports.</p> : (
                      <>
                        <DL items={[['Candidates', Object.entries(r.candidates).map(([k, v]) => `${humanize(k)}: ${v.count}`).join(' · ') || 'None'],
                          ['Linked incidents', `${r.incidents.total} (${r.incidents.open} open)`]]} />
                        <h3 style={{ margin: '16px 0 8px', fontSize: 14 }}>Results</h3>
                        {r.results === null ? <p className="adm-muted">Totals are released only after voting has closed.</p> : (
                          <>
                            {!r.results.trusted && <Alert tone="danger">These tallies belong to an invalidated election and are kept for the record only.</Alert>}
                            <BarList emptyText="No ballots were cast" items={r.results.tallies.map((t) => ({ label: t.name, value: t.votes, tone: 'primary' }))} />
                          </>)}
                      </>))}
                  </Async>
                </Card>
              </div>
              {can(me, 'election.candidates.manage', 'CANDIDATE_VERIFICATION') && <Candidates e={el} pre={false} me={me} />}
              {can(me, 'incident.read_all') && (
                <Card title="Suspicious activity and incidents linked to this election" flush>
                  <Async state={inc}>{(r) => (r === null ? null : <Table rowKey={(i) => i.id} empty="No incidents are linked to this election" rows={r.data} columns={[
                    { label: 'Incident', render: (i) => <Link to={`/admin/incidents/${i.id}`}>{i.title}</Link> }, { label: 'Category', render: (i) => humanize(i.category) },
                    { label: 'Reported', render: (i) => formatDateTime(i.created_at) }, { label: 'Status', render: (i) => <StatusBadge kind="incident" status={i.status} /> }]} />)}</Async>
                </Card>)}
            </div>
          </>);
      }}
    </Async>);
}
