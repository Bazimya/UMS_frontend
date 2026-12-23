import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { matchRoute } from './routeMatch.js';

/* ---------------------------------------------------------------- router (History API, no dependency) */
const RouterCtx = createContext(null);
export const useRouter = () => useContext(RouterCtx);

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState({ pathname: window.location.pathname, search: window.location.search });
  useEffect(() => {
    const on = () => setLoc({ pathname: window.location.pathname, search: window.location.search });
    window.addEventListener('popstate', on);
    return () => window.removeEventListener('popstate', on);
  }, []);
  const navigate = useCallback((to, { replace = false } = {}) => {
    const url = new URL(to, window.location.origin);
    window.history[replace ? 'replaceState' : 'pushState']({}, '', url.pathname + url.search);
    setLoc({ pathname: url.pathname, search: url.search });
    window.scrollTo(0, 0);
  }, []);
  const match = matchRoute(loc.pathname);
  return <RouterCtx.Provider value={{ ...loc, navigate, match }}>{children}</RouterCtx.Provider>;
}

export function Link({ to, children, ...rest }) {
  const { navigate } = useRouter();
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target) return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={onClick} {...rest}>{children}</a>;
}

/* ---------------------------------------------------------------- data loading */
/** Loads data with `fn`; re-runs when deps change or reload() is called; ignores stale answers. */
export function useAsync(fn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const seq = useRef(0);
  const run = useCallback(() => {
    const id = ++seq.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    Promise.resolve().then(fn).then(
      (data) => { if (id === seq.current) setState({ data, error: null, loading: false }); },
      (error) => { if (id === seq.current) setState({ data: null, error, loading: false }); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => { run(); return () => { seq.current += 1; }; }, [run]);
  return { ...state, reload: run };
}

/** Wraps a submit handler so a second click while the first is running is ignored. */
export function useSubmit(handler) {
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const run = useCallback(async (...args) => {
    if (lock.current) return undefined;
    lock.current = true;
    setBusy(true);
    try { return await handler(...args); } finally { lock.current = false; setBusy(false); }
  }, [handler]);
  return [run, busy];
}

/* ---------------------------------------------------------------- toasts */
const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const push = useCallback((message, tone = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setItems((l) => [...l, { id, message, tone }]);
    setTimeout(() => setItems((l) => l.filter((x) => x.id !== id)), 5000);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="adm-toasts" role="status" aria-live="polite">
        {items.map((t) => <div key={t.id} className={`adm-toast ${t.tone}`}>{t.message}</div>)}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------------------------------------------------------------- auth */
export const AuthCtx = createContext({ me: null });
export const useAuth = () => useContext(AuthCtx);
