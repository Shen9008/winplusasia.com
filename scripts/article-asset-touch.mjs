import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const blogDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'blog');
let linked = 0;
let dates = 0;

for (const d of fs.readdirSync(blogDir, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  const f = path.join(blogDir, d.name, 'index.html');
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  const before = h;
  if (!h.includes('pro-max.css')) {
    h = h.replace(
      /<link rel="stylesheet" href="\.\.\/\.\.\/css\/style\.css[^"]*">/,
      '<link rel="stylesheet" href="../../css/pro-max.css?v=20261220">\n  <link rel="stylesheet" href="../../css/style.css">',
    );
  }
  h = h.replace(/"dateModified": "[^"]+"/g, '"dateModified": "2026-12-20"');
  if (h !== before) {
    fs.writeFileSync(f, h, 'utf8');
    if (!before.includes('pro-max.css') && h.includes('pro-max.css')) linked++;
    dates++;
  }
}
console.log(`Touched ${dates} articles; added pro-max on ${linked}.`);