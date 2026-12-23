import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.html$/i.test(e.name)) out.push(p);
  }
  return out;
}

function breadcrumbFor(rel) {
  const crumbs = [{ name: 'Home', url: '/' }];
  if (rel.includes('blog') && !rel.endsWith('blog\\index.html')) {
    crumbs.push({ name: 'Blog', url: '/blog/' });
    return crumbs;
  }
  const map = {
    'products.html': 'Games',
    'promotions.html': 'Bonuses',
    'about-us.html': 'About',
    'editorial-policy.html': 'Editorial',
    'help-center.html': 'Help',
    'contact.html': 'Contact',
    'bonus-terms.html': 'Bonus terms',
    'privacy-policy.html': 'Privacy',
    'terms-conditions.html': 'Terms',
    'responsible-gaming.html': 'Responsible play',
  };
  const base = path.basename(rel);
  if (map[base]) crumbs.push({ name: map[base], url: `/${base.replace('.html', '')}` });
  if (rel.includes('author')) crumbs.push({ name: 'Author', url: '/author/fazal-abbas/' });
  const items = crumbs
    .map(
      (c, i) =>
        `<li>${i < crumbs.length - 1 ? `<a href="${c.url}">${c.name}</a>` : `<span aria-current="page">${c.name}</span>`}</li>`,
    )
    .join('');
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol class="breadcrumb__list">${items}</ol></nav>`;
}

let n = 0;
for (const file of walk(root)) {
  if (file.includes('404.html')) continue;
  let h = fs.readFileSync(file, 'utf8');
  const b = h;
  h = h.replace(/\s*<meta name="keywords"[^>]*>\n?/gi, '');
  if (file === path.join(root, 'index.html')) {
    h = h.replace(/ \| Play Now/g, '');
    h = h.replace(/ \| Claim Now/g, '');
  }
  if (!h.includes('class="breadcrumb"') && h.includes('<main') && !file.includes('index.html') || file.endsWith('products.html')) {
    if (file !== path.join(root, 'index.html') && file !== path.join(root, 'blog\\index.html')) {
      const bc = breadcrumbFor(file);
      h = h.replace(/(<main[^>]*>\s*(?:\n\s*<div class="affiliate-disclosure"[\s\S]*?<\/div>\s*)?)/i, `$1\n        ${bc}\n`);
    }
  }
  if (h !== b) {
    fs.writeFileSync(file, h, 'utf8');
    n++;
  }
}

// Quick facts table on homepage
const idx = path.join(root, 'index.html');
let home = fs.readFileSync(idx, 'utf8');
if (!home.includes('quick-facts-table')) {
  const table = `<section class="section section--tight" id="quick-facts" aria-labelledby="quick-facts-h2">
            <div class="container">
                <h2 id="quick-facts-h2">Quick facts (guide snapshot)</h2>
                <table class="editorial-insight-pack__table quick-facts-table">
                    <tbody>
                    <tr><th scope="row">Site role</th><td>Independent affiliate guide — not the operator</td></tr>
                    <tr><th scope="row">Licence (brand cited)</th><td>[TODO: OI-004] — <a href="https://www.gamingcuracao.com/" rel="noopener noreferrer">verify on CGA register</a></td></tr>
                    <tr><th scope="row">Min deposit / withdrawal</th><td>[TODO: OI-004]</td></tr>
                    <tr><th scope="row">Payments</th><td>[TODO: OI-004]</td></tr>
                    <tr><th scope="row">Support</th><td>[TODO: OI-015 — hours + channels]</td></tr>
                    </tbody>
                </table>
            </div>
        </section>`;
  home = home.replace('<!-- hub-crosslinks -->', `${table}\n\n        <!-- hub-crosslinks -->`);
  fs.writeFileSync(idx, home, 'utf8');
  n++;
}

console.log('Phase 4 on-page:', n, 'files');