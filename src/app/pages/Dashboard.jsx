import React from 'react';
import { useT } from '../i18n.js';
import { useApi, Card, Link, Loading } from '../ui.jsx';

function Kpi({ label, value, to, warn }) {
  return <Link to={to} className={'ums-kpi' + (warn && value > 0 ? ' warn' : '')}><span className="ums-kpi-value">{value ?? '…'}</span><span>{label}</span></Link>;
}

export default function Dashboard({ me }) {
  const t = useT();
  const residents = useApi('/residents?limit=1');
  const unverified = useApi('/leadership?unverified=true');
  const pending = useApi('/leadership?status=pending');
  const handovers = useApi('/handovers');
  const dups = useApi('/residents/duplicates');
  const open = handovers.data ? handovers.data.filter((h) => !['completed', 'cancelled'].includes(h.status)).length : null;
  return (
    <>
      <Card title={t('my_area')}>
        <p className="ums-path">{me.unit.map((u) => `${u.name_rw}: ${u.name}`).join(' › ')}</p>
        <p className="ums-muted">{t('role')}: {me.role}{me.assignment ? ` · #${me.assignment.assignment_id}` : ''}</p>
      </Card>
      <div className="ums-kpis">
        <Kpi label={t('kpi_residents')} value={residents.data && residents.data.total} to="/app/residents" />
        <Kpi label={t('kpi_unverified')} value={unverified.data && unverified.data.length} to="/app/leaders?filter=unverified" warn />
        <Kpi label={t('kpi_pending')} value={pending.data && pending.data.length} to="/app/leaders?filter=pending" warn />
        <Kpi label={t('kpi_handovers')} value={open} to="/app/handovers" warn />
        <Kpi label={t('kpi_duplicates')} value={dups.data && dups.data.filter((d) => !d.decision).length} to="/app/duplicates" warn />
      </div>
      {(residents.loading || unverified.loading) && <Loading />}
    </>
  );
}
