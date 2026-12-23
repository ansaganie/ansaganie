import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { findChrome, inlineStylesheets } from './chrome.mjs';

const chromePath = findChrome();
const distDir = path.resolve('dist');
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'measure-print-'));

const pages = [
  { name: 'Summary (EN)', html: path.join(distDir, 'summary', 'index.html'), expectedMax: 2 },
  { name: 'Summary (RU)', html: path.join(distDir, 'ru', 'summary', 'index.html'), expectedMax: 2 },
  { name: 'Summary (KK)', html: path.join(distDir, 'kk', 'summary', 'index.html'), expectedMax: 2 },
  { name: 'CV (EN)', html: path.join(distDir, 'cv', 'index.html'), expectedMax: 2 },
  { name: 'CV (RU)', html: path.join(distDir, 'ru', 'cv', 'index.html'), expectedMax: 2 },
  { name: 'CV (KK)', html: path.join(distDir, 'kk', 'cv', 'index.html'), expectedMax: 2 },
];

console.log('=== Measuring Print Budget across Locales ===');

let allPassed = true;

try {
  for (const p of pages) {
    let html = fs.readFileSync(p.html, 'utf8');
    html = inlineStylesheets(html, distDir);

    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const tempHtml = path.join(tempDir, `${slug}.html`);
    const outPdf = path.join(tempDir, `${slug}.pdf`);
    fs.writeFileSync(tempHtml, html, 'utf8');

    execFileSync(chromePath, [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--print-to-pdf=${outPdf}`,
      tempHtml,
    ]);

    const pdfRaw = fs.readFileSync(outPdf, 'utf8');
    const matches = pdfRaw.match(/\/Type\s*\/Page\b/g);
    const pageCount = matches ? matches.length : 0;

    const status = pageCount <= p.expectedMax ? 'PASS' : 'FAIL';
    console.log(`  [${status}] ${p.name}: ${pageCount} page(s) (budget: max ${p.expectedMax})`);
    if (pageCount > p.expectedMax) {
      allPassed = false;
    }
  }
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

if (!allPassed) {
  console.error('\nPrint budget check FAILED!');
  process.exit(1);
} else {
  console.log('\nPrint budget check PASSED!\n');
}
