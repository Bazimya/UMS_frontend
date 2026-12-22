import React, { useEffect, useState } from 'react';
import { useT } from '../i18n.js';
import { api } from '../api.js';
import { useApi, useForm, Card, Badge, ErrorBox, Loading, Field, Link } from '../ui.jsx';

function Rows({ rows, setRows, cols, disabled }) {
  const t = useT();
  return (
    <div className="ums-rows">
      {rows.map((r, i) => (
        <div key={i} className="ums-rowedit">
          {cols.map(([k, label, type]) => (type === 'check'
            ? <label key={k}><input type="checkbox" disabled={disabled} checked={Boolean(r[k])} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, [k]: e.target.checked } : x)))} /> {label}</label>
            : <input key={k} aria-label={label} placeholder={label} disabled={disabled} value={r[k] ?? ''} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} />))}
          {!disabled && <button type="button" className="ums-link" onClick={() => setRows(rows.filter((_, j) => j !== i))}>×</button>}
        </div>))}
      {!disabled && <button type="button" className="ums-btn ums-btn-small ums-btn-light" onClick={() => setRows([...rows, {}])}>{t('add_row')}</button>}
    </div>
  );
}

export default function HandoverDetail({ params, me }) {
  const t = useT();
  const ho = useApi(`/handovers/${params.id}`, [params.id]);
  const [checklist, setChecklist] = useState([]);
  const [assets, setAssets] = useState([]);
  const [msg, setMsg] = useState(null);
  const form = useForm({ summary: '', open_issues: '' }, async (v) => {
    await api.patch(`/handovers/${params.id}`, { ...v, checklist: checklist.filter((c) => c.item), assets: assets.filter((a) => a.name) });
    setMsg(t('saved')); ho.reload();
  });
  const ack = useForm({ remarks: '' }, async (v) => { await api.post(`/handovers/${params.id}/acknowledge`, v); ho.reload(); });
  const [actionError, setActionError] = useState(null);
  useEffect(() => {
    if (ho.data) {
      form.setValues({ summary: ho.data.summary, open_issues: ho.data.open_issues });
      setChecklist(ho.data.checklist); setAssets(ho.data.assets);
    }
  }, [ho.data]); // eslint-disable-line react-hooks/exhaustive-deps
  if (ho.loading && !ho.data) return <Loading />;
  if (ho.error) return <ErrorBox error={ho.error} />;
  const d = ho.data;
  const draft = d.status === 'draft';
  const submit = async () => {
    setActionError(null);
    try { if (!(await form.submit())) return; await api.post(`/handovers/${params.id}/submit`); ho.reload(); } catch (e) { setActionError(e); }
  };
  return (
    <>
      <Card title={`${t('handover')} #${d.handover_id}`} actions={<Badge value={d.status} label={t('h_' + d.status)} />}>
        <p>{d.unit_name} ({d.unit_level}) · {d.position}</p>
        {!draft && <p className="ums-muted">{t('submitted_frozen')}</p>}
        {msg && <div className="ums-alert">{msg}</div>}
        <ErrorBox error={form.error || actionError} />
        <form onSubmit={form.submit}>
          <Field form={form} name="summary" label={t('summary')} type="textarea" disabled={!draft} required />
          <h3>{t('checklist')}</h3>
          <Rows rows={checklist} setRows={setChecklist} disabled={!draft} cols={[['item', t('item')], ['done', t('done'), 'check'], ['note', t('note')]]} />
          <h3>{t('assets')}</h3>
          <Rows rows={assets} setRows={setAssets} disabled={!draft} cols={[['name', t('item')], ['quantity', t('quantity')], ['condition', t('condition')]]} />
          <Field form={form} name="open_issues" label={t('open_issues')} type="textarea" disabled={!draft} />
          {draft && <div className="ums-actions">
            <button className="ums-btn ums-btn-light" disabled={form.busy}>{t('save')}</button>
            <button type="button" className="ums-btn" disabled={form.busy} onClick={submit}>{t('submit')}</button>
          </div>}
        </form>
        {d.status === 'submitted' && me.isStaff && d.outgoing_user_id !== me.userId && (
          <p><Link to={`/app/leaders/appoint?handover=${d.handover_id}`} className="ums-btn">{t('successor')}: {t('appoint')}</Link></p>)}
      </Card>
      {d.status === 'awaiting_acknowledgement' && d.incoming_user_id === me.userId && (
        <Card title={t('acknowledge')}>
          <ErrorBox error={ack.error} />
          <form onSubmit={ack.submit}>
            <Field form={ack} name="remarks" label={t('remarks')} type="textarea" required />
            <div className="ums-actions"><button className="ums-btn" disabled={ack.busy}>{t('acknowledge')}</button></div>
          </form>
        </Card>)}
      {d.status === 'completed' && (
        <Card title={t('remarks')}><p>{d.acknowledgement_remarks}</p><p className="ums-muted">{new Date(d.completed_at).toLocaleString()}</p></Card>)}
    </>
  );
}
