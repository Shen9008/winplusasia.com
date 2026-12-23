import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const disclosure = fs.readFileSync(path.join(root, 'partials/affiliate-disclosure.html'), 'utf8').trim();
const rgSnippet = `<aside class="rg-article-note card-surface" role="note">
<p><strong>18+ only.</strong> Gambling involves risk. Set limits before you play. If gambling stops being fun, use <a href="/responsible-gaming/">responsible-gambling tools</a> and seek help from organisations listed there.</p>
</aside>`;

const replacements = [
  [/official Asia player portal/gi, 'independent English-language guide to the WinPlus brand'],
  [/official Asia-facing player portal/gi, 'independent guide to the WinPlus brand'],
  [/official regional information and onboarding portal/gi, 'independent regional guide'],
  [/official Asia-facing player portal for the/gi, 'independent guide to the'],
  [/the official Asia-facing player portal/gi, 'an independent guide'],
  [/published by the <strong>WinPlus Asia editorial team<\/strong> as the official Asia-facing player portal/gi, 'published as an <strong>independent affiliate guide</strong>'],
  [/Adrian Yong/g, 'Fazal Abbas'],
  [/Join WinPlus &amp; play/gi, 'Visit WinPlus'],
  [/Join WinPlus /gi, 'Visit WinPlus '],
  [/Play now/gi, 'Visit WinPlus'],
  [/rel="noopener noreferrer sponsored"/gi, 'rel="sponsored nofollow noopener noreferrer"'],
  [/rel="sponsored noopener noreferrer"/gi, 'rel="sponsored nofollow noopener noreferrer"'],
];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.html$/i.test(e.name)) out.push(p);
  }
  return out;
}

let n = 0;
for (const file of walk(root)) {
  if (file.includes(`${path.sep}partials${path.sep}`) && !file.endsWith('footer.html')) continue;
  let h = fs.readFileSync(file, 'utf8');
  const before = h;
  for (const [re, rep] of replacements) h = h.replace(re, rep);

  const hasAff = /reffpa\.com/i.test(h);
  if (hasAff && !h.includes('class="affiliate-disclosure"')) {
    h = h.replace(
      /(<main[^>]*>)/i,
      `$1\n        ${disclosure}\n`,
    );
  }
  if (file.includes(`${path.sep}blog${path.sep}`) && file.endsWith('index.html') && !h.includes('rg-article-note')) {
    h = h.replace(
      /<div class="article-prose blog-prose">/,
      `<div class="article-prose blog-prose">\n            ${rgSnippet}\n`,
    );
  }
  if (h !== before) {
    fs.writeFileSync(file, h, 'utf8');
    n++;
  }
}

// robots
let robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
robots = robots.replace(/Disallow: \/author\/\n/, '');
fs.writeFileSync(path.join(root, 'robots.txt'), robots);

console.log('Phase 2 trust pass:', n, 'HTML files updated');