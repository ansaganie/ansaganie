import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { findChrome, inlineStylesheets } from './chrome.mjs';

const chromePath = findChrome();
const distDir = path.resolve('dist');
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'measure-scroll-'));

const viewports = [320, 375, 1440];
const themes = ['light', 'dark'];
const pages = [
  { name: 'Intro (EN)', html: path.join(distDir, 'index.html') },
  { name: 'Intro (RU)', html: path.join(distDir, 'ru', 'index.html') },
  { name: 'Intro (KK)', html: path.join(distDir, 'kk', 'index.html') },
  { name: 'Summary (EN)', html: path.join(distDir, 'summary', 'index.html') },
  { name: 'Summary (RU)', html: path.join(distDir, 'ru', 'summary', 'index.html') },
  { name: 'Summary (KK)', html: path.join(distDir, 'kk', 'summary', 'index.html') },
  { name: 'CV (EN)', html: path.join(distDir, 'cv', 'index.html') },
  { name: 'CV (RU)', html: path.join(distDir, 'ru', 'cv', 'index.html') },
  { name: 'CV (KK)', html: path.join(distDir, 'kk', 'cv', 'index.html') },
];

console.log('=== Checking Horizontal Scroll at 320, 375, 1440 px in Light and Dark Themes ===\n');

let allPassed = true;

try {
  for (const p of pages) {
    let baseHtml = fs.readFileSync(p.html, 'utf8');
    baseHtml = inlineStylesheets(baseHtml, distDir);
    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    for (const theme of themes) {
      for (const width of viewports) {
        const checkScript = `
          <script>
            window.addEventListener('DOMContentLoaded', () => {
              document.documentElement.classList.remove('light', 'dark');
              document.documentElement.classList.add('${theme}');
              const docWidth = document.documentElement.scrollWidth;
              const winWidth = window.innerWidth;
              const diff = docWidth - winWidth;
              const marker = document.createElement('div');
              marker.id = 'scroll-check-result';
              marker.setAttribute('data-scroll-width', docWidth);
              marker.setAttribute('data-inner-width', winWidth);
              marker.setAttribute('data-overflow', diff > 0 ? diff : 0);
              document.body.appendChild(marker);
            });
          </script>
        `;

        const testHtml = baseHtml.replace('</head>', `${checkScript}</head>`);
        const tempHtmlPath = path.join(tempDir, `test-${slug}-${theme}-${width}.html`);
        fs.writeFileSync(tempHtmlPath, testHtml, 'utf8');

        const dump = execFileSync(chromePath, [
          '--headless=new',
          '--disable-gpu',
          `--window-size=${width},900`,
          '--dump-dom',
          tempHtmlPath,
        ], { encoding: 'utf8' });

        const match = dump.match(/id="scroll-check-result"[^>]*data-overflow="([^"]+)"/);
        if (!match) {
          console.error(`  [FAIL] ${p.name} at ${width}px (${theme}): could not detect scroll check result`);
          allPassed = false;
        } else {
          const overflow = parseFloat(match[1]);
          if (overflow > 0) {
            console.error(`  [FAIL] ${p.name} at ${width}px (${theme}): overflow by ${overflow}px`);
            allPassed = false;
          } else {
            console.log(`  [PASS] ${p.name} at ${width}px (${theme}): no horizontal scroll`);
          }
        }
      }
    }
  }
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

if (!allPassed) {
  console.error('\nHorizontal scroll check FAILED!');
  process.exit(1);
} else {
  console.log('\nAll viewport & theme checks PASSED!\n');
}
