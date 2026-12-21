// Generated from application/views/umudugudu/kuzuza_umuganda.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { data: v_data } = $d;
  let v_row;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n\n    "}<meta httpEquiv="X-UA-Compatible" content="IE=edge" />{"\n    "}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n    \n    "}<meta name="description" content="" />{"\n    "}<meta name="author" content="" />{"\n    \n    "}<link href={`${s(BASE)}assets/asset/bootstrap/css/bootstrap.min.css`} rel="stylesheet" />{"\n    \n    "}<link href="../../asset/css/ie10-viewport-bug-workaround.css" rel="stylesheet" />{"\n    \n    "}<link href={`${s(BASE)}assets/asset/multistepform/css/style.css`} rel="stylesheet" />{"\n    \n    \n\n\n\n"}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n\n"}<div className="row">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n    "}<div className="col-md-10 col-md-offset-1">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n    "}<PhpForm action="/umudugudu/do_upload" method="post" acceptCharset="utf-8" encType="multipart/form-data">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"            \n            "}<ul id="progressbar">{"\n                "}<li className="active">Personal Details</li>{"\n                "}<li>Social Profiles</li>{"\n                "}<li>Account Setup</li>{"\n            "}</ul>{"\n            \n            "}<fieldset>{"\n                "}<h2 className="fs-title">uzuza neza ibisabwa</h2>{"\n                "}<h3 className="fs-subtitle">Igikorwa cy'umuganda</h3>{"\n                "}<input type="date" name="itariki" placeholder="ITARIKI" />{"\n                "}<input type="text" name="title" placeholder="IGIKORWA" />{"\n                "}<input type="text" name="description" placeholder="AHO CYAKOREWE" />{"\n                "}<input type="button" name="next" className="next action-button" value="KOMEZA" />{"\n            "}</fieldset>{"\n            \n            "}<fieldset>{"\n            "}<h2 className="fs-title">uzuza neza ibisabwa</h2>{"\n                "}<h3 className="fs-subtitle">UBWITABIRE</h3>{"\n                "}<input type="text" name="abitabiriye" placeholder="ABITABIRIYE" />{"\n                "}<input type="text" name="abagore" placeholder="ABAGORE" />{"\n                "}<input type="text" name="abagabo" placeholder="ABAGABO" />{"\n                "}<input type="button" name="previous" className="previous action-button-previous" value="GARUKA" />{"\n                "}<input type="button" name="next" className="next action-button" value="KOMEZA" />{"\n            "}</fieldset>{"\n            "}<fieldset>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n                "}<h2 className="fs-title">uzuza neza ibisabwa</h2>{"\n                "}<h3 className="fs-subtitle">UMUGANDA</h3>{"\n                "}<input type="text" name="urubyiruko" placeholder="URUBYIRUKO" />{"\n                "}<input type="text" name="agaciro" placeholder="AGACIRO MUMAFARANGA" />{"\n                \n\n                "}</Fragment>);
  for (v_row of arr(v_data)) {
  __o.push(<Fragment key={__k++}>{"                        "}<input type="text" defaultValue={s(v_row.adm_village_code)} name="village" />{"\n                        "}</Fragment>);
  }
  __o.push(<Fragment key={__k++}>{"                "}<input type="file" name="files[]" multiple />{"\n                "}<input type="button" name="previous" className="previous action-button-previous" value="GARUKA" />{"\n                "}<input type="submit" name="send" value="OHEREZA" />{"\n            "}</Fragment>);
  return __o;
  })()}</fieldset>{"\n        "}</Fragment>);
  return __o;
  })()}</PhpForm>{"\n        \n    "}</Fragment>);
  return __o;
  })()}</div>{"\n"}</Fragment>);
  return __o;
  })()}</div>{"\n\n\n\n\n\n"}<PhpScript src={`http://cdnjs.cloudflare.com/ajax/libs/jquery/2.1.3/jquery.min.js`} />{"\n"}<PhpScript src={`http://cdnjs.cloudflare.com/ajax/libs/jquery-easing/1.3/jquery.easing.min.js`} />{"\n"}<PhpScript code={`window.jQuery || document.write('<script src="../../assets/js/vendor/jquery.min.js"><\\/script>')`} />{"\n"}<PhpScript src={`${s(BASE)}assets/asset/bootstrap/js/bootstrap.min.js`} />{"\n"}<PhpScript src={`${s(BASE)}assets/asset/multistepform/js/msform.js`} />{"\n\n"}<PhpScript src={`../../asset/js/ie10-viewport-bug-workaround.js`} />{"\n\n"}{children}</Fragment>);
  return __o;
  })()}</div></Fragment>);
  return <>{__o}</>;
}
