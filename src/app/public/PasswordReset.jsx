// Public "forgot password" page in the UMURYANGO login design (reached from "Wibagiwe ijambo banga").
// Leader-assisted: 1) ask, 2) go to your leader with your ID card, 3) enter the one-time code and a new password.
import React, { useEffect, useState } from 'react';
import '../../theme/login.css';
import landscape from '../../theme/login-landscape.jpg';
import { Logo } from '../../views-manual/login.jsx';
import { api } from '../api.js';

const MSG = {
  wrong: 'Kode ntiyo cyangwa yararengeje igihe. Saba umuyobozi wawe indi kode.',
  mismatch: 'Amagambo y\'ibanga ntabwo ahura.',
  short: 'Ijambo ry\'ibanga rigomba kugira nibura inyuguti 8.',
  busy: 'Mwasabye inshuro nyinshi. Mwongere mugerageze nyuma y\'isaha imwe.',
  error: 'Habaye ikibazo. Ongera ugerageze.',
};

function Field({ id, label, ...rest }) {
  return (
    <>
      <label className="umr-label" htmlFor={id}>{label}</label>
      <div className="umr-field"><input id={id} name={id} {...rest} /></div>
    </>);
}

export default function PasswordReset() {
  useEffect(() => {   // same page frame as the login page
    document.body.classList.add('umr-login-body'); document.title = 'UMS | Wibagiwe ijambo banga';
    const font = document.createElement('link'); font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'; document.head.appendChild(font);
  }, []);
  const [step, setStep] = useState('ask');          // ask -> sent -> code -> done
  const [v, setV] = useState({ username: '', code: '', new_password: '', confirm_password: '' });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setV((x) => ({ ...x, [k]: e.target.value }));
  const run = (fn) => async (e) => {
    e.preventDefault(); setError(null); setBusy(true);
    try { await fn(); } catch (err) {
      const d = err.details || {};
      setError(err.status === 429 ? MSG.busy : d.code ? MSG.wrong : d.confirm_password ? MSG.mismatch : d.new_password ? MSG.short : MSG.error);
    } finally { setBusy(false); }
  };
  const ask = run(async () => { await api.post('/public/password-reset', { username: v.username }); setStep('sent'); });
  const finish = run(async () => {
    if (v.new_password !== v.confirm_password) throw Object.assign(new Error(), { details: { confirm_password: 1 } });
    await api.post('/public/password-reset/complete', v); setStep('done');
  });

  return (
    <div className="umr-login">
      <aside className="umr-login__brand">
        <div className="umr-login__brand-text"><Logo /><h1>UMS</h1></div>
        <div className="umr-login__picture" style={{ backgroundImage: `url(${landscape})` }} />
      </aside>
      <main className="umr-login__panel">
        <div className="umr-login__card">
          <h2>WIBAGIWE IJAMBO BANGA</h2>
          {error && <p className="umr-login__hint" role="alert" style={{ color: '#b42318' }}>{error}</p>}

          {step === 'ask' && (
            <form onSubmit={ask}>
              <p className="umr-login__hint">Andika izina ukoresha winjira. Umuyobozi wawe azemeza ko ari wowe, aguhe kode.</p>
              <Field id="username" label="IZINA UKORESHA" value={v.username} onChange={set('username')} required autoComplete="username" placeholder="izina" />
              <button type="submit" className="umr-login__submit" disabled={busy}>Saba guhindura</button>
              <p className="umr-login__hint"><a className="umr-login__link" href="#code" onClick={(e) => { e.preventDefault(); setStep('code'); }}>Mfite kode</a></p>
            </form>)}

          {step === 'sent' && (
            <>
              <p className="umr-login__hint">Ubusabe bwoherejwe. Jya ku muyobozi wawe (uw'isibo, uw'umudugudu cyangwa uw'akagari) witwaje indangamuntu. Azaguha kode imara iminota 30.</p>
              <button type="button" className="umr-login__submit" onClick={() => setStep('code')}>Mfite kode</button>
            </>)}

          {step === 'code' && (
            <form onSubmit={finish}>
              <p className="umr-login__hint">Andika kode wahawe n'umuyobozi wawe n'ijambo ry'ibanga rishya.</p>
              <Field id="username" label="IZINA UKORESHA" value={v.username} onChange={set('username')} required autoComplete="username" />
              <Field id="code" label="KODE" value={v.code} onChange={set('code')} required autoComplete="one-time-code" placeholder="XXXX-XXXX" />
              <Field id="new_password" label="IJAMBO BANGA RISHYA" type="password" value={v.new_password} onChange={set('new_password')} required minLength={8} autoComplete="new-password" />
              <Field id="confirm_password" label="ONGERA WANDIKE IRISHYA" type="password" value={v.confirm_password} onChange={set('confirm_password')} required autoComplete="new-password" />
              <button type="submit" className="umr-login__submit" disabled={busy}>Hindura ijambo banga</button>
            </form>)}

          {step === 'done' && (
            <>
              <p className="umr-login__hint">Ijambo ry'ibanga ryahinduwe. Ubu ushobora kwinjira.</p>
              <a className="umr-login__submit" href="/Login" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>Injira</a>
            </>)}

          {step !== 'done' && <p className="umr-login__hint"><a className="umr-login__link" href="/Login">Subira kwinjira</a></p>}
        </div>
      </main>
    </div>);
}
