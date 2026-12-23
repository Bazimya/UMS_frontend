import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './admin.css';
import { api, setUnauthorizedHandler } from './lib/api.js';
import { AuthCtx, Link, RouterProvider, ToastProvider, useRouter } from './lib/hooks.jsx';
import { landingPath, visibleNav, ROLE_LABEL } from './lib/permissions.js';
import { Button, ErrorState, Icon, Loading, Alert, Empty } from './components/ui.jsx';
import Login from './pages/Login.jsx';

const pages = {
  dashboard: lazy(() => import('./pages/Dashboard.jsx')),
  'akagali-list': lazy(() => import('./pages/Leaders.jsx')), 'isibo-list': lazy(() => import('./pages/Leaders.jsx')),
  'akagali-new': lazy(() => import('./pages/LeaderForm.jsx')), 'isibo-new': lazy(() => import('./pages/LeaderForm.jsx')),
  'akagali-detail': lazy(() => import('./pages/LeaderDetail.jsx')), 'isibo-detail': lazy(() => import('./pages/LeaderDetail.jsx')),
  approvals: lazy(() => import('./pages/Approvals.jsx')), 'approval-detail': lazy(() => import('./pages/ApprovalDetail.jsx')),
  team: lazy(() => import('./pages/CheckingTeam.jsx')), 'team-new': lazy(() => import('./pages/StaffForm.jsx')), 'team-detail': lazy(() => import('./pages/StaffDetail.jsx')),
  elections: lazy(() => import('./pages/Elections.jsx')), 'election-new': lazy(() => import('./pages/ElectionForm.jsx')), 'election-detail': lazy(() => import('./pages/ElectionDetail.jsx')),
  review: lazy(() => import('./pages/ElectionReview.jsx')), 'review-detail': lazy(() => import('./pages/ElectionReviewDetail.jsx')),
  incidents: lazy(() => import('./pages/Incidents.jsx')), 'incident-new': lazy(() => import('./pages/IncidentForm.jsx')), 'incident-detail': lazy(() => import('./pages/IncidentDetail.jsx')),
  reports: lazy(() => import('./pages/Reports.jsx')), audit: lazy(() => import('./pages/AuditLogs.jsx')),
  settings: lazy(() => import('./pages/Settings.jsx')), profile: lazy(() => import('./pages/Profile.jsx')),
};

function Shell({ me, onLogout }) {
  const { match, pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('ums-admin-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  useEffect(() => { setOpen(false); }, [pathname]);
  const toggle = () => { const t = theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('ums-admin-theme', t); setTheme(t); };
  const nav = visibleNav(me);
  const Page = match ? pages[match.route.key] : null;
  const allowed = match && (!match.route.nav || nav.some((n) => n.key === match.route.nav));
  const name = `${me.first_name} ${me.last_name}`.trim();
  return (
    <div className="adm" data-theme={theme}>
      <div className="adm-shell">
        <aside className={`adm-sidebar${open ? ' open' : ''}`} aria-label="Administration menu">
          <div className="adm-brand"><span className="logo">U</span>UMS Admin</div>
          <nav className="adm-nav">
            {nav.map((n) => (
              <Link key={n.key} to={n.to} aria-current={match && match.route.nav === n.key ? 'page' : undefined}><Icon name={n.icon} />{n.label}</Link>))}
          </nav>
        </aside>
        <div className={`adm-scrim${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
        <div className="adm-main">
          <header className="adm-topbar">
            <button className="adm-btn secondary sm adm-burger" aria-label="Open menu" onClick={() => setOpen(true)}><Icon name="menu" /></button>
            <span className="grow" />
            <button className="adm-btn secondary sm" onClick={toggle} aria-label="Switch light/dark theme"><Icon name="moon" /></button>
            <Link to="/admin/profile" style={{ textAlign: 'right', lineHeight: 1.2 }}>
              <strong>{name}</strong><br /><span className="adm-muted adm-small">{me.roles.map((r) => ROLE_LABEL[r.role] || r.role).join(', ')}</span>
            </Link>
            <Button variant="secondary" size="sm" onClick={onLogout}><Icon name="logout" /> Sign out</Button>
          </header>
          <main className="adm-content">
            {me.must_change_password && <Alert tone="warning">Your password was set by an administrator. Please <Link to="/admin/profile">change it</Link> now.</Alert>}
            <Suspense fallback={<Loading />}>
              {!match ? <Empty title="Page not found">This administration page does not exist. <Link to={landingPath(me)}>Go to the start page</Link></Empty>
                : !allowed ? <ErrorState error={{ status: 403, message: 'Your account has no access to this section.' }} />
                  : <Page key={pathname} route={match.route} params={match.params} />}
            </Suspense>
          </main>
        </div>
      </div>
    </div>);
}

function Gate() {
  const { match, navigate, pathname } = useRouter();
  const [state, setState] = useState({ status: 'loading', me: null, expired: false, error: null });

  const load = useCallback(async () => {
    try { const r = await api.get('/auth/me'); setState({ status: 'in', me: r.data, expired: false, error: null }); }
    catch (e) { setState(e.status === 401 ? { status: 'out', me: null, expired: false, error: null } : { status: 'error', me: null, expired: false, error: e }); }
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { setUnauthorizedHandler(() => setState({ status: 'out', me: null, expired: true, error: null })); return () => setUnauthorizedHandler(null); }, []);
  useEffect(() => {
    if (state.status === 'out' && pathname !== '/admin/login') navigate(`/admin/login${pathname !== '/admin' ? `?next=${encodeURIComponent(pathname)}` : ''}`, { replace: true });
    if (state.status === 'in' && (pathname === '/admin/login' || (match && match.route.key === 'dashboard' && !visibleNav(state.me).some((n) => n.key === 'dashboard')))) {
      navigate(landingPath(state.me), { replace: true });
    }
  }, [state, pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  if (state.status === 'loading') return <div className="adm"><Loading label="Loading…" /></div>;
  if (state.status === 'error') return <div className="adm"><div className="adm-content"><ErrorState error={state.error} onRetry={load} /></div></div>;
  if (state.status === 'out') {
    return <Login expired={state.expired} onSignedIn={(me) => { const next = new URLSearchParams(window.location.search).get('next'); setState({ status: 'in', me, expired: false, error: null }); navigate(next && next.startsWith('/admin') ? next : landingPath(me), { replace: true }); }} />;
  }
  const logout = async () => { try { await api.post('/auth/logout'); } catch (_) { /* session may already be gone */ } setState({ status: 'out', me: null, expired: false, error: null }); };
  return (
    <AuthCtx.Provider value={{ me: state.me, refresh: load }}>
      <Shell me={state.me} onLogout={logout} />
    </AuthCtx.Provider>);
}

export function mountAdmin() {
  document.title = 'UMS Admin';
  const el = document.getElementById('root');
  el.style.visibility = 'visible';
  createRoot(el).render(<RouterProvider><ToastProvider><Gate /></ToastProvider></RouterProvider>);
}
