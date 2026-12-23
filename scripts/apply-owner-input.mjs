/** Apply owner answers Dec 2026: author rename, quick facts, affiliate disclosure import. */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const facts = JSON.parse(fs.readFileSync(path.join(root, 'config/site-facts.json'), 'utf8'));
const trust = JSON.parse(fs.readFileSync(path.join(root, 'config/site-trust.json'), 'utf8'));

const replacements = [
  [/Fazal Abbas/g, 'Simone Cola'],
  [/fazal-abbas/g, 'simone-cola'],
  [/#author-fazal/g, '#author-simone'],
  [/#editor-adrian/g, '#editor-simone'],
  [/Online Casino Reviewer & Digital Content Writer/g, 'Content Manager, iGaming.com'],
  [/Casino Operations Editor/g, 'Content Manager, iGaming.com'],
  [/Lead reviewer/g, 'Content Manager, iGaming.com'],
  [/Managing editor/g, 'Content Manager, iGaming.com'],
];

const quickFactsRow = `<tr><th scope="row">Licence (brand cited)</th><td>${facts.licence.number} (${facts.licence.regulator}) — <a href="${facts.licence.registerUrl}" rel="noopener noreferrer">verify on register</a></td></tr>
                    <tr><th scope="row">Min deposit / withdrawal (PH example)</th><td>Deposits from ${facts.payments.depositLimits.gcash.min}; withdrawals from ${facts.payments.withdrawal.fiatMin} (max ${facts.payments.withdrawal.fiatMaxPerTxn} per txn; USDT ${facts.payments.withdrawal.cryptoMin}–${facts.payments.withdrawal.cryptoMaxPerTxn})</td></tr>
                    <tr><th scope="row">Payments</th><td>${facts.payments.methodsSummary}</td></tr>
                    <tr><th scope="row">Withdrawal speed</th><td>${facts.payments.withdrawal.typicalSpeed}</td></tr>
                    <tr><th scope="row">Publisher</th><td>${facts.publisher.legalName} (independent guide)</td></tr>
                    <tr><th scope="row">Corrections</th><td><a href="/contact/">Contact</a> · sparta4444@protonmail.com</td></tr>`;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === 'partials') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.html$/i.test(e.name)) out.push(p);
  }
  return out;
}

let n = 0;
for (const file of walk(root)) {
  if (file.includes(`${path.sep}author${path.sep}fazal-abbas`)) continue;
  let h = fs.readFileSync(file, 'utf8');
  let changed = false;
  for (const [re, sub] of replacements) {
    if (re.test(h)) {
      h = h.replace(re, sub);
      changed = true;
    }
  }
  if (h.includes('quick-facts-table')) {
    const block = /<tr><th scope="row">Licence \(brand cited\)<\/th>[\s\S]*?<tr><th scope="row">Support<\/th><td>[\s\S]*?<\/td><\/tr>/;
    if (block.test(h)) {
      h = h.replace(block, quickFactsRow);
      changed = true;
    }
  }
  if (h.includes('Asia-facing player portal') || h.includes('regional home of')) {
    h = h.replace(
      /WinPlus Asia is the Asia-facing player portal for WinPlus[^.]*\./g,
      'WinPlus Asia is an independent English-language guide to the WinPlus brand, published by Spartasoft Private Limited.'
    );
    h = h.replace(
      /the regional home of <strong>WinPlus<\/strong>/g,
      'an independent guide to <strong>WinPlus</strong>'
    );
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(file, h);
    n++;
  }
}

// Affiliate disclosure from trust config
const discPath = path.join(root, 'partials/affiliate-disclosure.html');
let disc = fs.readFileSync(discPath, 'utf8');
disc = disc.replace(
  /<p><strong>Affiliate disclosure\.<\/strong>[\s\S]*?<\/p>/,
  `<p><strong>Affiliate disclosure.</strong> ${trust.affiliate.disclosureLong} <a href="/editorial-policy/">Editorial policy</a> · <a href="/responsible-gaming/">Responsible gambling</a></p>`
);
fs.writeFileSync(discPath, disc);

console.log('apply-owner-input: updated', n, 'HTML files + disclosure');