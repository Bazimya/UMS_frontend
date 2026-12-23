// Shell of the new UMS pages (/app/...): top bar, role-based navigation, language switch, routes.
import React from 'react';
import './app.css';
import { useT, setLang, getLang } from './i18n.js';
import { Link, usePath, match, useApi, Loading, ErrorBox } from './ui.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Residents from './pages/Residents.jsx';
import Household from './pages/Household.jsx';
import RegisterHousehold from './pages/RegisterHousehold.jsx';
import Leaders from './pages/Leaders.jsx';
import Appoint from './pages/Appoint.jsx';
import Handovers from './pages/Handovers.jsx';
import HandoverDetail from './pages/HandoverDetail.jsx';
import MyLeaders from './pages/MyLeaders.jsx';
import Duplicates from './pages/Duplicates.jsx';
import ChangePassword from './pages/ChangePassword.jsx';
import Notifications from './pages/Notifications.jsx';
import PasswordResets from './pages/PasswordResets.jsx';

const LEGACY_HOME = { Family: '/', Admin: '/Umudugudu', Isibo: '/Isibo', Akagari: '/Akagari', Imibereho: '/Imibereho',
  Iterambere: '/Iterambere', Umutekano: '/Umutekano' };

const ROUTES = [
  ['/app', Dashboard], ['/app/residents', Residents], ['/app/households/new', RegisterHousehold],
  ['/app/households/:id', Household], ['/app/leaders', Leaders], ['/app/leaders/appoint', Appoint],
  ['/app/handovers', Handovers], ['/app/handovers/:id', HandoverDetail], ['/app/my-leaders', MyLeaders],
  ['/app/duplicates', Duplicates], ['/app/notifications', Notifications], ['/app/password', ChangePassword], ['/app/password-resets', PasswordResets],
];

export default function App() {
  const t = useT();
  const path = usePath();
  const me = useApi('/me');
  if (me.loading && !me.data) return <div className="ums"><main className="ums-main"><Loading /></main></div>;
  if (me.error) return <div className="ums"><main className="ums-main"><ErrorBox error={me.error} /></main></div>;
  const user = me.data;
  const nav = user.isStaff
    ? [['/app', 'nav_dashboard'], ['/app/residents', 'nav_residents'], ['/app/leaders', 'nav_leaders'],
      ['/app/handovers', 'nav_handovers'], ['/app/duplicates', 'nav_duplicates'], ['/app/password-resets', 'nav_resets'], ['/app/my-leaders', 'nav_my_leaders'], ['/app/notifications', 'nav_notifications']]
    : [['/app/my-leaders', 'nav_my_leaders']];
  let page = null;
  for (const [pattern, Comp] of ROUTES) {
    const params = match(pattern, path);
    if (params) { page = <Comp params={params} me={user} reloadMe={me.reload} />; break; }
  }
  if (!user.isStaff && (path === '/app' || path === '/app/')) page = <MyLeaders me={user} />;
  const area = user.unit.length ? user.unit[user.unit.length - 1] : null;
  return (
    <div className="ums">
      <header className="ums-top">
        <Link to="/app" className="ums-brand">UMS</Link>
        <span className="ums-who">{user.username} · {user.role}{area ? ` · ${area.name_rw} ${area.name}` : ''}</span>
        <span className="ums-spacer" />
        <button type="button" className="ums-link" onClick={() => setLang(getLang() === 'rw' ? 'en' : 'rw')}>{getLang() === 'rw' ? 'English' : 'Kinyarwanda'}</button>
        {LEGACY_HOME[user.role] && <a className="ums-link" href={LEGACY_HOME[user.role]}>{t('legacy')}</a>}
        <Link to="/app/password" className="ums-link">{t('change_password')}</Link>
        <a className="ums-link" href="/Logout">{t('logout')}</a>
      </header>
      <nav className="ums-nav">
        {nav.map(([to, key]) => <Link key={to} to={to} className={(to === '/app' ? path === '/app' : path.startsWith(to)) ? 'active' : ''}>{t(key)}</Link>)}
      </nav>
      <main className="ums-main">{page || <p>404</p>}</main>
    </div>
  );
}
