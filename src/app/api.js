// Client for the /api/v1 JSON API (same session cookie as the legacy pages).
export class ApiError extends Error {
  constructor(status, body) {
    super((body && body.error && body.error.message) || `HTTP ${status}`);
    this.status = status; this.code = body && body.error && body.error.code; this.details = body && body.error && body.error.details;
  }
}
async function call(method, path, body) {
  const res = await fetch('/api/v1' + path, {
    method, credentials: 'same-origin',
    headers: { 'X-UMS-Client': '1', ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  let json = null;
  try { json = await res.json(); } catch { /* empty body */ }
  if (res.status === 401) { window.location.assign('/Login'); throw new ApiError(401, json); }
  if (!res.ok) throw new ApiError(res.status, json);
  return json ? json.data : null;
}
export const api = {
  get: (p) => call('GET', p), post: (p, b = {}) => call('POST', p, b), patch: (p, b) => call('PATCH', p, b),
};
export const qs = (o) => {
  const e = Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== '');
  return e.length ? '?' + new URLSearchParams(e).toString() : '';
};
