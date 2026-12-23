import React, { useState } from 'react';
import { api } from '../../admin/lib/api.js';
import { useAsync } from '../../admin/lib/hooks.jsx';
import { Async, Card, PageHeader, Select, StatCard, Table, Tabs } from '../../admin/components/ui.jsx';
import { usePortal } from '../portal.js';

export default function Activities() {
  const { structure } = usePortal();
  const [village, setVillage] = useState('');
  const [tab, setTab] = useState('umuganda');
  const state = useAsync(() => api.get('/akagali/activities', { village }).then((r) => r.data), [village]);
  return (
    <>
      <PageHeader title="Community Activities" subtitle="Umuganda and announcements recorded by the Umudugudu Leaders of your Akagali" />
      <div className="akg-filters no-print"><Select label="Umudugudu" value={village} onChange={setVillage} placeholder="All Umudugudu" options={structure.villages.map((v) => ({ value: v.code, label: v.name }))} /></div>
      <Async state={state}>{(d) => (
        <>
          <div className="adm-grid stats"><StatCard label="Umuganda records" value={d.totals.umuganda_records} /><StatCard label="Participants" value={d.totals.participants} /><StatCard label="Announcements" value={d.announcements.length} /></div>
          <div style={{ marginTop: 16 }}><Tabs value={tab} onChange={setTab} tabs={[{ key: 'umuganda', label: 'Umuganda' }, { key: 'announcements', label: 'Announcements' }]} /></div>
          <Card flush>
            {tab === 'umuganda' ? (
              <Table rowKey={(r) => r.id} rows={d.umuganda} empty="No Umuganda recorded" columns={[{ label: 'Title', render: (r) => <strong>{r.title}</strong> }, { label: 'Date', render: (r) => r.date }, { label: 'Umudugudu', render: (r) => r.village_name },
                { label: 'Participants', render: (r) => r.participants }, { label: 'Women / Men / Youth', render: (r) => `${r.women} / ${r.men} / ${r.youth}` }, { label: 'Value', render: (r) => r.value }]} />
            ) : (
              <Table rowKey={(r) => r.id} rows={d.announcements} empty="No announcements" columns={[{ label: 'Title', render: (r) => <strong>{r.title}</strong> }, { label: 'Umudugudu', render: (r) => r.village_name }, { label: 'Published', render: (r) => r.created }]} />)}
          </Card>
        </>)}
      </Async>
    </>);
}
