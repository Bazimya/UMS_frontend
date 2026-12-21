// Generated from application/views/index.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><meta charSet="utf-8" />{"\n\n\n\n"}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n"}<PhpScript src={`https://code.jquery.com/jquery-1.10.2.min.js`} />{"\n\n"}<PhpScript src={`https://netdna.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js`} />{"\n"}<link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" rel="stylesheet" />{"\n"}<style type="text/css" dangerouslySetInnerHTML={{ __html: `
  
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
  
  ` }} />{"\n\n"}<div id="content" className="main-content">{"\n\t"}<div className="layout-px-spacing">{"\n\t\t"}<div className="row layout-top-spacing">{"\n\t\t\t"}<div className="container">{"\n\t\t\t\t"}<div className="col-md-9" style={{"paddingRight": "30px"}}>{"\n\t\t\t\t\t"}<div className="social-feed-box">{"\n\n\t\t\t\t\t\t"}<div className="panel-body">{"\n\t\t\t\t\t\t\t"}<textarea className="form-control" rows="1" placeholder="Andika Igitekerezo Cyawe" style={{"height": "50px", "paddingTop": "10px", "borderRadius": "30px", "backgroundColor": "#fff", "color": "#000", "fontWeight": "bold", "fontSize": "16px", "margin": "10px"}} defaultValue={``} />{"\n\t\t\t\t\t\t\t"}<div className="mar-top clearfix" style={{"marginLeft": "15px"}}>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-sm btn-primary pull-right" type="submit"><i className="fa fa-share-alt"></i>{" Ohereza"}</button>{"\n\t\t\t\t\t\t\t\t"}<a className="btn btn-trans btn-icon fa fa-camera add-tooltip" style={{"color": "blue", "margin": "5px"}} href="#" data-original-title="Add Photo" data-toggle="tooltip">{" Amafoto"}</a>{"\n\t\t\t\t\t\t\t\t"}<a className="btn btn-trans btn-icon fa fa-video-camera add-tooltip" style={{"color": "red", "margin": "5px"}} href="#" data-original-title="Add Video" data-toggle="tooltip">{" Video"}</a>{"\n\t\t\t\t\t\t\t\t"}<a className="btn btn-trans btn-icon fa fa-file add-tooltip" style={{"color": "green", "margin": "5px"}} href="#" data-original-title="Add File" data-toggle="tooltip">{" Add File"}</a>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t"}</div>{"\n\t\t\t\t\t"}<div className="social-feed-box">{"\n\n\t\t\t\t\t\t"}<div className="pull-right social-action dropdown">{"\n\t\t\t\t\t\t\t"}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n\t\t\t\t\t\t\t\t"}<i className="fa fa-angle-down"></i>{"\n\t\t\t\t\t\t\t"}</button>{"\n\t\t\t\t\t\t\t"}<ul className="dropdown-menu m-t-xs">{"\n\t\t\t\t\t\t\t\t"}<li><a href="#">Config</a></li>{"\n\t\t\t\t\t\t\t"}</ul>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-avatar">{"\n\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t"}<img alt="image" src={`${s(BASE)}assets/assets/img/profile4.jpg`} />{"            "}</a>{"\n\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-body" style={{"color": "#000"}}>{"\n\t\t\t\t\t\t\t"}<p style={{"color": "#000", "fontFamily": "arial", "textAlign": "justify"}}>{"\n\t\t\t\t\t\t\t\tMany desktop publishing packages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text, and a search for 'lorem ipsum' will uncover many web sites still\n\t\t\t\t\t\t\t\tin their infancy. Packages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text. Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text and a search for 'lorem ipsum' will uncover many web sites still\n\t\t\t\t\t\t\t\tin their infancy. Packages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text.\n\t\t\t\t\t\t\t"}</p>{"\n\t\t\t\t\t\t\t"}<img src={`${s(BASE)}assets/assets/img/new2.jpg`} className="img-responsive" />{"\n\t\t\t\t\t\t\t"}<div className="btn-group">{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-footer">{"\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tInternet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">12.06.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tMaking this the first true generator on the Internet. It uses a dictionary of.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">10.07.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tMaking this the first true generator on the Internet. It uses a dictionary of.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">10.07.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t"}</div>{"\n\t\t\t\t\t"}<div className="social-feed-box">{"\n\n\t\t\t\t\t\t"}<div className="pull-right social-action dropdown">{"\n\t\t\t\t\t\t\t"}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n\t\t\t\t\t\t\t\t"}<i className="fa fa-angle-down"></i>{"\n\t\t\t\t\t\t\t"}</button>{"\n\t\t\t\t\t\t\t"}<ul className="dropdown-menu m-t-xs">{"\n\t\t\t\t\t\t\t\t"}<li><a href="#">Config</a></li>{"\n\t\t\t\t\t\t\t"}</ul>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-avatar">{"\n\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t"}<img alt="image" src={`${s(BASE)}assets/assets/img/profile.jpg`} />{"\n\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-body">{"\n\t\t\t\t\t\t\t"}<p>{"\n\t\t\t\t\t\t\t\tMany desktop publishing packages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text, and a search for 'lorem ipsum' will uncover many web sites still\n\t\t\t\t\t\t\t\tin their infancy. Packages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text.\n\t\t\t\t\t\t\t"}</p>{"\n\n\t\t\t\t\t\t\t"}<div className="btn-group">{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-footer">{"\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src={`${s(BASE)}assets/assets/img/profile2.jpg`} />{"                "}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tInternet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">12.06.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tMaking this the first true generator on the Internet. It uses a dictionary of.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">10.07.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src={`${s(BASE)}assets/assets/img/profile3.jpg`} />{"                "}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t"}</div>{"\n\t\t\t\t\t"}<div className="social-feed-box">{"\n\n\t\t\t\t\t\t"}<div className="pull-right social-action dropdown">{"\n\t\t\t\t\t\t\t"}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n\t\t\t\t\t\t\t\t"}<i className="fa fa-angle-down"></i>{"\n\t\t\t\t\t\t\t"}</button>{"\n\t\t\t\t\t\t\t"}<ul className="dropdown-menu m-t-xs">{"\n\t\t\t\t\t\t\t\t"}<li><a href="#">Config</a></li>{"\n\t\t\t\t\t\t\t"}</ul>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-avatar">{"\n\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t"}<img alt="image" src={`${s(BASE)}assets/assets/img/profile4.jpg`} />{"            "}</a>{"\n\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-body">{"\n\t\t\t\t\t\t\t"}<p>{"\n\t\t\t\t\t\t\t\tMany desktop publishing packages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text, and a search for 'lorem ipsum' will uncover many web sites still\n\t\t\t\t\t\t\t\tin their infancy. Packages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text.\n\t\t\t\t\t\t\t"}</p>{"\n\t\t\t\t\t\t\t"}<p>{"\n\t\t\t\t\t\t\t\tLorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text, and a search for 'lorem ipsum' will uncover many web sites still\n\t\t\t\t\t\t\t\tin their infancy. Packages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text.\n\t\t\t\t\t\t\t"}</p>{"\n\t\t\t\t\t\t\t"}<img src={`${s(BASE)}assets/assets/img/verr.jpg`} className="img-responsive" />{"\n\t\t\t\t\t\t\t"}<div className="btn-group">{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-footer">{"\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tInternet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 26 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">12.06.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tMaking this the first true generator on the Internet. It uses a dictionary of.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">10.07.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tMaking this the first true generator on the Internet. It uses a dictionary of.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">10.07.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t"}</div>{"\n\t\t\t\t\t"}<div className="social-feed-box">{"\n\n\t\t\t\t\t\t"}<div className="pull-right social-action dropdown">{"\n\t\t\t\t\t\t\t"}<button data-toggle="dropdown" className="dropdown-toggle btn-white">{"\n\t\t\t\t\t\t\t\t"}<i className="fa fa-angle-down"></i>{"\n\t\t\t\t\t\t\t"}</button>{"\n\t\t\t\t\t\t\t"}<ul className="dropdown-menu m-t-xs">{"\n\t\t\t\t\t\t\t\t"}<li><a href="#">Config</a></li>{"\n\t\t\t\t\t\t\t"}</ul>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-avatar">{"\n\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<small className="text-muted">Today 4:21 pm - 12.06.2014</small>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-body">{"\n\t\t\t\t\t\t\t"}<p>{"\n\t\t\t\t\t\t\t\tPackages and web page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text. Page editors now use Lorem Ipsum as their\n\t\t\t\t\t\t\t\tdefault model text.\n\t\t\t\t\t\t\t"}</p>{"\n\t\t\t\t\t\t\t"}<div className="btn-group">{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-thumbs-up"></i>{" Like this!"}</button>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-comments"></i>{" Comment"}</button>{"\n\t\t\t\t\t\t\t\t"}<button className="btn btn-white btn-xs"><i className="fa fa-share"></i>{" Share"}</button>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}<div className="social-footer">{"\n\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<a href="#">{"\n\t\t\t\t\t\t\t\t\t\tAndrew Williams\n\t\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t\tMaking this the first true generator on the Internet. It uses a dictionary of.\n\t\t\t\t\t\t\t\t\t"}<br />{"\n\t\t\t\t\t\t\t\t\t"}<a href="#" className="small"><i className="fa fa-thumbs-up"></i>{" 11 Like this!"}</a>{" -\n\t\t\t\t\t\t\t\t\t"}<small className="text-muted">10.07.2014</small>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t"}<div className="social-comment">{"\n\t\t\t\t\t\t\t\t"}<a href="" className="pull-left">{"\n\t\t\t\t\t\t\t\t\t"}<img alt="image" src="https://bootdey.com/img/Content/avatar/avatar1.png" />{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\t\t\t\t\t\t\t\t"}<div className="media-body">{"\n\t\t\t\t\t\t\t\t\t"}<textarea className="form-control" placeholder="Write comment..." defaultValue={``} />{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t"}</div>{"\n\t\t\t\t"}</div>{"\n\t\t\t"}</div>{"\n\n\t\t\t"}<div className="test">{"\n\t\t\t\t"}<div className="widget widget-activity-five">{"\n\n\t\t\t\t\t"}<div className="widget-heading">{"\n\t\t\t\t\t\t"}<h5 className="">{" AMATANGAZO"}</h5>{"\n\n\t\t\t\t\t\t"}<div className="task-action">{"\n\t\t\t\t\t\t\t"}<div className="dropdown">{"\n\t\t\t\t\t\t\t\t"}<a className="dropdown-toggle" href="#" role="button" id="pendingTask" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">{"\n\t\t\t\t\t\t\t\t\t"}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-more-horizontal"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>{"\n\t\t\t\t\t\t\t\t"}</a>{"\n\n\t\t\t\t\t\t\t\t"}<div className="dropdown-menu dropdown-menu-right" aria-labelledby="pendingTask" style={{"willChange": "transform"}}>{"\n\t\t\t\t\t\t\t\t\t"}<a className="dropdown-item" href="javascript:void(0);">View All</a>{"\n\t\t\t\t\t\t\t\t\t"}<a className="dropdown-item" href="javascript:void(0);">Mark as Read</a>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t"}</div>{"\n\t\t\t\t\t"}<div className="widget-content">{"\n\n\t\t\t\t\t\t"}<div className="w-shadow-top"></div>{"\n\n\t\t\t\t\t\t"}<div className="mt-container mx-auto" style={{"height": "470px", "overflow": "auto"}}>{"\n\t\t\t\t\t\t\t"}<div className="timeline-line">{"\n\n\t\t\t\t\t\t\t\t"}<div className="item-timeline timeline-new">{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-dot">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-secondary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-content">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-uppercontent">{"\n\t\t\t\t\t\t\t\t\t\t\t"}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{"Amabwiriza yasohotse yo kwirinda corona virus : "}<a href="javscript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n\t\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t\t"}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>27 Feb 2020, 12:00PM</p>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t\t"}<div className="item-timeline timeline-new">{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-dot">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-success"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-mail"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-content">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-uppercontent">{"\n\t\t\t\t\t\t\t\t\t\t\t"}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{"Menya Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n\t\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t\t"}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>28 Feb 2020, 12:30PM</p>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t\t"}<div className="item-timeline timeline-new">{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-dot">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-secondary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-content">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-uppercontent">{"\n\t\t\t\t\t\t\t\t\t\t\t"}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{"Itangazo Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n\t\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t\t"}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>28 Feb 2020, 12:30PM</p>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t\t"}<div className="item-timeline timeline-new">{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-dot">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-success"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-mail"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-content">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-uppercontent">{"\n\t\t\t\t\t\t\t\t\t\t\t"}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{" Aho umuganda usoza ukwezi gutaha uzabera: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n\t\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t\t"}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>28 Feb 2020, 2:40PM</p>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t\t"}<div className="item-timeline timeline-new">{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-dot">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-primary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-check"><polyline points="20 6 9 17 4 12"></polyline></svg></div>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-content">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-uppercontent">{"\n\t\t\t\t\t\t\t\t\t\t\t"}<h5 style={{"color": "#000", "fontWeight": "bold"}}>{"Menya Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n\t\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t\t"}<p style={{"color": "#0f0999", "fontWeight": "bold"}}>28 Feb 2020, 13:30PM</p>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t\t"}<div className="item-timeline timeline-new">{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-dot">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-danger"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-check"><polyline points="20 6 9 17 4 12"></polyline></svg></div>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-content">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-uppercontent">{"\n\t\t\t\t\t\t\t\t\t\t\t"}<h5>{"Menya Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n\t\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t\t"}<p>28 Feb 2020, 11:31PM</p>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t\t"}<div className="item-timeline timeline-new">{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-dot">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-warning"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-file"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg></div>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-content">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-uppercontent">{"\n\t\t\t\t\t\t\t\t\t\t\t"}<h5>{"Menya Aho urukingo rwa covid-19 ruri gutangirwa: "}<a href="javascript:void(0);"><span>Soma Itangazo</span></a></h5>{"\n\t\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t\t"}<p>28 Feb 2020, 6:55PM</p>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t\t\t"}<div className="item-timeline timeline-new">{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-dot">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-dark"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-server"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6" y2="6"></line><line x1="6" y1="18" x2="6" y2="18"></line></svg></div>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t"}<div className="t-content">{"\n\t\t\t\t\t\t\t\t\t\t"}<div className="t-uppercontent">{"\n\t\t\t\t\t\t\t\t\t\t\t"}<h5>Server rebooted successfully</h5>{"\n\t\t\t\t\t\t\t\t\t\t\t"}<span className=""></span>{"\n\t\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t\t\t"}<p>06 Apr, 2020</p>{"\n\t\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t\t"}</div>{"\n\t\t\t\t\t\t"}</div>{"\n\n\t\t\t\t\t\t"}<div className="w-shadow-bottom"></div>{"\n\t\t\t\t\t"}</div>{"\n\t\t\t\t"}</div>{"\n\t\t\t"}</div>{"\n"}{children}</div></div></div></Fragment>);
  return <>{__o}</>;
}
