import React from 'react';
import { useT } from '../i18n.js';
import { api } from '../api.js';
import { useApi, Card, Table, Badge, ErrorBox, Loading, Link, navigate } from '../ui.jsx';

export default function Handovers({ me }) {
  const t = useT();
  const list = useApi('/handovers');
  const [error, setError] = React.useState(null);
  const start = async () => {
    setError(null);
    try { const r = await api.post('/handovers', { assignment_id: me.assignment.assignment_id }); navigate(`/app/handovers/${r.handover_id}`); } catch (e) { setError(e); }
  };
  return (
    <Card title={t('nav_handovers')} actions={me.assignment && me.assignment.position && <button type="button" className="ums-btn" onClick={start}>{t('new_handover')}</button>}>
      <ErrorBox error={error || list.error} />
      {list.loading ? <Loading /> : (
        <Table rows={(list.data || []).map((h) => ({ ...h, id: h.handover_id }))} columns={[
          { key: 'id', label: '#', render: (h) => <Link to={`/app/handovers/${h.handover_id}`}>#{h.handover_id}</Link> },
          { key: 'unit', label: t('unit'), render: (h) => `${h.unit_name} (${h.unit_level})` },
          { key: 'position', label: t('position') },
          { key: 'status', label: t('status'), render: (h) => <Badge value={h.status} label={t('h_' + h.status)} /> },
          { key: 'created_at', label: t('since'), render: (h) => new Date(h.created_at).toLocaleDateString() },
        ]} />)}
    </Card>
  );
}
