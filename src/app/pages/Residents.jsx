import React, { useState } from 'react';
import { useT } from '../i18n.js';
import { qs } from '../api.js';
import { useApi, Card, Table, Link, Badge, ErrorBox, Loading } from '../ui.jsx';

export default function Residents({ me }) {
  const t = useT();
  const [q, setQ] = useState('');
  const [term, setTerm] = useState('');
  const [offset, setOffset] = useState(0);
  const list = useApi('/residents' + qs({ q: term, limit: 50, offset }), [term, offset]);
  const canRegister = ['Isibo', 'Admin', 'SystemAdmin'].includes(me.role);
  return (
    <Card title={t('nav_residents')} actions={canRegister && <Link to="/app/households/new" className="ums-btn">{t('register_household')}</Link>}>
      <form className="ums-searchbar" onSubmit={(e) => { e.preventDefault(); setOffset(0); setTerm(q); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`${t('firstname')}, ${t('resident_no')}, ${t('nid')}, ${t('phone')}`} aria-label={t('search')} />
        <button className="ums-btn" type="submit">{t('search')}</button>
      </form>
      <ErrorBox error={list.error} />
      {list.loading ? <Loading /> : list.data && (
        <>
          <Table rows={list.data.items.map((r) => ({ ...r, id: r.resident_no }))} columns={[
            { key: 'resident_no', label: t('resident_no') },
            { key: 'name', label: t('firstname'), render: (r) => `${r.firstname} ${r.lastname}` },
            { key: 'gender', label: t('gender'), render: (r) => t(r.gender) },
            { key: 'dob', label: t('dob') },
            { key: 'nid', label: t('nid'), render: (r) => r.nid || '—' },
            { key: 'relationship', label: t('relationship') },
            { key: 'status', label: t('status'), render: (r) => <Badge value={r.status} label={t(r.status)} /> },
            { key: 'hh', label: t('household'), render: (r) => <Link to={`/app/households/${r.household_id}`}>#{r.household_id}</Link> },
          ]} />
          <div className="ums-pager">
            <span className="ums-muted">{list.data.total}</span>
            <button type="button" className="ums-btn ums-btn-light" disabled={offset === 0} onClick={() => setOffset(Math.max(0, offset - 50))}>‹</button>
            <button type="button" className="ums-btn ums-btn-light" disabled={offset + 50 >= list.data.total} onClick={() => setOffset(offset + 50)}>›</button>
          </div>
        </>)}
    </Card>
  );
}
