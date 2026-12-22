// Thin client for the UMS Admin API (same-origin, cookie session). Never logs request or response bodies.
export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details || null;
  }
}

let unauthorizedHandler = null;
/** Called (once per failing request) when the server answers 401 for anything but the login call. */
export const setUnauthorizedHandler = (fn) => { unauthorizedHandler = fn; };

export function buildQuery(query) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(query || {})) {
    if (v === undefined || v === null || v === '' || v === false) continue;
    p.set(k, String(v));
  }
  const s = p.toString();
  return s ? `?${s}` : '';
}

async function request(method, path, { query, body } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}${buildQuery(query)}`, {
      method,
      credentials: 'same-origin',
      headers: { accept: 'application/json', ...(body !== undefined ? { 'content-type': 'application/json' } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body) });
  } catch (_) {
    throw new ApiError(0, 'NETWORK', 'The server could not be reached. Check your connection and try again.');
  }
  let json = null;
  try { json = await res.json(); } catch (_) { /* non-JSON body */ }
  if (res.ok) return json;
  const e = (json && json.error) || {};
  const err = new ApiError(res.status, e.code || 'ERROR', typeof e === 'string' ? e : (e.message || `Request failed (${res.status})`), e.details);
  if (res.status === 401 && path !== '/auth/login' && unauthorizedHandler) unauthorizedHandler(err);
  throw err;
}

export const api = {
  get: (path, query) => request('GET', path, { query }),
  post: (path, body = {}) => request('POST', path, { body }),
  patch: (path, body = {}) => request('PATCH', path, { body }),
  put: (path, body = {}) => request('PUT', path, { body }),
};

/** Field-level messages ({ field: message }) of a validation error, otherwise {}. */
export const fieldErrors = (err) => (err instanceof ApiError && err.status === 422 && err.details ? err.details : {});

/** Human readable message for any thrown value. */
export function errorMessage(err) {
  if (!(err instanceof ApiError)) return 'Something went wrong. Please try again.';
  if (err.status === 403) return err.message || 'You do not have permission to do this.';
  if (err.status === 422) return 'Please correct the highlighted fields.';
  return err.message;
}
