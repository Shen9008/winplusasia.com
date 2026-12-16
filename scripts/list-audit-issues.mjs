import fs from 'fs';

const file = process.argv[2] || 'seo-audit-report-after2.xml';
const x = fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const issues = [...x.matchAll(/<issue severity="([^"]+)" rule="([^"]+)"[^>]*><on>([^<]+)<\/on>/g)];
const byRule = {};

for (const m of issues) {
  byRule[m[2]] = byRule[m[2]] || [];
  byRule[m[2]].push(m[3]);
}

console.log(`Issues in ${file}: ${issues.length}\n`);
for (const [rule, urls] of Object.entries(byRule).sort((a, b) => b[1].length - a[1].length)) {
  console.log(`${rule} (${urls.length})`);
  for (const u of urls.slice(0, 6)) console.log(`  ${u}`);
  if (urls.length > 6) console.log(`  ... +${urls.length - 6} more`);
}
