import React from 'react';
import { PhpForm, Head, BodyAttrs, BASE, s } from '../runtime/php.jsx';
import '../theme/login.css';
// "Gishwati Farmland, Western Rwanda" by Synkubito, Wikimedia Commons, CC0 (public domain)
// https://commons.wikimedia.org/wiki/File:Gishwati_Farmland,_Western_Rwanda.jpg
import landscape from '../theme/login-landscape.jpg';

// Hand-written login page in the new design (replaces views/login.jsx, which is generated and stays untouched).
// All the wording is the original's (application/views/login.php). It posts exactly what the original form
// posted - username, password and the "login" button - to the same URL, so the Login controller behaves as before.

export function Logo({ size = 96 }) {
  // house roof sheltering a family of three
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 100 72" fill="none" aria-hidden="true">
      <path d="M8 34 L50 6 L92 34" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="66" y="12" width="8" height="14" rx="1.5" fill="#fff" />
      <circle cx="50" cy="32" r="7" fill="#fff" />
      <path d="M37 60c0-9 6-15 13-15s13 6 13 15z" fill="#fff" />
      <circle cx="29" cy="40" r="6" fill="#fff" />
      <path d="M18 64c0-8 5-13 11-13s11 5 11 13z" fill="#fff" />
      <circle cx="71" cy="40" r="6" fill="#fff" />
      <path d="M60 64c0-8 5-13 11-13s11 5 11 13z" fill="#fff" />
    </svg>
  );
}

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export default function View({ children = null }) {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <title>UMS | Login</title>
        <link rel="icon" type="image/x-icon" href={`${s(BASE)}assets/assets/img/favicon.ico`} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" />
      </Head>
      <BodyAttrs className="umr-login-body" />

      <div className="umr-login">
        <aside className="umr-login__brand">
          <div className="umr-login__brand-text">
            <Logo />
            <h1>UMS</h1>
          </div>
          <div className="umr-login__picture" style={{ backgroundImage: `url(${landscape})` }} />
        </aside>

        <main className="umr-login__panel">
          <div className="umr-login__card">
            <h2>KWINJIRA</h2>
            <p className="umr-login__hint">Injira kuri konte yawe kugirango ukomeze.</p>

            <PhpForm name="login" action="" method="POST">
              <label className="umr-label" htmlFor="username">IZINA UKORESHA</label>
              <div className="umr-field">
                <span className="umr-field__icon"><UserIcon /></span>
                <input id="username" name="username" type="text" placeholder="izina" autoComplete="username" />
              </div>

              <div className="umr-label-row">
                <label className="umr-label" htmlFor="password">IJAMBO BANGA</label>
                <a href="/password-reset" className="umr-login__link">Wibagiwe ijambo banga</a>
              </div>
              <div className="umr-field">
                <span className="umr-field__icon"><LockIcon /></span>
                <input id="password" name="password" type="password" placeholder="Password" autoComplete="current-password" />
              </div>

              <button type="submit" name="login" value="" className="umr-login__submit">Injira</button>
            </PhpForm>
          </div>
        </main>
      </div>
      {children}
    </>
  );
}
