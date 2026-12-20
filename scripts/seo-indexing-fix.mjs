/**
 * Align blog canonicals with Cloudflare directory URLs (trailing slash),
 * add static seo-nav to articles, refresh dateModified, rebuild sitemap + RSS.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { getSiteOrigin, getBlogPostUrl, getBlogIndexUrl } = require('./lib/site-url.js');
const { generateSitemap } = require('./lib/generate-sitemap.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const BLOG_DIR = path.join(ROOT, 'blog');
const TODAY = '2026-12-20';

const SEO_NAV = `<nav class="seo-nav" aria-label="Site map">
    <a href="/">Home</a>
    <a href="/products">Games</a>
    <a href="/promotions">Bonuses</a>
    <a href="/blog/">Blog</a>
    <a href="/help-center">Help</a>
    <a href="/about-us">About</a>
    <a href="/editorial-policy">Editorial standards</a>
    <a href="/privacy-policy">Privacy</a>
    <a href="/contact">Contact</a>
    <a href="/terms-conditions">Terms</a>
    <a href="/responsible-gaming">Responsible play</a>
</nav>
`;

function listArticlePaths() {
  const out = [];
  for (const e of fs.readdirSync(BLOG_DIR, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(BLOG_DIR, e.name, 'index.html');
    if (fs.existsSync(p)) out.push({ slug: e.name, path: p });
  }
  return out;
}

function ensureTrailingSlashBlogUrl(url) {
  const origin = getSiteOrigin();
  let u = String(url || '').trim();
  if (!u) return u;
  if (u === `${origin}/blog`) return `${origin}/blog/`;
  if (u === '/blog') return '/blog/';
  const postRe = new RegExp(`^(${origin.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&')}/blog/[a-z0-9-]+)$`, 'i');
  if (postRe.test(u)) return `${u}/`;
  const relRe = /^(\/blog\/[a-z0-9-]+)$/i;
  if (relRe.test(u)) return `${u}/`;
  return u;
}

function fixArticleFile({ slug, path: filePath }) {
  let html = fs.readFileSync(filePath, 'utf8');
  const canonical = getBlogPostUrl(slug);
  const before = html;

  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${canonical}">`,
  );
  html = html.replace(
    /<link rel="alternate" hreflang="en" href="[^"]*">/g,
    `<link rel="alternate" hreflang="en" href="${canonical}">`,
  );
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*">/g,
    `<link rel="alternate" hreflang="x-default" href="${canonical}">`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${canonical}">`,
  );

  html = html.replace(
    /"mainEntityOfPage"\s*:\s*\{[\s\S]*?"@id"\s*:\s*"[^"]*"/,
    `"mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "${canonical}"`,
  );

  html = html.replace(/"dateModified"\s*:\s*"[^"]*"/, `"dateModified": "${TODAY}"`);

  html = html.replace(
    /<li><a href="https:\/\/winplusasia\.com\/blog">Blog<\/a><\/li>/g,
    `<li><a href="${getBlogIndexUrl()}">Blog</a></li>`,
  );

  if (!html.includes('class="seo-nav"')) {
    html = html.replace(
      /(\s*)(<div id="partial-header"><\/div>)/,
      `$1${SEO_NAV}$1$2`,
    );
  }

  if (html !== before) fs.writeFileSync(filePath, html, 'utf8');
  return html !== before;
}

function refreshSitemapCoreLastmod() {
  const sitemapPath = path.join(ROOT, 'sitemap.xml');
  let xml = fs.readFileSync(sitemapPath, 'utf8');
  const coreFiles = [
    ['https://winplusasia.com/', 'index.html'],
    ['https://winplusasia.com/products', 'products.html'],
    ['https://winplusasia.com/promotions', 'promotions.html'],
    ['https://winplusasia.com/about-us', 'about-us.html'],
    ['https://winplusasia.com/editorial-policy', 'editorial-policy.html'],
    ['https://winplusasia.com/privacy-policy', 'privacy-policy.html'],
    ['https://winplusasia.com/contact', 'contact.html'],
    ['https://winplusasia.com/help-center', 'help-center.html'],
    ['https://winplusasia.com/terms-conditions', 'terms-conditions.html'],
    ['https://winplusasia.com/responsible-gaming', 'responsible-gaming.html'],
    ['https://winplusasia.com/blog/', 'blog/index.html'],
  ];

  for (const [loc, rel] of coreFiles) {
    const lm = fs.statSync(path.join(ROOT, rel)).mtime.toISOString().slice(0, 10);
    const esc = loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    xml = xml.replace(
      new RegExp(`(<loc>${esc}</loc>\\s*)<lastmod>[^<]+</lastmod>`, 'i'),
      `$1<lastmod>${lm}</lastmod>`,
    );
    xml = xml.replace(
      new RegExp(`(<loc>${esc}</loc>)(?![\\s\\S]*?<lastmod>)`, 'i'),
      `$1<lastmod>${lm}</lastmod>`,
    );
    // Normalize blog index loc to trailing slash
    if (loc.endsWith('/blog/')) {
      xml = xml.replace(
        /<loc>https:\/\/winplusasia\.com\/blog<\/loc>/,
        '<loc>https://winplusasia.com/blog/</loc>',
      );
    }
  }

  fs.writeFileSync(sitemapPath, xml, 'utf8');
}

function generateFeed() {
  const blogs = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/blogs.json'), 'utf8'));
  const items = blogs
    .filter((b) => b.slug)
    .sort((a, b) => String(b.published_date).localeCompare(String(a.published_date)))
    .map((b) => {
      const url = getBlogPostUrl(b.slug);
      const title = String(b.title || b.slug).replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const desc = String(b.excerpt || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const pub = b.published_date || TODAY;
      return `  <item>
    <title>${title}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <pubDate>${new Date(pub).toUTCString()}</pubDate>
    <description>${desc}</description>
  </item>`;
    })
  .join('\n');

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>WinPlus Asia Blog</title>
    <link>${getBlogIndexUrl()}</link>
    <description>Guides on WinPlus Asia login, bonuses, payments, and safer play. 18+.</description>
    <language>en</language>
    <lastBuildDate>${new Date(TODAY).toUTCString()}</lastBuildDate>
    <atom:link href="${getSiteOrigin()}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(ROOT, 'feed.xml'), feed, 'utf8');
}

function patchBlogIndex() {
  const p = path.join(ROOT, 'blog/index.html');
  let html = fs.readFileSync(p, 'utf8');
  const blogUrl = getBlogIndexUrl();
  html = html.replace(
    /<meta name="robots" content="index, follow">/,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">',
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${blogUrl}">`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${blogUrl}">`,
  );
  if (!html.includes('application/rss+xml')) {
    html = html.replace(
      /(<link rel="canonical" href="[^"]+">)/,
      `$1\n    <link rel="alternate" type="application/rss+xml" title="WinPlus Asia Blog" href="${getSiteOrigin()}/feed.xml">`,
    );
  }
  if (!html.includes('rel="sitemap"')) {
    html = html.replace(
      /(<meta name="author"[^>]+>)/,
      `$1\n    <link rel="sitemap" type="application/xml" title="Sitemap" href="${getSiteOrigin()}/sitemap.xml">`,
    );
  }
  fs.writeFileSync(p, html, 'utf8');
}

function patchHubPagesRss() {
  const hubFiles = [
    'index.html',
    'products.html',
    'promotions.html',
    'help-center.html',
  ];
  const origin = getSiteOrigin();
  const tag = `    <link rel="alternate" type="application/rss+xml" title="WinPlus Asia Blog" href="${origin}/feed.xml">`;
  for (const f of hubFiles) {
    const fp = path.join(ROOT, f);
    let html = fs.readFileSync(fp, 'utf8');
    if (html.includes('application/rss+xml')) continue;
    html = html.replace(/(<link rel="canonical" href="[^"]+">)/, `$1\n${tag}`);
    fs.writeFileSync(fp, html, 'utf8');
  }
}

// —— run ——
const articles = listArticlePaths();
let touched = 0;
for (const a of articles) {
  if (fixArticleFile(a)) touched++;
}

patchBlogIndex();
patchHubPagesRss();
require('./lib/site-url.js'); // ensure loaded before generateSitemap uses updated URLs
generateSitemap();
refreshSitemapCoreLastmod();
generateFeed();

console.log(`Articles updated: ${touched}/${articles.length}`);
console.log('Sitemap, feed.xml, and blog index meta refreshed.');