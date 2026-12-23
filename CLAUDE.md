# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

The toolchain is Bun (ADR 0005, superseding ADR 0003), pinned in `.bun-version`. `package.json` is the dependency manifest and script list; `bun.lock` is the lockfile. Don't use `npm`/`npx`/`deno` or add a `package-lock.json`. The Vercel CLI in the deploy workflow runs directly under Bun via `bun x --bun vercel@63`.

- `bun install`: installs `node_modules` from `package.json` (CI uses `--frozen-lockfile`)
- `bun run dev`: dev server (port 4321)
- `bun run build`: static build to `dist/`
- `bun run check`: `astro-check` type-check. Together with `build`, this is the only verification gate. There are no tests or linter.
- `bun run generate:pdf`: runs `build`, then uses headless Chrome/Edge to print `dist/{,ru/,kk/}cv/index.html` into `public/cv/*.pdf`. If the browser isn't found, set `CHROME_PATH`.
- `bun run generate:images`: uses the same browser to render `public/og-image.png` (from `scripts/og-image.html` and `cv-en.json`), `assets/linkedin-banner.png` (from `scripts/linkedin-banner.html` over the painted `scripts/linkedin-banner-base.png`; uploaded to LinkedIn by hand, not served by the site), `public/apple-touch-icon.png` and `public/favicon.ico` (from `public/favicon.svg`). The card reuses the Astana landmarks in `PanoramaScene.astro`. Rerun it and commit the output after changing the EN name or title, those landmarks, or the favicon.

## Architecture

Static Astro 7 site: three pages (**Intro Page** `/`, **Summary Page** `/summary`, **CV Page** `/cv`) × three **Locales** (`en` unprefixed, `ru`, `kk`). Use the vocabulary in `GLOSSARY.md`.

- **Content flow**: `src/data/cv-{en,ru,kk}.json` → parsed by the Zod schema in `src/schemas/cv.ts` at import time in `src/utils/data.ts`. A schema mismatch fails the build. Edit content in all three JSON files together; `en` is the source and `ru`/`kk` follow it.
- **Pages are thin per-locale wrappers**: each file in `src/pages/`, `src/pages/ru/`, `src/pages/kk/` hardcodes its `locale` and passes the profile to `IntroContent`, `SummaryContent` or `CvContent`. Adding a page means adding three files.
- **UI strings** live in `UI_TRANSLATIONS` in `src/utils/i18n.ts`, not in the JSON data. `t()` falls back to `en`, then to the key itself, so a missing key fails silently.
- **URLs end in a slash** (`trailingSlash: 'always'`, matched by `trailingSlash: true` in `vercel.json`). Build internal links with `getLocalizedPath()` and absolute ones with `getLocalizedUrl()` in `src/utils/i18n.ts`; both wrap `astro:i18n`, so nav, switcher, canonical, hreflang and sitemap stay identical.
- **`BaseLayout.astro`** owns SEO meta, hreflang, JSON-LD, and the inline theme script (`.dark`/`.light` on `<html>`, stored in `localStorage`).
- **Styling**: Tailwind 4 through `@tailwindcss/vite`, still reading the legacy `tailwind.config.mjs` via `@config` in `src/styles/global.css`. Design tokens are CSS variables there. Hand-written rules sit inside Tailwind cascade layers so utilities still override them. Keep new rules layered.
- **`src/styles/print.css` is the PDF layout** (A4). Any change to it, to `CvContent`, or to the CV JSON needs `bun run generate:pdf` and the regenerated PDFs committed (ADR 0001). The script inlines every `/_astro/*.css` bundle linked by the page's HTML.
- **PDF filenames are defined twice**: `getPdfCvFilename()` in `src/utils/i18n.ts` and `targets` in `scripts/generate-pdf.mjs`. Change both together.

## Content rules

- Copy follows the owner decisions D1–D11 in `docs/research/portfolio-ux-seo-audit.md`. They cover the public name spelling, no time or speed-up figures in claims, certifications copied from LinkedIn only, and the audience (foreign employers, remote roles).
- `README.md` is the public GitHub profile README, not project documentation. Its facts must match `cv-en.json`; it stays a short overview and links to the CV for work history.

## Planning

- Work is tracked locally in `docs/wayfinder/MAP.md` and `docs/wayfinder/tickets/`, not in GitHub Issues, because `gh` is not authenticated on this machine. When you finish a ticket, update its status and the MAP's "Decisions so far".
- `scratch/`, `source/`, `certificates/`, `.agents/`, `.claude/` are gitignored local artifacts. Leave them out of the site.
- Hosting is Vercel at `https://ansaganie.dev`, deployed only by GitHub Actions (ADR 0002, ADR 0004).
