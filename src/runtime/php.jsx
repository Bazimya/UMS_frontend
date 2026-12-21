// Runtime helpers used by the React components generated from the CodeIgniter views.
// They reproduce the few PHP semantics the original templates relied on.
import React, { useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';

export const BASE = '/';

/** CodeIgniter URL -> API path of the controller method (the default controller / method are home / index) */
export const apiPathFor = (pathname) => {
  const segs = pathname.split('/').filter(Boolean);
  if (segs.length === 0) return '/api/page/home/index';
  return '/api/page/' + segs.join('/');
};

/** PHP string conversion used by echo / concatenation */
export const s = (v) => {
  if (v === null || v === undefined || v === false) return '';
  if (v === true) return '1';
  if (Array.isArray(v)) return 'Array';
  if (typeof v === 'object') return '';
  return String(v);
};

/** PHP `echo` prints the string as it is, so HTML stored in the database (e.g. '<p>text</p>') is rendered as HTML. */
export const h = (v) => {
  const t = s(v);
  return /[<&]/.test(t) ? <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: t }} /> : t;
};

/** PHP truthiness ("0", "", 0, null, false and [] are falsy) */
export const T = (v) => !(v === null || v === undefined || v === false || v === 0 || v === '' || v === '0' || (Array.isArray(v) && v.length === 0));
export const n = (v) => Number(v) || 0;
export const add = (a, b) => n(a) + n(b);
export const toInt = (v) => parseInt(v, 10) || 0;
export const arr = (v) => (Array.isArray(v) ? v : []);
export const ent = (v) => (Array.isArray(v) ? v.map((x, i) => [i, x]) : v && typeof v === 'object' ? Object.entries(v) : []);
export const count = (v) => (Array.isArray(v) ? v.length : v === null || v === undefined || v === false ? 0 : 1);
export const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const isNumeric = (v) => (typeof v === 'number') || (typeof v === 'string' && v.trim() !== '' && !Number.isNaN(Number(v)));
/** PHP 8 loose comparison (==) */
export const eq = (a, b) => {
  if (a === undefined) a = null;
  if (b === undefined) b = null;
  if (a === null || b === null) {
    const o = a === null ? b : a;
    if (o === null) return true;
    if (typeof o === 'string') return o === '';
    if (Array.isArray(o)) return o.length === 0;
    return !T(o);
  }
  if (typeof a === 'boolean' || typeof b === 'boolean') return T(a) === T(b);
  if (Array.isArray(a) || Array.isArray(b)) return false;
  if (isNumeric(a) && isNumeric(b)) return Number(a) === Number(b);
  if (typeof a === 'number' || typeof b === 'number') return String(a) === String(b);
  return a === b;
};

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** PHP date(); the original ran with the default timezone (UTC) */
export function phpDate(format, ts) {
  const d = ts === undefined || ts === null ? new Date() : new Date(Number(ts) * 1000);
  const pad = (x, l = 2) => String(x).padStart(l, '0');
  const h12 = d.getUTCHours() % 12 || 12;
  const map = {
    d: pad(d.getUTCDate()), j: d.getUTCDate(), D: DAYS[d.getUTCDay()].slice(0, 3), l: DAYS[d.getUTCDay()],
    m: pad(d.getUTCMonth() + 1), n: d.getUTCMonth() + 1, M: MONTHS[d.getUTCMonth()].slice(0, 3), F: MONTHS[d.getUTCMonth()],
    Y: String(d.getUTCFullYear()), y: String(d.getUTCFullYear()).slice(-2), H: pad(d.getUTCHours()), G: d.getUTCHours(),
    h: pad(h12), g: h12, i: pad(d.getUTCMinutes()), s: pad(d.getUTCSeconds()), A: d.getUTCHours() < 12 ? 'AM' : 'PM', a: d.getUTCHours() < 12 ? 'am' : 'pm',
  };
  let out = '';
  for (let i = 0; i < format.length; i++) {
    const c = format[i];
    if (c === '\\') { out += format[++i] || ''; continue; }
    out += c in map ? map[c] : c;
  }
  return out;
}
/** PHP strtotime() for the formats present in the data: ISO dates, and the app's own gmdate("l jFY h:i:s A") strings
 *  (e.g. 'Sunday 12December2021 01:12:45 PM'); anything else -> false, like PHP. Interpreted in UTC (PHP default timezone). */
export const strtotime = (str) => {
  const v = String(str ?? '').trim();
  let m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}):(\d{2}))?$/.exec(v);
  if (m) return Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)) / 1000);
  m = /^(?:[A-Za-z]+\s+)?(\d{1,2})\s*([A-Za-z]+)\s*(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([AaPp][Mm])?)?$/.exec(v);
  if (m) {
    const mi = MONTHS.findIndex((x) => x.toLowerCase().startsWith(m[2].toLowerCase().slice(0, 3)));
    if (mi < 0) return false;
    let h = +(m[4] || 0);
    if (m[7]) { const pm = m[7].toLowerCase() === 'pm'; if (h === 12) h = pm ? 12 : 0; else if (pm) h += 12; }
    return Math.floor(Date.UTC(+m[3], mi, +m[1], h, +(m[5] || 0), +(m[6] || 0)) / 1000);
  }
  return false;
};
export const numberFormat = (num, dec = 0, dp = '.', ts = ',') => {
  const fixed = Number(num || 0).toFixed(dec);
  let [i, f] = fixed.split('.');
  i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ts);
  return f ? i + dp + f : i;
};
export const strpos = (h, nd) => { const i = String(h).indexOf(nd); return i < 0 ? false : i; };
export const ucfirst = (v) => { const x = s(v); return x.charAt(0).toUpperCase() + x.slice(1); };
export const substr = (v, a, l) => (l === undefined ? s(v).substr(a) : s(v).substr(a, l));
export const inArray = (needle, hay) => arr(hay).some((x) => eq(x, needle));
export const implode = (g, a) => arr(a).join(g);
export const explode = (d, v) => s(v).split(d);
export const round = (v, p = 0) => { const f = 10 ** p; return Math.round(Number(v) * f) / f; };
export const printR = (v) => JSON.stringify(v);

/** CSS text -> React style object (for style attributes that contain PHP echoes) */
export function styleObj(str) {
  const o = {};
  for (const decl of String(str).split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim(); const v = decl.slice(i + 1).trim();
    if (!k) continue;
    o[k.startsWith('--') ? k : k.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v;
  }
  return o;
}

/** inline event handler attributes (onclick="history.back()") */
export const inl = (code) => function handler(e) {
  // eslint-disable-next-line no-new-func
  const r = new Function('event', code).call(e.currentTarget, e);
  if (r === false) e.preventDefault();
};

/* ------------------------------------------------------------------ <head> / <body> pieces of header.php */
export function Head({ children }) { return createPortal(children, document.head); }

export function BodyAttrs(props) {
  useLayoutEffect(() => {
    const prev = { cls: document.body.className };
    for (const [k, v] of Object.entries(props)) {
      if (k === 'className') document.body.className = v;
      else if (k === 'style') Object.assign(document.body.style, v);
      else document.body.setAttribute(k, v);
    }
    return () => { document.body.className = prev.cls; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ------------------------------------------------------------------ scripts */
/** Scripts of a CodeIgniter page ran in document order while the browser parsed it. Here they are rendered as inert
 *  placeholders and executed, in the same order, right after the page has been mounted (see runPageScripts). */
export function PhpScript({ src, code, type, crossOrigin, integrity }) {
  return <script type="text/x-ums-script" data-src={src} data-type={type} data-code={code} data-cross={crossOrigin} data-integrity={integrity} />;
}

/** the original document blocked rendering on its <link rel=stylesheet>; wait for them (max 8 s) before showing the page */
async function waitForStyles() {
  const links = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) => !l.sheet);
  await Promise.race([
    Promise.all(links.map((l) => new Promise((resolve) => { l.addEventListener('load', resolve); l.addEventListener('error', resolve); }))),
    new Promise((resolve) => setTimeout(resolve, 8000)),
  ]);
}

export async function runPageScripts() {
  await waitForStyles();
  const root = document.getElementById('root');
  if (root) root.style.visibility = 'visible';
  const holders = [...document.querySelectorAll('script[type="text/x-ums-script"]')];
  for (const h of holders) {
    const src = h.getAttribute('data-src');
    const code = h.getAttribute('data-code');
    const type = h.getAttribute('data-type');
    const el = document.createElement('script');
    if (type) el.type = type;
    try {
      if (src) {
        if (/\/assets\/js\/loader\.js(\?|$)/.test(src)) {            // loader.js removes #load_screen on window "load"
          document.getElementById('load_screen')?.remove();
          continue;
        }
        const cross = h.getAttribute('data-cross'); if (cross) el.crossOrigin = cross;
        el.async = false;
        await new Promise((resolve) => { el.onload = resolve; el.onerror = resolve; el.src = src; h.parentNode.insertBefore(el, h); });
      } else if (code) {
        el.text = code;
        h.parentNode.insertBefore(el, h);
      }
    } catch (e) { console.error('page script failed', src || '(inline)', e); }
  }
  document.dispatchEvent(new Event('DOMContentLoaded'));
  window.dispatchEvent(new Event('load'));
}

/* ------------------------------------------------------------------ forms */
/** <form> of the original views. POST forms are sent to the API; the response decides what happens next
 *  (redirect / alert + redirect / re-render the page with data) - exactly what the CodeIgniter controller did. */
export function PhpForm({ action, method, encType, children, ...rest }) {
  const isPost = String(method || 'get').toLowerCase() === 'post';
  const onSubmit = async (e) => {
    if (!isPost) return;                                     // GET forms submit natively
    e.preventDefault();
    const form = e.currentTarget;
    const submitter = e.nativeEvent.submitter;
    const fd = new FormData(form);
    if (submitter && submitter.name && !fd.has(submitter.name)) fd.append(submitter.name, submitter.value || '');
    const target = new URL(action || window.location.href, window.location.href);
    await postForm(target, fd);
  };
  const props = { ...rest };
  if (action !== undefined) props.action = action;
  if (method) props.method = method;
  if (encType) props.encType = encType;
  return <form {...props} onSubmit={isPost ? onSubmit : props.onSubmit}>{children}</form>;
}

const STASH = 'ums_post_result';
export async function postForm(url, formData) {
  let json;
  try {
    const res = await fetch(apiPathFor(url.pathname), { method: 'POST', body: formData, credentials: 'same-origin' });
    json = await res.json();
  } catch (err) { json = { error: String(err) }; }
  followResult(url, json);
}

/** act on a controller result: redirect / alert / show the page produced by the POST */
export function followResult(url, json) {
  if (json.redirect !== undefined && !json.data) {
    if (json.alert) window.alert(json.alert);
    window.location.href = json.redirect;
    return;
  }
  sessionStorage.setItem(STASH, JSON.stringify({ path: url.pathname, result: json }));
  window.location.assign(url.pathname + url.search);
}

export function takeStashedResult(pathname) {
  const raw = sessionStorage.getItem(STASH);
  if (!raw) return null;
  sessionStorage.removeItem(STASH);
  try { const o = JSON.parse(raw); return o.path.toLowerCase() === pathname.toLowerCase() ? o.result : null; } catch { return null; }
}
