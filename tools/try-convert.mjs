import fs from 'fs';
import { convertView } from './php2jsx.mjs';
const V = '/home/debugger/Documents/Huska/Work_/UMS/uums/application/views/';
for (const name of process.argv.slice(2)) {
  try {
    const r = convertView(fs.readFileSync(V + name + '.php', 'utf8'), name);
    fs.writeFileSync('/tmp/ums-convert-out_' + name.replace(/\//g, '_') + '.jsx', r.code);
    console.log('OK  ', name, r.code.length, 'bytes', r.warnings.length ? 'WARN: ' + r.warnings.join(' | ') : '');
  } catch (e) { console.log('FAIL', name, '-', e.message.split('\n').join(' // ')); }
}
