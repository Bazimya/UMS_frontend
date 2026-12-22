import React, { useState } from 'react';
import { api, errorMessage, fieldErrors } from '../lib/api.js';
import { useSubmit } from '../lib/hooks.jsx';
import { Alert, Button, TextField } from '../components/ui.jsx';

export default function Login({ expired, onSignedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});
  const [submit, busy] = useSubmit(async () => {
    setError(null); setErrors({});
    try { onSignedIn((await api.post('/auth/login', { username, password })).data); }
    catch (e) { setErrors(fieldErrors(e)); setError(e.status === 422 ? null : errorMessage(e)); setPassword(''); }
  });
  return (
    <div className="adm" data-theme={localStorage.getItem('ums-admin-theme') || undefined}>
      <div className="adm-login">
        <form className="adm-card" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <div className="body">
            <h1>UMS Administration</h1>
            <p className="adm-muted" style={{ marginTop: 0 }}>Sign in with your administration account.</p>
            {expired && <Alert tone="warning">Your session has ended. Please sign in again.</Alert>}
            {error && <Alert tone="danger">{error}</Alert>}
            <TextField label="Username" value={username} onChange={setUsername} error={errors.username} autoComplete="username" required autoFocus />
            <TextField label="Password" type="password" value={password} onChange={setPassword} error={errors.password} autoComplete="current-password" required />
            <Button variant="" busy={busy} type="submit" style={{ width: '100%' }}>Sign in</Button>
          </div>
        </form>
      </div>
    </div>);
}
