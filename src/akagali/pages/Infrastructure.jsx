import React, { useState } from 'react';
import { api } from '../../admin/lib/api.js';
import { useAsync } from '../../admin/lib/hooks.jsx';
import { Async, Card, PageHeader, Select, Table } from '../../admin/components/ui.jsx';
import { usePortal } from '../portal.js';

export default function Infrastructure() {
  const { structure } = usePortal();
  const [village, setVillage] = useState('');
  const [category, setCategory] = useState('');
  const state = useAsync(() => api.get('/akagali/infrastructure', { village, category }).then((r) => r.data), [village, category]);
  return (
    <>
      <PageHeader title="Infrastructure" subtitle="Schools, clinics, markets, businesses and other facilities recorded in your Akagali" />
      <Async state={state}>{(d) => (
        <>
          <div className="akg-filters no-print">
            <Select label="Umudugudu" value={village} onChange={setVillage} placeholder="All Umudugudu" options={structure.villages.map((v) => ({ value: v.code, label: v.name }))} />
            <Select label="Category" value={category} onChange={setCategory} placeholder="All categories" options={d.categories.map((c) => ({ value: c.category, label: `${c.category} (${c.count})` }))} />
          </div>
          <Card flush>
            <Table rowKey={(i) => i.id} rows={d.items} empty="No facilities recorded" columns={[{ label: 'Name', render: (i) => <strong>{i.name}</strong> }, { label: 'Category', render: (i) => i.category },
              { label: 'Umudugudu', render: (i) => i.village_name }, { label: 'Owner', render: (i) => i.owner }, { label: 'Contact', render: (i) => i.contact }, { label: 'Description', render: (i) => i.description }]} />
          </Card>
        </>)}
      </Async>
    </>);
}
