// Generated from application/views/isibo/footer.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"   \n\n    \n    "}<PhpScript src={`${s(BASE)}assets/assets/js/libs/jquery-3.1.1.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/bootstrap/js/popper.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/bootstrap/js/bootstrap.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/plugins/perfect-scrollbar/perfect-scrollbar.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/app.js`} />{"\n    "}<PhpScript code={`
          $(document).ready(function() {
              App.init();
          });
      `} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/custom.js`} />{"\n    \n\n    \n    "}<PhpScript src={`${s(BASE)}assets/plugins/apex/apexcharts.min.js`} />{"\n    "}<PhpScript src={`${s(BASE)}assets/assets/js/dashboard/dash_2.js`} />{"\n    \n    "}<PhpScript src={`${s(BASE)}assets/assets/js/apps/mailbox-chat.js`} />{"\n\n    \n    "}<PhpScript src={`${s(BASE)}assets/js/scrollspyNav.js`} />{"\n    "}<PhpScript src={`${s(BASE)}plugins/editors/quill/quill.js`} />{"\n    "}<PhpScript src={`${s(BASE)}plugins/editors/quill/custom-quill.js`} />{"\n    \n\n\n"}{children}</Fragment>);
  return <>{__o}</>;
}
