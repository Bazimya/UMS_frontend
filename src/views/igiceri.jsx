// Generated from application/views/igiceri.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { selected: v_selected } = $d;
  let v_row;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><meta charSet="utf-8" />{"\n\n\n\n"}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n"}<PhpScript src={`https://code.jquery.com/jquery-1.10.2.min.js`} />{"\n"}<link rel="icon" type="image/x-icon" href={`${s(BASE)}assets/assets/img/favicon.ico`} />{"\n"}<link href={`${s(BASE)}assets/assets/css/loader.css`} rel="stylesheet" type="text/css" />{"\n"}<PhpScript src={`${s(BASE)}assets/assets/js/loader.js`} />{"\n\n"}<link href={"https://fonts.googleapis.com/css?family=Quicksand:400,500,600,700&display=swap"} rel="stylesheet" />{"\n"}<link href={`${s(BASE)}assets/bootstrap/css/bootstrap.min.css`} rel="stylesheet" type="text/css" />{"\n"}<link href={`${s(BASE)}assets/assets/css/plugins.css`} rel="stylesheet" type="text/css" />{"\n"}<PhpScript src={`https://netdna.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js`} />{"\n"}<link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet" />{"\n"}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/datatables.css`} />{"\n"}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/dt-global_style.css`} />{"\n\n    \n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/datatables.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/dt-global_style.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/assets/css/forms/theme-checkbox-radio.css`} />{"\n    "}<link href={`${s(BASE)}assets/assets/css/apps/invoice-list.css`} rel="stylesheet" type="text/css" />{"\n    \n    "}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n            "}<div className="layout-px-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="row layout-top-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                \n                    "}<div className="col-xl-12 col-lg-12 col-sm-12 layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<div className="widget-content widget-content-area br-6">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                            "}</Fragment>);
  if (T(!eq(v_selected, null))) {
  __o.push(<Fragment key={__k++}>{"                                "}<table id="invoice-list" className="table table-hover" style={{"width": "100%"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead><tr><th className="checkbox-column">S/N</th><th>Invoice Id</th><th>AMAZINA</th><th>Itariki</th><th>Umwaka</th><th>Ukwezi</th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  for (v_row of arr(v_selected)) {
  __o.push(<Fragment key={__k++}><tr><td className="checkbox-column">{" 1 "}</td><td><a href={`${s(BASE)}Family/invoice/igiceri/${s(v_row.igiceri_transaction_id)}/`}><span className="inv-number">{h(v_row.igiceri_transaction_id)}</span></a></td><td>{"\n                                                "}<div className="d-flex">{"\n\n                                                    "}<p className="align-self-center mb-0 user-name">{" "}{h((s((s(userdata("firstname")) + s(" "))) + s(userdata("lastname"))))}{" "}</p>{"\n                                                "}</div>{"\n                                            "}</td><td><span className="inv-date"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-calendar"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>{"  "}{h(phpDate("d-M-Y", v_row.igiceri_date))}</span></td><td>{h(v_row.igiceri_year)}</td><td>{h(v_row.igiceri_months)}</td></tr></Fragment>);
  }
  return __o;
  })()}</tbody></Fragment>);
  return __o;
  })()}</table>{"\n                                "}</Fragment>);
  } else {
  __o.push(<Fragment key={__k++}>{"                                "}<div className="infobox-1">{"\n                                    "}<div className="info-icon">{"\n                                        "}<svg>{" ... "}</svg>{"\n                                    "}</div>{"\n                                    "}<h5 className="info-heading">Nta makuru agaragara.</h5>{"\n                                    "}<button className="btn btn-outline-success" onClick={inl("history.back()")}>{"Subira Inyuma "}<svg>{" ... "}</svg></button>{"\n                                "}</div>{"\n                                "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n            "}</Fragment>);
  return __o;
  })()}</div>{"\n            "}<div className="footer-wrapper">{"\n                "}<div className="footer-section f-section-1">{"\n                    "}<p className="">{"Copyright © 2021 "}<a target="_blank" href="https://designreset.com">DesignReset</a>, All rights reserved.</p>{"\n                "}</div>{"\n                "}<div className="footer-section f-section-2">{"\n                    "}<p className="">{"Coded with "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-heart"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></p>{"\n                "}</div>{"\n            "}</div>{"\n        "}</Fragment>);
  return __o;
  })()}</div>{"\n    \n        "}<PhpScript src={`${s(BASE)}assets/assets/js/libs/jquery-3.1.1.min.js`} />{"\n \n    \n    "}<PhpScript src={`${s(BASE)}assets/plugins/table/datatable/datatables.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/apps/invoice-list.js`} />{"\n"}{children}</Fragment>);
  return <>{__o}</>;
}
