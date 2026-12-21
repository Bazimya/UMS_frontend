// Generated from application/views/akagari/kureba_umuryango.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { data: v_data, family: v_family } = $d;
  let v_count, v_row, v_id, v_ld, v_nber;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n"}<link href={`${s(BASE)}assets/assets/css/apps/invoice-preview.css`} rel="stylesheet" type="text/css" />{"\n\n    "}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n            "}<div className="layout-px-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="row invoice layout-top-spacing layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                    "}<div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        \n                        "}<div className="doc-container">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                            "}<div className="row">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                                "}<div className="col-xl-12">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                                    "}<div className="invoice-container">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                        "}<div className="invoice-inbox">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                            \n                                            "}<div id="ct" className="">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                \n                                                "}<div className="invoice-00001">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                    "}<div className="content-section">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n    \n                                                        "}<div className="inv--head-section inv--detail-section">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                        \n                                                            "}<div className="row">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                                "}</Fragment>);
  v_id;
  v_ld;
  (v_count = 0);
  if (T(v_data)) {
  for (v_row of arr(v_data)) {
  (v_id = v_row.ldr_leader_id);
  (v_ld = v_row.ldr_firstname);
  ((v_count = n(v_count) + 1) - 1);
  if (T(eq(v_count, 1))) {
  __o.push(<Fragment key={__k++}>{"                                                                \n                                                                    "}<div className="col-sm-6 col-12 mr-auto">{"\n                                                                        "}<div className="d-flex">{"\n                                                                            "}<img className="company-logo" src="assets/img/dadoh.png" alt="profile" />{"\n                                                                            "}<h3 className="in-heading align-self-center">{h((s((s(v_row.ldr_lastname) + s(" "))) + s(v_row.ldr_firstname)))}</h3>{"\n                                                                        "}</div>{"\n                                                                    "}</div>{"\n    \n                                                                    "}<div className="col-sm-6 text-sm-right">{"\n                                                                        "}<p className="inv-list-number"><span className="inv-title"></span>{" "}<span className="inv-number"></span></p>{"\n                                                                    "}</div>{"\n    \n                                                                    "}<div className="col-sm-6 align-self-center mt-3">{"\n                                                                        "}<p className="inv-street-addr">Umucurizi</p>{"\n                                                                        "}<p className="inv-email-address">{h(v_row.ldr_email)}</p>{"\n                                                                        "}<p className="inv-email-address">{h(v_row.ldr_phone)}</p>{"\n                                                                    "}</div>{"\n                                                                   "}</Fragment>);
  }
  }
  } else {
  for (v_row of arr(v_family)) {
  (v_id = v_row.ldr_leader_id);
  ((v_count = n(v_count) + 1) - 1);
  if (T(eq(v_count, 1))) {
  __o.push(<Fragment key={__k++}>{"                                                                \n                                                                    "}<div className="col-sm-6 col-12 mr-auto">{"\n                                                                        "}<div className="d-flex">{"\n                                                                            "}<img className="company-logo" src="assets/img/dadoh.png" alt="profile" />{"\n                                                                            "}<h3 className="in-heading align-self-center">{h((s((s(v_row.ldr_lastname) + s(" "))) + s(v_row.ldr_firstname)))}</h3>{"\n                                                                        "}</div>{"\n                                                                    "}</div>{"\n    \n                                                                    "}<div className="col-sm-6 text-sm-right">{"\n                                                                        "}<p className="inv-list-number"><span className="inv-title"></span>{" "}<span className="inv-number"></span></p>{"\n                                                                    "}</div>{"\n    \n                                                                    "}<div className="col-sm-6 align-self-center mt-3">{"\n                                                                        "}<p className="inv-street-addr">Umucurizi</p>{"\n                                                                        "}<p className="inv-email-address">{h(v_row.ldr_email)}</p>{"\n                                                                        "}<p className="inv-email-address">{h(v_row.ldr_phone)}</p>{"\n                                                                \n                                                                    "}</div>{"\n                                                                   "}</Fragment>);
  }
  }
  }
  __o.push(<Fragment key={__k++}>{"                                                            \n                                                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                                                            \n                                                        "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                                        \n                                                       "}<center>{" "}<b3 style={{"fontSize": "26px", "color": "black", "fontWeight": "bold", "textAlign": "center"}}>{"    ABAGIZE UMURYANGO WA "}{h(v_ld)}</b3></center>{"\n\n                                                        "}<div className="inv--product-table-section">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                            "}<div className="table-responsive">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                                            "}<table id="default-ordering" style={{"width": "100%", "color": "#000", "fontFamily": "arial"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead><tr style={{"backgroundColor": "#f1f1f1"}}><th>No</th><th>AMAZINA</th><th>IRANGAMUNTU</th><th>NIMERO YA TELEPHONE</th><th>ITALIKI Y'AMAVUKO</th><th>UBWISHINGIZI</th><th>IGITSINA</th><th>ISANO</th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  (v_nber = 0);
  if (T(v_data)) {
  for (v_row of arr(v_data)) {
  ((v_nber = n(v_nber) + 1) - 1);
  __o.push(<Fragment key={__k++}><tr><td>{h(v_nber)}</td><td>{h((s((s(v_row.mbr_lastname) + s(" "))) + s(v_row.mbr_firstname)))}</td><td>{h(v_row.mbr_nid)}</td><td>{h(v_row.mbr_phone)}</td><td>{h(v_row.mbr_dob)}</td><td>{h(v_row.ubw_name)}</td><td>{h(v_row.mbr_gender)}</td><td>{h(v_row.mbr_relationship)}</td></tr></Fragment>);
  }
  } else {
  __o.push(<Fragment key={__k++}><tr><td colSpan="7"><center>{h("no data")}</center></td></tr></Fragment>);
  }
  return __o;
  })()}</tbody></Fragment>);
  return __o;
  })()}</table>{"\n                                                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                                                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                                                        "}<div className="col-sm-9 align-self-center mt-3 text-sm-right">{"\n                                                          "}<b3 style={{"fontSize": "26px", "color": "black", "fontWeight": "bold"}}>{"    ANDI MAKURU YO MUMURYANGO"}</b3>{"\n                                                              "}</div>{"\n                                                              "}<br />{"\n                                                              "}<br />{"\n                                                        "}<div className="inv--detail-section inv--customer-detail-section">{"\n\n                                                            "}<div className="row">{"\n    \n                                                                "}<div className="col-xl-8 col-lg-7 col-md-6 col-sm-4 align-self-center">{"\n                                                                    "}<p className="inv-to">RAPORO Y'IBARURA</p>{"\n                                                                "}</div>{"\n\n                                                                "}<div className="col-xl-4 col-lg-5 col-md-6 col-sm-8 align-self-center order-sm-0 order-1 inv--payment-info">{"\n                                                                    "}<h6 className=" inv-title">IMIHIGO Y'UMURYANGO:</h6>{"\n                                                                "}</div>{"\n                                                                \n                                                                "}<div className="col-xl-8 col-lg-7 col-md-6 col-sm-4">{"\n                                                                "}<p><span className=" inv-subtitle"><b style={{"color": "#0f0965"}}>AFITE GIRINKA:</b></span>{" "}<span>YEGO</span></p>{"\n                                                                        "}<p><span className=" inv-subtitle"><b style={{"color": "#0f0965"}}>AFITE AKARIMA KIGIKONI:</b>{" "}</span>{" "}<span>YEGO</span></p>{"\n                                                                        "}<p><span className=" inv-subtitle"><b style={{"color": "#0f0965"}}>ACANA AKORESHEJE IKI:</b></span>{" "}<span>GAS</span></p>{"\n                                                                        "}<p><span className=" inv-subtitle"><b style={{"color": "#0f0965"}}>UBWISHINGIZI AKORESHA:</b>{" "}</span>{" "}<span>RAM</span></p>{"\n                                                                   \n                                                                "}</div>{"\n                                                                \n                                                                "}<div className="col-xl-4 col-lg-5 col-md-6 col-sm-8 col-12 order-sm-0 order-1">{"\n                                                                    "}<div className="inv--payment-info">{"\n                                                                    "}<p className="inv-customer-name">UMUHIGO No:<a href="#"><u style={{"color": "#0f0965"}}>#00001</u></a></p>{"\n                                                                    "}<p className="inv-customer-name">UMUHIGO No:<a href="#"><u style={{"color": "#0f0965"}}>#00002</u></a></p>{"\n                                                                    "}<p className="inv-customer-name">UMUHIGO No:<a href="#"><u style={{"color": "#0f0965"}}>#00003</u></a></p>{"\n                                                                    "}<p className="inv-customer-name">UMUHIGO No:<a href="#"><u style={{"color": "#0f0965"}}>#00004</u></a></p>{"\n                                                                    "}<p className="inv-customer-name">UMUHIGO No:<a href="#"><u style={{"color": "#0f0965"}}>#00005</u></a></p>{"\n                                                                    "}</div>{"\n                                                                "}</div>{"\n\n                                                            "}</div>{"\n                                                            \n                                                        "}</div>{"\n\n                                                        \n                                                        "}<div className="inv--total-amounts">{"\n                                                        \n                                                        \n\n                                                        "}</div>{"\n\n                                                       \n    \n                                                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                                                "}</Fragment>);
  return __o;
  })()}</div>{" \n                                                \n                                            "}</Fragment>);
  return __o;
  })()}</div>{"\n    \n    \n                                        "}</Fragment>);
  return __o;
  })()}</div>{"\n    \n                                    "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                "}</Fragment>);
  return __o;
  })()}</div>{"\n\n  \n\n\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                            \n                            \n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n            "}</Fragment>);
  return __o;
  })()}</div>{"\n           \n        "}</Fragment>);
  return __o;
  })()}</div>{"\n        "}<PhpScript src={`assets/js/libs/jquery-3.1.1.min.js`} />{"\n    "}<PhpScript src={`plugins/perfect-scrollbar/perfect-scrollbar.min.js`} />{"\n    "}<PhpScript src={`assets/js/app.js`} />{"\n  \n    "}<PhpScript src={`assets/js/custom.js`} />{"\n        "}<PhpScript src={`assets/js/apps/invoice-preview.js`} />{"\n"}{children}</Fragment>);
  return <>{__o}</>;
}
