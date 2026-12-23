import React from 'react';
import { api } from '../lib/api.js';
import { useAsync, useAuth } from '../lib/hooks.jsx';
import { can, RESPONSIBILITY_LABEL } from '../lib/permissions.js';
import { humanize } from '../lib/format.js';
import { Alert, Async, Button, Card, PageHeader, StatCard } from '../components/ui.jsx';
import { BarList, Donut } from '../components/charts.jsx';

export default function Reports() {
  const { me } = useAuth();
  const d = useAsync(() => api.get('/admin/dashboard').then((r) => r.data), []);
  const staff = useAsync(() => (can(me, 'staff.read') ? api.get('/admin/staff', { limit: 100 }) : Promise.resolve(null)), []);
  return (
    <>
      <PageHeader title="Reports" subtitle="Platform-wide figures computed live from UMS data"
        actions={<Button variant="secondary" onClick={() => window.print()}>Print / save as PDF</Button>} />
      <Alert tone="info">Reports cover the information the Admin API provides today. Household and resident statistics, and file exports (CSV/Excel), are not available yet.</Alert>
      <Async state={d}>
        {(x) => {
          const il = x.leaders.isibo_leaders; const al = x.leaders.akagali_leaders;
          return (
            <div className="adm-stack">
              <Card title="Akagali and Isibo statistics">
                <div className="adm-grid stats"><StatCard label="Akagali units" value={x.units.akagali_units} /><StatCard label="Isibo units" value={x.units.isibo_units} />
                  <StatCard label="Households" unavailable /><StatCard label="Registered residents" unavailable /></div>
              </Card>
              <div className="adm-grid c2">
                <Card title="Leadership statistics">
                  <Donut centerLabel="leaders" segments={[{ label: 'Active', tone: 'success', value: il.active + al.active }, { label: 'Inactive', tone: 'secondary', value: il.inactive + al.inactive }, { label: 'Suspended', tone: 'danger', value: il.suspended + al.suspended }]} />
                  <table className="adm-table" style={{ marginTop: 14 }}>
                    <thead><tr><th>Role</th><th>Total</th><th>Active</th><th>Inactive</th><th>Suspended</th></tr></thead>
                    <tbody>{[['Akagali Leaders', al], ['Isibo Leaders', il]].map(([n, v]) => <tr key={n}><td>{n}</td><td>{v.total}</td><td>{v.active}</td><td>{v.inactive}</td><td>{v.suspended}</td></tr>)}</tbody>
                  </table>
                </Card>
                <Card title="Checking Team activity">
                  <p style={{ marginTop: 0 }}><strong>{x.checking_team.total}</strong> staff, <strong>{x.checking_team.active}</strong> active, <strong>{x.checking_team.inactive}</strong> inactive.</p>
                  <Async state={staff}>
                    {(r) => (r === null ? <p className="adm-muted">Staff details need the staff permission.</p> : (
                      <BarList emptyText="No responsibilities assigned yet" items={Object.keys(RESPONSIBILITY_LABEL).map((k) => ({ label: RESPONSIBILITY_LABEL[k], tone: 'primary', value: r.data.filter((m) => m.responsibilities.includes(k)).length }))} />))}
                  </Async>
                </Card>
                <Card title="Election reports">
                  <BarList emptyText="No elections yet" items={Object.entries(x.elections.by_status).map(([k, v]) => ({ label: humanize(k), value: v, tone: k === 'INVALIDATED' ? 'danger' : k === 'CLOSED' ? 'warning' : 'info' }))} />
                  <p className="adm-muted adm-small" style={{ marginBottom: 0 }}>Per-election results and integrity figures are on the Election Review page.</p>
                </Card>
                <Card title="Incident reports">
                  <p style={{ marginTop: 0 }}><strong>{x.incidents.open}</strong> open incident{x.incidents.open === 1 ? '' : 's'}.</p>
                  <BarList emptyText="No incidents reported" items={Object.entries(x.incidents.by_status).map(([k, v]) => ({ label: humanize(k), value: v, tone: k === 'ESCALATED' ? 'danger' : k === 'RESOLVED' ? 'success' : 'info' }))} />
                </Card>
              </div>
            </div>);
        }}
      </Async>
    </>);
}
