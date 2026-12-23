import React, { useState } from 'react';
import T from '../../lib/T.jsx';
import { api } from '../../admin/lib/api.js';
import { useAsync } from '../../admin/lib/hooks.jsx';
import { Async, Card, PageHeader, Select, StatCard, Table } from '../../admin/components/ui.jsx';
import { usePortal } from '../portal.js';
import { money } from '../lib/routes.js';

const cell = (p, h) => <T vars={{ n: p.households_paid, h }}>{'{n} of {h}'}</T>;

export default function Contributions() {
  const { structure } = usePortal();
  const [village, setVillage] = useState('');
  const [year, setYear] = useState('');
  const state = useAsync(() => api.get('/akagali/contributions', { village, year }).then((r) => r.data), [village, year]);
  return (
    <>
      <PageHeader title="Contributions" subtitle="Igiceri, Isuku and Umutekano paid by the households of your Akagali" />
      <Async state={state}>{(d) => (
        <>
          <div className="akg-filters no-print">
            <Select label="Umudugudu" value={village} onChange={setVillage} placeholder="All Umudugudu" options={structure.villages.map((v) => ({ value: v.code, label: v.name }))} />
            <Select label="Year" value={year || d.year} onChange={setYear} options={d.years.map((y) => ({ value: y, label: String(y) }))} />
          </div>
          <div className="adm-grid stats">
            <StatCard label="Igiceri" value={d.totals_households_paid.igiceri} sub="households paid" /><StatCard label="Isuku" value={d.totals_households_paid.isuku} sub="households paid" />
            <StatCard label="Umutekano" value={d.totals_households_paid.umutekano} sub="households paid" /><StatCard label="Collected through the platform" value={money(d.collected_rwf)} sub="successful payments" />
          </div>
          <Card title={`Households that paid in ${d.year}`} flush>
            <Table rowKey={(r) => r.village_code} rows={d.by_village} empty="No data" columns={[{ label: 'Umudugudu', render: (r) => <strong>{r.village_name}</strong> }, { label: 'Households', render: (r) => r.households },
              { label: 'Igiceri', render: (r) => cell(r.igiceri, r.households) }, { label: 'Isuku', render: (r) => cell(r.isuku, r.households) }, { label: 'Umutekano', render: (r) => cell(r.umutekano, r.households) },
              { label: 'Months paid (all three)', render: (r) => r.igiceri.months_paid + r.isuku.months_paid + r.umutekano.months_paid }]} />
          </Card>
          <Card title="Mobile-money payments by outcome" flush>
            <Table rowKey={(p) => `${p.title}-${p.status}`} rows={d.payments} empty="No payments recorded" columns={[{ label: 'Contribution', render: (p) => p.title }, { label: 'Outcome', render: (p) => <T>{p.status}</T> },
              { label: 'Payments', render: (p) => p.count }, { label: 'Amount', render: (p) => money(p.amount) }]} />
          </Card>
        </>)}
      </Async>
    </>);
}
