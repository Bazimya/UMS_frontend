// Generated from application/views/akagari/ibikorwaremezo.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { data: v_data, pic: v_pic } = $d;
  let v_value, v_key;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><link href={`${s(BASE)}assets/assets/css/pages/privacy/privacy.css`} rel="stylesheet" type="text/css" />{"\n\n"}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n        "}<div className="layout-px-spacing">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n\n\n            "}<div id="privacyWrapper" className="">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                "}<div className="privacy-container">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                    "}<div className="privacyContent">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n                        \n\n                        "}<div className="privacy-content-container">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                            "}</Fragment>);
  for (v_value of arr(v_data)) {
  __o.push(<Fragment key={__k++}>{"\n                                "}<section>{"\n                                    "}<h5>{h(v_value.ibi_name)}</h5>{" \n                                    "}{h(v_value.ibi_desc)}{"                            "}</section>{"\n    \n                                "}<section>{"\n                                    \n                                    "}<h5>Contact</h5>{"\n    \n                                    "}<p>{h(v_value.ibi_contact)}</p>{"                                    \n                                "}</section>{"\n                                 "}<h5>AMAFOTO Y'IGIKORWAREMEZO</h5>{"\n                                "}<a className="img-2" data-author="Samuel Rohl">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                                    "}</Fragment>);
  if (T(Array.isArray(v_pic))) {
  for (v_key of arr(v_pic)) {
  __o.push(<Fragment key={__k++}>{"                                        "}<img src={`${s(BASE)}${s(v_key.ibi_file_image)}`} style={{"width": "100%"}} alt="image-gallery" />{"\n                                        "}</Fragment>);
  }
  } else {
  __o.push(<Fragment key={__k++}>{"                                        "}<center><h4>{"Nta Foto  zihari"}</h4></center>{"\n                                        "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"                                    "}</Fragment>);
  return __o;
  })()}</a>{"\n                                "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"\n                        "}</Fragment>);
  return __o;
  })()}</div>{"\n\n                    "}</Fragment>);
  return __o;
  })()}</div>{"\n                "}</Fragment>);
  return __o;
  })()}</div>{"\n            "}</Fragment>);
  return __o;
  })()}</div>{"\n\n        "}</Fragment>);
  return __o;
  })()}</div>{"\n\n\n        "}<div className="footer-wrapper">{"\n            "}<div className="footer-section f-section-1">{"\n                "}<p className="">{"Copyright © 2021 "}<a target="_blank" href="https://designreset.com">DesignReset</a>, All rights reserved.</p>{"\n            "}</div>{"\n            "}<div className="footer-section f-section-2">{"\n                "}<p className="">{"Coded with "}<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-heart"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></p>{"\n            "}</div>{"\n        "}</div>{"\n    "}</Fragment>);
  return __o;
  })()}</div>{"\n"}{children}</Fragment>);
  return <>{__o}</>;
}
