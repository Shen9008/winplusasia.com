import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const facts = JSON.parse(fs.readFileSync(path.join(root, 'config/site-facts.json'), 'utf8'));

/** Replace hard-coded stats in index/products with TODO markers where not confirmed */
const statPlaceholders = [
  [/2,800\+/g, '[TODO: catalogue.totalGames]'],
  [/2,100\+/g, '[TODO: catalogue.slotTitles]'],
  [/320\+/g, '[TODO: catalogue.liveTables]'],
  [/60\+/g, '[TODO: catalogue.studios]'],
  [/40\+/g, '[TODO: catalogue.sportsVerticals]'],
];

const targets = ['index.html', 'products.html', 'promotions.html', 'help-center.html'];
let n = 0;
for (const f of targets) {
  const fp = path.join(root, f);
  let h = fs.readFileSync(fp, 'utf8');
  const b = h;
  // Only strip unsourced 2025 mobile share claims
  h = h.replace(
    /Source: WinPlus platform session data, 2025[^<]*/i,
    '[TODO: OI-013 — Add session-mix source, date range, and methodology before republishing this chart.]',
  );
  if (process.env.SEO_STRICT_STATS === '1') {
    for (const [re, rep] of statPlaceholders) h = h.replace(re, rep);
  }
  if (h !== b) {
    fs.writeFileSync(fp, h, 'utf8');
    n++;
  }
}

// Point site-content.json consumers via comment in file
const scPath = path.join(root, 'config/site-content.json');
let sc = fs.readFileSync(scPath, 'utf8');
if (!sc.includes('site-facts.json')) {
  sc = sc.replace(
    '{',
    '{\n  "_factsRef": "Prefer config/site-facts.json for publishable numbers; stats here are illustrative until owner confirms.",',
  );
  fs.writeFileSync(scPath, sc, 'utf8');
  n++;
}

console.log('Phase 3:', n, 'files touched; lastReviewed=', facts.lastReviewed);