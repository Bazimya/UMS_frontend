import React, { useState } from 'react';
import { useAuth } from '../../admin/lib/hooks.jsx';
import { Card, Chips, DL, LinkButton, PageHeader } from '../../admin/components/ui.jsx';
import { usePortal } from '../portal.js';

export default function Settings() {
  const { me } = useAuth();
  const { structure } = usePortal();
  const [theme, setTheme] = useState(localStorage.getItem('ums-admin-theme') || 'light');
  const choose = (t) => { localStorage.setItem('ums-admin-theme', t); setTheme(t); window.location.reload(); };
  return (
    <>
      <PageHeader title="Settings" subtitle="Your display preferences and what your account may do" />
      <div className="adm-grid c2">
        <Card title="Display">
          <DL items={[['Theme', theme === 'dark' ? 'Dark' : 'Light']]} />
          <div className="adm-row"><button className="adm-btn secondary sm" onClick={() => choose('light')}>Light</button><button className="adm-btn secondary sm" onClick={() => choose('dark')}>Dark</button></div>
        </Card>
        <Card title="Security"><p style={{ marginTop: 0 }}>Change your password or update your contact details on your profile.</p><LinkButton to="/akagali/profile">Open profile</LinkButton></Card>
        <Card title="Your jurisdiction"><DL items={[['Akagali', <Chips items={structure.akagali.map((a) => a.name)} />], ['Umudugudu', <Chips items={structure.villages.map((v) => v.name)} />]]} />
          <p className="adm-muted adm-small" style={{ marginBottom: 0 }}>The server limits every page of this portal to these areas.</p></Card>
        <Card title="Permissions"><Chips items={me.permissions} empty="No permissions assigned" /></Card>
      </div>
    </>);
}
