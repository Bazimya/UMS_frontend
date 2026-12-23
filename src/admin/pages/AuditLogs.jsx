import React, { useState } from 'react';
import { api } from '../lib/api.js';
import { useAsync } from '../lib/hooks.jsx';
import { actionLabel, formatDateTime, localToIso } from '../lib/format.js';
import { Async, Button, Card, PageHeader, Pagination, Table, TextField } from '../components/ui.jsx';

const EMPTY = { actor_id: '', action: '', entity_type: '', entity_id: '', approval_id: '', incident_id: '', from: '', to: '' };

export default function AuditLogs() {
  const [f, setF] = useState(EMPTY);
  const [applied, setApplied] = useState(EMPTY);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(null);
  const s = useAsync(() => api.get('/admin/audit-logs', { ...applied, from: localToIso(applied.from), to: localToIso(applied.to), page, limit: 25 }), [applied, page]);
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  return (
    <>
      <PageHeader title="Audit Logs" subtitle="A permanent, read-only record of sensitive administrative actions" />
      <Card flush>
        <form className="adm-filters" onSubmit={(e) => { e.preventDefault(); setPage(1); setApplied(f); }}>
          <TextField label="User ID" type="number" value={f.actor_id} onChange={set('actor_id')} />
          <TextField label="Action code" value={f.action} onChange={set('action')} placeholder="e.g. ACCOUNT_SUSPENDED" />
          <TextField label="Record type" value={f.entity_type} onChange={set('entity_type')} placeholder="ACCOUNT, ELECTION…" />
          <TextField label="Record ID" value={f.entity_id} onChange={set('entity_id')} />
          <TextField label="Approval ID" type="number" value={f.approval_id} onChange={set('approval_id')} />
          <TextField label="Incident ID" type="number" value={f.incident_id} onChange={set('incident_id')} />
          <TextField label="From" type="datetime-local" value={f.from} onChange={set('from')} />
          <TextField label="To" type="datetime-local" value={f.to} onChange={set('to')} />
          <button className="adm-btn" type="submit">Apply</button>
          <Button variant="secondary" onClick={() => { setF(EMPTY); setApplied(EMPTY); setPage(1); }}>Clear</Button>
        </form>
        <Async state={s}>
          {(r) => (
            <>
              <Table rowKey={(x) => x.id} empty="No audit entries match these filters" rows={r.data} columns={[
                { label: 'When', render: (x) => formatDateTime(x.at) }, { label: 'Responsible', render: (x) => x.actor.name || 'system' },
                { label: 'Action', render: (x) => <>{actionLabel(x.action)}<div className="adm-muted adm-small">{x.action}</div></> },
                { label: 'Record', render: (x) => `${x.entity.type} ${x.entity.id ?? ''}` }, { label: 'Reason', render: (x) => x.reason || '—' },
                { label: 'Details', render: (x) => (x.old_values || x.new_values ? (
                  <>
                    <Button size="sm" variant="secondary" onClick={() => setOpen(open === x.id ? null : x.id)} aria-expanded={open === x.id}>{open === x.id ? 'Hide' : 'Show'}</Button>
                    {open === x.id && <pre className="adm-pre">{JSON.stringify({ previous: x.old_values, new: x.new_values }, null, 2)}</pre>}
                  </>) : '—') }]} />
              <Pagination pagination={r.pagination} onPage={setPage} />
            </>)}
        </Async>
      </Card>
    </>);
}
