// Generated from application/views/umudugudu/ongeramo_umuryango.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const { data: v_data, insurance: v_insurance } = $d;
  let v_row;
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n"}<PhpScript code={`
      var check = function() {
    if (document.getElementById('password').value ==
      document.getElementById('password2').value) {
      document.getElementById('message').style.color = 'green';
      document.getElementById('message').innerHTML = 'matching';
    } else {
      document.getElementById('message').style.color = 'red';
      document.getElementById('message').innerHTML = 'not matching';
    }
  }
  s
  
  `} />{"\n    "}<meta httpEquiv="X-UA-Compatible" content="IE=edge" />{"\n    "}<meta name="viewport" content="width=device-width, initial-scale=1" />{"\n    \n    "}<meta name="description" content="" />{"\n    "}<meta name="author" content="" />{"\n    \n    "}<link href={`${s(BASE)}assets/asset/bootstrap/css/bootstrap.min.css`} rel="stylesheet" />{"\n    \n    "}<link href={`${s(BASE)}asset/css/ie10-viewport-bug-workaround.css`} rel="stylesheet" />{"\n    \n    "}<link href={`${s(BASE)}assets/asset/multistepform/css/style.css`} rel="stylesheet" />{"\n    \n    \n\n\n\n"}<div id="content" className="main-content">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n\n\n"}<div className="row">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n    "}<div className="col-md-10 col-md-offset-1">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n        "}<PhpForm action={`${s(BASE)}Umudugudu/ongeramo_umuryango`} method="POST" encType="multipart/form-data" id="msform">{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n            \n        \n            \n            "}<fieldset>{"\n                "}<h2 className="fs-title">uzuza neza ibisabwa</h2>{"\n                "}<h3 className="fs-subtitle">Umwirondoro w'uhagarariye umuryango</h3>{"\n                "}<input type="text" name="fname" placeholder="IZINA RYAMBER" required />{"\n                "}<input type="text" name="lname" placeholder="IZINA RYAKABIRI" required />{"\n                "}<input type="date" name="birthday" placeholder="ITARIKI Y'AMAVUKO" required />{"\n                "}<input type="text" name="id" placeholder="NIMERO Y'IRANGAMUNTU" required />{"\n                "}<input type="button" name="next" className="next action-button" value="KOMEZA" />{"\n            "}</fieldset>{"\n            "}<fieldset>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n            "}<h2 className="fs-title">uzuza neza ibisabwa</h2>{"\n                "}<h3 className="fs-subtitle">Umwirondoro w'uhagarariye umuryango</h3>{"\n                "}<select name="sex" required><option style={{"display": "none"}}>Hitamo Igitsina</option><option value="male">GABO</option><option value="female">GORE</option><option value="other">OTHER</option></select>{"\n                "}<select name="ubudehe" required>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><option style={{"display": "none"}}>HITAMO UBUDEHE</option></Fragment>);
  for (v_row of arr(v_data)) {
  __o.push(<Fragment key={__k++}><option value={s(v_row.cat_cotegory_code)}>{h(v_row.cat_category_name)}</option></Fragment>);
  }
  return __o;
  })()}</select>{"\n                "}<select name="isano" required><option style={{"display": "none"}}>HITAMO ISANO</option><option value="parent">UMUBYEZI</option><option value="child">UMWANA</option><option value="other">OTHER</option></select>{"\n                "}<select name="insurance" id="insurance" required>{(() => { const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}><option style={{"display": "none"}}>HITAMO UBWINSHINGIZI</option></Fragment>);
  for (v_row of arr(v_insurance)) {
  __o.push(<Fragment key={__k++}><option value={s(v_row.ubw_id)}>{h(v_row.ubw_name)}</option></Fragment>);
  }
  return __o;
  })()}</select>{"\n                "}<input type="button" name="previous" className="previous action-button-previous" value="GARUKA" />{"\n                "}<input type="button" name="next" className="next action-button" value="KOMEZA" />{"\n            "}</Fragment>);
  return __o;
  })()}</fieldset>{"\n            "}<fieldset>{"\n            "}<h2 className="fs-title">uzuza neza ibisabwa</h2>{"\n                "}<h3 className="fs-subtitle">Address z'uhagarariye umuryango</h3>{"\n                "}<input type="text" name="tel" placeholder="NIMERO YA TELEPHONE" required />{"\n                "}<input type="text" name="email" placeholder="EMAIL" />{"\n                "}<input type="text" name="houseNummber" placeholder="NIMERO YINZU ATUYEMO" required />{"\n                "}<input type="button" name="previous" className="previous action-button-previous" value="GARUKA" />{"\n                "}<input type="button" name="next" className="next action-button" value="KOMEZA" />{"\n            "}</fieldset>{"\n            "}<fieldset>{"\n                "}<h2 className="fs-title">uzuza neza ibisabwat</h2>{"\n                "}<h3 className="fs-subtitle">Fungura konte yo kwinjira</h3>{"\n                "}<input type="text" name="uname" placeholder="IZINA RYO KWINJIRA" required />{"\n                "}<input type="password" name="password" id="password" placeholder="IJAMBO RY'IBANGA" required />{"\n                "}<input type="password" name="comfirmPassword" id="password2" onKeyUp={inl("check();")} placeholder="EMEZA IJAMBO RY'IBANGA" required />{"\n                "}<span id="message"></span><br />{"\n                "}<input type="button" name="previous" className="previous action-button-previous" value="GARUKA" />{"\n                "}<input type="submit" name="save" value="OHEREZA" />{"\n            "}</fieldset>{"\n        "}</Fragment>);
  return __o;
  })()}</PhpForm>{"\n        \n    "}</Fragment>);
  return __o;
  })()}</div>{"\n"}</Fragment>);
  return __o;
  })()}</div>{"\n\n\n\n\n\n"}<PhpScript src={`http://cdnjs.cloudflare.com/ajax/libs/jquery/2.1.3/jquery.min.js`} />{"\n"}<PhpScript src={`http://cdnjs.cloudflare.com/ajax/libs/jquery-easing/1.3/jquery.easing.min.js`} />{"\n"}<PhpScript code={`window.jQuery || document.write('<script src="../../assets/js/vendor/jquery.min.js"><\\/script>')`} />{"\n"}<PhpScript src={`${s(BASE)}assets/asset/bootstrap/js/bootstrap.min.js`} />{"\n"}<PhpScript src={`${s(BASE)}assets/asset/multistepform/js/msform.js`} />{"\n\n"}<PhpScript src={`../../asset/js/ie10-viewport-bug-workaround.js`} />{children}</Fragment>);
  return __o;
  })()}</div></Fragment>);
  return <>{__o}</>;
}
