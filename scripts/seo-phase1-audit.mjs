/**
 * Phase 1 local SEO audit — writes SEO_AUDIT.md (no content edits).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://winplusasia.com';

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstMatch(html, re) {
  const m = html.match(re);
  return m ? m[1].trim() : '';
}

function countBrand(html) {
  return (html.match(/WinPlus/gi) || []).length;
}

function internalLinks(html) {
  const set = new Set();
  const re = /href="(\/[^"#?]*)"/gi;
  let m;
  while ((m = re.exec(html))) set.add(m[1]);
  return [...set];
}

function outboundAffiliate(html) {
  const links = [];
  const re = /<a\s+([^>]*href="(https?:\/\/[^"]+)"[^>]*)>/gi;
  let m;
  while ((m = re.exec(html))) {
    const full = m[0];
    const href = m[2];
    if (!/reffpa\.com|1xbet|affiliate/i.test(href) && !href.includes('reffpa')) continue;
    const hasSponsored = /rel="[^"]*sponsored/i.test(full);
    links.push({ href, hasSponsored });
  }
  return links;
}

function schemaTypes(html) {
  const types = new Set();
  const re = /"@type"\s*:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) types.add(m[1]);
  return [...types];
}

function imgAltStats(html) {
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((x) => x[0]);
  let empty = 0;
  let missing = 0;
  for (const tag of imgs) {
    if (!/\balt=/.test(tag)) missing++;
    else if (/alt="\s*"/.test(tag) || /alt=''/.test(tag)) empty++;
  }
  return { total: imgs.length, empty, missing };
}

function listPages() {
  const pages = [];
  const hubs = [
    'index.html',
    'products.html',
    'promotions.html',
    'about-us.html',
    'editorial-policy.html',
    'privacy-policy.html',
    'contact.html',
    'help-center.html',
    'terms-conditions.html',
    'responsible-gaming.html',
    '404.html',
  ];
  for (const f of hubs) {
    const url = f === 'index.html' ? '/' : `/${f.replace('.html', '')}`;
    pages.push({ url, file: path.join(root, f), type: f === '404.html' ? 'utility' : 'hub' });
  }
  pages.push({ url: '/blog/', file: path.join(root, 'blog/index.html'), type: 'hub' });
  for (const d of fs.readdirSync(path.join(root, 'blog'), { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    pages.push({
      url: `/blog/${d.name}/`,
      file: path.join(root, 'blog', d.name, 'index.html'),
      type: 'article',
    });
  }
  return pages;
}

const pages = listPages();
const rows = [];
const titleMap = new Map();
const descMap = new Map();
const h1Map = new Map();

for (const p of pages) {
  const html = fs.readFileSync(p.file, 'utf8');
  const main = html.match(/<main[\s\S]*<\/main>/i);
  const bodyForWords = main ? main[0] : html;
  const words = stripHtml(bodyForWords).split(/\s+/).filter(Boolean).length;
  const title = firstMatch(html, /<title>([^<]*)<\/title>/i);
  const desc = firstMatch(html, /<meta name="description"\s+content="([^"]*)"/i)
    || firstMatch(html, /<meta name="description"\s+content='([^']*)'/i);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((x) => stripHtml(x[1]));
  const canonical = firstMatch(html, /<link rel="canonical" href="([^"]+)"/i);
  const robots = firstMatch(html, /<meta name="robots" content="([^"]+)"/i);
  const byline =
    /Fazal Abbas|Adrian Yong|page-byline|blog-published|Reviewed by/i.test(html) &&
    /byline|Reviewed by|blog-published|page-meta/i.test(html);
  const lastUpdated = /Last updated|last updated|datetime="202/i.test(html);
  const imgs = imgAltStats(html);
  const inbound = []; // filled later
  const outInternal = internalLinks(html);
  const aff = outboundAffiliate(html);
  const schemas = schemaTypes(html);
  const brandCount = countBrand(html);
  const keywords = /meta name="keywords"/i.test(html);
  const official = /official (Asia|regional|player portal)|official Asia-facing/i.test(html);
  const operatorVoice = /our terms govern|WinPlus marketing team publishes|gateway, not the cashier/i.test(html);

  rows.push({
    ...p,
    title,
    desc,
    h1: h1s.join(' | '),
    words,
    canonical,
    robots,
    schemas: schemas.join(', '),
    outInternal: outInternal.length,
    affTotal: aff.length,
    affMissingSponsored: aff.filter((a) => !a.hasSponsored).length,
    byline: byline ? 'y' : 'n',
    lastUpdated: lastUpdated ? 'y' : 'n',
    imgTotal: imgs.total,
    imgEmptyAlt: imgs.empty,
    imgMissingAlt: imgs.missing,
    brandCount,
    keywords: keywords ? 'y' : 'n',
    official: official ? 'FLAG' : '',
    operatorVoice: operatorVoice ? 'FLAG' : '',
  });

  if (title) {
    if (!titleMap.has(title)) titleMap.set(title, []);
    titleMap.get(title).push(p.url);
  }
  if (desc) {
    const dkey = desc.slice(0, 80);
    if (!descMap.has(dkey)) descMap.set(dkey, []);
    descMap.get(dkey).push(p.url);
  }
  if (h1s[0]) {
    if (!h1Map.has(h1s[0])) h1Map.set(h1s[0], []);
    h1Map.get(h1s[0]).push(p.url);
  }
}

// inbound counts
const allUrls = new Set(rows.map((r) => r.url));
for (const r of rows) {
  let inbound = 0;
  for (const o of rows) {
    if (o.url === r.url) continue;
    const html = fs.readFileSync(o.file, 'utf8');
    const pathNoSlash = r.url.replace(/\/$/, '');
    if (html.includes(`href="${r.url}"`) || html.includes(`href="${pathNoSlash}"`)) inbound++;
  }
  r.inbound = inbound;
}

function dupes(map) {
  return [...map.entries()].filter(([, v]) => v.length > 1);
}

const robotsTxt = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
const uniqLm = new Set(lastmods);

let md = `# SEO audit (Phase 1 — local, ${new Date().toISOString().slice(0, 10)})\n\n`;
md += `## Stack (≤10 lines)\n\n`;
md += `- **Framework:** Static HTML site (no SSR framework); partials loaded via \`js/load-partials.js\`.\n`;
md += `- **Content:** Hand-built hub \`.html\` files; 25 blog posts under \`blog/{slug}/index.html\`; optional sync from CMS via \`scripts/content-sync.js\` + \`assets/data/blogs.json\`.\n`;
md += `- **Templates:** \`scripts/templates/article.template.html\`, partials in \`partials/\`.\n`;
md += `- **Routing:** Cloudflare Pages; canonical extensionless hubs; blog uses trailing-slash URLs + \`_redirects\` 301.\n`;
md += `- **Deploy:** \`wrangler pages deploy\` (\`package.json\`).\n`;
md += `- **robots.txt:** Root file; disallows \`/cdn-cgi/\`, \`/author/\`, \`/*.html$\`.\n`;
md += `- **Sitemap:** Static \`sitemap.xml\` (regenerated partially by \`scripts/lib/generate-sitemap.js\`).\n`;
md += `- **Build:** No compile step; validation via \`npm run build\` (added in Phase 1).\n\n`;

md += `## Page inventory (${rows.length} URLs)\n\n`;
md += `| URL | type | title (len) | meta desc (len) | H1 | words | canonical | robots | schema | in | out | byline | updated | imgs (empty/miss) | WinPlus× | keywords |\n`;
md += `|-----|------|-------------|-----------------|-----|-------|-----------|--------|--------|----|----|--------|---------|-------------------|----------|----------|\n`;
for (const r of rows) {
  md += `| ${r.url} | ${r.type} | ${r.title.slice(0, 42).replace(/\|/g, '/')} (${r.title.length}) | ${r.desc.slice(0, 40).replace(/\|/g, '/')}… (${r.desc.length}) | ${r.h1.slice(0, 35).replace(/\|/g, '/')} | ${r.words} | ${r.canonical ? 'y' : 'n'} | ${r.robots ? r.robots.slice(0, 20) : '—'} | ${r.schemas.slice(0, 30)} | ${r.inbound} | ${r.outInternal} | ${r.byline} | ${r.lastUpdated} | ${r.imgTotal}/${r.imgEmptyAlt}/${r.imgMissingAlt} | ${r.brandCount} | ${r.keywords} |\n`;
}

md += `\n## Flags summary\n\n`;
md += `### Duplicate titles\n`;
for (const [t, urls] of dupes(titleMap)) md += `- "${t}" → ${urls.join(', ')}\n`;
md += `\n### Thin content (hub <800w, article <600w)\n`;
for (const r of rows.filter((x) => (x.type === 'hub' && x.words < 800) || (x.type === 'article' && x.words < 600)))
  md += `- ${r.url} (${r.words} words)\n`;

md += `\n### Official / operator-voice wording (sample grep)\n`;
for (const r of rows.filter((x) => x.official || x.operatorVoice)) md += `- ${r.url} official=${r.official} operator=${r.operatorVoice}\n`;

md += `\n### Affiliate links missing rel=sponsored (reffpa/tracking)\n`;
for (const r of rows.filter((x) => x.affMissingSponsored > 0))
  md += `- ${r.url}: ${r.affMissingSponsored} of ${r.affTotal}\n`;

md += `\n### robots.txt\n\`\`\`\n${robotsTxt}\n\`\`\`\n`;
md += `- \`/author/\` disallow: **blocks author E-E-A-T pages** if they exist (none in repo today).\n`;
md += `- \`/*.html$\`: blocks explicit \`.html\` URLs; hubs served extensionless — OK if no inbound .html links.\n\n`;

md += `### Sitemap\n`;
md += `- URLs: ${(sitemap.match(/<loc>/g) || []).length}\n`;
md += `- Unique lastmod values: ${uniqLm.size} (${[...uniqLm].join(', ')})\n`;
md += `- changefreq/priority still present: ${/<changefreq>/.test(sitemap)}\n`;
md += `- Blog trailing slash: ${sitemap.includes('/blog/')} vs hubs without slash\n\n`;

md += `### hreflang / locale\n`;
md += `- Articles use \`hreflang="en"\` + \`x-default\`; \`og:locale\` commonly \`en_US\` while content targets SEA — mismatch risk.\n\n`;

md += `### Typos / QA (manual grep)\n`;
md += `- Search \`sportsin\` in index.html and fix in Phase 4.\n`;
md += `- Author split: Fazal Abbas (meta/articles) vs Adrian Yong (products editorial footer, editorial-policy).\n\n`;

md += `### Cannibalisation clusters (25 posts)\n`;
md += `| Cluster | Slugs |\n|---------|-------|\n`;
md += `| Login / account | common-winplusasia-login-problems, important-things-new-players |\n`;
md += `| Payments / KYC / withdrawal | withdrawal-processing, how-online-transactions, how-winplusasia-supports-secure |\n`;
md += `| Bonuses / rewards | how-bonus-campaigns, understanding-reward-features |\n`;
md += `| Mobile | why-smartphone-players, the-mobile-gaming-experience |\n`;
md += `| Sports | exploring-football-esports, how-sports-betting-complements |\n`;
md += `| Live casino | comparing-live-baccarat-roulette, the-real-time-casino |\n`;
md += `| Slots / features | how-slot-game-features, popular-online-slot-categories, trending-jackpot |\n`;
md += `| Fair play / trust | understanding-fair-play, key-features-differentiate |\n`;

const orphans = rows.filter((r) => r.inbound < 2 && r.type !== 'utility');
md += `\n### Low inbound internal links (<2)\n`;
for (const r of orphans) md += `- ${r.url} (inbound=${r.inbound})\n`;

fs.writeFileSync(path.join(root, 'SEO_AUDIT.md'), md, 'utf8');
console.log('Wrote SEO_AUDIT.md', rows.length, 'pages');