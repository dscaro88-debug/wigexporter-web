import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// DS HAIR — single stylesheet build.
// Source partials stay for maintenance; pages ship one request: site.css.
// Order matters: base tokens and layout first, component layers after,
// design-system.css last so the normalising rules win the cascade.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PARTS = [
  'styles.css',
  'homepage-layout.css',
  'category-layout.css',
  'product.css',
  'content.css',
  'customization.css',
  'colour-packaging.css',
  'design-system.css'
];

const chunks = [];
for (const f of PARTS) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) {
    console.warn(`skip missing ${f}`);
    continue;
  }
  chunks.push(`/* ===== ${f} ===== */\n${fs.readFileSync(p, 'utf8').trim()}\n`);
}

const out = chunks.join('\n');
fs.writeFileSync(path.join(root, 'site.css'), out);
console.log(`site.css built: ${PARTS.length} partials, ${out.length} bytes`);
