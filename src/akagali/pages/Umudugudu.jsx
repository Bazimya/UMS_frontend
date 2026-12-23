import React from 'react';
import T from '../../lib/T.jsx';
import { api } from '../../admin/lib/api.js';
import { Link, useAsync } from '../../admin/lib/hooks.jsx';
import { Async, Badge, Card, PageHeader, Table } from '../../admin/components/ui.jsx';
import { PENDING_LABEL } from '../lib/routes.js';

export const Flags = ({ flags }) => (flags.length ? <>{flags.map((f) => <Badge key={f} tone={f === 'no_leader' || f === 'duplicate_ids' ? 'danger' : 'warning'}>{PENDING_LABEL[f] || f}</Badge>)} </> : <Badge tone="success">OK</Badge>);

export default function Umudugudu() {
  const state = useAsync(() => api.get('/akagali/villages').then((r) => r.data), []);
  return (
    <>
      <PageHeader title="Umudugudu" subtitle="Every Umudugudu of your Akagali, without signing in to each leader’s account" />
      <Async state={state}>{(rows) => (
        <Card flush>
          <Table rowKey={(r) => r.village_code} empty="No Umudugudu in your Akagali" rows={rows} columns={[
            { label: 'Umudugudu', render: (r) => <Link to={`/akagali/umudugudu/${r.village_code}`}><strong>{r.name}</strong></Link> },
            { label: 'Leader', render: (r) => (r.leader ? <>{r.leader.name} <Badge tone={r.leader.verified ? 'success' : 'warning'}>{r.leader.verified ? 'verified' : 'unverified'}</Badge></> : <span className="akg-vacant"><T>No leader</T></span>) },
            { label: 'Isibo', render: (r) => r.isibo },
            { label: 'Households', render: (r) => r.households },
            { label: 'Residents', render: (r) => r.residents },
            { label: 'National ID coverage', render: (r) => (r.id_coverage === null ? '—' : `${r.id_coverage}%`) },
            { label: 'Umuganda', render: (r) => r.umuganda_records },
            { label: 'Status', render: (r) => <Flags flags={r.pending} /> }]} />
        </Card>)}
      </Async>
    </>);
}
