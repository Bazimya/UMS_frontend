import React, { useEffect, useState } from 'react';
import Loader from '../../views/loader.jsx';
import { BASE } from '../../runtime/php.jsx';

// Hand-written equivalent of application/views/pay/cashin.php + pay/one1.php + pay/calc.php:
// once the Paypack cash-in has been started, the payment status is polled every second; the server answers
// "pending" (spinner view), or an alert + redirect once the payment failed / succeeded.
export default function CashIn({ $d = {} }) {
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (!$d.started) return undefined;
    let stop = false;
    const tick = async () => {
      if (stop) return;
      const r = await (await fetch('/api/page/family/loadPayment', { credentials: 'same-origin' })).json();
      if (stop) return;
      if (r.alert !== undefined || r.redirect !== undefined) {
        stop = true;
        if (r.alert) window.alert(r.alert);
        window.location.href = r.redirect;
        return;
      }
      setPending(Boolean(r.pending));
    };
    const id = setInterval(tick, 1000);
    return () => { stop = true; clearInterval(id); };
  }, [$d.started]);

  if (!$d.started) return <>no tra</>;
  return <div id="latestData">{pending ? <Loader $d={$d} /> : null}</div>;
}
