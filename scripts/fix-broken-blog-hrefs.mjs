import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git']);

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.html$/i.test(ent.name)) out.push(p);
  }
  return out;
}

let n = 0;
for (const file of walk(root)) {
  const before = fs.readFileSync(file, 'utf8');
  let after = before.replace(/\/""/g, '/"');
  after = after.replace(/href="(\/blog\/[a-z0-9-]+)"(?=>)/gi, 'href="$1/"');
  if (after !== before) {
    fs.writeFileSync(file, after, 'utf8');
    n++;
  }
}
console.log(`Fixed ${n} HTML file(s).`);