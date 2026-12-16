import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { injectSiteHubLinks } = require('./lib/inject-internal-links.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const files = [
  'index.html',
  'products.html',
  'promotions.html',
  'about-us.html',
  'editorial-policy.html',
  'help-center.html',
  'contact.html',
  'privacy-policy.html',
  'terms-conditions.html',
  'responsible-gaming.html',
  'blog/index.html',
];

for (const rel of files) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  let html = fs.readFileSync(full, 'utf8');
  const mainMatch = html.match(/<main id="main-content">([\s\S]*?)<\/main>/);
  if (!mainMatch) continue;
  const injected = injectSiteHubLinks(mainMatch[1], { maxLinks: 8 });
  if (injected === mainMatch[1]) continue;
  html = html.replace(mainMatch[0], `<main id="main-content">${injected}</main>`);
  fs.writeFileSync(full, html, 'utf8');
  console.log('Updated hub links in', rel);
}