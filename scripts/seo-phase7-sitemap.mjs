import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

function mtime(file) {
  try {
    return fs.statSync(file).mtime.toISOString().slice(0, 10);
  } catch {
    return '2026-12-23';
  }
}

const urls = [
  ['https://winplusasia.com/', 'index.html'],
  ['https://winplusasia.com/products', 'products.html'],
  ['https://winplusasia.com/promotions', 'promotions.html'],
  ['https://winplusasia.com/bonus-terms', 'bonus-terms.html'],
  ['https://winplusasia.com/about-us', 'about-us.html'],
  ['https://winplusasia.com/editorial-policy', 'editorial-policy.html'],
  ['https://winplusasia.com/privacy-policy', 'privacy-policy.html'],
  ['https://winplusasia.com/contact', 'contact.html'],
  ['https://winplusasia.com/help-center', 'help-center.html'],
  ['https://winplusasia.com/terms-conditions', 'terms-conditions.html'],
  ['https://winplusasia.com/responsible-gaming', 'responsible-gaming.html'],
  ['https://winplusasia.com/blog/', 'blog/index.html'],
  ['https://winplusasia.com/author/simone-cola/', 'author/simone-cola/index.html'],
];

for (const d of fs.readdirSync(path.join(root, 'blog'), { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  const p = path.join(root, 'blog', d.name, 'index.html');
  if (fs.existsSync(p)) urls.push([`https://winplusasia.com/blog/${d.name}/`, p]);
}

const body = urls
  .map(([loc, file]) => `  <url><loc>${loc}</loc><lastmod>${mtime(path.join(root, file))}</lastmod></url>`)
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), xml, 'utf8');
console.log('Sitemap rebuilt:', urls.length, 'URLs');