import React from 'react';
import { api } from '../api.js';
import { useT } from '../i18n.js';
import { useApi, Card, Badge, ErrorBox, Loading, Empty } from '../ui.jsx';

// The signed-in user's own notifications (new leader welcome, correction requests, ...). The server only returns rows addressed to this account.
export default function Notifications() {
  const t = useT();
  const list = useApi('/notifications');
  const mark = async (id) => { await api.post(id ? `/notifications/${id}/read` : '/notifications/read-all'); list.reload(); };
  const rows = list.data ? list.data.data : [];
  return (
    <Card title={t('nav_notifications')} actions={rows.some((n) => !n.read_at) && <button type="button" className="ums-link" onClick={() => mark()}>{t('mark_all_read')}</button>}>
      <ErrorBox error={list.error} />
      {list.loading ? <Loading /> : rows.length === 0 ? <Empty /> : rows.map((n) => (
        <div key={n.id} style={{ padding: '10px 0', borderBottom: '1px solid #e5e7eb' }}>
          <div><Badge value={n.read_at ? 'muted' : 'pending'} label={n.type} /> <strong>{n.title}</strong> <span className="ums-muted">{new Date(n.created_at).toLocaleString()}</span></div>
          <p style={{ margin: '6px 0' }}>{n.body}</p>
          {!n.read_at && <button type="button" className="ums-link" onClick={() => mark(n.id)}>{t('mark_read')}</button>}
        </div>))}
    </Card>);
}
