import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../admin/admin.css';
import './akagali.css';
import { api, setUnauthorizedHandler } from '../admin/lib/api.js';
import { AuthCtx, Link, RouterProvider, ToastProvider, useRouter } from '../admin/lib/hooks.jsx';
import { Alert, Button, Empty, ErrorState, Icon, Loading } from '../admin/components/ui.jsx';
import { NAV, canUsePortal, matchRoute } from './lib/routes.js';
import { PortalCtx } from './portal.js';
import { useT } from '../lib/i18n.js';
import LangToggle from '../lib/LangToggle.jsx';
import T from '../lib/T.jsx';

const pages = {
  dashboard: lazy(() => import('./pages/Dashboard.jsx')),
  komite: lazy(() => import('./pages/Komite.jsx')),
  umudugudu: lazy(() => import('./pages/Umudugudu.jsx')), 'umudugudu-detail': lazy(() => import('./pages/VillageDetail.jsx')),
  residents: lazy(() => import('./pages/Residents.jsx')),
  activities: lazy(() => import('./pages/Activities.jsx')),
  contributions: lazy(() => import('./pages/Contributions.jsx')),
  infrastructure: lazy(() => import('./pages/Infrastructure.jsx')),
  relocations: lazy(() => import('./pages/Relocations.jsx')),
  reports: lazy(() => import('./pages/Reports.jsx')),
  notifications: lazy(() => import('./pages/Notifications.jsx')),
  profile: lazy(() => import('../admin/pages/Profile.jsx')),
  settings: lazy(() => import('./pages/Settings.jsx')),
};

function Shell({ me, unread, onLogout, theme, toggleTheme }) {
  const t = useT();
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  const match = matchRoute(pathname);
  const Page = match ? pages[match.route.key] : null;
  const name = `${me.first_name} ${me.last_name}`.trim();
  const area = me.roles.filter((r) => r.role === 'AKAGALI_LEADER').map((r) => `Akagali ${r.scope_id}`).join(', ');
  return (
    <div className="adm" data-theme={theme}>
      <div className="adm-shell">
        <aside className={`adm-sidebar${open ? ' open' : ''}`} aria-label={t('Akagali Leader menu')}>
          <div className="adm-brand"><span className="logo">U</span><span>UMS<span className="akg-brand-sub">{t('Akagali Leader')}</span></span></div>
          <nav className="adm-nav">
            {NAV.map((n) => (
              <Link key={n.key} to={n.to} aria-current={match && match.route.nav === n.key ? 'page' : undefined}>
                <Icon name={n.icon} />{t(n.label)}{n.key === 'notifications' && unread > 0 && <span className="akg-badge" aria-label={t('{n} unread', { n: unread })}>{unread}</span>}
              </Link>))}
          </nav>
        </aside>
        <div className={`adm-scrim${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
        <div className="adm-main">
          <header className="adm-topbar">
            <button className="adm-btn secondary sm adm-burger" aria-label={t('Open menu')} onClick={() => setOpen(true)}><Icon name="menu" /></button>
            <span className="grow" />
            <LangToggle />
            <button className="adm-btn secondary sm" onClick={toggleTheme} aria-label={t('Switch light/dark theme')}><Icon name="moon" /></button>
            <Link to="/akagali/profile" style={{ textAlign: 'right', lineHeight: 1.2 }}><strong>{name}</strong><br /><span className="adm-muted adm-small">{t('Akagali Leader')}{area ? ` · ${area}` : ''}</span></Link>
            <Button variant="secondary" size="sm" onClick={onLogout}><Icon name="logout" /> {t('Sign out')}</Button>
          </header>
          <main className="adm-content">
            {me.must_change_password && <Alert tone="warning">{t('Your password was set by an administrator. Please')} <Link to="/akagali/profile">{t('change it')}</Link> {t('now.')}</Alert>}
            <Suspense fallback={<Loading />}>
              {!match ? <Empty title="Page not found">{t('This page does not exist.')} <Link to="/akagali">{t('Go to the dashboard')}</Link></Empty> : <Page key={pathname} route={match.route} params={match.params} />}
            </Suspense>
          </main>
        </div>
      </div>
    </div>);
}

function Gate() {
  const [state, setState] = useState({ status: 'loading', me: null, structure: null, error: null });
  const [unread, setUnread] = useState(0);
  const [theme, setTheme] = useState(() => localStorage.getItem('ums-admin-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  const refreshUnread = useCallback(async () => {
    try { setUnread((await api.get('/akagali/notifications', { unread: true, limit: 1 })).unread || 0); } catch (_) { /* badge only */ }
  }, []);
  const load = useCallback(async () => {
    try {
      const me = (await api.get('/auth/me')).data;
      if (!canUsePortal(me)) { setState({ status: 'denied', me, structure: null, error: null }); return; }
      const structure = (await api.get('/akagali/structure')).data;
      setState({ status: 'in', me, structure, error: null });
      refreshUnread();
    } catch (e) { setState(e.status === 401 ? { status: 'out', me: null, structure: null, error: null } : { status: 'error', me: null, structure: null, error: e }); }
  }, [refreshUnread]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { setUnauthorizedHandler(() => setState({ status: 'out', me: null, structure: null, error: null })); return () => setUnauthorizedHandler(null); }, []);
  // one sign-in form for everybody
  useEffect(() => { if (state.status === 'out') window.location.replace('/Login'); }, [state.status]);
  const ctx = useMemo(() => ({ structure: state.structure, unread, refreshUnread }), [state.structure, unread, refreshUnread]);

  if (state.status === 'loading' || state.status === 'out') return <div className="adm"><Loading label={state.status === 'out' ? 'Redirecting to the sign-in page…' : 'Loading…'} /></div>;
  if (state.status === 'error') return <div className="adm"><div className="adm-content"><ErrorState error={state.error} onRetry={load} /></div></div>;
  if (state.status === 'denied') {
    return (
      <div className="adm"><div className="adm-content"><Empty title="This portal is for Akagali Leaders">
        <T>Your account does not have access to the Akagali Leader portal.</T> <a href="/admin"><T>Go to the administration area</T></a> <T>or</T> <a href="/Login"><T>sign in with another account</T></a>.</Empty></div></div>);
  }
  const logout = async () => { try { await api.post('/auth/logout'); } catch (_) { /* session may already be gone */ } window.location.replace('/Login'); };
  const toggleTheme = () => { const t = theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('ums-admin-theme', t); setTheme(t); };
  return (
    <AuthCtx.Provider value={{ me: state.me, refresh: load }}>
      <PortalCtx.Provider value={ctx}><Shell me={state.me} unread={unread} onLogout={logout} theme={theme} toggleTheme={toggleTheme} /></PortalCtx.Provider>
    </AuthCtx.Provider>);
}

export function mountAkagali() {
  document.title = 'UMS Akagali Leader';
  const el = document.getElementById('root');
  el.style.visibility = 'visible';
  createRoot(el).render(<RouterProvider><ToastProvider><Gate /></ToastProvider></RouterProvider>);
}
