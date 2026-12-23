import React, { useState } from 'react';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { useRouter, useSubmit, useToast } from '../lib/hooks.jsx';
import { localToIso, reasonError, rowsToObject } from '../lib/format.js';
import { Alert, Button, Card, Field, LinkButton, PageHeader, Select, TextArea, TextField } from '../components/ui.jsx';

/** Key/value editor for the free-form eligibility criteria (the backend stores them as a document and does not interpret them). */
export function CriteriaEditor({ rows, onChange, error }) {
  const upd = (i, k, v) => onChange(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  return (
    <Field label="Eligibility criteria" error={error} hint="Free-form name/value pairs, e.g. “minimum age” = 18. They are recorded with the election; the system does not apply them automatically.">
      {rows.map((r, i) => (
        <div className="adm-row" key={i} style={{ marginBottom: 6, flexWrap: 'nowrap' }}>
          <input type="text" aria-label={`Criterion ${i + 1} name`} placeholder="Name" value={r.key} onChange={(e) => upd(i, 'key', e.target.value)} />
          <input type="text" aria-label={`Criterion ${i + 1} value`} placeholder="Value" value={r.value} onChange={(e) => upd(i, 'value', e.target.value)} />
          <Button variant="secondary" size="sm" aria-label="Remove criterion" onClick={() => onChange(rows.filter((_, j) => j !== i))}>×</Button>
        </div>))}
      <div><Button variant="secondary" size="sm" onClick={() => onChange([...rows, { key: '', value: '' }])}>Add criterion</Button></div>
    </Field>);
}

export default function ElectionForm() {
  const { navigate } = useRouter();
  const toast = useToast();
  const [v, setV] = useState({ title: '', description: '', scope_type: 'ISIBO', scope_id: '', opens_at: '', closes_at: '', reason: '' });
  const [rows, setRows] = useState([]);
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [submit, busy] = useSubmit(async () => {
    setFail(null);
    const local = {};
    const r = reasonError(v.reason); if (r) local.reason = r;
    if (!/^\d+$/.test(v.scope_id)) local.scope_id = 'Enter the code (a number)';
    if (!localToIso(v.opens_at)) local.opens_at = 'Choose the opening date and time';
    if (!localToIso(v.closes_at)) local.closes_at = 'Choose the closing date and time';
    else if (localToIso(v.opens_at) && new Date(v.closes_at) <= new Date(v.opens_at)) local.closes_at = 'Must be after the opening time';
    setErrors(local);
    if (Object.keys(local).length) return;
    const body = { title: v.title, scope_type: v.scope_type, scope_id: Number(v.scope_id), opens_at: localToIso(v.opens_at), closes_at: localToIso(v.closes_at), eligibility: rowsToObject(rows), reason: v.reason };
    if (v.description) body.description = v.description;
    try { const res = await api.post('/admin/elections', body); toast('Election created as a draft'); navigate(`/admin/elections/${res.data.id}`); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <>
      <PageHeader title="New election" subtitle="The election is created as a draft; nothing is visible to voters yet." actions={<LinkButton to="/admin/elections" variant="secondary">Cancel</LinkButton>} />
      <Card>
        <form onSubmit={(e) => { e.preventDefault(); submit(); }}>
          {fail && <Alert tone="danger">{fail}</Alert>}
          <TextField label="Title" value={v.title} onChange={set('title')} error={errors.title} required />
          <TextArea label="Description" value={v.description} onChange={set('description')} error={errors.description} />
          <div className="adm-formgrid">
            <Select label="Jurisdiction level" required value={v.scope_type} onChange={set('scope_type')} error={errors.scope_type} options={[{ value: 'ISIBO', label: 'Isibo' }, { value: 'AKAGALI', label: 'Akagali' }]} />
            <TextField label={v.scope_type === 'ISIBO' ? 'Isibo code' : 'Akagali code'} type="number" value={v.scope_id} onChange={set('scope_id')} error={errors.scope_id} required hint="The server checks that this unit exists." />
            <TextField label="Opens" type="datetime-local" value={v.opens_at} onChange={set('opens_at')} error={errors.opens_at} required />
            <TextField label="Closes" type="datetime-local" value={v.closes_at} onChange={set('closes_at')} error={errors.closes_at} required />
          </div>
          <CriteriaEditor rows={rows} onChange={setRows} error={errors.eligibility} />
          <TextArea label="Reason for creating this election" required value={v.reason} onChange={set('reason')} error={errors.reason} hint="Recorded in the audit log." />
          <Button type="submit" busy={busy}>Create election</Button>
        </form>
      </Card>
    </>);
}
