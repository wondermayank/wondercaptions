// Usage: node set-domain.mjs captions.yourdomain.com
// Replaces the YOUR-DOMAIN.com placeholder in canonical links, sitemap, robots.txt and llms files.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const domain = (process.argv[2] || '').replace(/^https?:\/\//, '').replace(/\/+$/, '');
if (!domain) { console.error('Usage: node set-domain.mjs captions.yourdomain.com'); process.exit(1); }
let n = 0;
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    if (f === 'node_modules' || f.startsWith('.')) continue;
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(html|txt|xml|json|webmanifest|md)$/.test(f)) continue;
    const s = readFileSync(p, 'utf8');
    if (s.includes('YOUR-DOMAIN.com')) { writeFileSync(p, s.replaceAll('YOUR-DOMAIN.com', domain)); n++; console.log('updated', p); }
  }
})('.');
console.log(n ? `Done. ${n} file(s) now point to https://${domain}` : 'Nothing to replace (already set).');
