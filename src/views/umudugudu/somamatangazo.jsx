// Generated from application/views/umudugudu/somamatangazo.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { data: v_data, amatangazo: v_amatangazo } = $d;
  let v_row, v_value;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n   "}<meta charSet="utf-8" />{"\n    \n    \n\n    "}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n\t"}<PhpScript src={`https://code.jquery.com/jquery-1.10.2.min.js`} />{"\n \n\t"}<PhpScript src={`https://netdna.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js`} />{"\n"}<link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet" />{"\n"}<style type="text/css" dangerouslySetInnerHTML={{ __html: `
  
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
  
  ` }} />{"\n\n"}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n            "}<div className="layout-px-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="row layout-top-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="container">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                  "}<div className="col-md-9" style={{"paddingRight": "30px"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                  "}</Fragment>);
  if (T(v_data)) {
  for (v_row of arr(v_data)) {
  __o.push(<Fragment key={__k++}>{"                    "}<div className="social-feed-box">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                      "}<div className="col-md-12" style={{"paddingRight": "30px"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<div className="social-avatar">{"\n                            "}<a href="" className="pull-left">{"\n                                Uwatanze Itangazo:  \n                            "}</a>{"\n                            "}<div className="media-body">{"\n                                "}<h5 className="text-muted">{h((s((s(v_row.adm_lastname) + s(" "))) + s(v_row.adm_firstname)))}</h5>{"\n                            "}</div>{"\n                        "}</div>{"\n                        "}<div className="social-body">{"\n                            "}<h5><u>{h(v_row.ama_title)}</u></h5>{"\n  \n                            "}<p style={{"color": "#000", "fontFamily": "arial", "textAlign": "justify"}}>{"\n                            "}{h(v_row.ama_desc)}{"                            "}</p>{"\n                        "}</div>{"\n                        "}</Fragment>);
  if (T(!eq(v_row.ama_file, ""))) {
  __o.push(<Fragment key={__k++}>{"                            "}<h5><a href="">{"\n                        "}<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-file-earmark-pdf-fill" viewBox="0 0 16 16">{"\n                        "}<path d="M5.523 12.424c.14-.082.293-.162.459-.238a7.878 7.878 0 0 1-.45.606c-.28.337-.498.516-.635.572a.266.266 0 0 1-.035.012.282.282 0 0 1-.026-.044c-.056-.11-.054-.216.04-.36.106-.165.319-.354.647-.548zm2.455-1.647c-.119.025-.237.05-.356.078a21.148 21.148 0 0 0 .5-1.05 12.045 12.045 0 0 0 .51.858c-.217.032-.436.07-.654.114zm2.525.939a3.881 3.881 0 0 1-.435-.41c.228.005.434.022.612.054.317.057.466.147.518.209a.095.095 0 0 1 .026.064.436.436 0 0 1-.06.2.307.307 0 0 1-.094.124.107.107 0 0 1-.069.015c-.09-.003-.258-.066-.498-.256zM8.278 6.97c-.04.244-.108.524-.2.829a4.86 4.86 0 0 1-.089-.346c-.076-.353-.087-.63-.046-.822.038-.177.11-.248.196-.283a.517.517 0 0 1 .145-.04c.013.03.028.092.032.198.005.122-.007.277-.038.465z"></path>{"\n                        "}<path fillRule="evenodd" d="M4 0h5.293A1 1 0 0 1 10 .293L13.707 4a1 1 0 0 1 .293.707V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm5.5 1.5v2a1 1 0 0 0 1 1h2l-3-3zM4.165 13.668c.09.18.23.343.438.419.207.075.412.04.58-.03.318-.13.635-.436.926-.786.333-.401.683-.927 1.021-1.51a11.651 11.651 0 0 1 1.997-.406c.3.383.61.713.91.95.28.22.603.403.934.417a.856.856 0 0 0 .51-.138c.155-.101.27-.247.354-.416.09-.181.145-.37.138-.563a.844.844 0 0 0-.2-.518c-.226-.27-.596-.4-.96-.465a5.76 5.76 0 0 0-1.335-.05 10.954 10.954 0 0 1-.98-1.686c.25-.66.437-1.284.52-1.794.036-.218.055-.426.048-.614a1.238 1.238 0 0 0-.127-.538.7.7 0 0 0-.477-.365c-.202-.043-.41 0-.601.077-.377.15-.576.47-.651.823-.073.34-.04.736.046 1.136.088.406.238.848.43 1.295a19.697 19.697 0 0 1-1.062 2.227 7.662 7.662 0 0 0-1.482.645c-.37.22-.699.48-.897.787-.21.326-.275.714-.08 1.103z"></path>{"\n                        "}</svg>Kanda hano ufungura Itangazo Usome</a></h5>{"\n                            "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"                        "}<div className="social-body">{"\n                            "}<b>Ritanzwe kuwa:</b>{h((s(" ") + s(v_row.ama_created_on)))}{"                        "}</div>{"\n                      "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  }
  } else {
  __o.push(<Fragment key={__k++}>{"                    "}<center>Ntamatangazo ahari...</center>{"\n                    "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"  \n                  "}</Fragment>);
  return __o;
  })()}</div>{"\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                    "}<div className="test">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<div className="widget widget-activity-five">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                            "}<div className="widget-heading">{"\n                                "}<h5 className="">{" AMATANGAZO YOSE"}</h5>{"\n\n                                "}<div className="task-action">{"\n                                    "}<div className="dropdown">{"\n                                        "}<a className="dropdown-toggle" href="#" role="button" id="pendingTask" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">{"\n                                            "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-more-horizontal"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>{"\n                                        "}</a>{"\n\n                                        "}<div className="dropdown-menu dropdown-menu-right" aria-labelledby="pendingTask" style={{"willChange": "transform"}}>{"\n                                            "}<a className="dropdown-item" href="javascript:void(0);">View All</a>{"\n                                            "}<a className="dropdown-item" href="javascript:void(0);">Mark as Read</a>{"\n                                        "}</div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                            "}</div>{"\n\n                            "}<div className="widget-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                                "}<div className="w-shadow-top"></div>{"\n\n                                "}<div className="mt-container mx-auto" style={{"height": "470px", "overflow": "auto"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                    "}<div className="timeline-line">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                        "}</Fragment>);
  for (v_value of arr(v_amatangazo)) {
  __o.push(<Fragment key={__k++}>{"                                            "}<div className="item-timeline timeline-new">{"\n                                                "}<div className="t-dot">{"\n                                                    "}<div className="t-success"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-mail"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>{"\n                                                "}</div>{"\n                                                "}<div className="t-content">{"\n                                                    "}<div className="t-uppercontent">{"\n                                                        "}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{h(v_value.ama_title)}{" : "}<br /><a href={`${s(BASE)}umudugudu/soma/${s(v_value.ama_id)}`}><span>Soma Itangazo</span></a></h5>{"\n                                                    "}</div>{"\n                                                    "}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>{h(v_value.ama_created_on)}</p>{"\n                                                "}</div>{"\n                                            "}</div>{"\n                                            "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"                                    \n                                    "}</Fragment>);
  return __o;
  })()}</div>{"                                 \n                                "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                "}<div className="w-shadow-bottom"></div>{"\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n"}{children}</Fragment>);
  return __o;
  })()}</div></Fragment>);
  return __o;
  })()}</div></Fragment>);
  return __o;
  })()}</div></Fragment>);
  return <>{__o}</>;
}
