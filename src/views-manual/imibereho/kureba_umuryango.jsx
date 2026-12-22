// Replaces views/imibereho/kureba_umuryango.jsx (also used by iterambere and umutekano).
// The original page was a static template: it opened without a household and showed invented people ("Tiger Nixon",
// "HAKIZIMANA Bernard", info@nozaax.com) and the same made-up "andi makuru" values for everyone. Committee members see
// real households, scoped to their village, in UMS+ (/app/residents, then the household).
import React from 'react';
import { BASE, s } from '../../runtime/php.jsx';

export default function View({ children = null }) {
  return (
    <>
      <div id="content" className="main-content">
        <div className="layout-px-spacing">
          <div className="row layout-top-spacing">
            <div className="col-12 layout-spacing">
              <div className="widget-content widget-content-area br-6" style={{ padding: '24px' }}>
                <h4>Kureba umuryango / Household details</h4>
                <p>
                  Amakuru y&apos;imiryango y&apos;umudugudu wanyu ari muri UMS+: shakisha umuturage, maze ufungure umuryango we.
                </p>
                <p style={{ color: '#666' }}>
                  Household records of your village are in UMS+: search for a resident, then open their household.
                </p>
                <a className="btn btn-primary" href={`${s(BASE)}app/residents`}>Fungura UMS+ / Open UMS+</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {children}
    </>
  );
}
