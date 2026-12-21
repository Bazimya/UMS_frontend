// Generated from application/views/umudugudu/umuganda.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { data: v_data } = $d;
  let v_selected, v_cnt, v_row;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><meta charSet="utf-8" />{"\n    \n    \n\n    "}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n\t"}<PhpScript src={`https://code.jquery.com/jquery-1.10.2.min.js`} />{"\n    "}<link rel="icon" type="image/x-icon" href={`${s(BASE)}assets/assets/img/favicon.ico`} />{"\n    "}<link href={`${s(BASE)}assets/assets/css/loader.css`} rel="stylesheet" type="text/css" />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/loader.js`} />{"\n    \n    "}<link href={"https://fonts.googleapis.com/css?family=Quicksand:400,500,600,700&display=swap"} rel="stylesheet" />{"\n    "}<link href={`${s(BASE)}assets/bootstrap/css/bootstrap.min.css`} rel="stylesheet" type="text/css" />{"\n    "}<link href={`${s(BASE)}assets/assets/css/plugins.css`} rel="stylesheet" type="text/css" />{"\n\t"}<PhpScript src={`https://netdna.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js`} />{"\n"}<link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet" />{"\n"}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/datatables.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/dt-global_style.css`} />{"\n    \n"}<style type="text/css" dangerouslySetInnerHTML={{ __html: `
  
  .social-feed-separated .social-avatar {
    float: left;
    padding: 0;
    
  }
  .social-feed-separated .social-avatar img {
    width: 52px;
    height: 52px;
    border: 1px solid #e7eaec;
  }
  .social-feed-separated .social-feed-box .social-avatar {
    padding: 15px 15px 0 15px;
    float: none;
  }
  .social-feed-box {
    /*padding: 15px;*/
    border: 1px solid #e7eaec;
    background: #fff;
    margin-bottom: 15px;
  }
  .article .social-feed-box {
    margin-bottom: 0;
    border-bottom: none;
  }
  .article .social-feed-box:last-child {
    margin-bottom: 0;
    border-bottom: 1px solid #e7eaec;
  }
  .article .social-feed-box p {
    font-size: 13px;
    line-height: 18px;
  }
  .social-action {
    margin: 15px;
  }
  .social-avatar {
    padding: 15px 15px 0 15px;
   
  }
  .social-comment .social-comment {
    margin-left: 45px;
  }
  .social-avatar img {
    height: 40px;
    border-radius:50px;
    width: 40px;
    margin-right: 10px;
  }
  .social-avatar .media-body a {
    font-size: 14px;
    display: block;
    
  }
  .social-body {
    padding: 15px;
  }
  .social-body img {
    margin-bottom: 10px;
    border-radius:5px;
    width:100%;
    border: 20px solid #F0F0F0;
    text-align:center;
    
  }
  .social-footer {
    border-top: 1px solid #e7eaec;
    padding: 10px 15px;
    background: #f9f9f9;
  }
  .social-footer .social-comment img {
    width: 32px;
    margin-right: 10px;
  }
  .social-comment:first-child {
    margin-top: 0;
  }
  .social-comment {
    margin-top: 15px;
  }
  .social-comment textarea {
    font-size: 12px;
  }
  
  
  .form-control, .single-line {
      background-color: #FFFFFF;
      background-image: none;
      border: 1px solid #e5e6e7;
      border-radius: 1px;
      color: inherit;
      display: block;
      padding: 6px 12px;
      transition: border-color 0.15s ease-in-out 0s, box-shadow 0.15s ease-in-out 0s;
      width: 100%;
      font-size: 14px;
  }
  
  
  .ibox {
    clear: both;
    margin-bottom: 25px;
    margin-top: 0;
    padding: 0;
  }
  .ibox.collapsed .ibox-content {
    display: none;
  }
  .ibox.collapsed .fa.fa-chevron-up:before {
    content: "\\f078";
  }
  .ibox.collapsed .fa.fa-chevron-down:before {
    content: "\\f077";
  }
  .ibox:after,
  .ibox:before {
    display: table;
  }
  .ibox-title {
    -moz-border-bottom-colors: none;
    -moz-border-left-colors: none;
    -moz-border-right-colors: none;
    -moz-border-top-colors: none;
    background-color: #ffffff;
    border-color: #e7eaec;
    border-image: none;
    border-style: solid solid none;
    border-width: 3px 0 0;
    color: inherit;
    margin-bottom: 0;
    padding: 14px 15px 7px;
    min-height: 48px;
  }
  .ibox-content {
    background-color: #ffffff;
    color: inherit;
    padding: 15px 20px 20px 20px;
    border-color: #e7eaec;
    border-image: none;
    border-style: solid solid none;
    border-width: 1px 0;
  }
  .ibox-footer {
    color: inherit;
    border-top: 1px solid #e7eaec;
    font-size: 90%;
    background: #ffffff;
    padding: 10px 15px;
  }
  
  
  .panel {
      box-shadow: 0 2px 0 rgba(0,0,0,0.075);
      border-radius: 0;
      border: 0;
      margin-bottom: 15px;
  }
  
  .panel .panel-footer, .panel>:last-child {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
  }
  
  .panel .panel-heading, .panel>:first-child {
      border-top-left-radius: 0;
      border-top-right-radius: 0;
  }
  
  .panel-body {
      padding: 25px 20px;
  }
  
  ` }} />{"\n \n "}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n            "}<div className="layout-px-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                \n                "}<div className="row layout-top-spacing" id="cancel-row">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                \n                    "}<div className="col-xl-12 col-lg-12 col-sm-12  layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<div className="widget-content widget-content-area br-6">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<PhpForm method="GET" style={{"float": "right", "marginRight": "20px"}} action="">{"\n                        "}<select className="mt-4 mb-4 btn btn-primary" name="umu"><option>{"Hitamo isibo\n                "}</option><option>{"ubutwari\n                "}</option><option>{"ubumwe \n                "}</option></select>{"\n                "}<input className="mt-4 mb-4 btn btn-primary" type="submit" name="submitt" value="go" />{"\n               "}</PhpForm>{"\n               "}</Fragment>);
  if (T((($get?.["submitt"] !== undefined && $get?.["submitt"] !== null)))) {
  (v_selected = $get["umu"]);
  if (T(eq(v_selected, "ubutwari"))) {
  __o.push(<Fragment key={__k++}>{" "}<h3 style={{"marginLeft": "20px"}}>ISIBO Y'UBUTWARI</h3>{"\n               "}<table id="default-ordering" border="1" style={{"width": "100%", "color": "#000", "fontFamily": "arial"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead><tr style={{"backgroundColor": "#f1f1f1"}}><th>No</th><th>Igikorwa</th><th>Ibyakozwe</th><th>Aho Wakorewe</th><th>Abitabiriye</th><th>Itariki</th><th>Agaciro</th><th className="text-center dt-no-sorting">Fungura</th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  (v_cnt = 0);
  for (v_row of arr(v_data)) {
  ((v_cnt = n(v_cnt) + 1) - 1);
  __o.push(<Fragment key={__k++}><tr><td>{h(v_cnt)}</td><td>{h(v_row.umg_title)}</td><td>{h(v_row.umg_description)}</td><td>{h(v_row.umg_village)}</td><td>{h(v_row.umg_participant)}</td><td>{h(v_row.umg_date)}</td><td>{h(v_row.umg_agaciro)}</td><td className="text-center"><a href={`${s(BASE)}umudugudu/amafoto.php`}><button className="btn btn-primary btn-sm">Amafoto</button></a>{" "}</td></tr></Fragment>);
  }
  return __o;
  })()}</tbody><tfoot><tr style={{"backgroundColor": "#f1f1f1"}}><th>No</th><th>Igikorwa</th><th>Ibyakozwe</th><th>Aho Wakorewe</th><th>Abitabiriye</th><th>Itariki</th><th>Agaciro</th><th className=""></th></tr></tfoot></Fragment>);
  return __o;
  })()}</table></Fragment>);
  } else {
  __o.push(<Fragment key={__k++}>{" "}<h3 style={{"marginLeft": "20px"}}>ISIBO Y'UBUMWE</h3>{"\n                            "}<table id="default-ordering" border="1" style={{"width": "100%", "color": "#000", "fontFamily": "arial"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead><tr style={{"backgroundColor": "#f1f1f1"}}><th>No</th><th>Igikorwa</th><th>Ibyakozwe</th><th>Aho Wakorewe</th><th>Abitabiriye</th><th>Itariki</th><th>Agaciro</th><th className="text-center dt-no-sorting">Fungura</th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  (v_cnt = 0);
  for (v_row of arr(v_data)) {
  ((v_cnt = n(v_cnt) + 1) - 1);
  __o.push(<Fragment key={__k++}><tr><td>{h(v_cnt)}</td><td>{h(v_row.umg_title)}</td><td>{h(v_row.umg_description)}</td><td>{h(v_row.umg_village)}</td><td>{h(v_row.umg_participant)}</td><td>{h(v_row.umg_date)}</td><td>{h(v_row.umg_agaciro)}</td><td className="text-center"><a href={`${s(BASE)}umudugudu/amafoto.php`}><button className="btn btn-primary btn-sm">Amafoto</button></a>{" "}</td></tr></Fragment>);
  }
  return __o;
  })()}</tbody><tfoot><tr style={{"backgroundColor": "#f1f1f1"}}><th>No</th><th>Igikorwa</th><th>Ibyakozwe</th><th>Aho Wakorewe</th><th>Abitabiriye</th><th>Itariki</th><th>Agaciro</th><th className=""></th></tr></tfoot></Fragment>);
  return __o;
  })()}</table>{"\n              "}</Fragment>);
  }
  } else {
  __o.push(<Fragment key={__k++}>{"                "}<h3 style={{"marginLeft": "20px"}}>AMASIBO YOSE</h3>{"\n                            "}<table id="default-ordering" border="1" style={{"width": "100%", "color": "#000", "fontFamily": "arial"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead><tr style={{"backgroundColor": "#f1f1f1"}}><th>No</th><th>Igikorwa</th><th>Ibyakozwe</th><th>Aho Wakorewe</th><th>Abitabiriye</th><th>Itariki</th><th>Agaciro</th><th className="text-center dt-no-sorting">Fungura</th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  (v_cnt = 0);
  for (v_row of arr(v_data)) {
  ((v_cnt = n(v_cnt) + 1) - 1);
  __o.push(<Fragment key={__k++}><tr><td>{h(v_cnt)}</td><td>{h(v_row.umg_title)}</td><td>{h(v_row.umg_description)}</td><td>{h(v_row.umg_village)}</td><td>{h(v_row.umg_participant)}</td><td>{h(v_row.umg_date)}</td><td>{h(v_row.umg_agaciro)}</td><td className="text-center"><a href={`${s(BASE)}umudugudu/amafoto.php`}><button className="btn btn-primary btn-sm">Amafoto</button></a>{" "}</td></tr></Fragment>);
  }
  return __o;
  })()}</tbody><tfoot><tr style={{"backgroundColor": "#f1f1f1"}}><th>No</th><th>Igikorwa</th><th>Ibyakozwe</th><th>Aho Wakorewe</th><th>Abitabiriye</th><th>Itariki</th><th>Agaciro</th><th className=""></th></tr></tfoot></Fragment>);
  return __o;
  })()}</table>{"\n                            "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n       \n        "}</Fragment>);
  return __o;
  })()}</div>{"\n   \n       \n  \n    "}<PhpScript src={`${s(BASE)}assets/assets/js/custom.js`} />{"\n    \n\n    \n    "}<PhpScript src={`${s(BASE)}assets/plugins/table/datatable/datatables.js`} />{"\n    "}<PhpScript code={`        
          $('#default-ordering').DataTable( {
              "dom": "<'dt--top-section'<'row'<'col-12 col-sm-6 d-flex justify-content-sm-start justify-content-center'l><'col-12 col-sm-6 d-flex justify-content-sm-end justify-content-center mt-sm-0 mt-3'f>>>" +
          "<'table-responsive'tr>" +
          "<'dt--bottom-section d-sm-flex justify-content-sm-between text-center'<'dt--pages-count  mb-sm-0 mb-3'i><'dt--pagination'p>>",
              "oLanguage": {
                  "oPaginate": { "sPrevious": '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-left"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>', "sNext": '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>' },
                  "sInfo": "Showing page _PAGE_ of _PAGES_",
                  "sSearch": '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-search"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
                  "sSearchPlaceholder": "Search...",
                 "sLengthMenu": "Results :  _MENU_",
              },
              "order": [[ 3, "desc" ]],
              "stripeClasses": [],
              "lengthMenu": [7, 10, 20, 50],
              "pageLength": 7,
              drawCallback: function () { $('.dataTables_paginate > .pagination').addClass(' pagination-style-13 pagination-bordered'); }
  	    } );
      `} />{"\n"}{children}</Fragment>);
  return <>{__o}</>;
}
