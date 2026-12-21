// Generated from application/views/umudugudu/kwandika_umuyobozi.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { amasibo: v_amasibo } = $d;
  let v_row;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><meta charSet="utf-8" />{"\n    \n    \n\n    "}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n\t"}<PhpScript src={`https://code.jquery.com/jquery-1.10.2.min.js`} />{"\n \n\t"}<PhpScript src={`https://netdna.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js`} />{"\n"}<link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet" />{"\n"}<style type="text/css" dangerouslySetInnerHTML={{ __html: `
  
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
  __o.push(<Fragment key={__k++}>{"\n"}<div className="col-md-9" style={{"paddingRight": "30px"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n"}<div className="col-lg-12 col-12 layout-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                            "}<div className="statbox widget box box-shadow">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                "}<div className="widget-header">{"                                \n                                    "}<div className="row">{"\n                                        "}<div className="col-xl-12 col-md-12 col-sm-12 col-12">{"\n                                            "}<h4 style={{"fontFamily": "Sans-serif", "textAlign": "center", "textTransform": "none", "color": "#000", "fontWeight": "bold"}}>UZUZA NEZA HANO IBISABWA</h4>{"\n                                        "}</div>{"\n                                    "}</div>{"\n                                "}</div>{"\n                                "}<div style={{"color": "#000", "fontWeight": "bold"}} className="widget-content widget-content-area">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                    "}<PhpForm method="post">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                        "}<div className="form-group mb-4">{"\n                                            "}<label style={{"color": "#000"}} htmlFor="exampleFormControlInput2">NIMERO Y'IRANGAMUNTU</label>{"\n                                            "}<input type="text" name="nid" className="form-control" id="exampleFormControlInput2" placeholder="UHAGARARIYE UMURYANGO" />{"\n                                        "}</div>{"\n                                        "}<div className="form-group mb-4">{"\n                                            "}<label style={{"color": "#000"}} htmlFor="exampleFormControlInput2">IZINA RYAMBERE</label>{"\n                                            "}<input type="text" name="firstname" className="form-control" id="exampleFormControlInput2" placeholder="IZINA RYAMBERE" />{"\n                                        "}</div>{"\n                                        "}<div className="form-group mb-4">{"\n                                            "}<label style={{"color": "#000"}} htmlFor="exampleFormControlInput2">IZINA RYANYUMA</label>{"\n                                            "}<input type="text" name="lastname" className="form-control" id="exampleFormControlInput2" placeholder="IZINA RYANYUMA" />{"\n                                        "}</div>{"\n                                        "}<div className="form-group mb-4">{"\n                                            "}<label style={{"color": "#000"}} htmlFor="exampleFormControlInput2">NIMERO YA TELEPHONE</label>{"\n                                            "}<input type="text" name="phone" className="form-control" id="exampleFormControlInput2" placeholder="+2507865643534" />{"\n                                        "}</div>{"\n                                        "}<div className="form-group mb-4">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                            "}<label style={{"color": "#000"}} htmlFor="exampleFormControlInput2">ICYO ASHINZWE</label>{"\n                                            "}<select name="isibo" className="mt-4 mb-4 btn btn-primary" required>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><option selectd="">--Hitamo Isibo--</option></Fragment>);
  if (T(((v_amasibo !== undefined && v_amasibo !== null)))) {
  if (T(!eq(v_amasibo, null))) {
  for (v_row of arr(v_amasibo)) {
  __o.push(<Fragment key={__k++}><option value={s(v_row.isibo_code)}>{h((s("Isibo - ") + s(v_row.isibo_name)))}</option></Fragment>);
  }
  } else {
  __o.push(<Fragment key={__k++}><option disabled>No Data Found</option></Fragment>);
  }
  }
  return __o;
  })()}</select>{"\n                                            "}<input type="submit" name="send" value="OHEREZA" className="mt-4 mb-4 btn btn-primary" id="exampleFormControlInput2" />{"\n                                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                                    "}</Fragment>);
  return __o;
  })()}</PhpForm>{"\n                                "}</Fragment>);
  return __o;
  })()}</div>{"\n                            "}</Fragment>);
  return __o;
  })()}</div>{"\n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n\n   \n   \n"}</Fragment>);
  return __o;
  })()}</div>{"\n"}</Fragment>);
  return __o;
  })()}</div>{"\n"}<div className="test" style={{"overflow": "scroll", "height": "600px"}}>{"\n                        "}<div className="widget widget-activity-five" style={{"overflow": "scroll"}}>{"\n   "}<h5 style={{"paddingTop": "20px"}}>{" ABATURAGE"}</h5>{"\n                           "}<center>{"\n                            "}<div className="widget-content">{"\n                                "}<div id="chart-2" className=""></div>{"\n                            "}</div>{"\n"}</center>{"\n"}<hr />{"\n"}<h5>ABASHYITSI</h5>{"\n"}<PhpScript src={`https://cdnjs.cloudflare.com/ajax/libs/Chart.js/2.5.0/Chart.min.js`} />{"\n"}<canvas id="myChartt" style={{"paddingRight": "15px"}} width="350" height="350"></canvas>{"\n\n\n\n                        "}</div>{"\n                    "}</div>{"\n                    "}<PhpScript code={`
                          var ctx = document.getElementById('myChartt').getContext('2d');
                          var myChartt = new Chart(ctx, {
                              type: 'bar',
                              data: {
                                  labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
                                  datasets: [{
                                      label: '# of Votes',
                                      data: [18, 19, 20, 15, 16, 10],
                                      backgroundColor: [
                                          'Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'
                                      ],
                                      borderColor: [
                                          'Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'
                                      ],
                                      borderWidth: 1
                                  }]
                              },
                              options: {
                                  scales: {
                                      y: {
                                          beginAtZero: true
                                      }
                                  }
                              }
                          });
                      `} />{"\n                    "}<PhpScript src={`${s(BASE)}assets/plugins/apex/apexcharts.min.js`} />{"\n                    "}<PhpScript src={`${s(BASE)}assets/assets/js/dashboard/dash_1.js`} />{children}</Fragment>);
  return __o;
  })()}</div></Fragment>);
  return __o;
  })()}</div></Fragment>);
  return __o;
  })()}</div></Fragment>);
  return <>{__o}</>;
}
