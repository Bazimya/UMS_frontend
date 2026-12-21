// Tiny PHP -> JavaScript translator for the subset of PHP used inside the UMS view templates.
// It never executes anything; it only produces JavaScript source text.

const JS_RESERVED = new Set(['class', 'new', 'default', 'function', 'var', 'let', 'const', 'delete', 'in', 'of', 'this', 'super', 'switch',
  'case', 'break', 'continue', 'return', 'typeof', 'void', 'with', 'yield', 'await', 'export', 'import', 'enum', 'static', 'null', 'true', 'false', 'do', 'while', 'for', 'if', 'else', 'try', 'catch', 'finally', 'throw', 'debugger', 'instanceof']);

export const jsName = (n) => 'v_' + n;   // every PHP variable becomes v_<name> (no clashes with helpers / reserved words)

/* ------------------------------------------------------------------ tokenizer */
export function tokenize(code) {
  const toks = [];
  let i = 0;
  const n = code.length;
  const push = (type, value, extra = {}) => toks.push({ type, value, ...extra });
  while (i < n) {
    const ch = code[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (ch === '#' || (ch === '/' && code[i + 1] === '/')) { while (i < n && code[i] !== '\n') i++; continue; }
    if (ch === '/' && code[i + 1] === '*') { const e = code.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue; }
    if (ch === '$') {
      const m = /^\$([A-Za-z_]\w*)/.exec(code.slice(i));
      if (m) { push('var', m[1]); i += m[0].length; continue; }
    }
    if (/[A-Za-z_\\]/.test(ch)) {
      const m = /^[A-Za-z_\\][\w\\]*/.exec(code.slice(i));
      push('id', m[0]); i += m[0].length; continue;
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(code[i + 1] || ''))) {
      const m = /^(0x[0-9a-fA-F]+|\d*\.?\d+(?:[eE][+-]?\d+)?)/.exec(code.slice(i));
      push('num', m[0]); i += m[0].length; continue;
    }
    if (ch === "'") {
      let j = i + 1; let v = '';
      while (j < n && code[j] !== "'") { if (code[j] === '\\' && (code[j + 1] === "'" || code[j + 1] === '\\')) { v += code[j + 1]; j += 2; } else v += code[j++]; }
      push('str', v); i = j + 1; continue;
    }
    if (ch === '"') {
      let j = i + 1; let raw = '';
      while (j < n && code[j] !== '"') { if (code[j] === '\\') { raw += code[j] + (code[j + 1] || ''); j += 2; } else raw += code[j++]; }
      push('dstr', raw); i = j + 1; continue;
    }
    const three = code.slice(i, i + 3); const two = code.slice(i, i + 2);
    if (['===', '!==', '<=>', '**=', '...'].includes(three)) { push('op', three); i += 3; continue; }
    if (['==', '!=', '<>', '<=', '>=', '&&', '||', '++', '--', '->', '=>', '+=', '-=', '*=', '/=', '.=', '%=', '??', '::', '<<', '>>'].includes(two)) { push('op', two); i += 2; continue; }
    push('op', ch); i++;
  }
  return toks;
}

/* ------------------------------------------------------------------ parser -> JS */
const FUNCS = {
  base_url: () => 'BASE',
  site_url: (a) => `(BASE + s(${a[0]}))`,
  is_array: (a) => `Array.isArray(${a[0]})`,
  count: (a) => `count(${a[0]})`,
  date: (a) => `phpDate(${a.join(', ')})`,
  strtotime: (a) => `strtotime(${a.join(', ')})`,
  intval: (a) => `toInt(${a[0]})`,
  number_format: (a) => `numberFormat(${a.join(', ')})`,
  strpos: (a) => `strpos(${a.join(', ')})`,
  print_r: (a) => `printR(${a[0]})`,
  time: () => 'Math.floor(Date.now()/1000)',
  htmlspecialchars: (a) => `s(${a[0]})`,
  strtolower: (a) => `s(${a[0]}).toLowerCase()`,
  strtoupper: (a) => `s(${a[0]}).toUpperCase()`,
  ucfirst: (a) => `ucfirst(${a[0]})`,
  trim: (a) => `s(${a[0]}).trim()`,
  strlen: (a) => `s(${a[0]}).length`,
  substr: (a) => `substr(${a.join(', ')})`,
  in_array: (a) => `inArray(${a.join(', ')})`,
  implode: (a) => `implode(${a.join(', ')})`,
  explode: (a) => `explode(${a.join(', ')})`,
  round: (a) => `round(${a.join(', ')})`,
  abs: (a) => `Math.abs(${a[0]})`,
  floor: (a) => `Math.floor(${a[0]})`,
  ceil: (a) => `Math.ceil(${a[0]})`,
  max: (a) => `Math.max(${a.join(', ')})`,
  min: (a) => `Math.min(${a.join(', ')})`,
  array: (a) => `[${a.join(', ')}]`,
};

export class PhpParseError extends Error {}

export class ExprParser {
  /** @param {object[]} toks  @param {object} ctx {assigned:Set, free:Set, loopVars:Set, safe:bool} */
  constructor(toks, ctx) { this.t = toks; this.p = 0; this.ctx = ctx; this.safe = false; }
  peek(o = 0) { return this.t[this.p + o]; }
  next() { return this.t[this.p++]; }
  atOp(v, o = 0) { const t = this.peek(o); return t && t.type === 'op' && t.value === v; }
  atId(v) { const t = this.peek(); return t && t.type === 'id' && t.value.toLowerCase() === v; }
  eatOp(v) { if (this.atOp(v)) { this.p++; return true; } return false; }
  expectOp(v) { if (!this.eatOp(v)) throw new PhpParseError(`expected '${v}' near ${JSON.stringify(this.peek())}`); }
  done() { return this.p >= this.t.length; }

  // precedence climbing; higher number binds tighter
  static BIN = {
    'or': 1, 'xor': 2, 'and': 3,
    '??': 8, '||': 9, '&&': 10, '|': 11, '^': 12, '&': 13,
    '==': 14, '!=': 14, '===': 14, '!==': 14, '<>': 14, '<=>': 14,
    '<': 15, '<=': 15, '>': 15, '>=': 15,
    '.': 16, '<<': 17, '>>': 17, '+': 18, '-': 18, '*': 19, '/': 19, '%': 19,
  };

  parseExpr(minPrec = 0) {
    let left = this.parseUnary();
    for (;;) {
      const t = this.peek();
      if (!t) break;
      let op = null;
      if (t.type === 'op') op = t.value; else if (t.type === 'id' && ['and', 'or', 'xor'].includes(t.value.toLowerCase())) op = t.value.toLowerCase();
      if (op === '?' && minPrec <= 7) {                        // ternary (lower than ??)
        this.p++;
        if (this.eatOp(':')) { const els = this.parseExpr(8); left = `(T(${left}) ? ${left} : ${els})`; continue; }
        const a = this.parseExpr(0); this.expectOp(':'); const b = this.parseExpr(8);
        left = `(T(${left}) ? ${a} : ${b})`; continue;
      }
      if (op === '=' && minPrec <= 6) {                        // assignment (right assoc)
        this.p++; const rhs = this.parseExpr(6);
        left = this.assign(left, rhs); continue;
      }
      if (['.=', '+=', '-=', '*=', '/=', '%='].includes(op) && minPrec <= 6) {
        this.p++; const rhs = this.parseExpr(6);
        const lhs = left;
        const rhsx = op === '.=' ? `(s(${lhs}) + s(${rhs}))` : op === '+=' ? `add(${lhs}, ${rhs})` : `(${lhs} ${op[0]} ${rhs})`;
        left = this.assign(lhs, rhsx); continue;
      }
      const prec = ExprParser.BIN[op];
      if (prec === undefined || prec < minPrec) break;
      this.p++;
      const right = this.parseExpr(prec + 1);
      left = this.bin(op, left, right);
    }
    return left;
  }

  assign(lhs, rhs) {
    const m = /^[A-Za-z_$][\w$]*$/.exec(lhs);
    if (m) this.ctx.assigned.add(lhs);
    return `(${lhs} = ${rhs})`;
  }

  bin(op, a, b) {
    switch (op) {
      case '.': return `(s(${a}) + s(${b}))`;
      case '+': return `add(${a}, ${b})`;
      case '==': return `eq(${a}, ${b})`;
      case '!=': case '<>': return `!eq(${a}, ${b})`;
      case '&&': case 'and': return `(T(${a}) && T(${b}))`;
      case '||': case 'or': return `(T(${a}) || T(${b}))`;
      case 'xor': return `(T(${a}) !== T(${b}))`;
      case '<=>': return `cmp(${a}, ${b})`;
      default: return `(${a} ${op} ${b})`;
    }
  }

  parseUnary() {
    const t = this.peek();
    if (!t) throw new PhpParseError('unexpected end of expression');
    if (t.type === 'op') {
      if (t.value === '!') { this.p++; return `!T(${this.parseUnary()})`; }
      if (t.value === '-') { this.p++; return `(-${this.parseUnary()})`; }
      if (t.value === '+') { this.p++; return `(+${this.parseUnary()})`; }
      if (t.value === '@') { this.p++; return this.parseUnary(); }
      if (t.value === '&') { this.p++; return this.parseUnary(); }
      if (t.value === '++' || t.value === '--') {
        this.p++; const target = this.parsePostfix(); this.ctx.assigned.add(target);
        return `(${target} = n(${target}) ${t.value[0]} 1)`;
      }
      if (t.value === '(') {
        // cast?  (int) $x
        const c = this.peek(1); const d = this.peek(2);
        if (c && c.type === 'id' && d && d.type === 'op' && d.value === ')' && ['int', 'integer', 'string', 'float', 'double', 'bool', 'boolean', 'array', 'object'].includes(c.value.toLowerCase())) {
          this.p += 3; const v = this.parseUnary();
          const k = c.value.toLowerCase();
          return k.startsWith('int') ? `toInt(${v})` : k === 'string' ? `s(${v})` : k === 'float' || k === 'double' ? `Number(${v})` : k.startsWith('bool') ? `T(${v})` : v;
        }
      }
    }
    const post = this.parsePostfix();
    // post-increment / decrement as expression: value is the old value
    if (this.atOp('++') || this.atOp('--')) {
      const op = this.next().value;
      this.ctx.assigned.add(post);
      return `((${post} = n(${post}) ${op[0]} 1) ${op[0] === '+' ? '-' : '+'} 1)`;
    }
    return post;
  }

  parsePostfix() {
    let e = this.parsePrimary();
    for (;;) {
      if (this.atOp('->')) {
        this.p++;
        const name = this.next();
        if (name.type !== 'id' && name.type !== 'var') throw new PhpParseError('bad member name');
        if (this.atOp('(')) {
          const args = this.parseArgs();
          e = this.method(e, name.value, args);
        } else {
          e = `${e}${this.safe ? '?.' : '.'}${name.value}`;
        }
      } else if (this.atOp('[')) {
        this.p++;
        if (this.eatOp(']')) throw new PhpParseError('array push []');
        const idx = this.parseExpr(0); this.expectOp(']');
        e = `${e}${this.safe ? '?.' : ''}[${idx}]`;
      } else break;
    }
    return e;
  }

  method(obj, name, args) {
    const lname = name.toLowerCase();
    if (lname === 'result' || lname === 'result_array') return obj;
    if (lname === 'row') return `(${obj})?.[0]`;
    if (lname === 'num_rows') return `count(${obj})`;
    if (obj === '$this.session' || obj === 'this_session') {
      if (lname === 'userdata') return `userdata(${args[0]})`;
    }
    throw new PhpParseError(`unsupported method call ->${name}() on ${obj}`);
  }

  parseArgs() {
    this.expectOp('(');
    const args = [];
    while (!this.atOp(')')) {
      args.push(this.parseExpr(0));
      if (!this.eatOp(',')) break;
    }
    this.expectOp(')');
    return args;
  }

  parsePrimary() {
    const t = this.next();
    if (!t) throw new PhpParseError('unexpected end');
    switch (t.type) {
      case 'num': return /^0x/i.test(t.value) ? String(parseInt(t.value, 16)) : t.value;
      case 'str': return JSON.stringify(t.value);
      case 'dstr': return this.dstr(t.value);
      case 'var': {
        if (t.value === 'this') {
          // $this->session->userdata(...) / $this->input->post(...)
          if (this.atOp('->') && this.peek(1).value === 'session' && this.peek(2).value === '->' ) {
            this.p += 3; const m = this.next().value; const args = this.parseArgs();
            if (m.toLowerCase() === 'userdata') return `userdata(${args[0]})`;
            throw new PhpParseError(`unsupported session method ${m}`);
          }
          throw new PhpParseError('unsupported $this usage');
        }
        if (t.value === '_SESSION') { return '$s'; }
        if (t.value === '_GET') { return '$get'; }
        if (['_POST', '_SERVER', '_FILES', '_COOKIE', 'GLOBALS'].includes(t.value)) throw new PhpParseError(`$${t.value} not supported`);
        const nm = jsName(t.value);
        this.ctx.seen.add(nm);
        return nm;
      }
      case 'op': {
        if (t.value === '(') { const e = this.parseExpr(0); this.expectOp(')'); return `(${e})`; }
        if (t.value === '[') {
          const items = [];
          while (!this.atOp(']')) { items.push(this.parseExpr(0)); if (!this.eatOp(',')) break; }
          this.expectOp(']'); return `[${items.join(', ')}]`;
        }
        throw new PhpParseError(`unexpected operator ${t.value}`);
      }
      case 'id': {
        const name = t.value.toLowerCase();
        if (name === 'true') return 'true';
        if (name === 'false') return 'false';
        if (name === 'null') return 'null';
        if (name === 'isset') {
          this.expectOp('(');
          const parts = [];
          const prevSafe = this.safe; this.safe = true;
          while (!this.atOp(')')) { parts.push(this.parseExpr(0)); if (!this.eatOp(',')) break; }
          this.safe = prevSafe; this.expectOp(')');
          return '(' + parts.map((x) => `(${x} !== undefined && ${x} !== null)`).join(' && ') + ')';
        }
        if (name === 'empty') {
          this.expectOp('(');
          const prevSafe = this.safe; this.safe = true; const x = this.parseExpr(0); this.safe = prevSafe; this.expectOp(')');
          return `!T(${x})`;
        }
        if (name === 'array' && this.atOp('(')) {
          this.p++; const items = [];
          while (!this.atOp(')')) { items.push(this.parseExpr(0)); if (!this.eatOp(',')) break; }
          this.expectOp(')'); return `[${items.join(', ')}]`;
        }
        if (this.atOp('(')) {
          const args = this.parseArgs();
          const f = FUNCS[name];
          if (!f) throw new PhpParseError(`unsupported function ${t.value}()`);
          return f(args);
        }
        if (/^[A-Z_][A-Z0-9_]*$/.test(t.value)) return JSON.stringify(t.value);   // PHP constant used as bare word -> string
        throw new PhpParseError(`unsupported identifier ${t.value}`);
      }
      default: throw new PhpParseError(`unexpected token ${JSON.stringify(t)}`);
    }
  }

  /** "double quoted $string with {$interp} and $vars->prop" */
  dstr(raw) {
    const parts = [];
    let lit = '';
    const flush = () => { if (lit) { parts.push(JSON.stringify(lit)); lit = ''; } };
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (ch === '\\') {
        const nx = raw[++i];
        lit += ({ n: '\n', t: '\t', r: '\r', '"': '"', '\\': '\\', $: '$' })[nx] ?? '\\' + nx;
      } else if (ch === '{' && raw[i + 1] === '$') {
        let depth = 1; let j = i + 1;
        while (j < raw.length && depth) { j++; if (raw[j] === '{') depth++; else if (raw[j] === '}') depth--; }
        flush(); parts.push(`s(${this.sub(raw.slice(i + 1, j))})`); i = j;
      } else if (ch === '$' && /[A-Za-z_]/.test(raw[i + 1] || '')) {
        const m = /^\$[A-Za-z_]\w*(?:->[A-Za-z_]\w*|\[[^\]]+\])?/.exec(raw.slice(i));
        flush(); parts.push(`s(${this.sub(m[0])})`); i += m[0].length - 1;
      } else lit += ch;
    }
    flush();
    return parts.length === 0 ? '""' : parts.length === 1 ? (parts[0].startsWith('s(') ? parts[0] : parts[0]) : `(${parts.join(' + ')})`;
  }

  sub(code) { const p = new ExprParser(tokenize(code), this.ctx); p.safe = this.safe; return p.parseExpr(0); }
}

export function translateExpr(code, ctx) {
  const p = new ExprParser(tokenize(code), ctx);
  const out = p.parseExpr(0);
  if (!p.done()) throw new PhpParseError(`trailing tokens after expression: ${JSON.stringify(p.peek())}`);
  return out;
}
