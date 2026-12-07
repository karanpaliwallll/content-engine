#!/usr/bin/env node
// Check that every font in fonts/registry.json has a CSS URL that loads and declares the family.
// Usage: node fonts-check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const registry = JSON.parse(fs.readFileSync(path.join(here, '..', 'fonts', 'registry.json'), 'utf8'));
// A browser user agent makes Google Fonts return woff2 @font-face rules.
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

const results = await Promise.all(registry.fonts.map(async (f) => {
  try {
    const res = await fetch(f.css, { headers: { 'User-Agent': UA } });
    const body = await res.text();
    const declared = body.includes(`font-family: '${f.family}'`) || body.includes(`font-family: "${f.family}"`) || body.includes(`font-family:'${f.family}'`) || body.includes(`font-family:"${f.family}"`);
    return { family: f.family, ok: res.ok && declared, status: res.status, declared };
  } catch (e) {
    return { family: f.family, ok: false, status: 'fetch-error', error: e.message };
  }
}));

const bad = results.filter((r) => !r.ok);
console.log(`${results.length - bad.length}/${results.length} fonts OK`);
for (const r of bad) console.log(`FAIL  ${r.family}  status=${r.status} declared=${r.declared ?? '-'} ${r.error ?? ''}`);
process.exitCode = bad.length ? 2 : 0;
