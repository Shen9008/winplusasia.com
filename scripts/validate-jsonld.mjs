/** Minimal JSON-LD syntax check (Phase 5 expanded). */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
let errors = 0;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.html$/i.test(e.name)) out.push(p);
  }
  return out;
}

for (const file of walk(root)) {
  const html = fs.readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const b of blocks) {
    try {
      JSON.parse(b[1].trim());
    } catch (err) {
      console.error('Invalid JSON-LD:', path.relative(root, file), err.message);
      errors++;
    }
  }
}

// Person/Article sanity (visible cross-check)
for (const file of walk(root)) {
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes('"@type": "Review"') || html.includes('"@type":"Review"')) {
    console.error('Review schema without visible reviews:', path.relative(root, file));
    errors++;
  }
  if (html.includes('"@type": "AggregateRating"')) {
    console.error('AggregateRating not allowed:', path.relative(root, file));
    errors++;
  }
}

if (errors) process.exit(1);
console.log('JSON-LD OK on all pages');