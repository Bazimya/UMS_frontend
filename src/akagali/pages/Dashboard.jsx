import React, { useState } from 'react';
import { useT } from '../../lib/i18n.js';
import T from '../../lib/T.jsx';
import { api } from '../../admin/lib/api.js';
import { Link, useAsync } from '../../admin/lib/hooks.jsx';
import { Async, Card, Empty, PageHeader, Select, StatCard, Table } from '../../admin/components/ui.jsx';
import { BarList, Donut } from '../../admin/components/charts.jsx';
import { usePortal } from '../portal.js';
import { money } from '../lib/routes.js';

export default function Dashboard() {
  const t = useT();
  const { structure } = usePortal();
  const [village, setVillage] = useState('');
  const state = useAsync(() => api.get('/akagali/dashboard', { village }).then((r) => r.data), [village]);
  const areas = structure.akagali.map((a) => a.name).join(', ');
  return (
    <>
      <PageHeader title="Akagali dashboard" subtitle={`Overview of all Umudugudu in ${areas || 'your Akagali'}`} />
      <div className="akg-filters no-print">
        <Select label="Umudugudu" value={village} onChange={setVillage} placeholder="All Umudugudu" options={structure.villages.map((v) => ({ value: v.code, label: v.name }))} />
      </div>
      <Async state={state}>{(d) => (
        <>
          <div className="adm-grid stats">
            <StatCard label="Umudugudu" value={d.totals.umudugudu} sub={`${d.totals.isibo} Isibo`} to="/akagali/umudugudu" />
            <StatCard label="Umudugudu Leaders" value={d.totals.leaders} sub={d.registration.leaders_unverified ? `${d.registration.leaders_unverified} awaiting verification` : 'all verified'} to="/akagali/komite" />
            <StatCard label="Households" value={d.totals.households} to="/akagali/residents" />
            <StatCard label="Residents" value={d.totals.residents} sub={`${d.population.children} children`} to="/akagali/residents?tab=residents" />
          </div>
          <div className="adm-grid c2" style={{ marginTop: 16 }}>
            <Card title="Pending matters">
              {d.pending.length === 0 ? <Empty title="Nothing needs your attention" /> : (
                <ul className="adm-list">{d.pending.map((p) => <li key={p.code}><Link to={p.to}><strong>{p.count}</strong> <T>{p.label}</T></Link></li>)}</ul>)}
              <p className="akg-note">{d.notifications.unread > 0 ? <>{t('You have')} <Link to="/akagali/notifications"><strong>{t(d.notifications.unread === 1 ? '{n} unread notification' : '{n} unread notifications', { n: d.notifications.unread })}</strong></Link>.</> : t('No unread notifications.')}</p>
            </Card>
            <Card title="Population">
              <Donut centerLabel="residents" segments={[{ label: 'Male', value: d.population.male, tone: 'primary' }, { label: 'Female', value: d.population.female, tone: 'purple' }]} />
              <div style={{ marginTop: 14 }}><BarList items={[{ label: 'Children (under 18)', value: d.population.children, tone: 'info' }, { label: 'Adults (18–59)', value: d.population.adults, tone: 'primary' }, { label: 'Elderly (60+)', value: d.population.elderly, tone: 'warning' }]} /></div>
            </Card>
            <Card title="Registration and verification">
              <BarList items={[{ label: 'Residents registered', value: d.registration.residents, tone: 'primary' }, { label: 'With a National ID on record', value: d.registration.with_national_id, tone: 'success' },
                { label: 'Adults without a National ID', value: d.registration.adults_without_id, tone: 'warning' }, { label: 'Duplicate National IDs to review', value: d.registration.duplicate_ids, tone: 'danger' },
                { label: 'Leaders verified', value: d.registration.leaders_verified, tone: 'success' }, { label: 'Leaders awaiting verification', value: d.registration.leaders_unverified, tone: 'warning' }]} />
            </Card>
            <Card title={`Contributions ${d.contributions.year}`} actions={<Link to="/akagali/contributions"><T>Details</T></Link>}>
              <p className="adm-muted" style={{ marginTop: 0 }}><T>Households that paid at least one month</T></p>
              <BarList items={[{ label: 'Igiceri', value: d.contributions.totals_households_paid.igiceri, tone: 'primary' }, { label: 'Isuku', value: d.contributions.totals_households_paid.isuku, tone: 'success' },
                { label: 'Umutekano', value: d.contributions.totals_households_paid.umutekano, tone: 'warning' }]} />
              <p style={{ marginBottom: 0 }}><T>Collected through the platform:</T> <strong>{money(d.contributions.collected_rwf)}</strong></p>
            </Card>
            <Card title="Community activities" actions={<Link to="/akagali/activities"><T>All activities</T></Link>}>
              <p style={{ marginTop: 0 }}><strong>{d.activities.umuganda_records}</strong> <T>Umuganda records</T> · <strong>{d.activities.umuganda_participants}</strong> <T>Participants</T> · <strong>{d.totals.announcements}</strong> <T>Announcements</T></p>
              <Table rowKey={(r) => r.id} empty="No Umuganda recorded yet" columns={[{ label: 'Umuganda', render: (r) => r.title }, { label: 'Date', render: (r) => r.date }, { label: 'Umudugudu', render: (r) => r.village_name }]} rows={d.activities.recent} />
            </Card>
            <Card title="Relocations" actions={<Link to="/akagali/relocations"><T>Open</T></Link>}>
              <p style={{ margin: 0 }}><strong>{d.relocations.open}</strong> <T>{d.relocations.open === 1 ? 'open relocation request involving your Akagali.' : 'open relocation requests involving your Akagali.'}</T></p>
            </Card>
          </div>
        </>)}
      </Async>
    </>);
}
