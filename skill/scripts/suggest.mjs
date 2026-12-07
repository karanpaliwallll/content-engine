#!/usr/bin/env node
// Random raw material for design directions, so every deck starts somewhere new.
// Language models drift toward the same few fonts and palettes; dice don't.
//
// Usage:
//   node suggest.mjs [--count 6] [--vibe "industrial,technical"] [--wild] [--seed 42]
//
// Output: JSON list of seeds, each with a display font, text font, mono font,
// a palette scheme + base hue, an archetype and a signature move. Fonts, archetypes
// and moves used in the last 5 decks (state/design-history.json) are skipped.
// Treat seeds as a starting point: keep, swap or overrule parts of them.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 ? args[i + 1] : d; };
const count = Number(opt('--count', '6'));
const vibes = (opt('--vibe', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
const wild = args.includes('--wild');

const initialSeed = Number(opt('--seed', String((Date.now() % 2147483646) + 1)));
let seed = initialSeed;
const rand = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const shuffle = (arr) => arr.map((v) => [rand(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

const registry = JSON.parse(fs.readFileSync(path.join(root, 'fonts', 'registry.json'), 'utf8'));
const historyFile = path.join(root, 'state', 'design-history.json');
const history = fs.existsSync(historyFile) ? JSON.parse(fs.readFileSync(historyFile, 'utf8')).decks : [];
const recent = history.slice(-5);
const used = new Set(recent.flatMap((d) => [d.display, d.text, d.archetype, d.signature]).filter(Boolean));

const ARCHETYPES = [
  'brutalist editorial', 'swiss grid', 'retro terminal', 'engineering blueprint', 'risograph zine',
  'neo-brutal stickers', 'fashion magazine cover', 'y2k chrome', 'museum placard', 'transit signage',
  'field manual', 'patent drawing', 'concert poster', 'newspaper front page', 'scientific journal',
  'arcade cabinet', 'luxury catalogue', 'constructivist propaganda', 'pixel os desktop', 'ticket stub',
  'architect monograph', 'lab notebook', 'vaporwave', 'old-school spec sheet', 'gallery wall label',
];
const SIGNATURES = [
  'oversized ghost type behind the headline', 'film grain + halftone dots on images', 'rotated vertical labels on the page edge',
  'cut-out paper frames with hard drop shadows', 'giant outlined section numerals', 'duotone images in the two brand colours',
  'registration marks and crop marks as decoration', 'dotted leader lines connecting labels to visuals', 'barcode / serial number stamps',
  'tape strips holding screenshots', 'stamp / seal badge with the kicker line', 'grid lines left visible like a blueprint',
  'marquee band of repeating text across the page', 'highlighter-marker strokes behind key words', 'scanline + phosphor glow on mock UIs',
  'torn-edge paper reveal', 'footnote-style kicker with superscript numbers', 'tilted polaroid-style screenshots',
  'one colour flood per page that changes section to section', 'oversized arrow glyphs carrying the story flow',
  'monospace marginalia notes in the gutter', 'type set on a curve or circle path', 'chunky pixel corners on every frame',
  'index-card stack with tabs for sections', 'redaction bars that reveal the key phrase',
];
const SCHEMES = [
  'paper + ink (off-white ground, near-black ink, one hot accent)', 'mono dark (near-black ground, bone text, one accent)',
  'duotone (two saturated colours only)', 'complementary clash (two opposites at full volume)', 'analogous warm (3 neighbouring warm hues)',
  'analogous cool (3 neighbouring cool hues)', 'neon on dark', 'pastel + black linework', 'earth tones + safety orange',
  'single hue tonal ramp (5 shades of one colour)', 'newsprint (grey paper, black, spot red)', 'blueprint (deep blue ground, white lines)',
];

const byRole = (role) => registry.fonts.filter((f) => f.role === role && !used.has(f.family));
const scoreVibe = (f) => (vibes.length ? f.vibe.filter((v) => vibes.some((q) => v.includes(q) || q.includes(v))).length : 0);
const rankedDisplay = shuffle(byRole('display')).sort((a, b) => scoreVibe(b) - scoreVibe(a));
const displayPool = wild ? shuffle(byRole('display')) : rankedDisplay.slice(0, Math.max(count * 2, 12));
const textPool = shuffle(byRole('text'));
const monoPool = shuffle(byRole('mono'));
const archPool = shuffle(ARCHETYPES.filter((a) => !used.has(a)));
const sigPool = shuffle(SIGNATURES.filter((s) => !used.has(s)));

const seeds = [];
const takenDisplay = new Set();
for (let i = 0; i < count; i++) {
  const display = displayPool.find((f) => !takenDisplay.has(f.family)) || pick(displayPool);
  takenDisplay.add(display.family);
  const text = textPool[i % textPool.length];
  const mono = monoPool[i % monoPool.length];
  seeds.push({
    id: String.fromCharCode(65 + i),
    archetype: archPool[i % archPool.length],
    display: { family: display.family, css: display.css, vibe: display.vibe },
    text: { family: text.family, css: text.css },
    mono: { family: mono.family, css: mono.css },
    palette: { scheme: pick(SCHEMES), base_hue: Math.floor(rand() * 360) },
    signature: sigPool[i % sigPool.length],
  });
}

console.log(JSON.stringify({ seed: initialSeed, wild, vibes, avoided_from_history: [...used], seeds }, null, 2));
