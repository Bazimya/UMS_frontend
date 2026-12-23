import React from 'react';
import T from '../../lib/T.jsx';
import { api } from '../lib/api.js';
import { useAsync, useAuth, Link } from '../lib/hooks.jsx';
import { can, RESPONSIBILITY_LABEL } from '../lib/permissions.js';
import { actionLabel, approvalTypeLabel, formatDateTime, fullName, humanize } from '../lib/format.js';
import { Async, Card, Chips, ErrorState, Loading, PageHeader, StatCard, StatusBadge, Table, Empty, Badge } from '../components/ui.jsx';
import { BarList, Donut } from '../components/charts.jsx';

// election status words used in the bar list (the generic word 'Open' would clash with the button 'Open')
const ELECTION_WORD = { DRAFT: 'Draft', SCHEDULED: 'Scheduled', OPEN: 'Ongoing', SUSPENDED: 'Suspended', CLOSED: 'Closed', RESULTS_APPROVED: 'Results approved', INVALIDATED: 'Invalidated' };
const sum = (o) => Object.values(o || {}).reduce((a, n) => a + n, 0);

export default function Dashboard() {
  const { me } = useAuth();
  const dash = useAsync(() => api.get('/admin/dashboard').then((r) => r.data), []);
  const audit = useAsync(() => (can(me, 'audit.read') ? api.get('/admin/audit-logs', { limit: 50 }) : Promise.resolve(null)), []);
  return (
    <>
      <PageHeader title="Dashboard" subtitle="Platform-wide overview of UMS administration" />
      <Async state={dash}>
        {(d) => (
          <div className="adm-stack">
            <Overview d={d} />
            <div className="adm-grid c2">
              {can(me, 'approval.read', 'leader.suspension.decide', 'leader.suspension.decide_senior') && <Approvals pending={d.pending_approvals} />}
              {can(me, 'leader.read') && <Leadership d={d} />}
              {can(me, 'staff.read') && <Team d={d} audit={audit} />}
              {can(me, 'election.read') && <Elections d={d} />}
              {can(me, 'incident.read_all') && <Incidents d={d} />}
              {can(me, 'audit.read') && <Activity audit={audit} />}
            </div>
          </div>)}
      </Async>
    </>);
}

function Overview({ d }) {
  const il = d.leaders.isibo_leaders; const al = d.leaders.akagali_leaders;
  return (
    <section aria-label="Platform overview" className="adm-stack">
      <div className="adm-grid stats">
        <StatCard label="Akagali units" value={d.units.akagali_units} />
        <StatCard label="Isibo units" value={d.units.isibo_units} />
        <StatCard label="Akagali Leaders" value={al.total} sub={`${al.active} active · ${al.suspended} suspended`} to="/admin/akagali-leaders" />
        <StatCard label="Isibo Leaders" value={il.total} sub={`${il.active} active · ${il.suspended} suspended`} to="/admin/isibo-leaders" />
        <StatCard label="Households" unavailable sub="No household count in the Admin API" />
        <StatCard label="Registered residents" unavailable sub="No resident count in the Admin API" />
        <StatCard label="Pending approvals" value={d.pending_approvals} to="/admin/approvals" />
        <StatCard label="Checking Team staff" value={d.checking_team.total} sub={`${d.checking_team.active} active`} to="/admin/checking-team" />
        <StatCard label="Active elections" value={d.elections.by_status.OPEN || 0} sub={`${d.elections.by_status.SCHEDULED || 0} upcoming`} to="/admin/elections" />
        <StatCard label="Open incidents" value={d.incidents.open} to="/admin/incidents" />
      </div>
      <div className="adm-grid c2">
        <Card title="Leader accounts by status">
          <Donut centerLabel="leaders" segments={[
            { label: 'Active', tone: 'success', value: il.active + al.active }, { label: 'Inactive', tone: 'secondary', value: il.inactive + al.inactive },
            { label: 'Suspended', tone: 'danger', value: il.suspended + al.suspended }]} />
        </Card>
        <Card title="Community hierarchy">
          <ul className="adm-legend" style={{ marginBottom: 12 }}>
            <li><strong>{d.units.akagali_units}</strong> <T>Akagali units, each led by an Akagali Leader</T></li>
            <li><strong>{d.units.isibo_units}</strong> <T>Isibo units, each led by an Isibo Leader</T></li>
          </ul>
          <BarList items={[
            { label: 'Akagali units', value: d.units.akagali_units, tone: 'secondary' }, { label: 'Akagali Leaders', value: al.total, tone: 'primary' },
            { label: 'Isibo units', value: d.units.isibo_units, tone: 'secondary' }, { label: 'Isibo Leaders', value: il.total, tone: 'info' }]} />
          <p className="adm-muted adm-small" style={{ marginBottom: 0 }}><T>The Admin API provides unit totals only, not a per-unit breakdown.</T></p>
        </Card>
      </div>
    </section>);
}

function Approvals({ pending }) {
  const s = useAsync(() => api.get('/approvals', { status: 'PENDING', limit: 5 }), []);
  return (
    <Card title={`Approval requests (${pending} pending)`} actions={<Link to="/admin/approvals"><T>View all</T></Link>} flush>
      <Async state={s}>
        {(r) => <Table rowKey={(x) => x.id} empty="No pending requests" rows={r.data} columns={[
          { label: 'Type', render: (x) => <Link to={`/admin/approvals/${x.id}`}>{approvalTypeLabel(x.type)}</Link> },
          { label: 'Target', render: (x) => x.subject.name || `#${x.subject.id}` },
          { label: 'Requested by', render: (x) => x.requested_by.name },
          { label: 'Submitted', render: (x) => formatDateTime(x.created_at) },
          { label: 'Status', render: (x) => <StatusBadge kind="approval" status={x.status} /> }]} />}
      </Async>
    </Card>);
}

function Leadership({ d }) {
  const s = useAsync(() => api.get('/admin/leaders', { limit: 5 }), []);
  return (
    <Card title="Leadership overview" flush>
      <div style={{ padding: '14px 18px' }} className="adm-row">
        <Badge tone="success">{`${d.leaders.isibo_leaders.active + d.leaders.akagali_leaders.active} active`}</Badge>
        <Badge tone="danger">{`${d.leaders.isibo_leaders.suspended + d.leaders.akagali_leaders.suspended} suspended`}</Badge>
        <span className="adm-muted"><T>Recently created leaders:</T></span>
      </div>
      <Async state={s}>
        {(r) => <Table rowKey={(x) => x.user_id} empty="No leaders yet" rows={r.data} columns={[
          { label: 'Name', render: (x) => <Link to={`/admin/${x.role === 'AKAGALI_LEADER' ? 'akagali' : 'isibo'}-leaders/${x.user_id}`}>{fullName(x)}</Link> },
          { label: 'Role', render: (x) => <T>{humanize(x.role)}</T> },
          { label: 'Jurisdiction', render: (x) => (x.jurisdiction.isibo ? `${x.jurisdiction.isibo.name} · ` : '') + x.jurisdiction.akagali.name },
          { label: 'Status', render: (x) => <StatusBadge kind="account" status={x.status} /> }]} />}
      </Async>
    </Card>);
}

function Team({ d, audit }) {
  const staff = useAsync(() => api.get('/admin/staff', { limit: 100 }), []);
  const teamActions = audit.data && audit.data.data.filter((a) => /^(STAFF_|INCIDENT_|CANDIDATE_VERIFICATION)/.test(a.action)).slice(0, 5);
  return (
    <Card title="Checking Team" actions={<Link to="/admin/checking-team"><T>Manage</T></Link>}>
      <Async state={staff}>
        {(r) => {
          const sup = r.data.find((x) => x.is_supervisor);
          return (
            <>
              <p style={{ marginTop: 0 }}><strong>{d.checking_team.total}</strong> <T>staff</T> · <strong>{d.checking_team.active}</strong> <T>active</T> · <T>Supervisor:</T>{' '}
                {sup ? <Link to={`/admin/checking-team/${sup.user_id}`}>{fullName(sup)}</Link> : <span className="adm-muted"><T>not assigned</T></span>}</p>
              <p className="adm-muted adm-small" style={{ marginBottom: 4 }}><T>Responsibilities in use</T>{r.pagination.total > 100 ? ' (100+)' : ''}</p>
              <BarList emptyText="No responsibilities assigned yet" items={Object.keys(RESPONSIBILITY_LABEL).map((k) => ({
                label: RESPONSIBILITY_LABEL[k], tone: 'primary', value: r.data.filter((x) => x.responsibilities.includes(k)).length }))} />
              <p className="adm-muted adm-small" style={{ marginBottom: 4 }}><T>Recent team activity</T></p>
              {teamActions === null ? <p className="adm-muted adm-small"><T>Requires audit access.</T></p>
                : audit.loading ? <Loading /> : teamActions && teamActions.length
                  ? <ul className="adm-legend">{teamActions.map((a) => <li key={a.id}>{actionLabel(a.action)} <span className="adm-muted adm-small">· {a.actor.name || 'system'} · {formatDateTime(a.at)}</span></li>)}</ul>
                  : <p className="adm-muted adm-small"><T>No recent team activity.</T></p>}
            </>);
        }}
      </Async>
    </Card>);
}

function Elections({ d }) {
  const by = d.elections.by_status;
  return (
    <Card title="Elections" actions={<Link to="/admin/elections"><T>Manage</T></Link>}>
      <div className="adm-row" style={{ marginBottom: 12 }}>
        <Badge tone="success">{`${by.OPEN || 0} ongoing`}</Badge><Badge tone="info">{`${by.SCHEDULED || 0} upcoming`}</Badge>
        <Link to="/admin/election-review"><Badge tone="warning">{`${by.CLOSED || 0} closed, awaiting review / final approval`}</Badge></Link>
      </div>
      <BarList emptyText="No elections created yet" items={['DRAFT', 'SCHEDULED', 'OPEN', 'SUSPENDED', 'CLOSED', 'RESULTS_APPROVED', 'INVALIDATED'].map((k) => ({
        label: ELECTION_WORD[k] || humanize(k), value: by[k] || 0, tone: k === 'OPEN' || k === 'RESULTS_APPROVED' ? 'success' : k === 'INVALIDATED' || k === 'SUSPENDED' ? 'danger' : k === 'CLOSED' ? 'warning' : 'info' }))} />
      {d.elections.current.length > 0 && (
        <ul className="adm-list" style={{ marginTop: 12 }}>
          {d.elections.current.map((e) => <li key={e.id}><Link to={`/admin/elections/${e.id}`}>{e.title}</Link> <StatusBadge kind="election" status={e.status} />
            <div className="adm-muted adm-small">{formatDateTime(e.opens_at)} → {formatDateTime(e.closes_at)}</div></li>)}
        </ul>)}
      <p className="adm-muted adm-small" style={{ marginBottom: 0 }}><T>{'The backend has a single "closed" status for elections awaiting review and final approval.'}</T></p>
    </Card>);
}

function Incidents({ d }) {
  const lists = useAsync(async () => {
    const [esc, inv, res] = await Promise.all(['ESCALATED', 'INVESTIGATING', 'RESOLVED'].map((status) => api.get('/admin/incidents', { status, limit: 3 })));
    return { esc, inv, res };
  }, []);
  const by = d.incidents.by_status;
  const Block = ({ title, r }) => (
    <div style={{ marginBottom: 10 }}><strong><T>{title}</T> ({r.pagination.total})</strong>
      {r.data.length ? <ul className="adm-legend">{r.data.map((i) => <li key={i.id}><Link to={`/admin/incidents/${i.id}`}>{i.title}</Link></li>)}</ul> : <p className="adm-muted adm-small" style={{ margin: 0 }}><T>None</T></p>}</div>);
  return (
    <Card title={`Incidents & investigations (${d.incidents.open} open)`} actions={<Link to="/admin/incidents"><T>View all</T></Link>}>
      <BarList emptyText="No incidents reported" items={['REPORTED', 'UNDER_REVIEW', 'INVESTIGATING', 'ESCALATED', 'RESOLVED', 'CLOSED'].map((k) => ({ label: humanize(k), value: by[k] || 0, tone: k === 'ESCALATED' ? 'danger' : k === 'RESOLVED' ? 'success' : k === 'CLOSED' ? 'secondary' : 'info' }))} />
      <div style={{ marginTop: 14 }}>
        <Async state={lists}>{(l) => <><Block title="Escalated cases" r={l.esc} /><Block title="Under investigation" r={l.inv} /><Block title="Recently resolved" r={l.res} /></>}</Async>
      </div>
    </Card>);
}

function Activity({ audit }) {
  return (
    <Card title="Recent administrative activity" actions={<Link to="/admin/audit-logs"><T>Audit logs</T></Link>} flush>
      <Async state={audit}>
        {(r) => (r === null ? <Empty title="Not available" /> : <Table rowKey={(x) => x.id} empty="No activity yet" rows={r.data.slice(0, 8)} columns={[
          { label: 'Action', render: (x) => actionLabel(x.action) }, { label: 'By', render: (x) => x.actor.name || 'system' },
          { label: 'When', render: (x) => formatDateTime(x.at) }]} />)}
      </Async>
    </Card>);
}
