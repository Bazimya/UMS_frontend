import React, { useState } from 'react';
import { api } from '../lib/api.js';
import { Link, useAsync, useAuth } from '../lib/hooks.jsx';
import { can } from '../lib/permissions.js';
import { formatDateTime, humanize } from '../lib/format.js';
import { Async, Card, LinkButton, PageHeader, Pagination, Select, StatusBadge, Table } from '../components/ui.jsx';

export const STATUSES = ['DRAFT', 'SCHEDULED', 'OPEN', 'SUSPENDED', 'CLOSED', 'RESULTS_APPROVED', 'INVALIDATED'];
export const scopeLabel = (s) => `${s.type === 'AKAGALI' ? 'Akagali' : 'Isibo'} ${s.id}`;

/** Election Management list; ElectionReview reuses it with `review` to show closed elections and link to the review page. */
export default function Elections({ review = false }) {
  const { me } = useAuth();
  const [status, setStatus] = useState(review ? 'CLOSED' : '');
  const [page, setPage] = useState(1);
  const s = useAsync(() => api.get('/admin/elections', { status, page, limit: 20 }), [status, page]);
  const base = review ? '/admin/election-review' : '/admin/elections';
  return (
    <>
      <PageHeader title={review ? 'Election Review' : 'Election Management'}
        subtitle={review ? 'Closed elections awaiting integrity review and final approval' : 'Create, configure and monitor community elections'}
        actions={!review && can(me, 'election.create') && <LinkButton to="/admin/elections/new">New election</LinkButton>} />
      <Card flush>
        <div className="adm-filters">
          <Select label="Status" value={status} onChange={(v) => { setStatus(v); setPage(1); }} placeholder="Any status" options={STATUSES.map((v) => ({ value: v, label: humanize(v) }))} />
        </div>
        <Async state={s}>
          {(r) => (
            <>
              <Table rowKey={(x) => x.id} empty={review && status === 'CLOSED' ? 'No closed elections are waiting for review' : 'No elections found'} rows={r.data} columns={[
                { label: 'Election', render: (x) => <Link to={`${base}/${x.id}`}>{x.title}</Link> }, { label: 'Jurisdiction', render: (x) => scopeLabel(x.scope) },
                { label: 'Opens', render: (x) => formatDateTime(x.opens_at) }, { label: 'Closes', render: (x) => formatDateTime(x.closes_at) },
                { label: 'Status', render: (x) => <StatusBadge kind="election" status={x.status} /> }]} />
              <Pagination pagination={r.pagination} onPage={setPage} />
            </>)}
        </Async>
      </Card>
    </>);
}
