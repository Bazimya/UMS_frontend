import React from 'react';
import { api } from '../lib/api.js';
import { Link, useAsync, useAuth } from '../lib/hooks.jsx';
import { canDecideApproval } from '../lib/permissions.js';
import { approvalTypeLabel, formatDateTime, humanize } from '../lib/format.js';
import { ActionButton, Alert, Async, Card, DL, PageHeader, StatusBadge, Chips, LinkButton } from '../components/ui.jsx';

export default function ApprovalDetail({ params }) {
  const { me } = useAuth();
  const s = useAsync(() => api.get(`/approvals/${params.id}`).then((r) => r.data), [params.id]);
  return (
    <Async state={s}>
      {(r) => {
        const own = r.requested_by.user_id === me.user_id;
        const decidable = canDecideApproval(me, r);
        const subjectPath = r.payload && r.payload.target_role ? `/admin/${r.payload.target_role === 'AKAGALI_LEADER' ? 'akagali' : 'isibo'}-leaders/${r.subject.id}` : null;
        const decide = (decision) => ({
          title: decision === 'APPROVE' ? 'Approve request' : 'Reject request',
          intro: decision === 'APPROVE' ? 'Approving applies the change immediately. Your name and reason are recorded.' : 'The account stays unchanged. Your name and reason are recorded.',
          confirmLabel: decision === 'APPROVE' ? 'Approve' : 'Reject', tone: decision === 'APPROVE' ? 'success' : 'danger', reasonLabel: 'Reason for your decision',
          onSubmit: ({ reason }) => api.post(`/approvals/${r.id}/decision`, { decision, reason }) });
        return (
          <>
            <PageHeader title={`${approvalTypeLabel(r.type)} #${r.id}`} subtitle={`Submitted ${formatDateTime(r.created_at)}`}
              actions={<><StatusBadge kind="approval" status={r.status} />
                {decidable && <><ActionButton label="Approve" variant="success" modal={decide('APPROVE')} onDone={s.reload} /><ActionButton label="Reject" variant="danger" modal={decide('REJECT')} onDone={s.reload} /></>}
                <LinkButton to="/admin/approvals" variant="secondary">Back</LinkButton></>} />
            {r.status === 'PENDING' && own && <Alert tone="info">You submitted this request. To keep decisions independent, a different authorised person must approve or reject it.</Alert>}
            {r.status === 'PENDING' && !own && !decidable && <Alert tone="info">You can view this request, but you are not its designated approver.</Alert>}
            <div className="adm-grid c2">
              <Card title="Request">
                <DL items={[['Type', approvalTypeLabel(r.type)], ['Target account', subjectPath ? <Link to={subjectPath}>{r.subject.name || `#${r.subject.id}`}</Link> : (r.subject.name || `#${r.subject.id}`)],
                  r.payload && r.payload.status_before && ['Current → requested', `${humanize(r.payload.status_before)} → ${humanize(r.payload.requested_status)}`],
                  ['Requested by', r.requested_by.name], ['Submitted', formatDateTime(r.created_at)], ['Reason', r.reason],
                  ['Supporting evidence', r.evidence.length ? <Chips items={r.evidence} /> : 'None provided']]} />
              </Card>
              <Card title="Decision">
                {r.status === 'PENDING' ? <p className="adm-muted" style={{ margin: 0 }}>Waiting for a decision from {r.approver.permission === 'leader.suspension.decide' ? `an Akagali Leader of Akagali ${r.approver.scope_id}`
                  : r.approver.permission === 'leader.suspension.decide_senior' ? 'a Senior Admin other than the requester' : `a holder of the “${r.approver.permission}” permission`}.</p> : (
                  <DL items={[['Outcome', <StatusBadge kind="approval" status={r.status} />], ['Decided by', r.decided_by && r.decided_by.name], ['Decided', formatDateTime(r.decided_at)], ['Reason', r.decision_reason]]} />)}
              </Card>
            </div>
          </>);
      }}
    </Async>);
}
