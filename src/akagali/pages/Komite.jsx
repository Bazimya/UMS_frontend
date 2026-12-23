import React, { useState } from 'react';
import { useT } from '../../lib/i18n.js';
import T from '../../lib/T.jsx';
import { api, errorMessage, fieldErrors } from '../../admin/lib/api.js';
import { useAsync, useSubmit, useToast } from '../../admin/lib/hooks.jsx';
import { formatDate } from '../../admin/lib/format.js';
import { Alert, Async, Badge, Button, Card, Modal, PageHeader, Select, Table, TextArea, TextField } from '../../admin/components/ui.jsx';
import { usePortal } from '../portal.js';
import { nationalIdProps, onlyNationalId } from '../../lib/nationalId.js';
import { positionLabel } from '../lib/routes.js';

const EMPTY = { village_code: '', firstname: '', lastname: '', nid: '', phone: '', username: '' };

function AddLeader({ initialVillage, villages, onClose, onDone }) {
  const [v, setV] = useState({ ...EMPTY, village_code: initialVillage || '' });
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const [result, setResult] = useState(null);
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const [save, busy] = useSubmit(async () => {
    setFail(null); setErrors({});
    try { setResult((await api.post('/akagali/komite/leaders', { ...v, village_code: Number(v.village_code) })).data); onDone(); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  if (result) return <Activation result={result} onClose={onClose} />;
  return (
    <Modal title="Ongeramo umuyobozi" onClose={onClose} busy={busy}
      footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button busy={busy} onClick={save}>Add leader</Button></>}>
      <form onSubmit={(e) => { e.preventDefault(); save(); }}>
        {fail && <Alert tone="danger">{fail}</Alert>}
        <Select label="Umudugudu" required value={v.village_code} onChange={set('village_code')} error={errors.village_code} placeholder="Select an Umudugudu" options={villages.map((x) => ({ value: x.code, label: x.name }))} />
        <TextField label="First name" required value={v.firstname} onChange={set('firstname')} error={errors.firstname} />
        <TextField label="Last name" required value={v.lastname} onChange={set('lastname')} error={errors.lastname} />
        <TextField label="National ID" required value={v.nid} onChange={(x) => set('nid')(onlyNationalId(x))} error={errors.nid} {...nationalIdProps} hint="16 digits, numbers only" />
        <TextField label="Phone" required value={v.phone} onChange={set('phone')} error={errors.phone} inputMode="tel" />
        <TextField label="Username" required value={v.username} onChange={set('username')} error={errors.username} autoComplete="off" hint="The name the leader signs in with" />
        <p className="akg-note"><T>You do not set a password. You receive a one-time activation code to hand to the new leader in person; they choose their own password.</T></p>
      </form>
    </Modal>);
}

function Activation({ result, onClose }) {
  const toast = useToast();
  const t = useT();
  return (
    <Modal title="Leader added" onClose={onClose} footer={<Button onClick={onClose}>Done</Button>}>
      <Alert tone="success">{t('{u} is the new Umudugudu Leader of {v}.', { u: result.username, v: result.umudugudu })}</Alert>
      <p>{t('Give this one-time activation code to the new leader in person. It is shown only now and is valid for {days} days.', { days: result.activation.valid_days })}</p>
      <div className="akg-code" data-testid="activation-code">{result.activation.code}</div>
      <div className="adm-row"><Button variant="secondary" size="sm" onClick={() => { navigator.clipboard && navigator.clipboard.writeText(result.activation.code); toast(t('Code copied')); }}>Copy code</Button></div>
      <p className="akg-note">{t('The new leader opens /password-reset, chooses “Mfite kode”, and enters their username, this code and a password of their own. Then they sign in on the normal login page and reach their Umudugudu portal.')}</p>
    </Modal>);
}

function EndTerm({ member, onClose, onDone }) {
  const [reason, setReason] = useState('');
  const [errors, setErrors] = useState({});
  const [fail, setFail] = useState(null);
  const [save, busy] = useSubmit(async () => {
    setFail(null);
    try { await api.post(`/akagali/komite/leaders/${member.assignment_id}/end`, { reason }); onDone(); onClose(); }
    catch (e) { setErrors(fieldErrors(e)); setFail(e.status === 422 ? null : errorMessage(e)); }
  });
  return (
    <Modal title={`End term: ${member.name}`} onClose={onClose} busy={busy} footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button variant="danger" busy={busy} onClick={save}>End term</Button></>}>
      {fail && <Alert tone="danger">{fail}</Alert>}
      <p><T>The account is deactivated and the Umudugudu has no leader until you add one. This is recorded in the audit log.</T></p>
      <TextArea label="Reason" required value={reason} onChange={setReason} error={errors.reason} />
    </Modal>);
}

export default function Komite() {
  const { structure } = usePortal();
  const toast = useToast();
  const t = useT();
  const state = useAsync(() => api.get('/akagali/komite').then((r) => r.data), []);
  const [adding, setAdding] = useState(null);     // null | { village }
  const [ending, setEnding] = useState(null);
  const [code, setCode] = useState(null);
  const reissue = async (m) => {
    try { setCode({ ...(await api.post(`/akagali/komite/leaders/${m.assignment_id}/activation`)).data, username: m.username, umudugudu: '' }); }
    catch (e) { toast(errorMessage(e)); }
  };
  return (
    <>
      <PageHeader title="Komite Nyobozi" subtitle="The leadership of every Umudugudu in your Akagali" actions={<Button onClick={() => setAdding({ village: '' })}>Ongeramo umuyobozi</Button>} />
      <Async state={state}>{(rows) => (
        <>{rows.map((k) => (
          <Card key={k.village_code} title={k.umudugudu} actions={!k.has_leader && <Button size="sm" onClick={() => setAdding({ village: k.village_code })}>Ongeramo umuyobozi</Button>}>
            {k.members.length === 0 ? <p className="akg-vacant"><T>No leader yet. Use “Ongeramo umuyobozi” to add one.</T></p> : (
              <Table rowKey={(m) => m.assignment_id} columns={[
                { label: 'Name', render: (m) => <strong>{m.name || '—'}</strong> },
                { label: 'Position', render: (m) => t(positionLabel(m.position)) },
                { label: 'Contact', render: (m) => m.phone || '—' },
                { label: 'Account', render: (m) => <Badge tone={m.account_status === 'active' ? 'success' : 'secondary'}>{t(m.account_status) + (m.awaiting_activation ? ` · ${t('awaiting activation')}` : '')}</Badge> },
                { label: 'Assignment', render: (m) => <><Badge tone={m.assignment_status === 'active' ? 'success' : 'warning'}>{m.assignment_status}</Badge> <Badge tone={m.verified ? 'success' : 'warning'}>{m.verified ? 'verified' : 'awaiting verification'}</Badge></> },
                { label: 'Since', render: (m) => (m.start_date ? formatDate(m.start_date) : '—') },
                { label: '', render: (m) => (m.is_umudugudu_leader && (
                  <span className="adm-row">
                    {m.awaiting_activation && !m.signed_in_before && <Button size="sm" variant="secondary" onClick={() => reissue(m)}>New activation code</Button>}
                    <Button size="sm" variant="secondary" onClick={() => setEnding(m)}>End term</Button>
                  </span>)) }]} rows={k.members} />)}
          </Card>))}
        </>)}
      </Async>
      {adding && <AddLeader initialVillage={adding.village} villages={structure.villages} onClose={() => setAdding(null)} onDone={state.reload} />}
      {ending && <EndTerm member={ending} onClose={() => setEnding(null)} onDone={state.reload} />}
      {code && <Activation result={{ ...code, umudugudu: 'the Umudugudu' }} onClose={() => { setCode(null); state.reload(); }} />}
    </>);
}
