import React, { useLayoutEffect } from 'react';
import { guardLegacyNationalIds } from './lib/nationalId.js';
import { createRoot } from 'react-dom/client';
import { routes, missingViews } from './routes.generated.js';
import CiErrorPage from './CiErrorPage.jsx';
import { runPageScripts, takeStashedResult, apiPathFor } from './runtime/php.jsx';

const THEMED_CONTROLLERS = new Set(['isibo', 'family', 'home']);

const manual = import.meta.glob('./views-manual/**/*.jsx');
const generated = import.meta.glob('./views/**/*.jsx');

const loadView = async (name) => {
  const loader = manual[`./views-manual/${name}.jsx`] || generated[`./views/${name}.jsx`];
  if (!loader) throw new Error(`view ${name} not found`);
  return (await loader()).default;
};

/** CodeIgniter's URL routing: /controller/method/arg1/arg2  (default controller "home", default method "index") */
function resolve(pathname) {
  const segs = pathname.split('/').filter(Boolean).map(decodeURIComponent);
  const controller = (segs[0] || 'home').toLowerCase();
  const method = (segs[1] || 'index').toLowerCase();
  const route = routes[controller] && routes[controller][method];
  return route ? { controller, method, route } : null;
}

/** link from the legacy pages to the upgraded pages (/app); styled inline because app.css loads only under /app */
const LINK_STYLE = { position: 'fixed', right: 16, bottom: 16, zIndex: 9999, background: '#1f5fbf', color: '#fff', padding: '8px 14px',
  borderRadius: 999, font: '600 14px system-ui, sans-serif', textDecoration: 'none', boxShadow: '0 2px 8px rgba(0,0,0,.2)' };
function UpgradeLink({ session }) {
  if (!session || session.userid == null) return null;
  const family = session.leader_id != null;
  return (
    <>
      {!family && <a href="/app/notifications" style={{ ...LINK_STYLE, bottom: 62, background: '#0e7c66' }}>Amakuru</a>}
      <a href={family ? '/app/my-leaders' : '/app'} style={LINK_STYLE}>{family ? 'Abayobozi banjye' : 'UMS+'}</a>
    </>);
}

function Page({ views, comps, data, session, get }) {
  useLayoutEffect(() => { runPageScripts(); }, []);
  // header -> sidebar -> page -> footer: elements left open by a view (e.g. the main container <div>) enclose the next views
  let el = null;
  for (let i = comps.length - 1; i >= 0; i--) { const V = comps[i]; el = <V key={views[i]} $d={data} $s={session} $get={get}>{el}</V>; }
  return <>{el}<UpgradeLink session={session} /></>;
}

async function boot() {
  const root = createRoot(document.getElementById('root'));
  const render = (el) => { if (!(el && el.type === Page)) document.getElementById('root').style.visibility = 'visible'; root.render(el); };
  const notFound = () => render(<CiErrorPage heading="404 Page Not Found" message="The page you requested was not found." title="404 Page Not Found" />);

  const { pathname, search } = window.location;
  // /admin/* is the hand-written Admin application (src/admin); every other URL keeps using the CodeIgniter-style routing below
  if (pathname === '/admin' || pathname.startsWith('/admin/')) { (await import('./admin/index.jsx')).mountAdmin(); return undefined; }
  // /akagali/* is the hand-written Akagali Leader portal (src/akagali)
  if (pathname === '/akagali' || pathname.startsWith('/akagali/')) { (await import('./akagali/index.jsx')).mountAkagali(); return undefined; }
  // forgot password (public, linked from the login page)
  if (pathname === '/password-reset') {
    const { default: PasswordReset } = await import('./app/public/PasswordReset.jsx');
    return render(<PasswordReset />);
  }
  // upgraded pages (hand-written React, JSON API /api/v1)
  if (pathname === '/app' || pathname.startsWith('/app/')) {
    const { default: App } = await import('./app/App.jsx');
    return render(<App />);
  }
  guardLegacyNationalIds();   // National ID inputs of the generated pages accept 16 digits only
  const target = resolve(pathname);
  if (!target) return notFound();

  let result = takeStashedResult(pathname);          // page produced by a form POST (see PhpForm)
  if (!result) {
    const res = await fetch(apiPathFor(pathname), { credentials: 'same-origin' });
    result = await res.json();
    if (res.status === 404) return notFound();
  }
  if (result.error !== undefined) {
    return render(<CiErrorPage heading={result.dbError ? 'A Database Error Occurred' : 'An Error Was Encountered'} message={result.error} />);
  }
  if (result.redirect !== undefined && !result.data) {
    if (result.alert) window.alert(result.alert);
    window.location.replace(result.redirect);
    return undefined;
  }
  if (result.blank) return render(<></>);

  const bad = target.route.views.find((v) => missingViews.includes(v));
  if (bad) return render(<CiErrorPage heading="An Error Was Encountered" message={`Unable to load the requested file: ${bad}.php`} />);

  // UMURYANGO theme: only for the Isibo pages and the Family pages ("home" is the Family dashboard at "/")
  if (THEMED_CONTROLLERS.has(target.controller)) {
    await import('./theme/umuryango.css');
    document.documentElement.classList.add('ums-theme');
  }

  const comps = await Promise.all(target.route.views.map(loadView));
  const get = Object.fromEntries(new URLSearchParams(search));
  return render(<Page views={target.route.views} comps={comps} data={result.data || {}} session={result.session || {}} get={get} />);
}

boot();
