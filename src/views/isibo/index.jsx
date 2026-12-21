// Generated from application/views/isibo/index.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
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
  
  ` }} />{"\n\n"}<div id="content" className="main-content">{"\n            "}<div className="layout-px-spacing">{"\n                "}<div className="row layout-top-spacing">{"\n                "}<div className="container">{"\n"}<div className="col-md-9" style={{"paddingRight": "30px"}}>{"\n"}<div className="social-feed-box">{"            \n\n            "}<div className="panel-body">{"\n        \t\t"}<textarea className="form-control" rows="1" placeholder="Andika Igitekerezo Cyawe" style={{"height": "50px", "paddingTop": "10px", "borderRadius": "30px", "backgroundColor": "#fff", "color": "#000", "fontWeight": "bold", "fontSize": "16px", "margin": "10px"}} defaultValue={``} />{"\n        \t\t"}<div className="mar-top clearfix" style={{"marginLeft": "15px"}}>{"\n        \t\t\t"}<button className="btn btn-sm btn-primary pull-right" type="submit"><i className="fa fa-share-alt"></i>{" Ohereza"}</button>{"\n                    "}<a className="btn btn-trans btn-icon fa fa-camera add-tooltip" style={{"color": "blue", "margin": "5px"}} href="#" data-original-title="Add Photo" data-toggle="tooltip">{" Amafoto"}</a>{"\n        \t\t\t"}<a className="btn btn-trans btn-icon fa fa-video-camera add-tooltip" style={{"color": "red", "margin": "5px"}} href="#" data-original-title="Add Video" data-toggle="tooltip">{" Video"}</a>{"\n        \t\t\t"}<a className="btn btn-trans btn-icon fa fa-file add-tooltip" style={{"color": "green", "margin": "5px"}} href="#" data-original-title="Add File" data-toggle="tooltip">{" Add File"}</a>{"\n        \t\t"}</div>{"\n        \t"}</div>{"\n\n"}</div>{"\n    "}<div className="social-feed-box">{"\n\n        "}<div className="pull-right social-action dropdown">{"\n            "}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n                "}<i className="fa fa-angle-down"></i>{"\n            "}</button>{"\n            "}<ul className="dropdown-menu m-t-xs">{"\n                "}<li><a href="#">Config</a></li>{"\n            "}</ul>{"\n        "}</div>{"\n        "}<div className="social-avatar">{"\n            "}<a href="" className="pull-left">{"\n            "}<img alt="image" src={`${s(BASE)}assets/assets/img/profile4.jpg`} />{"            "}</a>{"\n            "}<div className="media-body">{"\n                "}<a href="#">{"\n                    Andrew Williams\n                "}</a>{"\n                "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-body" style={{"color": "#000"}}>{"\n            "}<p style={{"color": "#000", "fontFamily": "arial", "textAlign": "justify"}}>{"\n                Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n                default model text, and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text. Lorem Ipsum as their\n                default model text and a search for 'lorem ipsum' will uncover many web sites still\n                in their infancy. Packages and web page editors now use Lorem Ipsum as their\n                default model text.\n            "}</p>{"\n            "}<img src={`${s(BASE)}assets/assets/img/new2.jpg`} className="img-responsive" />{"\n            "}<div className="btn-group">{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-footer">{"\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<a href="#">{"\n                        Andrew Williams\n                    "}</a>{"\n                    Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n                    "}<br />{"\n                    "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n                    "}<small className="text-muted">12.06.2014</small>{"\n                "}</div>{"\n            "}</div>{"\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<a href="#">{"\n                        Andrew Williams\n                    "}</a>{"\n                    Making this the first true generator on the Internet. It uses a dictionary of.\n                    "}<br />{"\n                    "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n                    "}<small className="text-muted">10.07.2014</small>{"\n                "}</div>{"\n            "}</div>{"\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<a href="#">{"\n                        Andrew Williams\n                    "}</a>{"\n                    Making this the first true generator on the Internet. It uses a dictionary of.\n                    "}<br />{"\n                    "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n                    "}<small className="text-muted">10.07.2014</small>{"\n                "}</div>{"\n            "}</div>{"\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n                "}</div>{"\n            "}</div>{"\n\n        "}</div>{"\n\n    "}</div>{"\n    "}<div className="social-feed-box">{"\n\n"}<div className="pull-right social-action dropdown">{"\n    "}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n        "}<i className="fa fa-angle-down"></i>{"\n    "}</button>{"\n    "}<ul className="dropdown-menu m-t-xs">{"\n        "}<li><a href="#">Config</a></li>{"\n    "}</ul>{"\n"}</div>{"\n"}<div className="social-avatar">{"\n    "}<a href="" className="pull-left">{"\n        "}<img alt="image" src="./assets/img/profile.jpg" />{"\n    "}</a>{"\n    "}<div className="media-body">{"\n        "}<a href="#">{"\n            Andrew Williams\n        "}</a>{"\n        "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-body">{"\n    "}<p>{"\n        Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n        default model text, and a search for 'lorem ipsum' will uncover many web sites still\n        in their infancy. Packages and web page editors now use Lorem Ipsum as their\n        default model text.\n    "}</p>{"\n\n    "}<div className="btn-group">{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-footer">{"\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n        "}<img alt="image" src="./assets/img/profile2.jpg" />{"                "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n            "}<small className="text-muted">12.06.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Making this the first true generator on the Internet. It uses a dictionary of.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n            "}<small className="text-muted">10.07.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n        "}<img alt="image" src="./assets/img/profile3.jpg" />{"                "}</a>{"\n        "}<div className="media-body">{"\n             "}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n        "}</div>{"\n    "}</div>{"\n\n"}</div>{"\n\n"}</div>{"\n"}<div className="social-feed-box">{"\n\n"}<div className="pull-right social-action dropdown">{"\n    "}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n        "}<i className="fa fa-angle-down"></i>{"\n    "}</button>{"\n    "}<ul className="dropdown-menu m-t-xs">{"\n        "}<li><a href="#">Config</a></li>{"\n    "}</ul>{"\n"}</div>{"\n"}<div className="social-avatar">{"\n    "}<a href="" className="pull-left">{"\n    "}<img alt="image" src="./assets/img/profile4.jpg" />{"            "}</a>{"\n    "}<div className="media-body">{"\n        "}<a href="#">{"\n            Andrew Williams\n        "}</a>{"\n        "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-body">{"\n    "}<p>{"\n        Many desktop publishing packages and web page editors now use Lorem Ipsum as their\n        default model text, and a search for 'lorem ipsum' will uncover many web sites still\n        in their infancy. Packages and web page editors now use Lorem Ipsum as their\n        default model text.\n    "}</p>{"\n    "}<p>{"\n        Lorem Ipsum as their\n        default model text, and a search for 'lorem ipsum' will uncover many web sites still\n        in their infancy. Packages and web page editors now use Lorem Ipsum as their\n        default model text.\n    "}</p>{"\n    "}<img src="./assets/img/verr.jpg" className="img-responsive" />{"\n    "}<div className="btn-group">{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n        "}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n    "}</div>{"\n"}</div>{"\n"}<div className="social-footer">{"\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n            "}<small className="text-muted">12.06.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Making this the first true generator on the Internet. It uses a dictionary of.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n            "}<small className="text-muted">10.07.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<a href="#">{"\n                Andrew Williams\n            "}</a>{"\n            Making this the first true generator on the Internet. It uses a dictionary of.\n            "}<br />{"\n            "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n            "}<small className="text-muted">10.07.2014</small>{"\n        "}</div>{"\n    "}</div>{"\n\n    "}<div className="social-comment">{"\n        "}<a href="" className="pull-left">{"\n            "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n        "}</a>{"\n        "}<div className="media-body">{"\n            "}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n        "}</div>{"\n    "}</div>{"\n\n"}</div>{"\n\n"}</div>{"\n    "}<div className="social-feed-box">{"\n\n        "}<div className="pull-right social-action dropdown">{"\n            "}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n                "}<i className="fa fa-angle-down"></i>{"\n            "}</button>{"\n            "}<ul className="dropdown-menu m-t-xs">{"\n                "}<li><a href="#">Config</a></li>{"\n            "}</ul>{"\n        "}</div>{"\n        "}<div className="social-avatar">{"\n            "}<a href="" className="pull-left">{"\n                "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n            "}</a>{"\n            "}<div className="media-body">{"\n                "}<a href="#">{"\n                    Andrew Williams\n                "}</a>{"\n                "}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-body">{"\n            "}<p>{"\n                 Packages and web page editors now use Lorem Ipsum as their\n                default model text. Page editors now use Lorem Ipsum as their\n                default model text.\n            "}</p>{"\n            "}<div className="btn-group">{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n                "}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n            "}</div>{"\n        "}</div>{"\n        "}<div className="social-footer">{"\n\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<a href="#">{"\n                        Andrew Williams\n                    "}</a>{"\n                    Making this the first true generator on the Internet. It uses a dictionary of.\n                    "}<br />{"\n                    "}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n                    "}<small className="text-muted">10.07.2014</small>{"\n                "}</div>{"\n            "}</div>{"\n\n            "}<div className="social-comment">{"\n                "}<a href="" className="pull-left">{"\n                    "}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n                "}</a>{"\n                "}<div className="media-body">{"\n                    "}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n                "}</div>{"\n            "}</div>{"\n        "}</div>{"\n    "}</div>{"\n"}</div>{"\n"}</div>{"\n\n                    "}<div className="test" style={{"height": "600px"}}>{"\n                        "}<div className="widget widget-activity-five" style={{"overflow": "scroll"}}>{"\n   "}<h5 style={{"paddingTop": "20px"}}>{" ABATURAGE\n                           "}<center>{"\n                            "}<div className="widget-content">{"\n                                "}<div id="chart-2" className=""></div>{"\n                            "}</div>{"\n"}</center>{"\n"}<hr />{"\n"}</h5><h5>ABASHYITSI</h5>{"\n"}<PhpScript src={`https://cdnjs.cloudflare.com/ajax/libs/Chart.js/2.5.0/Chart.min.js`} />{"\n"}<canvas id="myChartt" style={{"paddingRight": "15px"}} width="330" height="330"></canvas>{"\n\n"}<PhpScript code={`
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
  `} />{"\n\n\n"}<div className="mt-container mx-auto" style={{"height": "470px", "overflow": "auto"}}>{"\n    "}<div className="timeline-line">{"\n                                          \n    "}</div>{"                                    \n"}</div>{"\n\n"}<div className="w-shadow-bottom"></div>{"\n"}</div>{"\n                        "}</div>{"\n                    "}</div>{"\n \n\n                    "}<PhpScript src={`${s(BASE)}assets/plugins/apex/apexcharts.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/dashboard/dash_1.js`} />{children}</div></div></Fragment>);
  return <>{__o}</>;
}
