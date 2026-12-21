// Generated from application/views/ibyibwe.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"  "}<meta charSet="utf-8" />{"\n    \n    \n\n    "}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n\t"}<PhpScript src={`https://code.jquery.com/jquery-1.10.2.min.js`} />{"\n \n\t"}<PhpScript src={`https://netdna.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js`} />{"\n"}<link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet" />{"\n"}<style type="text/css" dangerouslySetInnerHTML={{ __html: `
  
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
  
  ` }} />{"\n\n"}<div id="content" className="main-content">{"\n            "}<div className="layout-px-spacing">{"\n                "}<div className="row layout-top-spacing">{"\n                "}<div className="container">{"\n"}<div className="col-md-9" style={{"paddingRight": "30px"}}>{"\n"}<div className="social-feed-box">{"\n\n"}<div className="pull-right social-action dropdown">{"\n            "}<button>{"\n               "}<a href={`${s(BASE)}family/kwandika_ibyibwe`}>{" "}<i className="fa fa-star">{" MENYEKANISHA IBYIBWE"}</i></a>{"\n            "}</button>{"\n            \n        "}</div>{"\n"}<div className="social-avatar">{"\n    "}<a href="" className="pull-left">{"\n        "}<img alt="image" src={`${s(BASE)}assets/assets/img/profile.jpg`} />{"\n    "}</a>{"\n    "}<div className="media-body">{"\n        "}<a href="#">{"\n           Dadoh Bernard\n        "}</a>{"\n        "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-body">{"\n"}<h4>ABAJURA BIBYE SACCO MUMASAHA YIJORO</h4>{"\n  \n"}<p style={{"color": "#000", "fontFamily": "arial", "textAlign": "justify"}}>{"\n                Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n                default model text, and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text. Lorem Ipsum as their\n                default model text and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text.\n            "}</p>{"\n            "}<img src={`${s(BASE)}assets/assets/img/thief.jpg`} className="img-responsive" />{"\n"}</div>{"\n\n\n"}</div>{"\n\n"}<div className="social-feed-box">{"\n\n       \n"}<div className="social-avatar">{"\n    "}<a href="" className="pull-left">{"\n        "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n    "}</a>{"\n    "}<div className="media-body">{"\n        "}<a href="#">{"\n            KAMANA Jean Bosco\n        "}</a>{"\n        "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-body">{"\n"}<h4>HAMAZE KWIBWA INGO 20 MUKWEZI KUMWE</h4>{"\n"}<p style={{"color": "#000", "fontFamily": "arial", "textAlign": "justify"}}>{"\n                Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n                default model text, and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text. Lorem Ipsum as their\n                default model text and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text.\n            "}</p>{"\n            "}<img src={`${s(BASE)}assets/assets/img/thief1.jpg`} className="img-responsive" />{"\n\n"}</div>{"\n\n"}</div>{"\n    "}<div className="social-feed-box">{"\n\n      \n        "}<div className="social-avatar">{"\n            "}<a href="" className="pull-left">{"\n            "}<img alt="image" src={`${s(BASE)}assets/assets/img/profile4.jpg`} />{"            "}</a>{"\n            "}<div className="media-body">{"\n                "}<a href="#">{"\n                    UMUTWARASIBO\n                "}</a>{"\n                "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-body" style={{"color": "#000"}}>{"\n        "}<h4>ITANGAZO "AHO UMUGANDA UZABERA"</h4>{"\n                "}<p style={{"color": "#000", "fontFamily": "arial", "textAlign": "justify"}}>{"\n                Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n                default model text, and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text. Lorem Ipsum as their\n                default model text and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text.\n            "}</p>{"\n            "}<img src={`${s(BASE)}assets/assets/img/thief.jpg`} className="img-responsive" />{"\n            \n        "}</div>{"\n       \n\n    "}</div>{"\n   \n   \n"}</div>{"\n"}</div>{"\n\n                    "}<div className="test">{"\n                        "}<div className="widget widget-activity-five">{"\n\n                            "}<div className="widget-heading">{"\n                                "}<h5 className="">{" AMATANGAZO"}</h5>{"\n\n                                "}<div className="task-action">{"\n                                    "}<div className="dropdown">{"\n                                        "}<a className="dropdown-toggle" href="#" role="button" id="pendingTask" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">{"\n                                            "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-more-horizontal"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>{"\n                                        "}</a>{"\n\n                                        "}<div className="dropdown-menu dropdown-menu-right" aria-labelledby="pendingTask" style={{"willChange": "transform"}}>{"\n                                            "}<a className="dropdown-item" href="javascript:void(0);">View All</a>{"\n                                            "}<a className="dropdown-item" href="javascript:void(0);">Mark as Read</a>{"\n                                        "}</div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                            "}</div>{"\n\n                            "}<div className="widget-content">{"\n\n                                "}<div className="w-shadow-top"></div>{"\n\n                                "}<div className="mt-container mx-auto" style={{"height": "470px", "overflow": "auto"}}>{"\n                                    "}<div className="timeline-line">{"\n                                        \n                                        "}<div className="item-timeline timeline-new">{"\n                                            "}<div className="t-dot">{"\n                                                "}<div className="t-secondary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div>{"\n                                            "}</div>{"\n                                            "}<div className="t-content">{"\n                                                "}<div className="t-uppercontent">{"\n                                                    "}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{"Amabwiriza yasohotse yo kwirinda corona virus : "}<a href="javscript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n                                                "}</div>{"\n                                                "}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>27 Feb 2020, 12:00PM</p>{"\n                                            "}</div>{"\n                                        "}</div>{"\n\n                                        "}<div className="item-timeline timeline-new">{"\n                                            "}<div className="t-dot">{"\n                                                "}<div className="t-success"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-mail"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>{"\n                                            "}</div>{"\n                                            "}<div className="t-content">{"\n                                                "}<div className="t-uppercontent">{"\n                                                    "}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{"Menya Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n                                                "}</div>{"\n                                                "}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>28 Feb 2020, 12:30PM</p>{"\n                                            "}</div>{"\n                                        "}</div>{"\n                                         \n                                        "}<div className="item-timeline timeline-new">{"\n                                            "}<div className="t-dot">{"\n                                                "}<div className="t-secondary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div>{"\n                                            "}</div>{"\n                                            "}<div className="t-content">{"\n                                                "}<div className="t-uppercontent">{"\n                                                    "}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{"Itangazo Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n                                                "}</div>{"\n                                                "}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>28 Feb 2020, 12:30PM</p>{"\n                                            "}</div>{"\n                                        "}</div>{"\n\n                                        "}<div className="item-timeline timeline-new">{"\n                                            "}<div className="t-dot">{"\n                                                "}<div className="t-success"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-mail"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>{"\n                                            "}</div>{"\n                                            "}<div className="t-content">{"\n                                                "}<div className="t-uppercontent">{"\n                                                    "}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{" Aho umuganda usoza ukwezi gutaha uzabera: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n                                                "}</div>{"\n                                                "}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>28 Feb 2020, 2:40PM</p>{"\n                                            "}</div>{"\n                                        "}</div>{"\n\n                                        "}<div className="item-timeline timeline-new">{"\n                                            "}<div className="t-dot">{"\n                                                "}<div className="t-primary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-check"><polyline points="20 6 9 17 4 12"></polyline></svg></div>{"\n                                            "}</div>{"\n                                            "}<div className="t-content">{"\n                                                "}<div className="t-uppercontent">{"\n                                                    "}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{"Menya Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n                                                "}</div>{"\n                                                "}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>28 Feb 2020, 13:30PM</p>{"\n                                            "}</div>{"\n                                        "}</div>{"\n\n                                        "}<div className="item-timeline timeline-new">{"\n                                            "}<div className="t-dot">{"\n                                                "}<div className="t-danger"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-check"><polyline points="20 6 9 17 4 12"></polyline></svg></div>{"\n                                            "}</div>{"\n                                            "}<div className="t-content">{"\n                                                "}<div className="t-uppercontent">{"\n                                                    "}<h5>{"Menya Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n                                                "}</div>{"\n                                                "}<p>28 Feb 2020, 11:31PM</p>{"\n                                            "}</div>{"\n                                        "}</div>{"\n\n                                        "}<div className="item-timeline timeline-new">{"\n                                            "}<div className="t-dot">{"\n                                                "}<div className="t-warning"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-file"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg></div>{"\n                                            "}</div>{"\n                                            "}<div className="t-content">{"\n                                                "}<div className="t-uppercontent">{"\n                                                    "}<h5>{"Menya Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n                                                "}</div>{"\n                                                "}<p>28 Feb 2020, 6:55PM</p>{"\n                                            "}</div>{"\n                                        "}</div>{"\n\n                                        "}<div className="item-timeline timeline-new">{"\n                                            "}<div className="t-dot">{"\n                                                "}<div className="t-dark"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-server"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6" y2="6"></line><line x1="6" y1="18" x2="6" y2="18"></line></svg></div>{"\n                                            "}</div>{"\n                                            "}<div className="t-content">{"\n                                                "}<div className="t-uppercontent">{"\n                                                    "}<h5>Server rebooted successfully</h5>{"\n                                                    "}<span className=""></span>{"\n                                                "}</div>{"\n                                                "}<p>06 Apr, 2020</p>{"\n                                            "}</div>{"\n                                        "}</div>{"                                      \n                                    "}</div>{"                                    \n                                "}</div>{"\n\n                                "}<div className="w-shadow-bottom"></div>{"\n                            "}</div>{"\n                        "}</div>{"\n                    "}</div>{"\n"}{children}</div></div></div></Fragment>);
  return <>{__o}</>;
}
