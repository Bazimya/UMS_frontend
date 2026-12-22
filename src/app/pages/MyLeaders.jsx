import React from 'react';
import { useT } from '../i18n.js';
import { useApi, Card, Table, Badge, ErrorBox, Loading } from '../ui.jsx';

export default function MyLeaders() {
  const t = useT();
  const list = useApi('/leadership/my-leaders');
  return (
    <Card title={t('nav_my_leaders')}>
      <p className="ums-muted">{t('my_leaders_intro')}</p>
      <ErrorBox error={list.error} />
      {list.loading ? <Loading /> : (
        <Table rows={list.data} columns={[
          { key: 'unit', label: t('unit'), render: (l) => `${l.unit.name} (${l.unit.level})` },
          { key: 'position', label: t('position') },
          { key: 'name', label: t('firstname'), render: (l) => `${l.firstname || ''} ${l.lastname || ''}` },
          { key: 'verified', label: t('status'), render: (l) => <Badge value={l.verified ? 'verified' : 'unverified'} label={t(l.verified ? 'verified' : 'unverified')} /> },
          { key: 'since', label: t('since'), render: (l) => l.since || '—' },
        ]} />)}
    </Card>
  );
}
