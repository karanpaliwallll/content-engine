#!/usr/bin/env node
// Render a deck (or a specimen sheet) HTML file to PDF and/or per-page PNGs,
// and run a layout QA pass.
//
// Usage:
//   node render.mjs <file.html> [--out <dir>] [--pdf] [--png] [--scale 1]
//
// Defaults: --out = folder of the HTML file, both --pdf and --png when neither is given.
// Every page is an element with class "page" sized 1456x816 (see assets/base.css).
// QA report is printed as JSON and saved to <out>/qa.json. Exit code 2 = QA problems.

import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
if (!args.length || args.includes('-h') || args.includes('--help')) {
  console.log('Usage: node render.mjs <file.html> [--out <dir>] [--pdf] [--png] [--scale 1]');
  process.exit(0);
}
const input = path.resolve(args[0]);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 ? args[i + 1] : d; };
const outDir = path.resolve(opt('--out', path.dirname(input)));
let wantPdf = flag('--pdf'), wantPng = flag('--png');
if (!wantPdf && !wantPng) { wantPdf = true; wantPng = true; }
const scale = Number(opt('--scale', '1'));
const PAGE_W = 1456, PAGE_H = 816;

if (!fs.existsSync(input)) { console.error(`Not found: ${input}`); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });

function findBrowser() {
  const env = process.env.CE_BROWSER;
  const candidates = [
    env,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const hit = candidates.find((p) => fs.existsSync(p));
  if (!hit) throw new Error('No Chrome/Edge found. Set CE_BROWSER to a Chromium-based browser executable.');
  return hit;
}

const browser = await chromium.launch({ executablePath: findBrowser() });
try {
  const page = await browser.newPage({ viewport: { width: PAGE_W, height: PAGE_H }, deviceScaleFactor: scale });
  const failed = [];
  page.on('requestfailed', (r) => failed.push(`${r.url()} (${r.failure()?.errorText})`));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.url()} (HTTP ${r.status()})`); });
  page.on('pageerror', (e) => failed.push(`JS error: ${e.message}`));

  await page.goto(pathToFileURL(input).href, { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  // assets/fit.js sets window.__fitDone when auto-fit finished.
  await page.waitForFunction(() => window.__fitDone !== false, null, { timeout: 15000 }).catch(() => {});

  const qa = await page.evaluate(({ W, H }) => {
    const problems = [];
    const pages = [...document.querySelectorAll('.page')];
    pages.forEach((pg, i) => {
      const n = i + 1;
      const pr = pg.getBoundingClientRect();
      if (Math.round(pr.width) !== W || Math.round(pr.height) !== H)
        problems.push({ page: n, kind: 'page-size', detail: `${pr.width}x${pr.height}, expected ${W}x${H}` });
      pg.querySelectorAll('[data-slot]').forEach((el) => {
        const slot = el.dataset.slot;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') return;
        // Slots with a fixed box report content larger than the box via scroll sizes,
        // whether the overflow is clipped or visible. Bleeding giant type (bookend titles with
        // leading under 1) hangs past its line boxes on purpose, so data-bleed slots are exempt.
        if (el.hasAttribute('data-bleed')) return;
        if (el.scrollHeight > el.clientHeight + 2)
          problems.push({ page: n, slot, kind: 'overflow-y', detail: `content ${el.scrollHeight}px > box ${el.clientHeight}px` });
        if (el.scrollWidth > el.clientWidth + 2)
          problems.push({ page: n, slot, kind: 'overflow-x', detail: `content ${el.scrollWidth}px > box ${el.clientWidth}px` });
        const r = el.getBoundingClientRect();
        const out = r.left < pr.left - 1 || r.top < pr.top - 1 || r.right > pr.right + 1 || r.bottom > pr.bottom + 1;
        if (out) problems.push({ page: n, slot, kind: 'off-page', detail: 'slot extends past the page edge (add data-bleed if intentional)' });
        if (el.matches('[data-fit]') && el.dataset.fitClamped === '1')
          problems.push({ page: n, slot, kind: 'fit-min', detail: 'auto-fit hit its minimum size; shorten the text' });
      });
      pg.querySelectorAll('img').forEach((img) => {
        if (!img.complete || img.naturalWidth === 0) problems.push({ page: n, kind: 'image-missing', detail: img.getAttribute('src') });
      });

      // ---- Collisions: text runs and [data-solid] shapes must not overlap or touch. ----
      // Decorative ink (aria-hidden / data-deco) is skipped on purpose: a scribble may cross a headline.
      const isDeco = (el) => !!el.closest('[aria-hidden="true"], [data-deco]');
      const blockOf = (el) => {
        for (let e = el; e && e !== pg; e = e.parentElement) {
          const d = getComputedStyle(e).display;
          if (d !== 'inline' && d !== 'contents') return e;
        }
        return pg;
      };
      const items = [];
      const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT);
      for (let t; (t = walker.nextNode());) {
        const txt = t.textContent.trim();
        const parent = t.parentElement;
        if (!txt || !parent || isDeco(parent)) continue;
        const cs = getComputedStyle(parent);
        if (cs.visibility === 'hidden' || cs.opacity === '0') continue;
        const range = document.createRange(); range.selectNodeContents(t);
        for (const r of range.getClientRects()) {
          if (r.width < 1 || r.height < 1) continue;
          // A text box covers the font's full ascent + descent; trim it toward the visible ink.
          const trim = r.height * 0.18;
          const ink = { left: r.left, right: r.right, top: r.top + trim, bottom: r.bottom - trim };
          items.push({ kind: 'text', el: parent, block: blockOf(parent), r: ink, label: txt.slice(0, 28) });
        }
      }
      pg.querySelectorAll('[data-solid]').forEach((el) => {
        if (isDeco(el)) return;
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) return;
        items.push({ kind: 'solid', el, block: el, r, label: (el.dataset.solid || el.className || el.tagName).toString().slice(0, 28) });
      });
      // Text inside a block uses its glyph boxes; tight line-height makes adjacent lines of one block overlap
      // harmlessly, so pairs from the same block are not compared. Containment (a number inside its circle) is fine.
      const GAP = 2; // px: boxes closer than this count as touching
      const hits = new Set();
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i], b = items[j];
          if (a.block === b.block) continue;
          if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
          if (a.kind === 'text' && b.kind === 'solid' && b.el.contains(a.el)) continue;
          if (b.kind === 'text' && a.kind === 'solid' && a.el.contains(b.el)) continue;
          const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
          const oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
          // Text glyph boxes include leading, so text-vs-text needs a real overlap (> 3px both ways).
          // Anything involving a solid shape must keep a gap: within GAP px on both axes counts as touching.
          const minOverlap = a.kind === 'text' && b.kind === 'text' ? 3 : -GAP;
          if (ox > minOverlap && oy > minOverlap) {
            const key = `${a.label}|${b.label}`;
            if (hits.has(key)) continue;
            hits.add(key);
            problems.push({ page: n, kind: 'collision', detail: `"${a.label}" (${a.kind}) and "${b.label}" (${b.kind}) overlap or touch` });
          }
        }
      }

      // ---- Sparse boxes: visual/card/move slots with a fixed height whose content leaves a big empty band. ----
      pg.querySelectorAll('[data-slot^="visual"], [data-slot^="card"], [data-slot^="move"], [data-fill-check]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.height < 140) return;
        const cs = getComputedStyle(el);
        const padB = parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth);
        const padT = parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth);
        let bottom = r.top + padT;
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let t; (t = w.nextNode());) {
          if (!t.textContent.trim()) continue;
          const range = document.createRange(); range.selectNodeContents(t);
          const rr = range.getBoundingClientRect();
          if (rr.height) bottom = Math.max(bottom, rr.bottom);
        }
        el.querySelectorAll('[data-solid], img, svg').forEach((s) => { const rr = s.getBoundingClientRect(); if (rr.height) bottom = Math.max(bottom, rr.bottom); });
        const inner = r.height - padT - padB;
        const empty = (r.bottom - padB) - bottom;
        if (inner > 0 && empty / inner > 0.34)
          problems.push({ page: n, slot: el.dataset.slot || 'fill-check', kind: 'sparse', detail: `${Math.round((empty / inner) * 100)}% of the box is empty below its content` });
      });
    });
    // Fonts the CSS asked for but the browser could not load.
    const fonts = [...document.fonts].map((f) => ({ family: f.family.replace(/"/g, ''), status: f.status }));
    const badFonts = [...new Set(fonts.filter((f) => f.status === 'error').map((f) => f.family))];
    return { pageCount: pages.length, problems, badFonts };
  }, { W: PAGE_W, H: PAGE_H });

  if (qa.pageCount === 0) { console.error('No elements with class "page" found.'); process.exit(1); }

  const outputs = [];
  if (wantPng) {
    const pngDir = path.join(outDir, 'pages');
    fs.mkdirSync(pngDir, { recursive: true });
    const handles = await page.$$('.page');
    for (let i = 0; i < handles.length; i++) {
      const file = path.join(pngDir, `page-${String(i + 1).padStart(2, '0')}.png`);
      await handles[i].screenshot({ path: file });
      outputs.push(file);
    }
  }
  if (wantPdf) {
    const base = path.basename(input, path.extname(input));
    const file = path.join(outDir, `${base}.pdf`);
    await page.emulateMedia({ media: 'print' });
    await page.pdf({ path: file, width: `${PAGE_W}px`, height: `${PAGE_H}px`, printBackground: true, preferCSSPageSize: true });
    const mb = fs.statSync(file).size / 1048576;
    if (mb > 100) qa.problems.push({ kind: 'pdf-size', detail: `${mb.toFixed(1)} MB exceeds the 100 MB upload limit (LinkedIn's document limit)` });
    outputs.push(file);
  }

  const report = { input, ...qa, failedRequests: [...new Set(failed)], outputs };
  fs.writeFileSync(path.join(outDir, 'qa.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  const bad = report.problems.length || report.badFonts.length || report.failedRequests.length;
  process.exitCode = bad ? 2 : 0;
} finally {
  await browser.close();
}
