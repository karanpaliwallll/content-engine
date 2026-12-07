#!/usr/bin/env node
// Saved themes: designs the owner liked and wants to reuse (see themes/README.md).
//
//   node theme.mjs list
//       Print every saved theme: name, mood, what it suits, preview images.
//   node theme.mjs use <theme-slug> <deck-dir>
//       Copy the theme into a deck folder: <deck-dir>/design.css + <deck-dir>/components.css,
//       and print the <head> lines the deck needs.
//   node theme.mjs save <theme-slug> <deck-dir> --name "Display Name"
//       Save a finished deck's design as a new theme: design.css → theme.css,
//       components.css (if the deck has one), 4 preview pages, and a theme.json stub to fill in.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const THEMES = path.resolve(here, '../themes');
const [cmd, slug, deckArg] = process.argv.slice(2);
const opt = (n) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : undefined; };

function themes() {
  return fs.readdirSync(THEMES, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(THEMES, d.name, 'theme.json')))
    .map((d) => ({ dir: path.join(THEMES, d.name), ...JSON.parse(fs.readFileSync(path.join(THEMES, d.name, 'theme.json'), 'utf8')) }));
}

if (cmd === 'list' || !cmd) {
  const all = themes();
  if (!all.length) { console.log('No saved themes yet.'); process.exit(0); }
  for (const t of all) {
    const prev = path.join(t.dir, 'preview');
    const pngs = fs.existsSync(prev) ? fs.readdirSync(prev).filter((f) => f.endsWith('.png')).map((f) => path.join(prev, f)) : [];
    console.log(`\n${t.name}  [${t.slug}]  saved ${t.saved}, first used on "${t.first_deck}"`);
    console.log(`  mood: ${t.mood}`);
    console.log(`  best for: ${t.best_for}`);
    console.log(`  fonts: ${t.fonts.display.family} / ${t.fonts.text.family}${t.fonts.hand ? ' / ' + t.fonts.hand.family : ''}`);
    console.log(`  previews:\n    ${pngs.join('\n    ')}`);
  }
} else if (cmd === 'use') {
  const t = themes().find((x) => x.slug === slug);
  if (!t || !deckArg) { console.error('Usage: node theme.mjs use <theme-slug> <deck-dir>'); process.exit(1); }
  const deck = path.resolve(deckArg);
  fs.mkdirSync(deck, { recursive: true });
  fs.copyFileSync(path.join(t.dir, 'theme.css'), path.join(deck, 'design.css'));
  fs.copyFileSync(path.join(THEMES, 'components.css'), path.join(deck, 'components.css'));
  console.log(`Copied ${t.name} into ${deck} (design.css, components.css).\n\nPut these in deck.html <head>, in this order:`);
  for (const f of Object.values(t.fonts)) console.log(`<link rel="stylesheet" href="${f.css}">`);
  console.log(`<link rel="stylesheet" href="file:///${path.resolve(here, '../assets/base.css').replace(/\\/g, '/')}">`);
  console.log('<link rel="stylesheet" href="components.css">\n<link rel="stylesheet" href="design.css">');
  console.log(`\nCopy the <svg><defs> block (arrow markers + #wobble filter) from ${path.join(THEMES, 'example-deck.html')}.`);
  console.log(`Theme-only decorations use class="only-${t.slug}".`);
} else if (cmd === 'save') {
  const name = opt('--name');
  if (!slug || !deckArg || !name) { console.error('Usage: node theme.mjs save <theme-slug> <deck-dir> --name "Display Name"'); process.exit(1); }
  const deck = path.resolve(deckArg);
  const dest = path.join(THEMES, slug);
  if (fs.existsSync(dest)) { console.error(`Theme "${slug}" already exists: ${dest}`); process.exit(1); }
  fs.mkdirSync(path.join(dest, 'preview'), { recursive: true });
  fs.copyFileSync(path.join(deck, 'design.css'), path.join(dest, 'theme.css'));
  const pages = path.join(deck, 'pages');
  const pngs = fs.existsSync(pages) ? fs.readdirSync(pages).filter((f) => f.endsWith('.png')).sort() : [];
  const pick = [...new Set([pngs[0], pngs[2], pngs[3], pngs[pngs.length - 1]].filter(Boolean))];
  for (const f of pick) fs.copyFileSync(path.join(pages, f), path.join(dest, 'preview', f));
  const stub = { name, slug, saved: new Date().toISOString().slice(0, 10), first_deck: path.basename(deck),
    mood: 'TODO', best_for: 'TODO',
    fonts: { display: { family: 'TODO', css: 'TODO' }, text: { family: 'TODO', css: 'TODO' } },
    palette: { ground: 'TODO', ink: 'TODO', accent: 'TODO' }, signature: 'TODO', notes: [] };
  fs.writeFileSync(path.join(dest, 'theme.json'), JSON.stringify(stub, null, 2) + '\n');
  console.log(`Saved ${name} to ${dest}. Fill in the TODOs in theme.json from design.css.`);
  if (!fs.existsSync(path.join(deck, 'components.css')) && !fs.existsSync(path.join(path.dirname(deck), 'deck.css')))
    console.log('Note: the deck has no components.css. Make sure theme.css works with themes/components.css, or merge its layout rules in.');
} else {
  console.error('Commands: list | use <theme> <deck-dir> | save <theme> <deck-dir> --name "..."');
  process.exit(1);
}
