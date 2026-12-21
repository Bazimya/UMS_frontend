// Generated from application/views/umudugudu/index.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  let v_php_var;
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
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="container">{"\n"}<div className="col-md-9" style={{"paddingRight": "30px"}}>{"\n"}<div className="social-feed-box">{"            \n\n            "}<div className="panel-body">{"\n        \t\t"}<textarea className="form-control" rows="1" placeholder="Andika Igitekerezo Cyawe" style={{"height": "50px", "paddingTop": "10px", "borderRadius": "30px", "backgroundColor": "#fff", "color": "#000", "fontWeight": "bold", "fontSize": "16px", "margin": "10px"}} defaultValue={``} />{"\n        \t\t"}<div className="mar-top clearfix" style={{"marginLeft": "15px"}}>{"\n        \t\t\t"}<button className="btn btn-sm btn-primary pull-right" type="submit"><i className="fa fa-share-alt"></i>{" Ohereza"}</button>{"\n                    "}<a className="btn btn-trans btn-icon fa fa-camera add-tooltip" style={{"color": "blue", "margin": "5px"}} href="#" data-original-title="Add Photo" data-toggle="tooltip">{" Amafoto"}</a>{"\n        \t\t\t"}<a className="btn btn-trans btn-icon fa fa-video-camera add-tooltip" style={{"color": "red", "margin": "5px"}} href="#" data-original-title="Add Video" data-toggle="tooltip">{" Video"}</a>{"\n        \t\t\t"}<a className="btn btn-trans btn-icon fa fa-file add-tooltip" style={{"color": "green", "margin": "5px"}} href="#" data-original-title="Add File" data-toggle="tooltip">{" Add File"}</a>{"\n        \t\t"}</div>{"\n        \t"}</div>{"\n\n"}</div>{"\n    "}<div className="social-feed-box">{"\n\n        "}<div className="pull-right social-action dropdown">{"\n            "}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n                "}<i className="fa fa-angle-down"></i>{"\n            "}</button>{"\n            "}<ul className="dropdown-menu m-t-xs">{"\n                "}<li><a href="#">Config</a></li>{"\n            "}</ul>{"\n        "}</div>{"\n        "}<div className="social-avatar">{"\n            "}<a href="" className="pull-left">{"\n            "}<img alt="image" src={`${s(BASE)}assets/assets/img/profile4.jpg`} />{"            "}</a>{"\n            "}<div className="media-body">{"\n                "}<a href="#">{"\n                    Andrew Williams\n                "}</a>{"\n                "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-body" style={{"color": "#000"}}>{"\n            "}<p style={{"color": "#000", "fontFamily": "arial", "textAlign": "justify"}}>{"\n                Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n                default model text, and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text. Lorem Ipsum as their\n                default model text and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text.\n            "}</p>{"\n            "}<img src={`${s(BASE)}assets/assets/img/new2.jpg`} className="img-responsive" />{"\n            "}<div className="btn-group">{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-footer">{"\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<a href="#">{"\n                        Andrew Williams\n                    "}</a>{"\n                    Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n                    "}<br />{"\n                    "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n                    "}<small className="text-muted">12.06.2014</small>{"\n                "}</div>{"\n            "}</div>{"\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<a href="#">{"\n                        Andrew Williams\n                    "}</a>{"\n                    Making this the first true generator on the Internet. It uses a dictionary of.\n                    "}<br />{"\n                    "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n                    "}<small className="text-muted">10.07.2014</small>{"\n                "}</div>{"\n            "}</div>{"\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<a href="#">{"\n                        Andrew Williams\n                    "}</a>{"\n                    Making this the first true generator on the Internet. It uses a dictionary of.\n                    "}<br />{"\n                    "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n                    "}<small className="text-muted">10.07.2014</small>{"\n                "}</div>{"\n            "}</div>{"\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n                "}</div>{"\n            "}</div>{"\n\n        "}</div>{"\n\n    "}</div>{"\n    "}<div className="social-feed-box">{"\n\n"}<div className="pull-right social-action dropdown">{"\n    "}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n        "}<i className="fa fa-angle-down"></i>{"\n    "}</button>{"\n    "}<ul className="dropdown-menu m-t-xs">{"\n        "}<li><a href="#">Config</a></li>{"\n    "}</ul>{"\n"}</div>{"\n"}<div className="social-avatar">{"\n    "}<a href="" className="pull-left">{"\n        "}<img alt="image" src="./assets/img/profile.jpg" />{"\n    "}</a>{"\n    "}<div className="media-body">{"\n        "}<a href="#">{"\n            Andrew Williams\n        "}</a>{"\n        "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-body">{"\n    "}<p>{"\n        Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n        default model text, and a search for 'lorem ipsum' will uncover many web sites still\n        in their infancy. Packages and web page editors now use Lorem Ipsum as their\n        default model text.\n    "}</p>{"\n\n    "}<div className="btn-group">{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-footer">{"\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n        "}<img alt="image" src="./assets/img/profile2.jpg" />{"                "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n            "}<small className="text-muted">12.06.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Making this the first true generator on the Internet. It uses a dictionary of.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n            "}<small className="text-muted">10.07.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n        "}<img alt="image" src="./assets/img/profile3.jpg" />{"                "}</a>{"\n        "}<div className="media-body">{"\n             "}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n        "}</div>{"\n    "}</div>{"\n\n"}</div>{"\n\n"}</div>{"\n"}<div className="social-feed-box">{"\n\n"}<div className="pull-right social-action dropdown">{"\n    "}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n        "}<i className="fa fa-angle-down"></i>{"\n    "}</button>{"\n    "}<ul className="dropdown-menu m-t-xs">{"\n        "}<li><a href="#">Config</a></li>{"\n    "}</ul>{"\n"}</div>{"\n"}<div className="social-avatar">{"\n    "}<a href="" className="pull-left">{"\n    "}<img alt="image" src="./assets/img/profile4.jpg" />{"            "}</a>{"\n    "}<div className="media-body">{"\n        "}<a href="#">{"\n            Andrew Williams\n        "}</a>{"\n        "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-body">{"\n    "}<p>{"\n        Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n        default model text, and a search for 'lorem ipsum' will uncover many web sites still\n        in their infancy. Packages and web page editors now use Lorem Ipsum as their\n        default model text.\n    "}</p>{"\n    "}<p>{"\n        Lorem Ipsum as their\n        default model text, and a search for 'lorem ipsum' will uncover many web sites still\n        in their infancy. Packages and web page editors now use Lorem Ipsum as their\n        default model text.\n    "}</p>{"\n    "}<img src="./assets/img/verr.jpg" className="img-responsive" />{"\n    "}<div className="btn-group">{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-footer">{"\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n            "}<small className="text-muted">12.06.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Making this the first true generator on the Internet. It uses a dictionary of.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n            "}<small className="text-muted">10.07.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Making this the first true generator on the Internet. It uses a dictionary of.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n            "}<small className="text-muted">10.07.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n        "}</div>{"\n    "}</div>{"\n\n"}</div>{"\n\n"}</div>{"\n    "}<div className="social-feed-box">{"\n\n        "}<div className="pull-right social-action dropdown">{"\n            "}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n                "}<i className="fa fa-angle-down"></i>{"\n            "}</button>{"\n            "}<ul className="dropdown-menu m-t-xs">{"\n                "}<li><a href="#">Config</a></li>{"\n            "}</ul>{"\n        "}</div>{"\n        "}<div className="social-avatar">{"\n            "}<a href="" className="pull-left">{"\n                "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n            "}</a>{"\n            "}<div className="media-body">{"\n                "}<a href="#">{"\n                    Andrew Williams\n                "}</a>{"\n                "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-body">{"\n            "}<p>{"\n                 Packages and web page editors now use Lorem Ipsum as their\n                default model text. Page editors now use Lorem Ipsum as their\n                default model text.\n            "}</p>{"\n            "}<div className="btn-group">{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-footer">{"\n\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<a href="#">{"\n                        Andrew Williams\n                    "}</a>{"\n                    Making this the first true generator on the Internet. It uses a dictionary of.\n                    "}<br />{"\n                    "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n                    "}<small className="text-muted">10.07.2014</small>{"\n                "}</div>{"\n            "}</div>{"\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n                "}</div>{"\n            "}</div>{"\n        "}</div>{"\n    "}</div>{"\n"}</div>{"\n"}</div>{"\n\n                    "}<div className="test" style={{"overflow": "scroll", "height": "600px"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                        "}<div className="widget widget-activity-five" style={{"overflow": "scroll"}}>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n   "}<h5 style={{"paddingTop": "20px"}}>{" ABATURAGE\n                           "}<center>{"\n                            "}<div className="widget-content">{"\n                                "}<div id="chart-2" className=""></div>{"\n                            "}</div>{"\n"}</center>{"\n"}<hr />{"\n"}</h5><h5>ABASHYITSI</h5>{"\n"}<PhpScript src={`https://cdnjs.cloudflare.com/ajax/libs/Chart.js/2.5.0/Chart.min.js`} />{"\n"}<canvas id="myChartt" style={{"paddingRight": "15px"}} width="350" height="350"></canvas>{"\n"}</Fragment>);
  (v_php_var = 983);
  __o.push(<Fragment key={__k++}><PhpScript code={`
   var php_var = "${s(v_php_var)}";
  var ctx = document.getElementById('myChartt').getContext('2d');
  var myChartt = new Chart(ctx, {
      type: 'bar',
      data: {
          labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
          datasets: [{
              label: '# of Votes',
              data: [php_var, 19, 20, 15, 16, 10],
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
  `} />{"\n\n\n"}<div className="mt-container mx-auto" style={{"height": "470px", "overflow": "auto"}}>{"\n    "}<div className="timeline-line">{"\n                                          \n    "}</div>{"                                    \n"}</div>{"\n\n"}<div className="w-shadow-bottom"></div>{"\n"}</Fragment>);
  return __o;
  })()}</div>{"\n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n \n\n                    "}<PhpScript src={`${s(BASE)}assets/plugins/apex/apexcharts.min.js`} />{"\n    "}<PhpScript code={`
  
  try {
  
  /*
      ==============================
      |    @Options Charts Script   |
      ==============================
  */
  
  /*
      =============================
          Daily Sales | Options
      =============================
  */
      var d_2options1 = {
        chart: {
              height: 160,
              type: 'bar',
              stacked: true,
              stackType: '100%',
              toolbar: {
                show: false,
              }
          },
          dataLabels: {
              enabled: false,
          },
          stroke: {
              show: true,
              width: 1,
          },
          colors: ['#e2a03f', '#e0e6ed'],
          responsive: [{
              breakpoint: 480,
              options: {
                  legend: {
                      position: 'bottom',
                      offsetX: -10,
                      offsetY: 0
                  }
              }
          }],
          series: [{
              name: 'Sales',
              data: [44, 55, 41, 67, 22, 43, 21]
          },{
              name: 'Last Week',
              data: [13, 23, 20, 8, 13, 27, 33]
          }],
          xaxis: {
              labels: {
                  show: false,
              },
              categories: ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'],
          },
          yaxis: {
              show: false
          },
          fill: {
              opacity: 1
          },
          plotOptions: {
              bar: {
                  horizontal: false,
                  columnWidth: '25%',
                  
              }
          },
          legend: {
              show: false,
          },
          grid: {
              show: false,
              xaxis: {
                  lines: {
                      show: false
                  }
              },
              padding: {
                top: 10,
                right: 0,
                bottom: -40,
                left: 0
              }, 
          },
      }
  
  /*
      =============================
          Total Orders | Options
      =============================
  */ 
  var d_2options2 = {
    chart: {
      id: 'sparkline1',
      group: 'sparklines',
      type: 'area',
      height: 290,
      sparkline: {
        enabled: true
      },
    },
    stroke: {
        curve: 'smooth',
        width: 2
    },
    fill: {
      opacity: 1,
    },
    series: [{
      name: 'Sales',
      data: [28, 40, 36, 52, 38, 60, 38, 52, 36, 40]
    }],
    labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    yaxis: {
      min: 0
    },
    grid: {
      padding: {
        top: 125,
        right: 0,
        bottom: 0,
        left: 0
      }, 
    },
    tooltip: {
      x: {
        show: false,
      },
      theme: 'dark'
    },
    colors: ['#1abc9c']
  }
  
  
  /*
      =================================
          Revenue Monthly | Options
      =================================
  */
  var options1 = {
    chart: {
      fontFamily: 'Nunito, sans-serif',
      height: 365,
      type: 'area',
      zoom: {
          enabled: false
      },
      dropShadow: {
        enabled: true,
        opacity: 0.2,
        blur: 10,
        left: -7,
        top: 22
      },
      toolbar: {
        show: false
      },
      events: {
        mounted: function(ctx, config) {
          const highest1 = ctx.getHighestValueInSeries(0);
          const highest2 = ctx.getHighestValueInSeries(1);
  
          ctx.addPointAnnotation({
            x: new Date(ctx.w.globals.seriesX[0][ctx.w.globals.series[0].indexOf(highest1)]).getTime(),
            y: highest1,
            label: {
              style: {
                cssClass: 'd-none'
              }
            },
            customSVG: {
                SVG: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="#1b55e2" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="feather feather-circle"><circle cx="12" cy="12" r="10"></circle></svg>',
                cssClass: undefined,
                offsetX: -8,
                offsetY: 5
            }
          })
  
          ctx.addPointAnnotation({
            x: new Date(ctx.w.globals.seriesX[1][ctx.w.globals.series[1].indexOf(highest2)]).getTime(),
            y: highest2,
            label: {
              style: {
                cssClass: 'd-none'
              }
            },
            customSVG: {
                SVG: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="#e7515a" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="feather feather-circle"><circle cx="12" cy="12" r="10"></circle></svg>',
                cssClass: undefined,
                offsetX: -8,
                offsetY: 5
            }
          })
        },
      }
    },
    colors: ['#1b55e2', '#e7515a'],
    dataLabels: {
        enabled: false
    },
    markers: {
      discrete: [{
      seriesIndex: 0,
      dataPointIndex: 7,
      fillColor: '#000',
      strokeColor: '#000',
      size: 5
    }, {
      seriesIndex: 2,
      dataPointIndex: 11,
      fillColor: '#000',
      strokeColor: '#000',
      size: 4
    }]
    },
    subtitle: {
      text: '$10,840',
      align: 'left',
      margin: 0,
      offsetX: 95,
      offsetY: 0,
      floating: false,
      style: {
        fontSize: '18px',
        color:  '#4361ee'
      }
    },
    title: {
      text: 'Total Profit',
      align: 'left',
      margin: 0,
      offsetX: -10,
      offsetY: 0,
      floating: false,
      style: {
        fontSize: '18px',
        color:  '#0e1726'
      },
    },
    stroke: {
        show: true,
        curve: 'smooth',
        width: 2,
        lineCap: 'square'
    },
    series: [{
        name: 'Income',
        data: [16800, 16800, 15500, 17800, 15500, 17000, 19000, 16000, 15000, 17000, 14000, 17000]
    }, {
        name: 'Expenses',
        data: [16500, 17500, 16200, 17300, 16000, 19500, 16000, 17000, 16000, 19000, 18000, 19000]
    }],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      crosshairs: {
        show: true
      },
      labels: {
        offsetX: 0,
        offsetY: 5,
        style: {
            fontSize: '12px',
            fontFamily: 'Nunito, sans-serif',
            cssClass: 'apexcharts-xaxis-title',
        },
      }
    },
    yaxis: {
      labels: {
        formatter: function(value, index) {
          return (value / 1000) + 'K'
        },
        offsetX: -22,
        offsetY: 0,
        style: {
            fontSize: '12px',
            fontFamily: 'Nunito, sans-serif',
            cssClass: 'apexcharts-yaxis-title',
        },
      }
    },
    grid: {
      borderColor: '#e0e6ed',
      strokeDashArray: 5,
      xaxis: {
          lines: {
              show: true
          }
      },   
      yaxis: {
          lines: {
              show: false,
          }
      },
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: -10
      }, 
    }, 
    legend: {
      position: 'top',
      horizontalAlign: 'right',
      offsetY: -50,
      fontSize: '16px',
      fontFamily: 'Nunito, sans-serif',
      markers: {
        width: 10,
        height: 10,
        strokeWidth: 0,
        strokeColor: '#fff',
        fillColors: undefined,
        radius: 12,
        onClick: undefined,
        offsetX: 0,
        offsetY: 0
      },    
      itemMargin: {
        horizontal: 0,
        vertical: 20
      }
    },
    tooltip: {
      theme: 'dark',
      marker: {
        show: true,
      },
      x: {
        show: false,
      }
    },
    fill: {
        type:"gradient",
        gradient: {
            type: "vertical",
            shadeIntensity: 1,
            inverseColors: !1,
            opacityFrom: .28,
            opacityTo: .05,
            stops: [45, 100]
        }
    },
    responsive: [{
      breakpoint: 575,
      options: {
        legend: {
            offsetY: -30,
        },
      },
    }]
  }
  
  /*
      ==================================
          Sales By Category | Options
      ==================================
  */
  
  var options = {
        chart: {
            type: 'donut',
            width: 380
        },
        colors: ['#0000ff', '#e2a03f', '#00ff00', '#006400'],
        dataLabels: {
          enabled: false
        },
        legend: {
            position: 'bottom',
            horizontalAlign: 'center',
            fontSize: '14px',
            markers: {
              width: 10,
              height: 10,
            },
            itemMargin: {
              horizontal: 0,
              vertical: 8
            }
        },
        plotOptions: {
          pie: {
            donut: {
              size: '65%',
              background: 'transparent',
              labels: {
                show: true,
                name: {
                  show: true,
                  fontSize: '18px',
                  fontFamily: 'Nunito, sans-serif',
                  color: undefined,
                  offsetY: -10
                },
                value: {
                  show: true,
                  fontSize: '26px',
                  fontFamily: 'Nunito, sans-serif',
                  color: '20',
                  offsetY: 16,
                  formatter: function (val) {
                    return val
                  }
                },
                total: {
                  show: true,
                  showAlways: true,
                  label: 'Total',
                  color: '#888ea8',
                  formatter: function (w) {
                    return w.globals.seriesTotals.reduce( function(a, b) {
                      return a + b
                    }, 0)
                  }
                }
              }
            }
          }
        },
        stroke: {
          show: true,
          width: 15,
        },
        series: [85, 50, 270, 40],
        labels: ['ABAGABO', 'ABAGORE', 'URUBYIRUKO','ABANA'],
        responsive: [{
            breakpoint: 1599,
            options: {
                chart: {
                    width: '350px',
                    height: '400px'
                },
                legend: {
                    position: 'bottom'
                }
            },
    
            breakpoint: 1439,
            options: {
                chart: {
                    width: '250px',
                    height: '390px'
                },
                legend: {
                    position: 'bottom'
                },
                plotOptions: {
                  pie: {
                    donut: {
                      size: '65%',
                    }
                  }
                }
            },
        }]
  }
  
  /*
      ==============================
      |    @Render Charts Script    |
      ==============================
  */
  
  
  /*
      ============================
          Daily Sales | Render
      ============================
  */
  var d_2C_1 = new ApexCharts(document.querySelector("#daily-sales"), d_2options1);
  d_2C_1.render();
  
  /*
      ============================
          Total Orders | Render
      ============================
  */
  var d_2C_2 = new ApexCharts(document.querySelector("#total-orders"), d_2options2);
  d_2C_2.render();
  
  /*
      ================================
          Revenue Monthly | Render
      ================================
  */
  var chart1 = new ApexCharts(
      document.querySelector("#revenueMonthly"),
      options1
  );
  
  chart1.render();
  
  /*
      =================================
          Sales By Category | Render
      =================================
  */
  var chart = new ApexCharts(
      document.querySelector("#chart-2"),
      options
  );
  
  chart.render();
  
  /*
      =============================================
          Perfect Scrollbar | Recent Activities
      =============================================
  */
  $('.mt-container').each(function(){ const ps = new PerfectScrollbar($(this)[0]); });
  
  const topSellingProduct = new PerfectScrollbar('.widget-table-three .table-scroll table', {
    wheelSpeed:.5,
    swipeEasing:!0,
    minScrollbarLength:40,
    maxScrollbarLength:100,
    suppressScrollY: true
  
  });
  
  } catch(e) {
      console.log(e);
  }
  `} />{children}</Fragment>);
  return __o;
  })()}</div></Fragment>);
  return __o;
  })()}</div></Fragment>);
  return <>{__o}</>;
}
