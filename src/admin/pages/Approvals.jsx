import React, { useState } from 'react';
import { api } from '../lib/api.js';
import { Link, useAsync } from '../lib/hooks.jsx';
import { approvalTypeLabel, formatDateTime } from '../lib/format.js';
import { Async, Card, PageHeader, Pagination, Select, StatusBadge, Table, Tabs } from '../components/ui.jsx';

export default function Approvals() {
  const [status, setStatus] = useState('PENDING');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const s = useAsync(() => api.get('/approvals', { status, type, page, limit: 20 }), [status, type, page]);
  return (
    <>
      <PageHeader title="Approval Requests" subtitle="Sensitive administrative actions that need a second person's decision" />
      <Tabs value={status} onChange={(v) => { setStatus(v); setPage(1); }}
        tabs={[{ key: 'PENDING', label: 'Pending' }, { key: 'APPROVED', label: 'Approved' }, { key: 'REJECTED', label: 'Rejected' }, { key: '', label: 'All' }]} />
      <Card flush>
        <div className="adm-filters">
          <Select label="Request type" value={type} onChange={(v) => { setType(v); setPage(1); }} placeholder="All types"
            options={[{ value: 'LEADER_SUSPENSION', label: 'Leader suspension' }, { value: 'LEADER_REACTIVATION', label: 'Leader reactivation' }]} />
        </div>
        <Async state={s}>
          {(r) => (
            <>
              <Table rowKey={(x) => x.id} empty={status === 'PENDING' ? 'No requests are waiting for a decision' : 'No requests found'} rows={r.data} columns={[
                { label: 'Request', render: (x) => <Link to={`/admin/approvals/${x.id}`}>{approvalTypeLabel(x.type)} #{x.id}</Link> },
                { label: 'Target account', render: (x) => x.subject.name || `#${x.subject.id}` },
                { label: 'Requested by', render: (x) => x.requested_by.name }, { label: 'Submitted', render: (x) => formatDateTime(x.created_at) },
                { label: 'Decided by', render: (x) => (x.decided_by ? x.decided_by.name : '—') },
                { label: 'Status', render: (x) => <StatusBadge kind="approval" status={x.status} /> }]} />
              <Pagination pagination={r.pagination} onPage={setPage} />
            </>)}
        </Async>
      </Card>
    </>);
}
