import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const clusters = JSON.parse(fs.readFileSync(path.join(root, 'config/content-clusters.json'), 'utf8'));
let redirects = fs.readFileSync(path.join(root, '_redirects'), 'utf8');
if (!redirects.includes('# Content cluster 301s')) {
  const lines = clusters.redirects
    .map(([from, to]) => {
      const fromNo = from.replace(/\/$/, '');
      return `${fromNo} ${to.replace(/\/$/, '')} 301\n${fromNo}/ ${to} 301`;
    })
    .join('\n');
  redirects += `\n# Content cluster 301s (Phase 6 — owner approval OI-010)\n${lines}\n`;
  fs.writeFileSync(path.join(root, '_redirects'), redirects, 'utf8');
}
console.log('Cluster 301s appended:', clusters.redirects.length);