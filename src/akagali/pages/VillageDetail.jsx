import React from 'react';
import T from '../../lib/T.jsx';
import { api } from '../../admin/lib/api.js';
import { Link, useAsync } from '../../admin/lib/hooks.jsx';
import { formatDate } from '../../admin/lib/format.js';
import { Async, Badge, Card, DL, LinkButton, PageHeader, StatCard, Table } from '../../admin/components/ui.jsx';
import { Flags } from './Umudugudu.jsx';
import { money, positionLabel } from '../lib/routes.js';

export default function VillageDetail({ params }) {
  const state = useAsync(() => api.get(`/akagali/villages/${params.code}`).then((r) => r.data), [params.code]);
  return (
    <Async state={state}>{(v) => (
      <>
        <PageHeader title={v.name} subtitle={`Umudugudu in ${v.akagali.name}`} actions={<><LinkButton variant="secondary" to="/akagali/umudugudu">All Umudugudu</LinkButton>
          <LinkButton to={`/akagali/residents?village=${v.village_code}`}>Residents & households</LinkButton></>} />
        <div className="adm-grid stats">
          <StatCard label="Isibo" value={v.isibo} /><StatCard label="Households" value={v.households} /><StatCard label="Residents" value={v.residents} sub={v.id_coverage === null ? undefined : `${v.id_coverage}% with National ID`} /><StatCard label="Umuganda records" value={v.umuganda_records} />
        </div>
        <div className="adm-grid c2" style={{ marginTop: 16 }}>
          <Card title="Status"><p style={{ marginTop: 0 }}><Flags flags={v.pending} /></p>
            <DL items={[['Adults without a National ID', v.adults_without_id], ['Duplicate National IDs to review', v.duplicate_ids]]} /></Card>
          <Card title="Komite Nyobozi" actions={<Link to="/akagali/komite"><T>Manage</T></Link>}>
            <Table rowKey={(m) => m.assignment_id} empty="No leader yet" rows={v.committee} columns={[{ label: 'Name', render: (m) => m.name || '—' }, { label: 'Position', render: (m) => <T>{positionLabel(m.position)}</T> },
              { label: 'Status', render: (m) => <Badge tone={m.verified ? 'success' : 'warning'}>{m.verified ? 'verified' : 'awaiting verification'}</Badge> }, { label: 'Since', render: (m) => (m.since ? formatDate(m.since) : '—') }]} />
          </Card>
          <Card title="Isibo"><Table rowKey={(i) => i.code} empty="No Isibo yet" rows={v.isibo_units} columns={[{ label: 'Isibo', render: (i) => i.name }, { label: 'Households', render: (i) => i.households }, { label: 'Residents', render: (i) => i.residents }]} /></Card>
          <Card title="Recent Umuganda"><Table rowKey={(a) => a.id} empty="Nothing recorded" rows={v.recent_activities} columns={[{ label: 'Title', render: (a) => a.title }, { label: 'Date', render: (a) => a.date }, { label: 'Participants', render: (a) => a.participants }]} /></Card>
          <Card title={`Contributions ${v.contributions.year}`}>
            {v.contributions.by_village.map((b) => <DL key={b.village_code} items={[['Igiceri', `${b.igiceri.households_paid} of ${b.households} households`], ['Isuku', `${b.isuku.households_paid} of ${b.households} households`], ['Umutekano', `${b.umutekano.households_paid} of ${b.households} households`], ['Collected through the platform', money(v.contributions.collected_rwf)]]} />)}
          </Card>
        </div>
      </>)}
    </Async>);
}
