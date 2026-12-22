// Presentation helpers (pure).
const dtf = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
const df = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });

export function formatDateTime(v) {
  if (!v) return '—';
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? '—' : dtf.format(d);
}
export function formatDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? '—' : df.format(d);
}

export const fullName = (o) => (o ? `${o.first_name || ''} ${o.last_name || ''}`.trim() : '');
export const humanize = (code) => String(code || '').toLowerCase().replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

/** Badge tone of a status. `kind` separates statuses that share a word but mean different things. */
const TONES = {
  account: { ACTIVE: 'success', INACTIVE: 'secondary', SUSPENDED: 'danger' },
  approval: { PENDING: 'warning', APPROVED: 'success', REJECTED: 'danger' },
  election: { DRAFT: 'secondary', SCHEDULED: 'info', OPEN: 'success', CLOSED: 'warning', RESULTS_APPROVED: 'success', SUSPENDED: 'danger', INVALIDATED: 'danger' },
  incident: { REPORTED: 'info', UNDER_REVIEW: 'info', INVESTIGATING: 'primary', ESCALATED: 'danger', RESOLVED: 'success', CLOSED: 'secondary' },
  candidate: { APPLIED: 'warning', APPROVED: 'success', REJECTED: 'danger' },
  verification: { VERIFIED: 'success', NOT_VERIFIED: 'danger', INCONCLUSIVE: 'warning' },
};
export const toneOf = (kind, status) => (TONES[kind] && TONES[kind][status]) || 'secondary';

export const ELECTION_STATUS_LABEL = { RESULTS_APPROVED: 'Results approved', CLOSED: 'Closed – awaiting review' };
export const statusLabel = (kind, s) => (kind === 'election' && ELECTION_STATUS_LABEL[s]) || humanize(s);

export const APPROVAL_TYPE_LABEL = { LEADER_SUSPENSION: 'Leader suspension', LEADER_REACTIVATION: 'Leader reactivation' };
export const approvalTypeLabel = (t) => APPROVAL_TYPE_LABEL[t] || humanize(t);

/** Audit action codes are machine names; show them readable but keep the code searchable. */
export const actionLabel = (a) => humanize(a);

/** Converts a <input type="datetime-local"> value (local time) to an ISO string, or '' when empty/invalid. */
export function localToIso(v) {
  if (!v) return '';
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString();
}
/** ISO string -> value for <input type="datetime-local"> in local time. */
export function isoToLocal(v) {
  if (!v) return '';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** Key/value rows <-> object for the free-form eligibility criteria. Values that parse as JSON scalars keep their type. */
export function rowsToObject(rows) {
  const out = {};
  for (const { key, value } of rows) {
    const k = String(key || '').trim();
    if (!k) continue;
    const raw = String(value ?? '').trim();
    try { const parsed = JSON.parse(raw); out[k] = ['number', 'boolean'].includes(typeof parsed) ? parsed : raw; } catch (_) { out[k] = raw; }
  }
  return out;
}
export const objectToRows = (obj) => Object.entries(obj || {}).map(([key, value]) => ({ key, value: typeof value === 'string' ? value : JSON.stringify(value) }));

/** One evidence reference per non-empty line, trimmed. */
export const linesToList = (text) => String(text || '').split('\n').map((l) => l.trim()).filter(Boolean);

/** Random password that satisfies the server policy (>= 10 characters, letters and digits). */
export function generatePassword(rand = (n) => crypto.getRandomValues(new Uint32Array(n))) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const nums = rand(14);
  let pw = '';
  for (let i = 0; i < 14; i += 1) pw += chars[nums[i] % chars.length];
  return `${pw.slice(0, 7)}${2 + (nums[0] % 8)}${pw.slice(7)}Q`;
}

/** Client-side mirror of the server's reason rule (min 5 characters) so users get feedback before submitting. */
export const REASON_MIN = 5;
export const reasonError = (v) => (String(v || '').trim().length < REASON_MIN ? `Please give a reason (at least ${REASON_MIN} characters)` : null);
