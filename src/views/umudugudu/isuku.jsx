// Generated from application/views/umudugudu/isuku.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { payed: v_payed, year_payed: v_year_payed, month_payed: v_month_payed, notPayed: v_notPayed } = $d;
  let v_year, v_village_id, v_month_arr, v_mon, v_x, v_payedArr, v_y, v_notPayedArr;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n  "}<link rel="icon" type="image/x-icon" href={`${s(BASE)}assets/assets/img/favicon.ico`} />{"\n    \n    "}<link href={"https://fonts.googleapis.com/css?family=Quicksand:400,500,600,700&display=swap"} rel="stylesheet" />{"\n    "}<link href={`${s(BASE)}assets/bootstrap/css/bootstrap.min.css`} rel="stylesheet" type="text/css" />{"\n    "}<link href={`${s(BASE)}assets/assets/css/plugins.css`} rel="stylesheet" type="text/css" />{"\n    "}<link href={`${s(BASE)}assets/plugins/perfect-scrollbar/perfect-scrollbar.css`} rel="stylesheet" type="text/css" />{"\n    \n\n    \n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/datatables.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/dt-global_style.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/assets/css/forms/theme-checkbox-radio.css`} />{"\n    "}<link href={`${s(BASE)}assets/assets/css/apps/invoice-list.css`} rel="stylesheet" type="text/css" />{"\n  \n  "}<link href={`${s(BASE)}assets/css/scrollspyNav.css`} rel="stylesheet" type="text/css" />{"\n    "}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n            "}<div className="layout-px-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="row layout-top-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                    "}<div className="col-lg-12 col-12 layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<div className="statbox widget box box-shadow">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                            "}<div className="widget-header">{"\n                                "}<div className="row">{"\n                                    "}<div className="col-xl-12 col-md-12 col-sm-12 col-12">{"\n                                        "}<h4>REBA ABISHYUYE</h4>{"\n                                    "}</div>{"\n                                "}</div>{"\n                            "}</div>{"\n                            "}<div className="widget-content widget-content-area">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                                "}<PhpForm className="row" method="post">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                                    "}<div className="col-xl-3 mb-xl-0 mb-2">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                        "}<select className="form-control form-control-lg" name="year" defaultValue={`Hitamo Umwaka`}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><option disabled hidden>Hitamo Umwaka</option></Fragment>);
  for (v_year = phpDate("Y"); T((v_year >= 2021)); ((v_year = n(v_year) - 1) + 1)) {
  __o.push(<Fragment key={__k++}><option value={s(v_year)}>{h(v_year)}</option></Fragment>);
  }
  return __o;
  })()}</select>{"\n                                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                                    "}<div className="col-xl-3 mb-xl-0 mb-2">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                        "}<select className="form-control" name="month" defaultValue={`Hitamo Ukwezi`}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><option disabled hidden>Hitamo Ukwezi</option></Fragment>);
  (v_village_id = $s["umudugudu"]);
  (v_month_arr = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]);
  for (v_mon of arr(v_month_arr)) {
  __o.push(<Fragment key={__k++}><option value={s(v_mon)}>{h(v_mon)}</option></Fragment>);
  }
  return __o;
  })()}</select>{"\n                                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                                    "}<div className="col-xl-3 mb-xl-0 mb-2">{"\n                                        "}<input type="submit" name="find" className="mb-4 btn btn-primary" value="Shaka" />{"\n                                    "}</div>{"\n\n                                "}</Fragment>);
  return __o;
  })()}</PhpForm>{"\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  if (T(((v_payed !== undefined && v_payed !== null)))) {
  if (T(!eq(v_payed, null))) {
  __o.push(<Fragment key={__k++}>{"                            "}<div className="col-xl-12 col-lg-12 col-sm-12 layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                "}<div className="widget-content widget-content-area br-6">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                    "}<h2>Abishyuye ({h((s((s(v_year_payed) + s(" - "))) + s(v_month_payed)))})</h2>{"\n                                    "}<table id="invoice-list" className="table table-hover" style={{"width": "100%"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead><tr><th>{" Record no. "}</th><th>AMAZINA</th><th>IRANGAMUNTU</th><th>TELEPHONE</th><th>UKWEZI</th><th>Status</th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  (v_x = 0);
  for (v_payedArr of arr(v_payed)) {
  ((v_x = n(v_x) + 1) - 1);
  __o.push(<Fragment key={__k++}><tr><td>{" "}{h(v_x)}{" "}</td><td>{"\n                                                    "}<div className="d-flex">{"\n\n                                                        "}<p className="align-self-center mb-0 user-name">{" "}{h((s((s(v_payedArr["ldr_firstname"]) + s(" "))) + s(v_payedArr["ldr_lastname"])))}{" "}</p>{"\n                                                    "}</div>{"\n                                                "}</td><td><span className="inv-number">{" "}{h(v_payedArr["ldr_nid"])}</span></td><td><span className="inv-number">{" "}{h(v_payedArr["ldr_phone"])}</span></td><td><span className="inv-date">{" "}{h(v_month_payed)}</span></td><td><span className="badge badge-success inv-status">Paid</span></td></tr></Fragment>);
  }
  return __o;
  })()}</tbody></Fragment>);
  return __o;
  })()}</table>{"\n                                "}</Fragment>);
  return __o;
  })()}</div>{"\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                            "}</Fragment>);
  }
  }
  if (T(((v_notPayed !== undefined && v_notPayed !== null)))) {
  if (T(!eq(v_notPayed, null))) {
  __o.push(<Fragment key={__k++}>{"                            "}<div className="col-xl-12 col-lg-12 col-sm-12 layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                "}<div className="widget-content widget-content-area br-6">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                    "}<h2>Abatarishyura ({h((s((s(v_year_payed) + s(" - "))) + s(v_month_payed)))})</h2>{"\n                                    "}<table id="invoice-list2" className="table table-hover" style={{"width": "100%"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead><tr><th>{" Record no. "}</th><th>AMAZINA</th><th>IRANGAMUNTU</th><th>TELEPHONE</th><th>UKWEZI</th><th>Status</th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  (v_y = 0);
  for (v_notPayedArr of arr(v_notPayed)) {
  ((v_y = n(v_y) + 1) - 1);
  __o.push(<Fragment key={__k++}><tr><td>{" "}{h(v_y)}{" "}</td><td>{"\n                                                    "}<div className="d-flex">{"\n\n                                                        "}<p className="align-self-center mb-0 user-name">{" "}{h((s((s(v_notPayedArr["ldr_firstname"]) + s(" "))) + s(v_notPayedArr["ldr_lastname"])))}{" "}</p>{"\n                                                    "}</div>{"\n                                                "}</td><td><span className="inv-number">{" "}{h(v_notPayedArr["ldr_nid"])}</span></td><td><span className="inv-number">{" "}{h(v_notPayedArr["ldr_phone"])}</span></td><td><span className="inv-date">{" "}{h(v_month_payed)}</span></td><td><span className="badge badge-success inv-status">Not Paid</span></td></tr></Fragment>);
  }
  return __o;
  })()}</tbody></Fragment>);
  return __o;
  })()}</table>{"\n                                "}</Fragment>);
  return __o;
  })()}</div>{"\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                            "}</Fragment>);
  } else {
  __o.push(<Fragment key={__k++}>{h("note found")}</Fragment>);
  }
  }
  __o.push(<Fragment key={__k++}>{"                "}</Fragment>);
  return __o;
  })()}</div>{"\n            "}</Fragment>);
  return __o;
  })()}</div>{"\n            "}<div className="footer-wrapper">{"\n                "}<div className="footer-section f-section-1">{"\n                    "}<p className="">{"Copyright © 2021 "}<a target="_blank" href="https://designreset.com">DesignReset</a>, All rights reserved.</p>{"\n                "}</div>{"\n                "}<div className="footer-section f-section-2">{"\n                    "}<p className="">{"Coded with "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-heart"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></p>{"\n                "}</div>{"\n            "}</div>{"\n        "}</Fragment>);
  return __o;
  })()}</div>{"\n    \n        "}<PhpScript src={`${s(BASE)}assets/assets/js/libs/jquery-3.1.1.min.js`} />{"\n \n    \n    "}<PhpScript src={`${s(BASE)}assets/plugins/table/datatable/datatables.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/apps/invoice-list.js`} />{"\n  \n  "}<PhpScript src={`${s(BASE)}assets/js/scrollspyNav.js`} />{"\n\n  "}<PhpScript code={`
        var invoiceList = $('#invoice-list2').DataTable({
            "dom": "<'inv-list-top-section'<'row'<'col-sm-12 col-md-6 d-flex justify-content-md-start justify-content-center'l<'dt-action-buttons align-self-center'B>><'col-sm-12 col-md-6 d-flex justify-content-md-end justify-content-center mt-md-0 mt-3'f<'toolbar align-self-center'>>>>" +
                "<'table-responsive'tr>" +
                "<'inv-list-bottom-section d-sm-flex justify-content-sm-between text-center'<'inv-list-pages-count  mb-sm-0 mb-3'i><'inv-list-pagination'p>>",
  
            headerCallback:function(e, a, t, n, s) {
                e.getElementsByTagName("th")[0].innerHTML='<label class="new-control new-checkbox checkbox-primary m-auto">\\n<input type="checkbox" class="new-control-input chk-parent select-customers-info" id="customer-all-info">\\n<span class="new-control-indicator"></span><span style="visibility:hidden">c</span>\\n</label>'
            },
            columnDefs:[ {
                targets:0,
                width:"30px",
                className:"",
                orderable:!1,
                render:function(e, a, t, n) {
                    return'<label class="new-control new-checkbox checkbox-primary  m-auto">\\n<input type="checkbox" class="new-control-input child-chk select-customers-info" id="customer-all-info">\\n<span class="new-control-indicator"></span><span style="visibility:hidden">c</span>\\n</label>'
                },
            }],
            buttons: [
                {
                    text: 'Add New',
                    className: 'btn btn-primary btn-sm',
                    action: function(e, dt, node, config ) {
                        window.location = 'apps_invoice-add.html';
                    }
                }
            ],
            "order": [[ 1, "asc" ]],
            "oLanguage": {
                "oPaginate": { "sPrevious": '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-left"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>', "sNext": '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>' },
                "sInfo": "Showing page _PAGE_ of _PAGES_",
                "sSearch": '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-search"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
                "sSearchPlaceholder": "Search...",
                "sLengthMenu": "Results :  _MENU_",
            },
            "stripeClasses": [],
            "lengthMenu": [5, 10, 15, 20],
            "pageLength": 5
        });
  
        // $("div.toolbar").html('<button class="dt-button dt-delete btn btn-danger btn-sm" tabindex="0" aria-controls="invoice-list"><span>Delete</span></button>');
  
        multiCheck(invoiceList);
  
  
        $('.dt-delete').on('click', function() {
            // Read all checked checkboxes
            $(".select-customers-info:checked").each(function () {
                if (this.classList.contains('chk-parent')) {
                    return;
                } else {
                    $(this).parents('tr').remove();
                }
            });
  
        })
  
  
        $('.action-delete').on('click', function() {
            $(this).parents('tr').remove();
        })
    `} />{children}</Fragment>);
  return <>{__o}</>;
}
