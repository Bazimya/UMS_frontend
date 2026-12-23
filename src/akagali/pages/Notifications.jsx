import React, { useState } from 'react';
import { useT } from '../../lib/i18n.js';
import { api, errorMessage } from '../../admin/lib/api.js';
import { useAsync, useToast } from '../../admin/lib/hooks.jsx';
import { formatDateTime } from '../../admin/lib/format.js';
import { Async, Badge, Button, Card, Empty, PageHeader, Tabs } from '../../admin/components/ui.jsx';
import { usePortal } from '../portal.js';

const TYPE = { leader_added: 'Leader', leader_ended: 'Leader', activity: 'Activity', announcement: 'Announcement', relocation: 'Relocation', correction_request: 'Correction', welcome: 'Welcome' };

export default function Notifications() {
  const { refreshUnread } = usePortal();
  const toast = useToast();
  const t = useT();
  const [tab, setTab] = useState('all');
  const state = useAsync(() => api.get('/akagali/notifications', { unread: tab === 'unread' }), [tab]);
  const done = () => { state.reload(); refreshUnread(); };
  const read = async (n) => { try { await api.post(`/akagali/notifications/${n.id}/read`); done(); } catch (e) { toast(errorMessage(e)); } };
  const readAll = async () => { try { await api.post('/akagali/notifications/read-all'); done(); } catch (e) { toast(errorMessage(e)); } };
  return (
    <>
      <PageHeader title="Notifications" subtitle="New leaders, activities, relocations and requests for your Akagali" actions={<Button variant="secondary" onClick={readAll}>Mark all as read</Button>} />
      <Tabs value={tab} onChange={setTab} tabs={[{ key: 'all', label: 'All' }, { key: 'unread', label: 'Unread' }]} />
      <Async state={state}>{(r) => (r.data.length === 0 ? <Empty title="No notifications" /> : (
        <div>{r.data.map((n) => (
          <Card key={n.id}>
            <div className="adm-row" style={{ justifyContent: 'space-between' }}>
              <div><Badge tone={n.read_at ? 'secondary' : 'primary'}>{TYPE[n.type] || n.type}</Badge> <strong>{n.title}</strong></div>
              <span className="adm-muted adm-small">{formatDateTime(n.created_at)}</span>
            </div>
            <p style={{ margin: '8px 0' }}>{n.body}</p>
            {!n.read_at && <Button size="sm" variant="secondary" onClick={() => read(n)}>Mark as read</Button>}
          </Card>))}</div>))}
      </Async>
    </>);
}
