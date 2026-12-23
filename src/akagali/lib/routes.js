// Route table and navigation of the Akagali Leader portal (pure, no React: unit tested).
export const NAV = [
  { key: 'dashboard', label: 'Dashboard', to: '/akagali', icon: 'home' },
  { key: 'komite', label: 'Komite Nyobozi', to: '/akagali/komite', icon: 'users' },
  { key: 'umudugudu', label: 'Umudugudu', to: '/akagali/umudugudu', icon: 'shield' },
  { key: 'residents', label: 'Residents & Households', to: '/akagali/residents', icon: 'user' },
  { key: 'activities', label: 'Community Activities', to: '/akagali/activities', icon: 'check' },
  { key: 'contributions', label: 'Contributions', to: '/akagali/contributions', icon: 'chart' },
  { key: 'infrastructure', label: 'Infrastructure', to: '/akagali/infrastructure', icon: 'clipboard' },
  { key: 'relocations', label: 'Relocations', to: '/akagali/relocations', icon: 'vote' },
  { key: 'reports', label: 'Reports', to: '/akagali/reports', icon: 'list' },
  { key: 'notifications', label: 'Notifications', to: '/akagali/notifications', icon: 'alert' },
  { key: 'profile', label: 'Profile', to: '/akagali/profile', icon: 'user-circle' },
  { key: 'settings', label: 'Settings', to: '/akagali/settings', icon: 'gear' },
];

export const ROUTES = [
  ...NAV.map((n) => ({ key: n.key, pattern: n.to, nav: n.key })),
  { key: 'umudugudu-detail', pattern: '/akagali/umudugudu/:code', nav: 'umudugudu' },
];

const split = (p) => p.split('/').filter(Boolean);

/** { route, params } or null. Literal segments beat ':param'; params must be positive integers. */
export function matchRoute(pathname) {
  const path = split(pathname.replace(/\/+$/, '') || '/');
  let best = null;
  for (const route of ROUTES) {
    const pat = split(route.pattern);
    if (pat.length !== path.length) continue;
    const params = {};
    let ok = true; let literals = 0;
    for (let i = 0; i < pat.length && ok; i++) {
      if (pat[i].startsWith(':')) { if (!/^[1-9]\d{0,8}$/.test(path[i])) ok = false; else params[pat[i].slice(1)] = Number(path[i]); }
      else if (pat[i] === path[i]) literals += 1; else ok = false;
    }
    if (ok && (!best || literals > best.literals)) best = { route, params, literals };
  }
  return best ? { route: best.route, params: best.params } : null;
}

/** Only an account holding the portal permission may use the portal. */
export const canUsePortal = (me) => Boolean(me && Array.isArray(me.permissions) && me.permissions.includes('akagali.portal'));
export const can = (me, perm) => Boolean(me && me.permissions && me.permissions.includes(perm));

export const POSITION_LABEL = { Admin: 'Umudugudu Leader', Imibereho: 'Imibereho myiza', Iterambere: 'Iterambere', Umutekano: 'Umutekano' };
export const positionLabel = (p) => POSITION_LABEL[p] || p;

export const PENDING_LABEL = { no_leader: 'No leader', leader_unverified: 'Leader not verified', duplicate_ids: 'Duplicate IDs', adults_without_id: 'Adults without ID' };
export const money = (n) => `${Math.round(Number(n) || 0).toLocaleString('en-US')} RWF`;
