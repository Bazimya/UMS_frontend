import React from 'react';
import T from '../../lib/T.jsx';
import { api } from '../../admin/lib/api.js';
import { useAsync } from '../../admin/lib/hooks.jsx';
import { Async, Button, Card, PageHeader, Table } from '../../admin/components/ui.jsx';

export default function Reports() {
  const state = useAsync(() => api.get('/akagali/reports/villages').then((r) => r.data), []);
  return (
    <>
      <PageHeader title="Reports" subtitle="One row per Umudugudu of your Akagali" actions={<><a className="adm-btn secondary" href="/api/akagali/reports/villages?format=csv"><T>Download CSV</T></a><Button variant="secondary" onClick={() => window.print()}>Print</Button></>} />
      <Async state={state}>{(rows) => (
        <Card flush>
          <Table rowKey={(r) => r.umudugudu} rows={rows} empty="No Umudugudu" columns={[{ label: 'Umudugudu', render: (r) => <strong>{r.umudugudu}</strong> }, { label: 'Leader', render: (r) => r.leader || '—' }, { label: 'Isibo', render: (r) => r.isibo },
            { label: 'Households', render: (r) => r.households }, { label: 'Residents', render: (r) => r.residents }, { label: 'With ID', render: (r) => r.residents_with_national_id }, { label: 'Adults without ID', render: (r) => r.adults_without_national_id },
            { label: 'Duplicate IDs', render: (r) => r.duplicate_national_ids }, { label: 'Umuganda', render: (r) => r.umuganda_records }]} />
        </Card>)}
      </Async>
    </>);
}
