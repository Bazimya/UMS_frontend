import React, { useState } from 'react';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { useAsync, useRouter, useSubmit, useToast } from '../lib/hooks.jsx';
import { linesToList } from '../lib/format.js';
import { Alert, Button, Card, LinkButton, PageHeader, Select, TextArea, TextField } from '../components/ui.jsx';

export default function IncidentForm() {
  const { navigate } = useRouter();
  const toast = useToast();
  const cats = useAsync(() => api.get('/admin/incidents/categories').then((r) => r.data), []);
  const [v, setV] = useState({ category: '', title: '', description: '', evidence: '', election_id: '' });
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [submit, busy] = useSubmit(async () => {
    setFail(null);
    const body = { category: v.category, title: v.title, description: v.description, evidence: linesToList(v.evidence) };
    if (v.election_id) body.election_id = Number(v.election_id);
    try { const r = await api.post('/admin/incidents', body); toast('Incident reported'); navigate(`/admin/incidents/${r.data.id}`); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <>
      <PageHeader title="Report an incident" actions={<LinkButton to="/admin/incidents" variant="secondary">Cancel</LinkButton>} />
      <Card>
        <form onSubmit={(e) => { e.preventDefault(); submit(); }}>
          {fail && <Alert tone="danger">{fail}</Alert>}
          <div className="adm-formgrid">
            <Select label="Category" required value={v.category} onChange={set('category')} error={errors.category} placeholder="Choose…" options={(cats.data || []).map((c) => ({ value: c.code, label: c.name }))} />
            <TextField label="Related election ID" type="number" value={v.election_id} onChange={set('election_id')} error={errors.election_id} hint="Optional" />
          </div>
          <TextField label="Title" required value={v.title} onChange={set('title')} error={errors.title} />
          <TextArea label="What happened" required value={v.description} onChange={set('description')} error={errors.description} />
          <TextArea label="Evidence references (one per line, up to 10)" value={v.evidence} onChange={set('evidence')} error={errors.evidence} />
          <Button type="submit" busy={busy}>Submit report</Button>
        </form>
      </Card>
    </>);
}
