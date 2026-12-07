#!/usr/bin/env node
// Record a finished deck's design choices so later decks avoid repeating them.
// Usage:
//   node history.mjs --deck "lead-gen-in-a-box" --display "Anton" --text "Switzer" \
//     --archetype "transit signage" --signature "giant outlined section numerals" --palette "#111,#f2f0e9,#ff4d00"
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(here, '..', 'state', 'design-history.json');
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i > -1 ? args[i + 1] : undefined; };

const entry = {
  date: new Date().toISOString().slice(0, 10),
  deck: opt('--deck'),
  display: opt('--display'),
  text: opt('--text'),
  archetype: opt('--archetype'),
  signature: opt('--signature'),
  palette: (opt('--palette') || '').split(',').filter(Boolean),
};
if (!entry.deck || !entry.display) {
  console.error('Need at least --deck and --display');
  process.exit(1);
}
const data = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { decks: [] };
data.decks.push(entry);
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`Recorded ${entry.deck} (${data.decks.length} decks in history)`);
