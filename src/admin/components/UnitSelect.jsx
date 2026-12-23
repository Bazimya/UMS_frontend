import React, { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { akagaliOptions, isiboOptions } from '../lib/units.js';
import { Select, TextField } from './ui.jsx';

const MAX_PAGES = 10;   // 1000 units; beyond that the Akagali search box (or the Akagali choice for Isibo) narrows the list

/** Loads a unit list (name-sorted by the server, limited to the caller's jurisdiction), every page. Returns { units, total, loading, failed }. */
function useUnits(path, query) {
  const [state, setState] = useState({ units: [], total: 0, loading: true, failed: false });
  const key = JSON.stringify(query);
  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, loading: true }));
    (async () => {
      const units = []; let total = 0;
      for (let page = 1; page <= MAX_PAGES; page++) {
        const r = await api.get(path, { limit: 100, page, ...query });
        units.push(...r.data); total = r.pagination.total;
        if (page >= r.pagination.pages) break;
      }
      return { units, total };
    })().then(
      (r) => { if (live) setState({ ...r, loading: false, failed: false }); },
      () => { if (live) setState({ units: [], total: 0, loading: false, failed: true }); });
    return () => { live = false; };
  }, [path, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}

/** Pick an Akagali by NAME. With more than 100 Akagali a search box narrows the list. */
export function AkagaliSelect({ value, onChange, label = 'Akagali', placeholder = 'Select an Akagali', required, error, hint }) {
  const [q, setQ] = useState('');
  const { units, total, loading, failed } = useUnits('/units/akagali', q ? { q } : {});
  return (
    <>
      {(total > 100 * MAX_PAGES || q) && <TextField label="Search Akagali" value={q} onChange={setQ} placeholder="Type part of the name" />}
      <Select label={label} value={value} onChange={onChange} required={required} error={error || (failed ? 'The list of Akagali could not be loaded' : undefined)}
        hint={loading ? 'Loading…' : hint} placeholder={placeholder} options={akagaliOptions(units)} />
    </>);
}

/** Pick an Isibo by name, optionally inside one Akagali (the list then only holds that Akagali's Isibo). */
export function IsiboSelect({ akagali, value, onChange, label = 'Isibo', placeholder = 'Select an Isibo', required, error, hint }) {
  const { units, loading, failed } = useUnits('/units/isibo', akagali ? { akagali_code: akagali } : {});
  // a previously chosen Isibo that is no longer in the list (the Akagali changed) must not stay selected
  useEffect(() => { if (!loading && value && !units.some((u) => String(u.code) === String(value))) onChange(''); }, [loading, units]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Select label={label} value={value} onChange={onChange} required={required} error={error || (failed ? 'The list of Isibo could not be loaded' : undefined)}
      hint={loading ? 'Loading…' : hint} placeholder={placeholder} options={isiboOptions(units)} />);
}
