// The server decides everything; these helpers only decide what the interface SHOWS, based on /api/auth/me.
export const can = (me, ...perms) => Boolean(me && perms.some((p) => me.permissions.includes(p)));
export const hasRole = (me, role) => Boolean(me && me.roles.some((r) => r.role === role));

export const ROLE_LABEL = {
  SENIOR_ADMIN: 'Senior Admin', ADMIN: 'Admin', AKAGALI_LEADER: 'Akagali Leader', ISIBO_LEADER: 'Isibo Leader',
  CHECKING_STAFF: 'Checking Team Staff', CHECKING_SUPERVISOR: 'Checking Team Supervisor' };

export const RESPONSIBILITY_LABEL = {
  CANDIDATE_VERIFICATION: 'Candidate verification', VOTER_AUDIT: 'Voter audit', VOTE_AUDIT: 'Vote audit',
  ELECTION_MONITORING: 'Election monitoring', INCIDENT_REPORTING: 'Incident reporting', INCIDENT_REVIEW: 'Incident review' };

/** Who may act on an approval request (mirrors the server rule; the server still decides). */
export function canDecideApproval(me, req) {
  if (!me || !req || req.status !== 'PENDING') return false;
  if (req.requested_by.user_id === me.user_id) return false;
  return me.permissions.includes(req.approver.permission);
}

export const NAV = [
  { key: 'dashboard', label: 'Dashboard', to: '/admin', icon: 'home', perms: ['dashboard.read'] },
  { key: 'akagali', label: 'Akagali Leaders', to: '/admin/akagali-leaders', icon: 'users', perms: ['leader.read'] },
  { key: 'isibo', label: 'Isibo Leaders', to: '/admin/isibo-leaders', icon: 'user', perms: ['leader.read'] },
  { key: 'approvals', label: 'Approval Requests', to: '/admin/approvals', icon: 'check', perms: ['approval.read', 'leader.suspension.request', 'leader.suspension.decide', 'leader.suspension.decide_senior'] },
  { key: 'team', label: 'Checking Team', to: '/admin/checking-team', icon: 'shield', perms: ['staff.read'] },
  { key: 'elections', label: 'Election Management', to: '/admin/elections', icon: 'vote', perms: ['election.read', 'ELECTION_MONITORING', 'CANDIDATE_VERIFICATION', 'VOTE_AUDIT', 'VOTER_AUDIT'] },
  { key: 'review', label: 'Election Review', to: '/admin/election-review', icon: 'clipboard', perms: ['election.report.read', 'election.integrity.read', 'election.results.approve', 'VOTE_AUDIT', 'VOTER_AUDIT'] },
  { key: 'incidents', label: 'Incidents & Investigations', to: '/admin/incidents', icon: 'alert', perms: ['incident.read_all', 'INCIDENT_REPORTING', 'INCIDENT_REVIEW'] },
  { key: 'reports', label: 'Reports', to: '/admin/reports', icon: 'chart', perms: ['dashboard.read'] },
  { key: 'audit', label: 'Audit Logs', to: '/admin/audit-logs', icon: 'list', perms: ['audit.read'] },
  { key: 'settings', label: 'Settings', to: '/admin/settings', icon: 'gear', perms: [] },
  { key: 'profile', label: 'My Profile', to: '/admin/profile', icon: 'user-circle', perms: [] },
];

export const visibleNav = (me) => NAV.filter((n) => n.perms.length === 0 || can(me, ...n.perms));
/** Where to send a signed-in user who opens /admin: the dashboard if allowed, otherwise the first allowed section. */
export const landingPath = (me) => (visibleNav(me)[0] || { to: '/admin/profile' }).to;
