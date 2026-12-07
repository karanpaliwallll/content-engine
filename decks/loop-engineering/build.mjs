// Builds one deck.html per theme from deck.src.html. Usage: node build.mjs
import fs from 'node:fs';
const src = fs.readFileSync(new URL('./deck.src.html', import.meta.url), 'utf8');
const gf = (q) => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${q}&display=swap">`;
const themes = {
  'pixel-desk': [gf('Pixelify+Sans:wght@400..700'), gf('Hanken+Grotesk:wght@100..900'), gf('Patrick+Hand')],
  'marker-board': [gf('Big+Shoulders+Display:wght@100..900'), gf('Familjen+Grotesk:wght@400..700'), gf('Caveat:wght@400..700')],
};
for (const [dir, fonts] of Object.entries(themes)) {
  fs.writeFileSync(new URL(`./${dir}/deck.html`, import.meta.url), src.replace('{{FONTS}}', fonts.join('\n')));
  console.log(`built ${dir}/deck.html`);
}
