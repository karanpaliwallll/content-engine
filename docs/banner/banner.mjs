// Renders banner.html → banner.png (the README banner). Uses the skill's Playwright install.
//   node docs/banner/banner.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.resolve(here, '../../skill/scripts/package.json'));
const { chromium } = require('playwright-core');
const exe = [process.env.CE_BROWSER, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']
  .filter(Boolean).find((p) => fs.existsSync(p));
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1800, height: 750 }, deviceScaleFactor: 1.5 });
await page.goto(pathToFileURL(path.join(here, 'banner.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.locator('#banner').screenshot({ path: path.join(here, 'banner.png') });
await browser.close();
console.log('wrote', path.join(here, 'banner.png'));
