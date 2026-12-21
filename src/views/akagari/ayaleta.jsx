// Generated from application/views/akagari/ayaleta.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { amatangazo: v_amatangazo } = $d;
  let v_value;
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
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="container">{"\n"}<div className="col-md-9" style={{"paddingRight": "30px"}}>{"\n"}<div className="col-lg-12 col-12 layout-spacing">{"\n                            "}<div className="statbox widget box box-shadow">{"\n                                "}<div className="widget-header">{"                                \n                                    "}<div className="row">{"\n                                        "}<div className="col-xl-12 col-md-12 col-sm-12 col-12">{"\n                                        "}</div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                                "}<div style={{"color": "#000", "fontWeight": "bold"}} className="widget-content widget-content-area">{"\n                                    "}<PhpForm action="/akagari/do_upload_ikira" method="post" acceptCharset="utf-8" encType="multipart/form-data">{"                                        "}<div className="form-group mb-4">{"\n                                            "}<input type="text" name="title" className="form-control" id="exampleFormControlInput2" required placeholder="ITANGAZO" />{"\n                                        "}</div>{"\n \n                                        "}<div className="form-group mb-4">{"\n                                           "}<textarea name="myTextarea" id="myTextarea" defaultValue={``} />{"\n                                        "}</div>{"\n                                        "}<div className="form-group mb-4 mt-3">{"\n                                            "}<label style={{"color": "#000"}} htmlFor="exampleFormControlFile1">Ikirangwa(pdf*)</label>{"\n                                            "}<input type="file" name="ufile" id="InputFile" accept="application/pdf" />{"\n                                        "}</div>{"\n                                        "}<button className="btn btn-lg btn-primary btn-block" id="btn-submit" type="submit">Emeza</button>{"\n                                    "}</PhpForm>{"\n                                "}</div>{"\n                            "}</div>{"\n                        "}</div>{"\n\n   \n   \n"}</div>{"\n"}</div>{"\n\n                    "}<div className="test">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<div className="widget widget-activity-five">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                            "}<div className="widget-heading">{"\n                                "}<h5 className="">{" AMATANGAZO YOSE"}</h5>{"\n\n                                "}<div className="task-action">{"\n                                    "}<div className="dropdown">{"\n                                        "}<a className="dropdown-toggle" href="#" role="button" id="pendingTask" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">{"\n                                            "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-more-horizontal"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>{"\n                                        "}</a>{"\n\n                                        "}<div className="dropdown-menu dropdown-menu-right" aria-labelledby="pendingTask" style={{"willChange": "transform"}}>{"\n                                            "}<a className="dropdown-item" href="javascript:void(0);">View All</a>{"\n                                            "}<a className="dropdown-item" href="javascript:void(0);">Mark as Read</a>{"\n                                        "}</div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                            "}</div>{"\n\n                            "}<div className="widget-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                                "}<div className="w-shadow-top"></div>{"\n\n                                "}<div className="mt-container mx-auto" style={{"height": "470px", "overflow": "auto"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                    "}<div className="timeline-line">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                        "}</Fragment>);
  for (v_value of arr(v_amatangazo)) {
  __o.push(<Fragment key={__k++}>{"                                            "}<div className="item-timeline timeline-new">{"\n                                                "}<div className="t-dot">{"\n                                                    "}<div className="t-success"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-mail"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>{"\n                                                "}</div>{"\n                                                "}<div className="t-content">{"\n                                                    "}<div className="t-uppercontent">{"\n                                                        "}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{h(v_value.ama_title)}{" : "}<br /><a href={`${s(BASE)}akagari/soma/${s(v_value.ama_id)}`}><span>Soma Itangazo</span></a></h5>{"\n                                                    "}</div>{"\n                                                    "}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>{h(v_value.ama_created_on)}</p>{"\n                                                "}</div>{"\n                                            "}</div>{"\n                                            "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"                                    \n                                    "}</Fragment>);
  return __o;
  })()}</div>{"                                    \n                                "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                                "}<div className="w-shadow-bottom"></div>{"\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}<PhpScript src={`${s(BASE)}assets/tinymce/tinymce.min.js`} />{"\n                    "}<PhpScript type="text/javascript" code={`
                        tinymce.init({
                            selector: '#myTextarea',
                            branding: false
                        });
                      `} />{"\n"}{children}</Fragment>);
  return __o;
  })()}</div></Fragment>);
  return __o;
  })()}</div></Fragment>);
  return __o;
  })()}</div></Fragment>);
  return <>{__o}</>;
}
