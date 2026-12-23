import React, { useState } from 'react';
import { api } from '../lib/api.js';
import { Link, useAsync, useAuth } from '../lib/hooks.jsx';
import { can } from '../lib/permissions.js';
import { formatDate, fullName } from '../lib/format.js';
import { Async, Card, LinkButton, PageHeader, Pagination, Select, StatusBadge, Table, TextField } from '../components/ui.jsx';
import { AkagaliSelect, IsiboSelect } from '../components/UnitSelect.jsx';

export const detailPath = (role, id) => `/admin/${role === 'AKAGALI_LEADER' ? 'akagali' : 'isibo'}-leaders/${id}`;

export default function Leaders({ route }) {
  const { me } = useAuth();
  const role = route.kind;
  const isAkagali = role === 'AKAGALI_LEADER';
  const [filters, setFilters] = useState({ status: '', q: '', akagali_code: '', isibo_code: '' });
  const [applied, setApplied] = useState(filters);
  const [page, setPage] = useState(1);
  const s = useAsync(() => api.get('/admin/leaders', { role, page, limit: 20, ...applied }), [role, page, applied]);
  const set = (k) => (v) => setFilters((f) => ({ ...f, [k]: v }));
  const apply = (e) => { e.preventDefault(); setPage(1); setApplied(filters); };
  return (
    <>
      <PageHeader title={isAkagali ? 'Akagali Leaders' : 'Isibo Leaders'}
        subtitle={isAkagali ? 'Leaders supervising an Akagali and its Isibo units' : 'Leaders managing a single Isibo'}
        actions={can(me, 'leader.create') && <LinkButton to={`/admin/${isAkagali ? 'akagali' : 'isibo'}-leaders/new`}>New {isAkagali ? 'Akagali' : 'Isibo'} Leader</LinkButton>} />
      <Card flush>
        <form className="adm-filters" onSubmit={apply}>
          <TextField label="Search" value={filters.q} onChange={set('q')} placeholder="Name, username or phone" />
          <Select label="Status" value={filters.status} onChange={set('status')} placeholder="Any status"
            options={['ACTIVE', 'INACTIVE', 'SUSPENDED'].map((v) => ({ value: v, label: v[0] + v.slice(1).toLowerCase() }))} />
          <AkagaliSelect label="Akagali" placeholder="All Akagali" value={filters.akagali_code} onChange={(val) => setFilters((f) => ({ ...f, akagali_code: val, isibo_code: '' }))} />
          {!isAkagali && <IsiboSelect label="Isibo" placeholder="All Isibo" akagali={filters.akagali_code} value={filters.isibo_code} onChange={set('isibo_code')} />}
          <button className="adm-btn" type="submit">Filter</button>
        </form>
        <Async state={s}>
          {(r) => (
            <>
              <Table rowKey={(x) => x.user_id} empty="No leaders match these filters" rows={r.data} columns={[
                { label: 'Name', render: (x) => <Link to={detailPath(x.role, x.user_id)}>{fullName(x)}</Link> },
                { label: 'Username', render: (x) => x.username },
                { label: 'Akagali', render: (x) => x.jurisdiction.akagali.name },
                ...(!isAkagali ? [{ label: 'Isibo', render: (x) => x.jurisdiction.isibo && x.jurisdiction.isibo.name }] : []),
                { label: 'Phone', render: (x) => x.phone },
                { label: 'Created', render: (x) => formatDate(x.created_at) },
                { label: 'Status', render: (x) => <StatusBadge kind="account" status={x.status} /> }]} />
              <Pagination pagination={r.pagination} onPage={setPage} />
            </>)}
        </Async>
      </Card>
    </>);
}
