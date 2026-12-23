import React, { useState } from 'react';
import { useT } from '../../lib/i18n.js';
import T from '../../lib/T.jsx';
import { api, errorMessage, fieldErrors } from '../../admin/lib/api.js';
import { useAsync, useRouter, useSubmit, useToast } from '../../admin/lib/hooks.jsx';
import { Alert, Async, Badge, Button, Card, DL, Modal, PageHeader, Pagination, Select, Table, Tabs, TextArea, TextField } from '../../admin/components/ui.jsx';
import { usePortal } from '../portal.js';

const where = (v) => (v ? `${v.name}` : '—');

function Household({ id, onClose }) {
  const toast = useToast();
  const t = useT();
  const state = useAsync(() => api.get(`/akagali/households/${id}`).then((r) => r.data), [id]);
  const [asking, setAsking] = useState(false);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const [send, busy] = useSubmit(async () => {
    setFail(null);
    try { await api.post(`/akagali/households/${id}/corrections`, { message }); toast(t('Correction request sent to the Umudugudu Leader')); setAsking(false); setMessage(''); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <Modal title="Household" onClose={onClose} footer={<Button variant="secondary" onClick={onClose}>Close</Button>}>
      <Async state={state}>{(h) => (
        <>
          <DL items={[['House', h.house], ['Umudugudu', where(h.village)], ['Isibo', where(h.isibo)], ['Category', h.category]]} />
          <Table rowKey={(m) => m.resident_no || m.name} rows={h.members} empty="No members" columns={[{ label: 'Name', render: (m) => m.name }, { label: 'Relationship', render: (m) => t(m.relationship) },
            { label: 'Gender', render: (m) => t(m.gender) }, { label: 'Age', render: (m) => m.age }, { label: 'National ID', render: (m) => m.national_id || <span className="adm-muted"><T>none on record</T></span> },
            { label: 'Status', render: (m) => <Badge tone={m.status === 'active' ? 'success' : 'secondary'}>{m.status}</Badge> }]} />
          <p className="akg-note"><T>This information is read-only for you. If something is wrong, ask the Umudugudu Leader to correct it.</T></p>
          {!asking ? <Button variant="secondary" onClick={() => setAsking(true)}>Request a correction</Button> : (
            <form onSubmit={(e) => { e.preventDefault(); send(); }}>
              {fail && <Alert tone="danger">{fail}</Alert>}
              <TextArea label="What should be checked?" required value={message} onChange={setMessage} error={errors.message} hint="Do not write full National IDs here." />
              <Button type="submit" busy={busy}>Send to the Umudugudu Leader</Button>
            </form>)}
        </>)}
      </Async>
    </Modal>);
}

export default function Residents() {
  const { structure } = usePortal();
  const t = useT();
  const { search } = useRouter();
  const init = new URLSearchParams(search);
  const [tab, setTab] = useState(init.get('tab') === 'residents' ? 'residents' : 'households');
  const [village, setVillage] = useState(init.get('village') || '');
  const [q, setQ] = useState('');
  const [text, setText] = useState('');
  const [gender, setGender] = useState('');
  const [idStatus, setIdStatus] = useState('');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(null);
  const state = useAsync(() => api.get(`/akagali/${tab}`, { village, q, page, ...(tab === 'residents' ? { gender, id_status: idStatus } : {}) }), [tab, village, q, page, gender, idStatus]);
  const reset = (fn) => (val) => { fn(val); setPage(1); };
  return (
    <>
      <PageHeader title="Residents & Households" subtitle="Read-only. Personal data stays with the Umudugudu Leaders; National IDs are masked." />
      <Tabs value={tab} onChange={(t) => { setTab(t); setPage(1); }} tabs={[{ key: 'households', label: 'Households & families' }, { key: 'residents', label: 'Residents' }]} />
      <form className="akg-filters no-print" onSubmit={(e) => { e.preventDefault(); setQ(text); setPage(1); }}>
        <Select label="Umudugudu" value={village} onChange={reset(setVillage)} placeholder="All Umudugudu" options={structure.villages.map((v) => ({ value: v.code, label: v.name }))} />
        <TextField label="Search" value={text} onChange={setText} placeholder={tab === 'households' ? 'Head name or house' : 'Name or resident number'} />
        {tab === 'residents' && <Select label="Gender" value={gender} onChange={reset(setGender)} placeholder="All" options={[{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }]} />}
        {tab === 'residents' && <Select label="National ID" value={idStatus} onChange={reset(setIdStatus)} placeholder="All" options={[{ value: 'recorded', label: 'Recorded' }, { value: 'missing', label: 'Adults without ID' }]} />}
        <Button type="submit">Search</Button>
      </form>
      <Async state={state}>{(r) => (
        <Card flush>
          {tab === 'households' ? (
            <Table rowKey={(x) => x.id} rows={r.data} empty="No households found" columns={[{ label: 'Head of household', render: (x) => <strong>{x.head}</strong> }, { label: 'House', render: (x) => x.house },
              { label: 'Umudugudu', render: (x) => x.village.name }, { label: 'Isibo', render: (x) => where(x.isibo) }, { label: 'Members', render: (x) => x.members }, { label: 'Category', render: (x) => x.category },
              { label: '', render: (x) => <Button size="sm" variant="secondary" onClick={() => setOpen(x.id)}>View family</Button> }]} />
          ) : (
            <Table rowKey={(x) => `${x.household_id}-${x.resident_no || x.name}`} rows={r.data} empty="No residents found" columns={[{ label: 'Name', render: (x) => <strong>{x.name}</strong> }, { label: 'Resident no.', render: (x) => x.resident_no },
              { label: 'Gender', render: (x) => t(x.gender) }, { label: 'Age', render: (x) => x.age }, { label: 'Relationship', render: (x) => t(x.relationship) }, { label: 'National ID', render: (x) => x.national_id || '—' },
              { label: 'Umudugudu / Isibo', render: (x) => `${x.village.name} / ${where(x.isibo)}` }, { label: '', render: (x) => <Button size="sm" variant="secondary" onClick={() => setOpen(x.household_id)}>Household</Button> }]} />)}
          <Pagination pagination={r.pagination} onPage={setPage} />
        </Card>)}
      </Async>
      {open && <Household id={open} onClose={() => setOpen(null)} />}
    </>);
}
