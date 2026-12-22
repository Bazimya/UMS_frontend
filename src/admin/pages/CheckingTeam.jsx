import React, { useState } from 'react';
import { api } from '../lib/api.js';
import { Link, useAsync, useAuth } from '../lib/hooks.jsx';
import { can, RESPONSIBILITY_LABEL } from '../lib/permissions.js';
import { fullName } from '../lib/format.js';
import { Async, Badge, Card, Chips, LinkButton, PageHeader, Pagination, Select, StatusBadge, Table, TextField } from '../components/ui.jsx';

export default function CheckingTeam() {
  const { me } = useAuth();
  const [f, setF] = useState({ q: '', status: '', responsibility: '' });
  const [applied, setApplied] = useState(f);
  const [page, setPage] = useState(1);
  const s = useAsync(() => api.get('/admin/staff', { ...applied, page, limit: 20 }), [applied, page]);
  const sup = useAsync(() => api.get('/admin/staff', { limit: 100 }).then((r) => r.data.find((x) => x.is_supervisor) || null), []);
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  return (
    <>
      <PageHeader title="Checking Team" subtitle="Staff with specialised responsibilities under the Admin department"
        actions={can(me, 'staff.manage') && <LinkButton to="/admin/checking-team/new">New staff member</LinkButton>} />
      <div style={{ marginBottom: 16 }}>
        <Card title="Supervisor">
          <Async state={sup}>{(x) => (x ? <><Link to={`/admin/checking-team/${x.user_id}`}>{fullName(x)}</Link> <span className="adm-muted">coordinates the team and escalates serious incidents to Senior Admin.</span></>
            : <span className="adm-muted">No supervisor assigned. Open a staff member to assign one.</span>)}</Async>
        </Card>
      </div>
      <Card flush>
        <form className="adm-filters" onSubmit={(e) => { e.preventDefault(); setPage(1); setApplied(f); }}>
          <TextField label="Search" value={f.q} onChange={set('q')} placeholder="Name or username" />
          <Select label="Status" value={f.status} onChange={set('status')} placeholder="Any status" options={['ACTIVE', 'INACTIVE'].map((v) => ({ value: v, label: v[0] + v.slice(1).toLowerCase() }))} />
          <Select label="Responsibility" value={f.responsibility} onChange={set('responsibility')} placeholder="Any"
            options={Object.entries(RESPONSIBILITY_LABEL).map(([value, label]) => ({ value, label }))} />
          <button className="adm-btn" type="submit">Filter</button>
        </form>
        <Async state={s}>
          {(r) => (
            <>
              <Table rowKey={(x) => x.user_id} empty="No staff match these filters" rows={r.data} columns={[
                { label: 'Name', render: (x) => <><Link to={`/admin/checking-team/${x.user_id}`}>{fullName(x)}</Link> {x.is_supervisor && <Badge tone="primary">Supervisor</Badge>}</> },
                { label: 'Username', render: (x) => x.username },
                { label: 'Responsibilities', render: (x) => <Chips items={x.responsibilities.map((k) => RESPONSIBILITY_LABEL[k] || k)} empty="None assigned" /> },
                { label: 'Status', render: (x) => <StatusBadge kind="account" status={x.status} /> }]} />
              <Pagination pagination={r.pagination} onPage={setPage} />
            </>)}
        </Async>
      </Card>
    </>);
}
