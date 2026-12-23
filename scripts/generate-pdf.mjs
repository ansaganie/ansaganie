import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync, execFileSync } from 'node:child_process';
import { findChrome, inlineStylesheets } from './chrome.mjs';

function generatePdfs() {
  console.log('==> Step 1: Building static site with Astro...');
  execSync('bun run build', { stdio: 'inherit' });

  const chromePath = findChrome();
  console.log(`==> Step 2: Found browser at: ${chromePath}`);

  const distDir = path.resolve('dist');
  const outputDir = path.resolve('public/cv');
  fs.mkdirSync(outputDir, { recursive: true });

  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'astro-pdf-cv-'));

  const targets = [
    {
      sourceHtml: path.join(distDir, 'cv', 'index.html'),
      pdfName: 'Angsagan_Islyamgaliyev_CV.pdf',
    },
    {
      sourceHtml: path.join(distDir, 'ru', 'cv', 'index.html'),
      pdfName: 'Angsagan_Islyamgaliyev_CV_RU.pdf',
    },
    {
      sourceHtml: path.join(distDir, 'kk', 'cv', 'index.html'),
      pdfName: 'Angsagan_Islyamgaliyev_CV_KK.pdf',
    },
  ];

  console.log('==> Step 3: Generating static A4 PDF CV files...');

  try {
    for (const target of targets) {
      if (!fs.existsSync(target.sourceHtml)) {
        throw new Error(`Source HTML not found at ${target.sourceHtml}`);
      }

      let html = fs.readFileSync(target.sourceHtml, 'utf8');
      // Inline every stylesheet linked by this page for hermetic headless printing.
      html = inlineStylesheets(html, distDir);

      const tempHtmlFile = path.join(tempDir, `${target.pdfName}.html`);
      fs.writeFileSync(tempHtmlFile, html, 'utf8');

      const outPdfPath = path.join(outputDir, target.pdfName);
      console.log(`    Exporting ${target.pdfName}...`);

      execFileSync(chromePath, [
        '--headless=new',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--print-to-pdf=${outPdfPath}`,
        tempHtmlFile,
      ]);

      const stat = fs.statSync(outPdfPath);
      console.log(`    ✓ Created ${target.pdfName} (${(stat.size / 1024).toFixed(1)} KB)`);
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }

  console.log('==> Step 4: Syncing generated PDFs to dist/cv for immediate preview...');
  const distCvDir = path.resolve('dist/cv');
  fs.mkdirSync(distCvDir, { recursive: true });
  for (const target of targets) {
    fs.copyFileSync(path.join(outputDir, target.pdfName), path.join(distCvDir, target.pdfName));
  }

  console.log('==> PDF generation complete. Files are ready in public/cv/ and dist/cv/.');
}

generatePdfs();
