import fs from 'node:fs';
import path from 'node:path';

export function findChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }

  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    'Chrome / Chromium executable not found. Set CHROME_PATH environment variable to specify your browser path.'
  );
}

/** Printing from a temp file can't resolve /_astro/ URLs, so linked stylesheets are inlined. */
export function inlineStylesheets(html, distDir) {
  return html.replace(/<link\s+[^>]*href="(\/_astro\/[^"]+\.css)"[^>]*>/gi, (match, href) => {
    if (!/rel=["']stylesheet["']/i.test(match)) return match;
    const filePath = path.join(distDir, href.replace(/^\//, ''));
    if (!fs.existsSync(filePath)) {
      throw new Error(`Referenced stylesheet not found: ${filePath}`);
    }
    const css = fs.readFileSync(filePath, 'utf8');
    return `<style>${css}</style>`;
  });
}
