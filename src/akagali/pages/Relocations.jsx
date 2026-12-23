import React, { useState } from 'react';
import { api } from '../../admin/lib/api.js';
import { useAsync } from '../../admin/lib/hooks.jsx';
import { formatDateTime } from '../../admin/lib/format.js';
import { Async, Badge, Card, PageHeader, Pagination, Select, Table } from '../../admin/components/ui.jsx';

const TONE = { REQUESTED: 'warning', CLOSURE_APPROVED: 'info', COMPLETED: 'success', REJECTED: 'danger', CANCELLED: 'secondary' };

export default function Relocations() {
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const state = useAsync(() => api.get('/relocations', { status, page }), [status, page]);
  return (
    <>
      <PageHeader title="Relocations" subtitle="Households moving into or out of the Isibo of your Akagali" />
      <div className="akg-filters no-print">
        <Select label="Status" value={status} onChange={(v) => { setStatus(v); setPage(1); }} placeholder="All" options={['REQUESTED', 'CLOSURE_APPROVED', 'COMPLETED', 'REJECTED', 'CANCELLED'].map((s) => ({ value: s, label: s.replace('_', ' ').toLowerCase() }))} />
      </div>
      <Async state={state}>{(r) => (
        <Card flush>
          <Table rowKey={(x) => x.id} rows={r.data} empty="No relocation requests" columns={[{ label: 'From', render: (x) => x.from_isibo.name }, { label: 'To', render: (x) => x.to_isibo.name },
            { label: 'Status', render: (x) => <><Badge tone={TONE[x.status] || 'secondary'}>{x.status.replace('_', ' ').toLowerCase()}</Badge>{x.overdue && <> <Badge tone="danger">overdue</Badge></>}</> },
            { label: 'Requested', render: (x) => formatDateTime(x.requested_at) }, { label: 'Completed', render: (x) => (x.completed_at ? formatDateTime(x.completed_at) : '—') }]} />
          <Pagination pagination={r.pagination} onPage={setPage} />
        </Card>)}
      </Async>
    </>);
}
