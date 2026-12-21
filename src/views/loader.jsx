// Generated from application/views/loader.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '../runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
  __o.push(<Fragment key={__k++}>{"\n"}{"\n\t"}<Head>{"\n\t\t"}<title>Wait</title>{"\n\t\t"}<style dangerouslySetInnerHTML={{ __html: `
  		body{
  			background-color:rgb(204, 250, 36);
  		}
  		#loader:before{
  			content:"";
  			position:absolute;
  			top:30%;
  			left:40%;
  			background-color:transparent;
  			width:250px;
  			height:250px;
  			border-radius:50%;
  			border:20px solid white;
  			border-top-color:green;
  			animation:spinner 1s linear infinite;
  		}
  		@keyframes spinner{
  			to{
  				transform:rotate(360deg)
  			}
  		}
          .sano {
              display: flex;
              justify-content: center;
              align-items: center;
              color: rgb(55, 178, 209);
              font-size: 50px;
              }
  		` }} />{"\n\t"}</Head>{"\n"}<BodyAttrs />{"    \n\t"}<div id="loader" className="sano">{"Kwishyura biri gukorwa...\n\t"}</div>{"\n"}{"\n"}{"\n    "}{children}</Fragment>);
  return <>{__o}</>;
}
