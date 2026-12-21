// Generated from application/views/akagari/abaturage.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { data: v_data } = $d;
  let v_row;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n   "}<link rel="icon" type="image/x-icon" href={`${s(BASE)}assets/assets/img/favicon.ico`} />{"\n    "}<link href={`${s(BASE)}assets/assets/css/loader.css`} rel="stylesheet" type="text/css" />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/loader.js`} />{"\n    \n    "}<link href={"https://fonts.googleapis.com/css?family=Quicksand:400,500,600,700&display=swap"} rel="stylesheet" />{"\n    "}<link href={`${s(BASE)}assets/bootstrap/css/bootstrap.min.css`} rel="stylesheet" type="text/css" />{"\n    "}<link href={`${s(BASE)}assets/assets/css/plugins.css`} rel="stylesheet" type="text/css" />{"\n    \n\n    \n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/datatables.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/custom_dt_miscellaneous.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/assets/css/forms/theme-checkbox-radio.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/dt-global_style.css`} />{"\n   \n"}<meta charSet="utf-8" />{"\n    \n    \n\n    "}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n\t"}<PhpScript src={`https://code.jquery.com/jquery-1.10.2.min.js`} />{"\n    "}<link rel="icon" type="image/x-icon" href={`${s(BASE)}assets/assets/img/favicon.ico`} />{"\n    "}<link href={`${s(BASE)}assets/assets/css/loader.css`} rel="stylesheet" type="text/css" />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/loader.js`} />{"\n    \n    "}<link href={"https://fonts.googleapis.com/css?family=Quicksand:400,500,600,700&display=swap"} rel="stylesheet" />{"\n    "}<link href={`${s(BASE)}assets/bootstrap/css/bootstrap.min.css`} rel="stylesheet" type="text/css" />{"\n    "}<link href={`${s(BASE)}assets/assets/css/plugins.css`} rel="stylesheet" type="text/css" />{"\n\t"}<PhpScript src={`https://netdna.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js`} />{"\n"}<link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet" />{"\n"}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/datatables.css`} />{"\n    "}<link rel="stylesheet" type="text/css" href={`${s(BASE)}assets/plugins/table/datatable/dt-global_style.css`} />{"\n    \n"}<style type="text/css" dangerouslySetInnerHTML={{ __html: `
  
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
  
  ` }} />{"\n \n \n \n "}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n            "}<div className="layout-px-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                \n                "}<div style={{"marginTop": "-20px"}} className="seperator-header layout-top-spacing">{"\n                "}</div>{"\n                \n                "}<div className="row layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                    "}<div className="col-lg-12">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        \n                        "}<div className="statbox widget box box-shadow">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                            "}<div className="widget-content widget-content-area">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                "}<div className="table-form">{"\n                                    "}<div className="form-group row mr-3">{"\n                                        "}<label htmlFor="min" className="col-sm-3 col-form-label col-form-label-sm">{" Kuva:"}</label>{"\n                                        "}<div className="col-sm-9">{"\n                                            "}<input type="text" className="form-control form-control-sm" name="min" id="min" placeholder="Andika imyaka" />{"\n                                        "}</div>{"\n                                    "}</div>{"\n    \n                                    "}<div className="form-group row">{"\n                                        "}<label htmlFor="max" className="col-sm-3 col-form-label col-form-label-sm">Kugera:</label>{"\n                                        "}<div className="col-sm-9">{"\n                                            "}<input type="text" className="form-control form-control-sm" name="max" id="max" placeholder="Andika imyaka" />{"\n                                        "}</div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                                "}<table id="show-hide-col" className="table table-hover" style={{"width": "100%"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><thead style={{"borderBottom": "none"}}><tr><th>AMAZINA</th><th>IRANGAMUNTU</th><th>UBWISHINGIZI</th><th>IMYAKA</th><th>IKICIRO</th><th>TELEPHONE</th><th>IGITSINA</th><th style={{"display": "none"}}></th></tr></thead><tbody>{(() => { const __o = []; let __k = 0;
  for (v_row of arr(v_data)) {
  __o.push(<Fragment key={__k++}><tr>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><td>{h((s((s(v_row.mbr_firstname) + s(" "))) + s(v_row.mbr_lastname)))}</td><td>{h(v_row.mbr_nid)}</td><td>{h(v_row.ubw_name)}</td><td>{(() => { const __o = []; let __k = 0;
  if (T((v_row.age > 0))) {
  __o.push(<Fragment key={__k++}>{h((s("Imyaka ") + s(v_row.age)))}</Fragment>);
  } else {
  if (T((v_row.mnth > 0))) {
  __o.push(<Fragment key={__k++}>{h((s("Amezi ") + s(v_row.mnth)))}</Fragment>);
  } else {
  __o.push(<Fragment key={__k++}>{h("munsi y'ukwezi")}</Fragment>);
  }
  }
  return __o;
  })()}</td><td>{h(v_row.cat_category_name)}</td><td>{h(v_row.mbr_phone)}</td><td>{(() => { const __o = []; let __k = 0;
  if (T(eq(v_row.mbr_gender, "female"))) {
  __o.push(<Fragment key={__k++}>{h("Gore")}</Fragment>);
  } else {
  __o.push(<Fragment key={__k++}>{h("Gabo")}</Fragment>);
  }
  return __o;
  })()}</td><td style={{"display": "none"}}>{h(v_row.age)}</td></Fragment>);
  return __o;
  })()}</tr></Fragment>);
  }
  return __o;
  })()}</tbody><tfoot><tr><th>AMAZINA</th><th>IRANGAMUNTU</th><th>UBWISHINGIZI</th><th>IMYAKA</th><th>IKICIRO</th><th>TELEPHONE</th><th>IGITSINA</th><th style={{"display": "none"}}></th></tr></tfoot></Fragment>);
  return __o;
  })()}</table>{"\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n                \n                \n  \n                \n\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n      \n        \n\n    "}</Fragment>);
  return __o;
  })()}</div>{"\n    \n    \n    \n    \n    \n    "}<PhpScript src={`${s(BASE)}assets/assets/js/libs/jquery-3.1.1.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/bootstrap/js/popper.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/bootstrap/js/bootstrap.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/plugins/perfect-scrollbar/perfect-scrollbar.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/app.js`} />{"\n    \n    "}<PhpScript code={`
          $(document).ready(function() {
              App.init();
          });
      `} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/custom.js`} />{"\n    \n    \n    \n    "}<PhpScript src={`${s(BASE)}assets/plugins/table/datatable/datatables.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/plugins/table/datatable/button-ext/dataTables.buttons.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/plugins/table/datatable/custom_miscellaneous.js`} />{"\n       \n     \n    "}{children}</Fragment>);
  return <>{__o}</>;
}
