import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  packsBySlug,
  hubPacks,
  renderArticlePack,
  INSIGHT_MARKER,
} from './data/editorial-insight-packs.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'blog');

function injectArticle(slug, pack) {
  const file = path.join(blogDir, slug, 'index.html');
  if (!fs.existsSync(file)) {
    console.warn('Missing', slug);
    return false;
  }
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes(INSIGHT_MARKER)) {
    return false;
  }
  const block = renderArticlePack(slug, pack);
  const anchor =
    html.includes('<aside class="article-eeat-hub') ?
      html.replace('<aside class="article-eeat-hub', `${block}\n\n          <aside class="article-eeat-hub`) :
      html.replace('</div>\n\n          <section class="section section--tight blog-inline-cta">', `</div>\n\n          ${block}\n\n          <section class="section section--tight blog-inline-cta">`);
  if (anchor === html) {
    console.warn('No injection point:', slug);
    return false;
  }
  fs.writeFileSync(file, anchor, 'utf8');
  return true;
}

function injectHub(fileName, key) {
  const pack = hubPacks[key];
  const file = path.join(root, fileName);
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes(`id="${pack.anchor}"`) || html.includes(INSIGHT_MARKER)) {
    return false;
  }
  const jump = `<a class="jump-strip__link" href="#${pack.anchor}">${pack.jumpLabel}</a>`;
  if (html.includes('jump-strip') && pack.jumpLabel) {
    html = html.replace(
      /(<nav class="jump-strip[^"]*"[^>]*>)/,
      `$1\n                    ${jump}`,
    );
  }
  html = html.replace(
    /<!-- hub-crosslinks -->/,
    `${pack.html}\n\n        <!-- hub-crosslinks -->`,
  );
  if (html.includes('<!-- hub-crosslinks -->')) {
    fs.writeFileSync(file, html, 'utf8');
    return true;
  }
  html = html.replace(
    /<div id="partial-footer"><\/div>/,
    `        ${pack.html}\n\n    <div id="partial-footer"></div>`,
  );
  fs.writeFileSync(file, html, 'utf8');
  return true;
}

let n = 0;
for (const [slug, pack] of Object.entries(packsBySlug)) {
  if (injectArticle(slug, pack)) {
    n++;
    console.log('article', slug);
  }
}

const hubs = [
  ['products.html', 'products'],
  ['about-us.html', 'about-us'],
  ['editorial-policy.html', 'editorial-policy'],
  ['responsible-gaming.html', 'responsible-gaming'],
  ['promotions.html', 'promotions'],
];
for (const [file, key] of hubs) {
  if (injectHub(file, key)) {
    n++;
    console.log('hub', file);
  }
}

const blogIndex = path.join(blogDir, 'index.html');
let bi = fs.readFileSync(blogIndex, 'utf8');
const bip = hubPacks.blogIndex;
if (!bi.includes(bip.anchor)) {
  bi = bi.replace('<!-- hub-crosslinks -->', `${bip.html}\n\n<!-- hub-crosslinks -->`);
  fs.writeFileSync(blogIndex, bi, 'utf8');
  n++;
  console.log('hub blog/index.html');
}

console.log(`Injected ${n} insight pack(s).`);