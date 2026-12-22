import React, { useState } from 'react';
import { api } from '../lib/api.js';
import { Link, useAsync, useAuth } from '../lib/hooks.jsx';
import { can } from '../lib/permissions.js';
import { formatDateTime, humanize } from '../lib/format.js';
import { Async, Card, LinkButton, PageHeader, Pagination, Select, StatusBadge, Table } from '../components/ui.jsx';

export const INCIDENT_STATUSES = ['REPORTED', 'UNDER_REVIEW', 'INVESTIGATING', 'ESCALATED', 'RESOLVED', 'CLOSED'];

export default function Incidents() {
  const { me } = useAuth();
  const [f, setF] = useState({ status: '', category: '', mine: '' });
  const [page, setPage] = useState(1);
  const cats = useAsync(() => api.get('/admin/incidents/categories').then((r) => r.data), []);
  const s = useAsync(() => api.get('/admin/incidents', { status: f.status, category: f.category, assigned_to_me: f.mine === 'yes', page, limit: 20 }), [f, page]);
  const set = (k) => (v) => { setF((x) => ({ ...x, [k]: v })); setPage(1); };
  return (
    <>
      <PageHeader title="Incidents & Investigations" subtitle={can(me, 'incident.read_all') ? 'All reported incidents' : 'Incidents you reported or that are assigned to you'}
        actions={can(me, 'INCIDENT_REPORTING') && <LinkButton to="/admin/incidents/new">Report an incident</LinkButton>} />
      <Card flush>
        <div className="adm-filters">
          <Select label="Status" value={f.status} onChange={set('status')} placeholder="Any status" options={INCIDENT_STATUSES.map((v) => ({ value: v, label: humanize(v) }))} />
          <Select label="Category" value={f.category} onChange={set('category')} placeholder="Any category" options={(cats.data || []).map((c) => ({ value: c.code, label: c.name }))} />
          <Select label="Assignment" value={f.mine} onChange={set('mine')} placeholder="All" options={[{ value: 'yes', label: 'Assigned to me' }]} />
        </div>
        <Async state={s}>
          {(r) => (
            <>
              <Table rowKey={(x) => x.id} empty="No incidents match these filters" rows={r.data} columns={[
                { label: 'Incident', render: (x) => <Link to={`/admin/incidents/${x.id}`}>{x.title}</Link> }, { label: 'Category', render: (x) => humanize(x.category) },
                { label: 'Reported by', render: (x) => x.reported_by.name }, { label: 'Assigned to', render: (x) => (x.assigned_to ? x.assigned_to.name : <span className="adm-muted">Unassigned</span>) },
                { label: 'Reported', render: (x) => formatDateTime(x.created_at) }, { label: 'Status', render: (x) => <StatusBadge kind="incident" status={x.status} /> }]} />
              <Pagination pagination={r.pagination} onPage={setPage} />
            </>)}
        </Async>
      </Card>
    </>);
}
