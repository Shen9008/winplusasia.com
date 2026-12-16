/**
 * Inject E-E-A-T hub blocks, sidebar explore links, and hub crosslinks across site.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

function readPartial(name) {
  return fs.readFileSync(path.join(root, 'partials', name), 'utf8').trim();
}

const ARTICLE_EEAT = readPartial('article-eeat-hub.html');
const HUB_CROSS = readPartial('hub-crosslinks.html');
const SIDEBAR_EXPLORE = readPartial('blog-sidebar-explore.html');

const CORE_PAGES = [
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

const MARKER_EEAT = '<!-- eeat-hub -->';
const MARKER_CROSS = '<!-- hub-crosslinks -->';

function patchBlogArticle(filePath) {
  let html = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  if (!html.includes('article-eeat-hub')) {
    const needle = '</div>\n\n          <section class="section section--tight blog-inline-cta">';
    const alt = '</div>\r\n\r\n          <section class="section section--tight blog-inline-cta">';
    if (html.includes(needle)) {
      html = html.replace(needle, `</div>\n\n${ARTICLE_EEAT}\n\n          <section class="section section--tight blog-inline-cta">`);
      changed = true;
    } else if (html.includes(alt)) {
      html = html.replace(alt, `</div>\r\n\r\n${ARTICLE_EEAT}\r\n\r\n          <section class="section section--tight blog-inline-cta">`);
      changed = true;
    }
  }

  const sidebarRe =
    /<div class="feature-card blog-sidebar-card blog-sidebar-cta">[\s\S]*?<\/div>\s*<\/aside>/;
  if (sidebarRe.test(html) && !html.includes('blog-sidebar-explore__list')) {
    html = html.replace(sidebarRe, `${SIDEBAR_EXPLORE}\n        </aside>`);
    changed = true;
  }

  if (changed) fs.writeFileSync(filePath, html, 'utf8');
  return changed;
}

function patchCorePage(relPath) {
  let html = fs.readFileSync(path.join(root, relPath), 'utf8');
  if (html.includes('site-hub-crosslinks') || html.includes(MARKER_CROSS)) return false;

  const insert = `\n${MARKER_CROSS}\n${HUB_CROSS}\n`;
  if (html.includes('</main>')) {
    html = html.replace('</main>', `${insert}</main>`);
    fs.writeFileSync(path.join(root, relPath), html, 'utf8');
    return true;
  }
  return false;
}

function patchTemplate() {
  const tplPath = path.join(root, 'scripts/templates/article.template.html');
  let tpl = fs.readFileSync(tplPath, 'utf8');
  let changed = false;

  if (!tpl.includes('article-eeat-hub')) {
    tpl = tpl.replace(
      '</div>\n\n          <section class="section section--tight blog-inline-cta">',
      `</div>\n\n${ARTICLE_EEAT.replace(/\{\{[^}]+\}\}/g, '')}\n\n          <section class="section section--tight blog-inline-cta">`
    );
    changed = true;
  }

  const sidebarRe =
    /<div class="feature-card blog-sidebar-card blog-sidebar-cta">[\s\S]*?<\/div>\s*<\/aside>/;
  if (sidebarRe.test(tpl) && !tpl.includes('blog-sidebar-explore__list')) {
    tpl = tpl.replace(sidebarRe, `${SIDEBAR_EXPLORE.replace(/\{\{[^}]+\}\}/g, '')}\n        </aside>`);
    changed = true;
  }

  if (changed) fs.writeFileSync(tplPath, tpl, 'utf8');
  return changed;
}

function getBlogArticles() {
  const blogDir = path.join(root, 'blog');
  return fs
    .readdirSync(blogDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => path.join(blogDir, d.name, 'index.html'))
    .filter((p) => fs.existsSync(p));
}

let blogUpdated = 0;
for (const p of getBlogArticles()) {
  if (patchBlogArticle(p)) blogUpdated++;
}

let coreUpdated = 0;
for (const rel of CORE_PAGES) {
  const full = path.join(root, rel);
  if (fs.existsSync(full) && patchCorePage(rel)) coreUpdated++;
}

const tplUpdated = patchTemplate();

console.log(`Blog articles patched: ${blogUpdated}`);
console.log(`Core pages hub crosslinks: ${coreUpdated}`);
console.log(`Article template updated: ${tplUpdated}`);