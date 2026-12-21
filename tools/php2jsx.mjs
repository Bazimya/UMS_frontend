// Converts one CodeIgniter view (PHP + HTML) into a React component module (JSX).
// The HTML markup is preserved element-for-element and attribute-for-attribute; PHP constructs are
// translated to equivalent JavaScript. Nothing is invented: anything unsupported is reported, not guessed.
import { Parser } from 'htmlparser2';
import { tokenize, ExprParser, PhpParseError, jsName } from './php-expr.mjs';

const TOK_OPEN = '\uE000';
const TOK_CLOSE = '\uE001';
const SVG_CASE = Object.fromEntries(['linearGradient', 'radialGradient', 'clipPath', 'textPath', 'foreignObject', 'feGaussianBlur', 'feOffset', 'feBlend', 'feColorMatrix', 'feComposite', 'feFlood', 'feMerge', 'feMergeNode', 'feMorphology', 'feTile', 'feTurbulence', 'feDisplacementMap', 'feImage', 'feConvolveMatrix', 'feDiffuseLighting', 'feSpecularLighting', 'feDistantLight', 'fePointLight', 'feSpotLight', 'feComponentTransfer', 'feFuncR', 'feFuncG', 'feFuncB', 'feFuncA', 'animateMotion', 'animateTransform', 'glyphRef', 'altGlyph', 'altGlyphDef', 'altGlyphItem'].map((n) => [n.toLowerCase(), n]));
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'param']);
const TABLE_WS = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'select', 'optgroup', 'datalist']);
const BOOLEAN_ATTRS = new Set(['disabled', 'hidden', 'required', 'readonly', 'multiple', 'selected', 'checked', 'autofocus', 'async', 'defer', 'novalidate', 'allowfullscreen', 'controls', 'autoplay', 'loop', 'muted', 'open', 'reversed', 'itemscope', 'nomodule', 'formnovalidate', 'default']);
const ATTR_MAP = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', colspan: 'colSpan', rowspan: 'rowSpan', maxlength: 'maxLength',
  minlength: 'minLength', readonly: 'readOnly', autocomplete: 'autoComplete', autofocus: 'autoFocus', enctype: 'encType',
  novalidate: 'noValidate', contenteditable: 'contentEditable', crossorigin: 'crossOrigin', frameborder: 'frameBorder',
  allowfullscreen: 'allowFullScreen', spellcheck: 'spellCheck', datetime: 'dateTime', 'accept-charset': 'acceptCharset',
  'http-equiv': 'httpEquiv', usemap: 'useMap', cellpadding: 'cellPadding', cellspacing: 'cellSpacing', charset: 'charSet',
  srcset: 'srcSet', hreflang: 'hrefLang', accesskey: 'accessKey', bgcolor: 'bgColor', marginwidth: 'marginWidth',
  marginheight: 'marginHeight', 'xlink:href': 'xlinkHref', 'xmlns:xlink': 'xmlnsXlink', 'xml:space': 'xmlSpace',
  'clip-path': 'clipPath', autoplay: 'autoPlay', formnovalidate: 'formNoValidate', valign: 'vAlign', nowrap: 'noWrap',
};
const EVENT_ATTRS = new Set(['onclick', 'onchange', 'onsubmit', 'onkeyup', 'onkeydown', 'onkeypress', 'onload', 'onfocus', 'onblur', 'oninput', 'onmouseover', 'onmouseout', 'onmouseenter', 'onmouseleave', 'ondblclick', 'onreset', 'onselect', 'onerror']);

const esc = (s) => JSON.stringify(s);
const tokRe = new RegExp(`${TOK_OPEN}(\\d+)${TOK_CLOSE}`, 'g');
const hasTok = (v) => v.includes(TOK_OPEN);

export class ConvertError extends Error {}

/* ---------------------------------------------------------------- 1. split source into HTML / PHP chunks */
function splitChunks(src) {
  const chunks = [];
  const re = /<\?(php\b|=)?([\s\S]*?)(\?>|$)/g;
  let last = 0; let m;
  while ((m = re.exec(src))) {
    if (m.index > last) chunks.push({ t: 'html', v: src.slice(last, m.index) });
    chunks.push({ t: m[1] === '=' ? 'echo' : 'php', v: m[2] });
    last = re.lastIndex;
    if (m[3] === '?>') { // PHP swallows a single newline directly after ?>
      if (src[last] === '\n') last++; else if (src[last] === '\r' && src[last + 1] === '\n') last += 2;
      re.lastIndex = last;
    }
    if (m[3] === '') break;
  }
  if (last < src.length) chunks.push({ t: 'html', v: src.slice(last) });
  return chunks;
}

/* ---------------------------------------------------------------- 2. PHP statements -> events */
function phpEvents(code, ctx) {
  const toks = tokenize(code);
  const ep = new ExprParser(toks, ctx);
  const events = [];
  const expect = (v) => ep.expectOp(v);
  const parenExpr = () => { expect('('); const e = ep.parseExpr(0); expect(')'); return e; };

  function bodyOrBlock(openEvent) {
    events.push(openEvent);
    if (ep.eatOp('{')) return;                       // block: closed later by '}'
    statement();                                      // single statement body
    events.push({ k: 'close' });
  }

  function statement() {
    const t = ep.peek();
    if (!t) return;
    if (t.type === 'op') {
      if (t.value === ';') { ep.p++; return; }
      if (t.value === '}') { ep.p++; events.push({ k: 'close' }); return; }
      if (t.value === '{') { ep.p++; events.push({ k: 'open', type: 'plain' }); return; }
    }
    if (t.type === 'id') {
      const kw = t.value.toLowerCase();
      if (kw === 'if') { ep.p++; return bodyOrBlock({ k: 'open', type: 'if', cond: `T(${parenExpr()})` }); }
      if (kw === 'elseif' || (kw === 'else' && ep.peek(1)?.type === 'id' && ep.peek(1).value.toLowerCase() === 'if')) {
        ep.p += kw === 'elseif' ? 1 : 2; return bodyOrBlock({ k: 'open', type: 'elseif', cond: `T(${parenExpr()})` });
      }
      if (kw === 'else') { ep.p++; return bodyOrBlock({ k: 'open', type: 'else' }); }
      if (kw === 'foreach') {
        ep.p++; expect('(');
        const iter = ep.parseExpr(0);
        if (!ep.atId('as')) throw new PhpParseError('foreach without as');
        ep.p++;
        ep.eatOp('&');
        let a = ep.next(); let key = null; let val;
        if (ep.atOp('=>')) { ep.p++; ep.eatOp('&'); key = a; val = ep.next(); } else val = a;
        expect(')');
        if (val.type !== 'var' || (key && key.type !== 'var')) throw new PhpParseError('unsupported foreach target');
        const v = jsName(val.value); ctx.assigned.add(v);          // PHP loop variables stay defined after the loop
        const kname = key ? jsName(key.value) : null; if (kname) ctx.assigned.add(kname);
        return bodyOrBlock({ k: 'open', type: 'foreach', iter, key: kname, val: v });
      }
      if (kw === 'for') {
        ep.p++; expect('(');
        // init: $x = expr
        let init = '';
        if (ep.peek()?.type === 'var' && ep.atOp('=', 1)) {
          const name = jsName(ep.next().value); ep.p++; const e = ep.parseExpr(0); ctx.assigned.add(name);
          init = `${name} = ${e}`;
        } else if (!ep.atOp(';')) init = ep.parseExpr(0);
        expect(';'); const cond = ep.atOp(';') ? '' : `T(${ep.parseExpr(0)})`; expect(';');
        const step = ep.atOp(')') ? '' : ep.parseExpr(0); expect(')');
        return bodyOrBlock({ k: 'open', type: 'for', init, cond, step });
      }
      if (kw === 'while') { ep.p++; return bodyOrBlock({ k: 'open', type: 'while', cond: `T(${parenExpr()})` }); }
      if (kw === 'echo' || kw === 'print') {
        ep.p++;
        for (;;) { events.push({ k: 'echo', js: ep.parseExpr(0), src: code }); if (!ep.eatOp(',')) break; }
        ep.eatOp(';'); return;
      }
      if (kw === 'include' || kw === 'include_once' || kw === 'require' || kw === 'require_once') {
        ep.p++; const hadParen = ep.eatOp('('); const e = ep.parseExpr(0); if (hadParen) expect(')'); ep.eatOp(';');
        events.push({ k: 'include', js: e }); return;
      }
      if (kw === 'defined' || kw === 'exit' || kw === 'die' || kw === 'header') {      // `defined('BASEPATH') OR exit(..)`, header(..)
        while (!ep.done() && !ep.atOp(';')) ep.p++; ep.eatOp(';'); events.push({ k: 'ignored', what: kw }); return;
      }
      if (['switch', 'do', 'endif', 'endforeach', 'endfor', 'endwhile', 'function', 'class', 'return', 'break', 'continue', 'global', 'static', 'list', 'try'].includes(kw)) {
        throw new PhpParseError(`unsupported statement '${kw}'`);
      }
    }
    // expression statement
    const e = ep.parseExpr(0);
    ep.eatOp(';');
    events.push({ k: 'stmt', js: e });
  }

  while (!ep.done()) statement();
  return events;
}

/* ---------------------------------------------------------------- 3. build a marker HTML string + op table */
function buildMarkedHtml(src, ctx, warn) {
  const ops = [];
  let html = '';
  let htmlState = 'text'; let quote = null;     // tiny HTML state machine to know whether we are inside a tag
  const advance = (txt) => {
    for (let i = 0; i < txt.length; i++) {
      const ch = txt[i];
      if (htmlState === 'text') {
        if (txt.startsWith('<!--', i)) { htmlState = 'comment'; i += 3; } else if (ch === '<' && /[A-Za-z/]/.test(txt[i + 1] || '')) htmlState = 'tag';
      } else if (htmlState === 'tag') {
        if (ch === '"' || ch === "'") { htmlState = 'attr'; quote = ch; } else if (ch === '>') htmlState = 'text';
      } else if (htmlState === 'attr') { if (ch === quote) htmlState = 'tag'; } else if (htmlState === 'comment') { if (txt.startsWith('-->', i)) { htmlState = 'text'; i += 2; } }
    }
  };
  const addOp = (op) => { ops.push(op); return ops.length - 1; };
  const raw = (txt) => { html += txt; advance(txt); };
  // script/style raw text: we are inside <script>/<style> when the last opened raw tag has no close yet
  for (const ch of splitChunks(src)) {
    if (ch.t === 'html') { raw(ch.v); continue; }
    const code = ch.t === 'echo' ? `echo ${ch.v.trim().replace(/;\s*$/, '')};` : ch.v;
    // CodeIgniter form helpers print an opening <form> tag
    const fm = /^\s*echo\s+form_open(_multipart)?\s*\(\s*site_url\(\s*'([^']*)'\s*\)\s*\)\s*;?\s*$/.exec(code);
    if (fm) { raw(`<form action="${'/' + fm[2]}" method="post" accept-charset="utf-8"${fm[1] ? ' enctype="multipart/form-data"' : ''}>`); continue; }
    let events;
    try { events = phpEvents(code, ctx); } catch (e) {
      if (e instanceof PhpParseError) throw new ConvertError(`${e.message}\n   in PHP: ${code.trim().slice(0, 200)}`);
      throw e;
    }
    for (const ev of events) {
      if (ev.k === 'echo') {
        if (htmlState === 'comment') continue;
        html += TOK_OPEN + addOp({ k: 'echo', js: ev.js }) + TOK_CLOSE;
      } else if (ev.k === 'ignored') { /* nothing */ } else {
        if (htmlState === 'tag' || htmlState === 'attr') throw new ConvertError(`PHP control structure inside an HTML tag: ${code.trim().slice(0, 120)}`);
        if (htmlState === 'comment') { warn(`PHP control code inside an HTML comment dropped: ${code.trim().slice(0, 80)}`); continue; }
        const id = addOp(ev);
        if (ev.k === 'open') html += `<phpblk data-op="${id}">`;
        else if (ev.k === 'close') html += '</phpblk>';
        else html += `<phpstmt data-op="${id}"></phpstmt>`;
      }
    }
  }
  return { html, ops };
}

/* ---------------------------------------------------------------- 4. HTML -> tree (own handler so we can see implied closes) */
/** HTML spec: a <select> start tag inside an open <select> acts as </select> (the source contains '<select>' typos for '</select>');
 *  htmlparser2 does not do that, so apply the rule before parsing (script / style text is left alone). */
function fixNestedSelect(html) {
  return html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/i).map((part, i) => {
    if (i % 2) return part;
    let open = false;
    return part.replace(/<(\/?)select\b[^>]*>/gi, (m, close) => {
      if (close) { open = false; return m; }
      if (open) { open = false; return '</select>'; }
      open = true; return m;
    });
  }).join('');
}

function parseHtml(html, warn) {
  html = fixNestedSelect(html);
  const root = { type: 'root', children: [] };
  const stack = [root];            // open elements of the tree we build
  const istack = [];               // mirrors htmlparser2's own stack (entries are nodes, or null for ignored tags)
  let ending = false; const tail = [];
  const top = () => stack[stack.length - 1];
  const parser = new Parser({
    onopentag(name, attribs) {
      // HTML spec: a heading start tag while the current node is a heading closes that heading (source has '</h>' typos)
      if (/^h[1-6]$/.test(name) && /^h[1-6]$/.test(top().name || '')) { const n = stack.pop(); n._closed = true; }
      const node = { type: 'el', name: SVG_CASE[name] || name, attribs, children: [], parent: top() };
      top().children.push(node); stack.push(node); istack.push(node);
    },
    onclosetag(name, implied) {
      const entry = istack.pop();
      if (!entry || entry._closed) return;
      if (entry.name === 'phpblk' && implied) warn('a PHP block was closed implicitly by the HTML parser (unbalanced markup around it)');
      while (stack.length > 1) {
        const n = stack.pop();
        n._closed = true;
        if (ending && n.type === 'el') tail.push(n);
        if (n === entry) break;
        if (implied && !VOID.has(n.name) && stack[stack.length - 1]?.name === 'phpblk' && !['p', 'li', 'td', 'th', 'tr', 'option', 'dd', 'dt', 'tbody', 'thead', 'tfoot'].includes(n.name)) warn(`<${n.name}> inside a PHP block was implicitly closed`);
      }
    },
    ontext(text) {
      const t = top(); const last = t.children[t.children.length - 1];
      if (last && last.type === 'text') last.v += text; else t.children.push({ type: 'text', v: text, parent: t });
    },
    oncomment() { /* HTML comments are not rendered */ },
  }, { decodeEntities: true, lowerCaseTags: true, lowerCaseAttributeNames: false, recognizeSelfClosing: false });
  parser.write(html); ending = true; parser.end();
  // Elements still open at the end of a view enclose the views that follow it (header -> sidebar -> page -> footer),
  // exactly as when the browser parsed the concatenated CodeIgniter output. The innermost one receives {children}.
  const holeParent = tail.length ? tail[0] : root;
  holeParent.children.push({ type: 'hole', parent: holeParent });
  return root;
}

/* ---------------------------------------------------------------- 5. code generation */
class Gen {
  constructor(ops, ctx, warn) { this.ops = ops; this.ctx = ctx; this.warn = warn; this.uses = new Set(); }

  hasStmt(node) {
    if (node._hs !== undefined) return node._hs;
    node._hs = node.type === 'el' && (node.name === 'phpblk' || node.name === 'phpstmt' || node.children.some((c) => this.hasStmt(c)));
    return node._hs;
  }

  /** text with tokens -> array of pieces: strings or {expr} */
  pieces(text) {
    const out = []; let last = 0; let m;
    tokRe.lastIndex = 0;
    while ((m = tokRe.exec(text))) {
      if (m.index > last) out.push(text.slice(last, m.index));
      out.push({ expr: this.ops[+m[1]].js }); last = tokRe.lastIndex;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }

  templateLiteral(text) {
    return '`' + this.pieces(text).map((p) => (typeof p === 'string' ? p.replace(/[`\\]|\$\{/g, (x) => '\\' + x) : '${s(' + p.expr + ')}')).join('') + '`';
  }

  /** JSX for a text node */
  text(v, parent) {
    if (parent && TABLE_WS.has(parent.name) && !v.trim() && !hasTok(v)) return '';
    const parts = this.pieces(v);
    const raw = parent && ['pre', 'textarea'].includes(parent.name);
    return parts.map((p) => {
      if (typeof p !== 'string') return `{h(${p.expr})}`;       // PHP echo does not escape: markup stored in the database is rendered as markup
      if (!p) return '';
      if (!raw && /^[A-Za-z0-9 .,:;!?'"()\-_/@#%+*=|~$[\]^]+$/.test(p) && p.trim() === p && !p.includes('  ')) return p;
      return `{${esc(p)}}`;                    // whitespace is kept exactly as in the source (DataTables sorts on the raw cell text)
    }).join('');
  }

  styleObj(str) {
    const entries = [];
    for (const decl of str.split(';')) {
      const i = decl.indexOf(':');
      if (i < 0) continue;
      const k = decl.slice(0, i).trim(); const v = decl.slice(i + 1).trim();
      if (!k) continue;
      let key;
      if (k.startsWith('--')) key = esc(k);
      else {
        key = k.toLowerCase().replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        if (key.startsWith('webkit') || key.startsWith('moz') || key.startsWith('khtml')) key = key[0].toUpperCase() + key.slice(1);
        key = esc(key);
      }
      entries.push(`${key}: ${esc(v.replace(/\s*!important$/i, ' !important'))}`);
    }
    return `{${entries.join(', ')}}`;
  }

  attrs(node) {
    const out = [];
    const tag = node.name;
    for (const [name0, value] of Object.entries(node.attribs)) {
      if (!/^[A-Za-z_:][\w:.-]*$/.test(name0)) continue;      // stray characters such as the typo  href="..""  produce no usable attribute
      const lname = name0.toLowerCase();
      let name = ATTR_MAP[lname] ?? ATTR_MAP[name0] ?? name0;
      if (tag === 'option' && lname === 'selected' && node._selectHandled) continue;   // handled on <select> as defaultValue
      if (lname === 'style') {
        out.push(hasTok(value) ? `style={styleObj(${this.templateLiteral(value)})}` : `style={${this.styleObj(value)}}`);
        continue;
      }
      if (EVENT_ATTRS.has(lname)) {
        const evName = 'on' + lname[2].toUpperCase() + lname.slice(3).replace(/^(.)/, (c) => c);
        const map = { onkeyup: 'onKeyUp', onkeydown: 'onKeyDown', onkeypress: 'onKeyPress', onmouseover: 'onMouseOver', onmouseout: 'onMouseOut', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave', ondblclick: 'onDoubleClick' };
        out.push(`${map[lname] ?? evName}={inl(${esc(value)})}`);
        continue;
      }
      if (tag === 'input' && lname === 'value') name = ['submit', 'reset', 'button', 'image', 'hidden', 'checkbox', 'radio'].includes((node.attribs.type || 'text').toLowerCase()) ? 'value' : 'defaultValue';
      if (tag === 'input' && lname === 'checked') name = 'defaultChecked';
      if (/^(svg|g|path|circle|rect|line|polyline|polygon|ellipse|defs|linearGradient|stop|use|symbol|text|tspan|clipPath|mask)$/.test(tag) && /-/.test(name0) && !/^(data|aria)-/.test(name0)) {
        name = name0.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      }
      if (BOOLEAN_ATTRS.has(lname) && value === '') { out.push(name); continue; }
      if (hasTok(value)) {
        const ps = this.pieces(value);
        out.push(ps.length === 1 && typeof ps[0] !== 'string' ? `${name}={s(${ps[0].expr})}` : `${name}={${this.templateLiteral(value)}}`);
      } else if (/["\\\n\r{}]/.test(value) || /&/.test(value)) out.push(`${name}={${esc(value)}}`);
      else out.push(`${name}="${value}"`);
    }
    return out.length ? ' ' + out.join(' ') : '';
  }

  selectDefault(node) {
    // <option selected> -> defaultValue on the <select>
    let found = null;
    const walk = (n) => {
      for (const c of n.children) {
        if (c.type !== 'el') continue;
        if (c.name === 'option' && 'selected' in c.attribs && !found) {
          let val = c.attribs.value;
          if (val === undefined) val = c.children.filter((x) => x.type === 'text').map((x) => x.v).join('').replace(/\s+/g, ' ').trim();
          found = val; c._selectHandled = true;
        } else if (c.name !== 'phpblk') walk(c);
      }
    };
    walk(node);
    return found;
  }

  /** JSX for a node that contains no statements (may contain echo tokens) */
  jsx(node, parent) {
    if (node.type === 'text') return this.text(node.v, parent);
    if (node.type === 'hole') return '{children}';
    const tag = node.name;
    if (tag === 'phpblk' || tag === 'phpstmt') throw new ConvertError('internal: statement in jsx()');
    if (tag === 'script') return this.script(node);
    if (tag === 'style') {
      const css = node.children.map((c) => c.v ?? '').join('');
      return `<style${this.attrs({ ...node, name: 'style', attribs: Object.fromEntries(Object.entries(node.attribs)) })} dangerouslySetInnerHTML={{ __html: ${this.templateLiteral(css)} }} />`;
    }
    if (tag === 'html') return this.childrenJsx(node);                       // <html> only carries lang
    if (tag === 'body') return `<BodyAttrs${this.attrs(node)} />${this.childrenJsx(node)}`;
    if (tag === 'head') {
      this.uses.add('Head');
      return `<Head>${this.childrenJsx(node)}</Head>`;
    }
    if (tag === 'form') {
      this.uses.add('PhpForm');
      return `<PhpForm${this.attrs(node)}>${this.childrenJsx(node)}</PhpForm>`;
    }
    if (VOID.has(tag)) return `<${tag}${this.attrs(node)} />`;
    if (tag === 'textarea') {
      const content = node.children.map((c) => c.v ?? '').join('');
      return `<textarea${this.attrs(node)} defaultValue={${this.templateLiteral(content.replace(/^\n/, ''))}} />`;
    }
    let extra = '';
    if (tag === 'select') { const d = this.selectDefault(node); if (d !== null) extra = ` defaultValue={${this.templateLiteral(d)}}`; }
    const inner = this.childrenJsx(node);
    return `<${tag}${this.attrs(node)}${extra}>${inner}</${tag}>`;
  }

  childrenJsx(node) {
    if (node.children.some((c) => this.hasStmt(c))) return `{${this.seqIife(node.children, node)}}`;
    return node.children.map((c) => this.jsx(c, node)).join('');
  }

  script(node) {
    this.uses.add('PhpScript');
    const type = node.attribs.type;
    const attrs = [];
    for (const [k, v] of Object.entries(node.attribs)) {
      if (k === 'src') attrs.push(`src={${this.templateLiteral(v)}}`);
      else if (k === 'type' || k === 'crossorigin' || k === 'integrity' || k === 'async' || k === 'defer') attrs.push(`${ATTR_MAP[k] ?? k}=${v === '' ? '{true}' : esc(v)}`);
    }
    const code = node.children.map((c) => c.v ?? '').join('');
    if (type && !/javascript|ecmascript|^module$/i.test(type)) {
      return `<script${this.attrs(node)} dangerouslySetInnerHTML={{ __html: ${this.templateLiteral(code)} }} />`;
    }
    if (code.trim()) attrs.push(`code={${this.templateLiteral(code)}}`);
    return `<PhpScript ${attrs.join(' ')} />`;
  }

  /** statement sequence (IIFE returning an array of keyed nodes) */
  seqIife(children, parent) { return `(() => { const __o = []; let __k = 0;\n${this.seqBody(children, parent)}\nreturn __o;\n})()`; }

  seqBody(children, parent) {
    const lines = [];
    let pending = [];
    const flush = () => {
      if (!pending.length) return;
      const body = pending.map((c) => this.jsx(c, parent)).join('');
      if (body.trim() !== '') lines.push(`__o.push(<Fragment key={__k++}>${body}</Fragment>);`);
      pending = [];
    };
    for (let i = 0; i < children.length; i++) {
      const c = children[i];
      if (c.type === 'el' && (c.name === 'phpblk' || c.name === 'phpstmt')) {
        flush();
        const op = this.ops[+c.attribs['data-op']];
        if (c.name === 'phpstmt') { lines.push(op.js + ';'); continue; }
        if (op.type === 'elseif' || op.type === 'else') { this.warn(`stray ${op.type} (no preceding if in this block)`); continue; }
        lines.push(this.block(c, op, children, i, parent));
        // swallow the else/elseif chain that was emitted by block()
        while (true) {
          let j = i + 1;
          while (j < children.length && children[j].type === 'text' && !children[j].v.trim()) j++;
          const nx = children[j];
          if (nx && nx.type === 'el' && nx.name === 'phpblk' && ['else', 'elseif'].includes(this.ops[+nx.attribs['data-op']].type)) { i = j; } else break;
        }
        continue;
      }
      pending.push(c);
    }
    flush();
    return lines.join('\n');
  }

  block(node, op, siblings, idx, parent) {
    const body = () => this.seqBody(node.children, parent);
    switch (op.type) {
      case 'if': {
        let s2 = `if (${op.cond}) {\n${body()}\n}`;
        let j = idx + 1;
        for (;;) {
          while (j < siblings.length && siblings[j].type === 'text' && !siblings[j].v.trim()) j++;
          const nx = siblings[j];
          if (!(nx && nx.type === 'el' && nx.name === 'phpblk')) break;
          const nop = this.ops[+nx.attribs['data-op']];
          if (nop.type === 'elseif') { s2 += ` else if (${nop.cond}) {\n${this.seqBody(nx.children, parent)}\n}`; j++; } else if (nop.type === 'else') { s2 += ` else {\n${this.seqBody(nx.children, parent)}\n}`; j++; break; } else break;
        }
        return s2;
      }
      case 'foreach': return op.key
        ? `for ([${op.key}, ${op.val}] of ent(${op.iter})) {\n${body()}\n}`
        : `for (${op.val} of arr(${op.iter})) {\n${body()}\n}`;
      case 'for': return `for (${op.init}; ${op.cond}; ${op.step}) {\n${body()}\n}`;
      case 'while': return `while (${op.cond}) {\n${body()}\n}`;
      case 'plain': return `{\n${body()}\n}`;
      default: throw new ConvertError(`unsupported block type ${op.type}`);
    }
  }
}

/* ---------------------------------------------------------------- public API */
export function convertView(src, name) {
  const warnings = [];
  const warn = (m) => warnings.push(m);
  const ctx = { assigned: new Set(), seen: new Set(), loopVars: new Set() };
  const { html, ops } = buildMarkedHtml(src, ctx, warn);
  const tree = parseHtml(html, warn);
  const g = new Gen(ops, ctx, warn);
  const body = g.seqBody(tree.children, tree);

  const free = [...ctx.seen].filter((v) => !ctx.assigned.has(v) && !ctx.loopVars.has(v));
  const hoisted = [...ctx.assigned].filter((v) => /^v_\w+$/.test(v) && !ctx.loopVars.has(v));
  const code = `// Generated from application/views/${name}.php by tools/php2jsx.mjs - do not edit by hand.
import React, { Fragment } from 'react';
import { BASE, s, h, T, eq, add, n, arr, ent, count, cmp, toInt, phpDate, strtotime, numberFormat, strpos, ucfirst, substr, inArray, implode, explode, round, printR, styleObj, inl, PhpForm, PhpScript, Head, BodyAttrs } from '${'../'.repeat(name.split('/').length)}runtime/php.jsx';

export default function View({ $d = {}, $s = {}, $get = {}, children = null }) {
${free.length ? `  const { ${free.map((v) => `${v.slice(2)}: ${v}`).join(', ')} } = $d;\n` : ''}${hoisted.length ? `  let ${hoisted.join(', ')};\n` : ''}  const userdata = (k) => $s[k] ?? null;
  const __o = []; let __k = 0;
${body.split('\n').map((l) => '  ' + l).join('\n')}
  return <>{__o}</>;
}
`;
  return { code, warnings, ops: ops.length };
}
