// "Andi makuru yo mu muryango" block of the household pages (isibo, umudugudu, akagari / kureba_umuryango).
// The original pages showed the same made-up values for every household (AFITE GIRINKA: YEGO, GAS, RAM, UMUHIGO
// #00001-#00005). This shows what UMS records: the household's insurance and its imihigo (ums_imihigo). UMS does not
// record cows (girinka), a kitchen garden or the cooking fuel, so those say so instead of inventing an answer.
import React from 'react';

const LABEL = { color: '#0f0965' };
const NOT_RECORDED = 'Ntibyanditswe muri UMS / Not recorded';
const day = (d) => (d ? String(d).slice(0, 10) : '');

function Fact({ label, value, missing }) {
  return (
    <p>
      <span className="inv-subtitle"><b style={LABEL}>{label}</b></span>{' '}
      <span style={missing ? { color: '#888', fontStyle: 'italic' } : undefined}>{value}</span>
    </p>
  );
}

export default function HouseholdProfile({ profile }) {
  const p = profile || {};
  const imihigo = Array.isArray(p.imihigo) ? p.imihigo : [];
  return (
    <>
      <div className="col-sm-9 align-self-center mt-3 text-sm-right">
        <span style={{ fontSize: '26px', color: 'black', fontWeight: 'bold' }}>{'    ANDI MAKURU YO MUMURYANGO'}</span>
      </div>
      <br /><br />
      <div className="inv--detail-section inv--customer-detail-section">
        <div className="row">
          <div className="col-xl-8 col-lg-7 col-md-6 col-sm-4 align-self-center"><p className="inv-to">RAPORO Y&apos;IBARURA</p></div>
          <div className="col-xl-4 col-lg-5 col-md-6 col-sm-8 align-self-center order-sm-0 order-1 inv--payment-info">
            <h6 className=" inv-title">IMIHIGO Y&apos;UMURYANGO:</h6>
          </div>
          <div className="col-xl-8 col-lg-7 col-md-6 col-sm-4">
            <Fact label="AFITE GIRINKA:" value={NOT_RECORDED} missing />
            <Fact label="AFITE AKARIMA KIGIKONI:" value={NOT_RECORDED} missing />
            <Fact label="ACANA AKORESHEJE IKI:" value={NOT_RECORDED} missing />
            <Fact label="UBWISHINGIZI AKORESHA:" value={p.insurance || NOT_RECORDED} missing={!p.insurance} />
          </div>
          <div className="col-xl-4 col-lg-5 col-md-6 col-sm-8 col-12 order-sm-0 order-1">
            <div className="inv--payment-info">
              {imihigo.length === 0
                ? <p className="inv-customer-name" style={{ color: '#888', fontStyle: 'italic' }}>Nta muhigo wanditswe / No imihigo recorded</p>
                : imihigo.map((m) => (
                  <p className="inv-customer-name" key={m.imihigo_code}>
                    UMUHIGO No: <u style={LABEL}>#{String(m.imihigo_code).padStart(5, '0')}</u> {m.imihigo}
                    <br /><small>{day(m.imihigo_start_date)} – {day(m.imihigo_end_date)}{m.status ? ` · ${m.status}` : ''}</small>
                  </p>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
