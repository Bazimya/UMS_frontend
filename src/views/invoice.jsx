// Generated from application/views/invoice.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { selected: v_selected, address: v_address, table: v_table } = $d;
  let v_row, v_addrow, v_x, v_trx, v_months, v_year, v_reason;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><link href={`${s(BASE)}assets/assets/css/apps/invoice-preview.css`} rel="stylesheet" type="text/css" />{"\n\n"}<link href={`${s(BASE)}assets/assets/css/elements/infobox.css`} rel="stylesheet" type="text/css" />{"\n    "}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n        "}</Fragment>);
  if (T(!eq(v_selected, null))) {
  (v_row = (v_selected)?.[0]);
  (v_addrow = (v_address)?.[0]);
  __o.push(<Fragment key={__k++}>{"            "}<div className="layout-px-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="row invoice layout-top-spacing layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                    "}<div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<div className="doc-container">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                            "}<div className="row">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                "}<div className="col-xl-9">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                    "}<div className="invoice-container">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                        "}<div className="invoice-inbox">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                            "}<div id="ct" className="">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                "}<div className="invoice-00001">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                    "}<div className="content-section">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                        "}<div className="inv--head-section inv--detail-section">{"\n\n                                                            "}<div className="row">{"\n\n                                                                "}<div className="col-sm-6 col-12 mr-auto">{"\n                                                                    "}<div className="d-flex">{"\n                                                                        "}<img className="company-logo" src={`${s(BASE)}assets/assets/img/cork-logo.png`} alt="company" />{"\n                                                                        "}<h3 className="in-heading align-self-center">UMS</h3>{"\n                                                                    "}</div>{"\n                                                                "}</div>{"\n\n                                                                "}<div className="col-sm-6 text-sm-right">{"\n                                                                    "}<p className="inv-list-number"><span className="inv-title">Invoice N<sup>o</sup>{": "}</span>{" "}<span className="inv-number">{h(v_row.trs_id)}</span></p>{"\n                                                                "}</div>{"\n\n                                                                "}<div className="col-sm-6 align-self-center mt-3">{"\n                                                                    "}<p className="inv-street-addr">Rwanda</p>{"\n                                                                    "}<p className="inv-email-address">info@ums.com</p>{"\n                                                                "}</div>{"\n                                                                "}<div className="col-sm-6 align-self-center mt-3 text-sm-right">{"\n                                                                    "}<p className="inv-created-date"><span className="inv-title">{"Invoice Date : "}</span>{" "}<span className="inv-date">{h(phpDate("d-M-Y", v_row.trs_date))}</span></p>{"\n                                                                "}</div>{"\n\n                                                            "}</div>{"\n\n                                                        "}</div>{"\n\n                                                        "}<div className="inv--detail-section inv--customer-detail-section">{"\n\n                                                            "}<div className="row">{"\n\n                                                                "}<div className="col-xl-8 col-lg-7 col-md-6 col-sm-4 align-self-center">{"\n                                                                    "}<p className="inv-to">Umwirondoro wuwishyuye</p>{"\n                                                                "}</div>{"\n\n                                                                "}<div className="col-xl-4 col-lg-5 col-md-6 col-sm-8 align-self-center order-sm-0 order-1 inv--payment-info">{"\n                                                                    "}<h6 className=" inv-title">Address:</h6>{"\n                                                                "}</div>{"\n\n                                                                "}<div className="col-xl-8 col-lg-7 col-md-6 col-sm-4">{"\n                                                                    "}<p className="inv-customer-name">{h((s((s(userdata("firstname")) + s(" "))) + s(userdata("lastname"))))}</p>{"\n                                                                    "}<p className="inv-street-addr">{h(v_addrow.province_name)}{", "}{h(v_addrow.d_district_name)}</p>{"\n                                                                    "}<p className="inv-email-address">{h(v_addrow.ldr_email)}</p>{"\n                                                                    "}<p className="inv-email-address">{h(v_addrow.ldr_phone)}</p>{"\n                                                                "}</div>{"\n\n                                                                "}<div className="col-xl-4 col-lg-5 col-md-6 col-sm-8 col-12 order-sm-0 order-1">{"\n                                                                    "}<div className="inv--payment-info">{"\n                                                                        "}<p><span className=" inv-subtitle">Umurenge:</span>{" "}<span>{h(v_addrow.sct_name)}</span></p>{"\n                                                                        "}<p><span className=" inv-subtitle">{"Akagali: "}</span>{" "}<span>{h(v_addrow.c_cell_name)}</span></p>{"\n                                                                        "}<p><span className=" inv-subtitle">Umudugudu:</span>{" "}<span>{h(v_addrow.vlg_name)}</span></p>{"\n                                                                        "}<p><span className=" inv-subtitle">{"Isibo: "}</span>{" "}<span>{h(v_addrow.isibo_name)}</span></p>{"\n                                                                    "}</div>{"\n                                                                "}</div>{"\n\n                                                            "}</div>{"\n\n                                                        "}</div>{"\n\n                                                        "}<div className="inv--product-table-section">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                            "}<div className="table-responsive">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                                "}<table className="table">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead className=""><tr><th scope="col">S.No</th><th scope="col">IBYO YISHYUYE</th><th className="text-right" scope="col">UMWAKA</th><th className="text-right" scope="col">UKWEZI</th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  (v_x = 0);
  for (v_trx of arr(v_selected)) {
  ((v_x = n(v_x) + 1) - 1);
  if (T(eq(v_table, "isuku"))) {
  (v_months = v_trx.isuku_months);
  (v_year = v_trx.isuku_year);
  (v_reason = "AMAFARANGA Y'ISUKU");
  } else if (T(eq(v_table, "igiceri"))) {
  (v_months = v_trx.igiceri_months);
  (v_year = v_trx.igiceri_year);
  (v_reason = "AMAFARANGA Y'IGICERI PROG");
  } else if (T(eq(v_table, "ejoheza"))) {
  (v_months = v_trx.ejo_months);
  (v_year = v_trx.ejo_year);
  (v_reason = "AMAFARANGA YA EJOHEZA");
  } else if (T(eq(v_table, "umutekano"))) {
  (v_months = v_trx.umt_months);
  (v_year = v_trx.umt_year);
  (v_reason = "AMAFARANGA Y'UMUTEKANO");
  }
  __o.push(<Fragment key={__k++}><tr><td>{h(v_x)}</td><td>{h(v_reason)}</td><td className="text-right">{h(v_year)}</td><td className="text-right">{h(v_months)}</td></tr></Fragment>);
  }
  return __o;
  })()}</tbody></Fragment>);
  return __o;
  })()}</table>{"\n                                                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                                                        "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                                        "}<div className="inv--total-amounts">{"\n\n                                                            "}<div className="row mt-4">{"\n                                                                "}<div className="col-sm-5 col-12 order-sm-0 order-1">{"\n                                                                "}</div>{"\n                                                                "}<div className="col-sm-7 col-12 order-sm-1 order-0">{"\n                                                                    "}<div className="text-sm-right">{"\n                                                                        "}<div className="row">{"\n                                                                            \n\n                                                                            "}<div className="col-sm-8 col-7 grand-total-title">{"\n                                                                                "}<h4 className="">{"Ayishyuwe Yose : "}</h4>{"\n                                                                            "}</div>{"\n                                                                            "}<div className="col-sm-4 col-5 grand-total-amount">{"\n                                                                                "}<h4 className="">{h((s(numberFormat(v_trx.trs_amount)) + s(" Rwf.")))}</h4>{"\n                                                                            "}</div>{"\n                                                                        "}</div>{"\n                                                                    "}</div>{"\n                                                                "}</div>{"\n                                                            "}</div>{"\n\n                                                        "}</div>{"\n\n                                                        "}<div className="inv--note">{"\n\n                                                            "}<div className="row mt-4">{"\n                                                                "}<div className="col-sm-12 col-12 order-sm-0 order-1">{"\n                                                                    "}<p>Note: Thank you for using UMS system.</p>{"\n                                                                "}</div>{"\n                                                            "}</div>{"\n\n                                                        "}</div>{"\n\n                                                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                                                "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                            "}</Fragment>);
  return __o;
  })()}</div>{"\n\n\n                                        "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                    "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                "}<div className="col-xl-3">{"\n\n                                    "}<div className="invoice-actions-btn">{"\n\n                                        "}<div className="invoice-action-btn">{"\n\n                                            "}<div className="row">{"\n\n                                                "}<div className="col-xl-12 col-md-3 col-sm-6">{"\n                                                    "}<a href="javascript:void(0);" className="btn btn-secondary btn-print  action-print">Print or download</a>{"\n                                                "}</div>{"\n\n                                            "}</div>{"\n                                        "}</div>{"\n\n                                    "}</div>{"\n\n                                "}</div>{"\n\n\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n\n\n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n            "}</Fragment>);
  return __o;
  })()}</div>{"\n            "}</Fragment>);
  } else {
  __o.push(<Fragment key={__k++}>{"            "}<div className="infobox-1">{"\n                "}<div className="info-icon">{"\n                    "}<svg>{" ... "}</svg>{"\n                "}</div>{"\n                "}<h5 className="info-heading">Fagitire ntibashije kuboneka.</h5>{"\n                "}<button className="btn btn-outline-success" onClick={inl("history.back()")}>{"Subira Inyuma "}<svg>{" ... "}</svg></button>{"\n            "}</div>{"\n            "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"    "}</Fragment>);
  return __o;
  })()}</div>{"\n        "}<PhpScript src={`${s(BASE)}assets/assets/js/libs/jquery-3.1.1.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/plugins/perfect-scrollbar/perfect-scrollbar.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/app.js`} />{"\n  \n    "}<PhpScript src={`${s(BASE)}assets/assets/js/custom.js`} />{"\n        "}<PhpScript src={`${s(BASE)}assets/assets/js/apps/invoice-preview.js`} />{"\n\n"}<PhpScript src={`${s(BASE)}assets/assets/js/scrollspyNav.js`} />{children}</Fragment>);
  return <>{__o}</>;
}
