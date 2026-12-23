// Route table + matcher (pure, no React) for the /admin section.
export const ROUTES = [
  { key: 'login', pattern: '/admin/login', nav: null },
  { key: 'dashboard', pattern: '/admin', nav: 'dashboard' },
  { key: 'akagali-list', pattern: '/admin/akagali-leaders', nav: 'akagali', kind: 'AKAGALI_LEADER' },
  { key: 'akagali-new', pattern: '/admin/akagali-leaders/new', nav: 'akagali', kind: 'AKAGALI_LEADER' },
  { key: 'akagali-detail', pattern: '/admin/akagali-leaders/:id', nav: 'akagali', kind: 'AKAGALI_LEADER' },
  { key: 'isibo-list', pattern: '/admin/isibo-leaders', nav: 'isibo', kind: 'ISIBO_LEADER' },
  { key: 'isibo-new', pattern: '/admin/isibo-leaders/new', nav: 'isibo', kind: 'ISIBO_LEADER' },
  { key: 'isibo-detail', pattern: '/admin/isibo-leaders/:id', nav: 'isibo', kind: 'ISIBO_LEADER' },
  { key: 'approvals', pattern: '/admin/approvals', nav: 'approvals' },
  { key: 'approval-detail', pattern: '/admin/approvals/:id', nav: 'approvals' },
  { key: 'team', pattern: '/admin/checking-team', nav: 'team' },
  { key: 'team-new', pattern: '/admin/checking-team/new', nav: 'team' },
  { key: 'team-detail', pattern: '/admin/checking-team/:id', nav: 'team' },
  { key: 'elections', pattern: '/admin/elections', nav: 'elections' },
  { key: 'election-new', pattern: '/admin/elections/new', nav: 'elections' },
  { key: 'election-detail', pattern: '/admin/elections/:id', nav: 'elections' },
  { key: 'review', pattern: '/admin/election-review', nav: 'review' },
  { key: 'review-detail', pattern: '/admin/election-review/:id', nav: 'review' },
  { key: 'incidents', pattern: '/admin/incidents', nav: 'incidents' },
  { key: 'incident-new', pattern: '/admin/incidents/new', nav: 'incidents' },
  { key: 'incident-detail', pattern: '/admin/incidents/:id', nav: 'incidents' },
  { key: 'reports', pattern: '/admin/reports', nav: 'reports' },
  { key: 'audit', pattern: '/admin/audit-logs', nav: 'audit' },
  { key: 'settings', pattern: '/admin/settings', nav: 'settings' },
  { key: 'profile', pattern: '/admin/profile', nav: 'profile' },
];

const split = (p) => p.split('/').filter(Boolean);

/** Returns { route, params } or null. Literal segments beat ':param' segments; ids must be positive integers. */
export function matchRoute(pathname) {
  const path = split(pathname);
  let best = null;
  for (const route of ROUTES) {
    const pat = split(route.pattern);
    if (pat.length !== path.length) continue;
    const params = {};
    let ok = true;
    let literal = 0;
    for (let i = 0; i < pat.length && ok; i += 1) {
      if (pat[i].startsWith(':')) {
        if (!/^\d{1,9}$/.test(path[i]) || Number(path[i]) < 1) ok = false; else params[pat[i].slice(1)] = Number(path[i]);
      } else if (pat[i] === path[i]) literal += 1; else ok = false;
    }
    if (ok && (!best || literal > best.literal)) best = { route, params, literal };
  }
  return best ? { route: best.route, params: best.params } : null;
}
