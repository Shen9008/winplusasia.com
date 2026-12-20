/**
 * Internal links: /blog/slug → /blog/slug/ (matches canonical; reduces GSC duplicate URL pairs).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const SKIP = new Set(['node_modules', '.git', 'images', 'assets/img']);

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(html|js|mjs)$/i.test(ent.name)) out.push(p);
  }
  return out;
}

function fixContent(s) {
  return s
    .replace(/href="(\/blog\/[a-z0-9-]+)"(?=>)/gi, 'href="$1/"')
    .replace(/href='(\/blog\/[a-z0-9-]+)'(?=>)/gi, "href='$1/'")
    .replace(/\/""/g, '/"');
}

let touched = 0;
for (const file of walk(ROOT)) {
  const before = fs.readFileSync(file, 'utf8');
  const after = fixContent(before);
  if (after !== before) {
    fs.writeFileSync(file, after, 'utf8');
    touched++;
    console.log(path.relative(ROOT, file));
  }
}
console.log(`Done. ${touched} file(s) updated.`);