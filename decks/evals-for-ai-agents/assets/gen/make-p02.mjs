// One-off generator for p02-flashlight.svg — a dense grid with two lit cells and a torch beam.
import { writeFileSync } from 'node:fs';

const W = 680, H = 480;
const cols = 13, rows = 9;
const cell = 36, gap = 10;
const gridW = cols * cell + (cols - 1) * gap;
const gridH = rows * cell + (rows - 1) * gap;
const ox = (W - gridW) / 2 + 6;
const oy = (H - gridH) / 2 - 18;

// Cells lit by the beam: two adjacent cells near the bottom-left.
const lit = new Set(['2,7', '3,7']);

let cells = '';
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const x = ox + c * (cell + gap);
    const y = oy + r * (cell + gap);
    const key = `${c},${r}`;
    const isLit = lit.has(key);
    cells += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cell}" height="${cell}" rx="3" `
      + (isLit
        ? `fill="rgba(127,216,88,0.22)" stroke="#7FD858" stroke-width="2"`
        : `fill="#141414" stroke="#4A4A46" stroke-opacity="0.45" stroke-width="1.5"`)
      + `/>\n`;
  }
}

// Beam: a cone from a torch origin (bottom-left, below the grid) to the two lit cells.
const torchX = ox - 46, torchY = oy + gridH + 34;
const litMinX = ox + 2 * (cell + gap) - 6;
const litMaxX = ox + 3 * (cell + gap) + cell + 6;
const litTopY = oy + 7 * (cell + gap) - 6;
const beamPath = `M ${torchX} ${torchY} L ${litMinX} ${litTopY} L ${litMaxX} ${litTopY} Z`;

const svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="${W}" height="${H}" fill="#181818"/>
  <path d="${beamPath}" fill="#7FD858" fill-opacity="0.10"/>
  ${cells}
  <circle cx="${torchX}" cy="${torchY}" r="11" fill="#181818" stroke="#7FD858" stroke-width="2.5"/>
  <circle cx="${torchX}" cy="${torchY}" r="3.5" fill="#7FD858"/>
</svg>`;

writeFileSync(new URL('./p02-flashlight.svg', import.meta.url), svg);
console.log('wrote p02-flashlight.svg', { torchX, torchY, litMinX, litMaxX, litTopY });
