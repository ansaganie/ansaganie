# Wayfinder Map: Personal Website & Live CV

## Destination

A production-deployed, multilingual (`/`, `/ru`, `/kk`) 2-page Live CV website (Overview & CV) for Ansagan Islamgaliev, hosted on Vercel at `ansaganie.dev`, deployed by GitHub Actions. It has a modern, compact, classic ATS-compliant semantic design, SEO metadata, a downloadable PDF CV, and an updated GitHub profile [README.md](../../README.md).

**Status**: Completed. Destination fully reached; tickets 0001–0021 are active in production, and 0022 is resolved.

## Notes

- **Domain**: Personal portfolio, live curriculum vitae, and developer identity.
- **Skills to consult**: `research`, `prototype`, `domain-modeling`, `modern-web-guidance`.
- **Execution is in scope**: the destination is a deployed site, so `task` tickets build things rather than only decide them.
- **Framework & Tech**: Astro (static-first, no JS runtime overhead, built-in i18n routing, Tailwind CSS), run with Bun instead of Node/Deno ([ADR 0005](../adr/0005-bun-toolchain-and-vercel-cli.md)).
- **Target Locales**: English (`/`), Russian (`/ru`), Kazakh (`/kk`).
- **Profile Repo Integration**: Keep the repo root [README.md](../../README.md) as the GitHub profile README. Website code goes in `src/` and assets in `public/`.
- **Hosting Strategy**: Vercel with custom domain `https://ansaganie.dev` (registered at Cloudflare, DNS-only). GitHub Actions in this repo deploy to production on merge to `main` and make protected previews on PRs. See [Hosting topology](tickets/0008-hosting-topology.md), [ADR 0002](../adr/0002-vercel-hosting-via-github-actions.md), and [ADR 0004](../adr/0004-custom-domain-ansaganie-dev.md).
- **Tracker**: the map is kept in local markdown because `gh` is not authenticated on this machine, even though `docs/agents/issue-tracker.md` names GitHub Issues.
- **Pre-flight review**: [Deployment readiness review](../research/deployment-readiness-review.md) (2026-10-04) produced 27 recommendations: 4 × P0, 10 × P1, 13 × P2. The P0 items and most of the P1 items are tickets below.

## Decisions so far

- [Custom domain research](tickets/0001-custom-domain-research.md): `ansaganie.github.io` costs $0/yr and is ready immediately. If a domain is bought, prefer `ansagan.net` ($11.86/yr at cost on Cloudflare) over `.kz`, because Order No. 38/НҚ requires origin servers located in Kazakhstan. [Report](../research/custom-domain-options.md).
- [Live CV design prototype](tickets/0002-live-cv-design-prototype.md): 2 pages (Overview, CV Timeline) in Concept A styling with Concept B dark tokens, WCAG-checked tokens, Kazakh Cyrillic font coverage, a route-preserving `[ EN | RU | ҚАЗ ]` switcher, and A4 print CSS. [Report](../research/live-cv-design-concepts.md).
- [Multilingual content curation](tickets/0003-multilingual-content-curation.md): the profile is captured in strict Zod schemas and three localized datasets (EN, RU, KK). [Report](../research/multilingual-cv-content.md).
- [Scaffold Astro project](tickets/0004-scaffold-astro-project.md): Astro 7 + Tailwind 3 scaffold with i18n, an SEO/JSON-LD layout, tokens and print CSS. Schemas live in `src/schemas/cv.ts`. 6 pages build.
- [Implement pages and PDF](tickets/0005-implement-pages-and-pdf.md): pages are fully localized, the CV page lives at `/cv`, PDF export is browser print-to-PDF, and the print budget is measured at 1 page (Overview) and 2 pages (CV) per locale.
- [Update GitHub profile README](tickets/0006-update-github-profile-readme.md): the README is rewritten with role, metrics, projects, stack and EN/RU/KK Live CV links. The links go live once the site deploys.
- [Pre-launch UI fixes](tickets/0011-prelaunch-ui-fixes.md): the header wraps without horizontal scroll at 320 px, the theme toggle works (`.dark`/`.light` plus `aria-pressed`), dark-mode print gives dark text on white, there is one banner landmark plus a skip link, motion respects reduced-motion, and JS-only controls are hidden without JS. Print budget is unchanged.
- [Prebuilt static PDF CV](../adr/0001-prebuilt-static-pdf-cv.md) (ADR 0001): the PDF CV is prebuilt per locale with Headless Chrome, committed to `public/cv/`, and downloaded through `<a download>` links instead of browser print. This replaces the print-to-PDF approach from #0005.
- [Portfolio audit](../research/portfolio-ux-seo-audit.md) (2026-10-10), plus the owner decisions D1–D11 recorded in it: the audience is foreign employers in any industry, for remote roles only. The name is "Ansagan Islamgaliev", with no time figures in claims, Credential Links from LinkedIn, the phone number kept and the location set to Astana. Case studies are deferred.
- [Confirm published personal data](tickets/0009-confirm-published-personal-data.md): all three items are answered by the audit decisions.
- [Make a clean `npm ci` pass](tickets/0010-fix-clean-install.md): migrated to Tailwind 4 via `@tailwindcss/vite` (the deprecated integration is gone). A clean `npm ci`, check and build pass with no flags, and `npm audit` reports 0 vulnerabilities. Print layout is identical and screen within 2 px of Tailwind 3, apart from three classes that now work as authored.
- [Apply audit copy changes](tickets/0013-apply-audit-copy-changes.md): Applied recommendations R-L2 through R-L17 and owner decisions D1–D14 across EN, RU, and KK profiles and UI strings. Canonical spelling "Ansagan Islamgaliev" set everywhere; time/speed claims removed; metrics renamed to Highlights; titles aligned to "Senior Full-Stack Developer"; real LinkedIn credential IDs and verification URLs linked; single canonical availability string and Astana location set; footer updated with profile date; print budget verified at 1 page Overview and 2 pages CV per locale. Review follow-up: head metadata (JSON-LD `Person`, author, `og:site_name`) and the header availability tooltip now read from `getCandidateProfile()` instead of hardcoded copies.
- [Build the PDF CV](tickets/0014-build-pdf-cv.md): Prebuilt static ATS-compliant 2-page A4 PDFs generated into `public/cv/` with canonical spelling (`Ansagan_Islamgaliev_CV*.pdf`) via Headless Chrome print emulation (`npm run generate:pdf`); header download action enabled on mobile below 640 px; direct `<a download>` links active across Header, Overview, and CV; legacy PDFs removed.
- [JSON-LD rebuild](tickets/0015-json-ld-rebuild.md): Completed R-M3 (§3.2 steps 3–4) in `BaseLayout.astro`. `ProfilePage` now links `mainEntity` to `#person` and includes `dateModified`. `Person` includes canonical name, 5 alternate names, localized title, Astana locality, phone, and `knowsAbout` skills. Removed legacy `itemscope` microdata from `<body>` so there is only one Person entity in structured data.
- [Overview visual pass](tickets/0016-overview-visual-pass.md): Overview reordered to Hero -> Projects -> Highlights -> Tech stack with `id="projects"` and Header nav link; pulsing dots and template badges/chips removed; competencies compressed to one line per group; typography upgraded to 14px body, 12px tags, and primary-weight section headings; verified no horizontal scroll at 320/375/1440px and print budget preserved (1 page Overview, 2 pages CV).
- [Hosting topology](tickets/0008-hosting-topology.md): Vercel only, at `ansaganie.vercel.app`, with no `base` and no GitHub Pages. GitHub Actions run all deploys: production on merge to `main` or manual dispatch, protected previews on PRs. Vercel's Git auto-deploy is off. [ADR 0002](../adr/0002-vercel-hosting-via-github-actions.md).
- [Deno toolchain](../adr/0003-deno-toolchain.md) (ADR 0003): Deno replaces Node for install, check, build, dev and `generate:pdf`. `package.json` stays the manifest, `deno.lock` is the lockfile, and `.dvmrc` pins the version. The Vercel CLI runs on Node 24 in CI, because `vercel deploy` hung under Deno.
- [Set up deployment workflow](tickets/0007-setup-deployment-workflow.md): live at `https://ansaganie.vercel.app` since 2026-10-10 (PR #2). `.github/workflows/deploy.yml` checks and builds with Deno, deploys with the Vercel CLI, posts a preview comment on PRs and deploys production on push to `main`. A manual run deploys only from `main`, and the job times out after 15 minutes. Vercel assigned the project's first deployment, a PR build, to production. All six pages, the README links and the PDFs passed a Playwright check on production.
- [SEO launch basics](tickets/0012-seo-launch-basics.md): every URL ends in a slash (`trailingSlash` in Astro and Vercel), and nav, switcher, canonical, hreflang and the sitemap come from one `astro:i18n`-based helper. Added `@astrojs/sitemap` with i18n, `robots.txt`, a trilingual noindex 404, favicon SVG/ICO/touch icon, and a 1200×630 English `og:image` with `summary_large_image` and `og:locale:alternate`, rendered by `deno task generate:images`. On branch `feat/0012-seo-launch-basics`; production check after merge.
- [Custom domain ansaganie.dev](../adr/0004-custom-domain-ansaganie-dev.md) (ADR 0004): registered `ansaganie.dev` at Cloudflare Registrar, assigned to Vercel with DNS-only CNAME records pointing to Vercel edge, and updated all canonical origins across the project (`astro.config.mjs`, `BaseLayout.astro`, `robots.txt`, `og-image.png`, `deploy.yml`, and README badges) to `https://ansaganie.dev`. `www.ansaganie.dev` and `ansaganie.vercel.app` redirect (308) to apex.
- [Search engine registration](tickets/0017-search-engine-registration.md): verified site ownership and submitted sitemap to Google Search Console and Bing Webmaster Tools; deployed IndexNow key and automated post-deploy URL submission to api.indexnow.org; aligned off-site profile URLs on LinkedIn and GitHub to https://ansaganie.dev.
- [New content grilling](tickets/0018-content-grilling.md): resolved all postponed audit items (D5) via HITL grilling. R-H1 (case-study pages) and R-H3 (public writing) ruled out of scope to preserve strictly 2 pages; R-M1 (expandable card fields) and R-H2 (photo & narrative block) rejected to keep scannability and ATS alignment. Completely eliminated availability status badge and metadata; updated elevator pitch to a general web-only skills introduction across EN, RU, and KK without company names.
- [Migrate runtime and Vercel CLI to Bun](tickets/0019-migrate-runtime-to-bun.md): Bun replaces Deno and Node across local development, static builds, verification, script runners, and Vercel CLI deployment in CI. Pinned via `.bun-version` (1.4.2) and `bun.lock`. [ADR 0005](../adr/0005-bun-toolchain-and-vercel-cli.md) supersedes ADR 0003.
- [Post-launch polish and Wayfinder map finalization](tickets/0020-post-launch-polish-and-finalization.md): resolved all remaining P2 recommendations. Zod 4 schemas upgraded to z.url()/z.email() (0 hints), print footer converted to language-neutral counter format, Google Fonts trimmed of unused Source Serif 4 and subset params, @emnapi/runtime removed, CV page descriptions aligned, and code vs personal CV content licensing clarified.
- [New projects and AI profile grilling](tickets/0021-projects-and-ai-profile-grilling.md): client projects appear only under descriptive Public Names, with a confidentiality note. Six projects replace the pet projects and map to the AtyrauTechInvest and Norsec Delta roles. Added an AI skills line and eight certifications, with Claude Certified Architect – Foundations first and linked in the hero. LinkedIn matches.
- [External CV review](tickets/0022-cv-review-comments.md): the valid review comments are applied in EN, RU and KK. KPO ends Jan 2022, the current role is marked remote, four certifications stay (replacing D12 and the #0021 list), and the current role has 8 bullets. The claimed PDF text errors are false positives.

## Tickets

- [x] [Custom domain research](tickets/0001-custom-domain-research.md) (`wayfinder:research`, AFK)
- [x] [Live CV design prototype](tickets/0002-live-cv-design-prototype.md) (`wayfinder:prototype`, HITL)
- [x] [Multilingual content curation](tickets/0003-multilingual-content-curation.md) (`wayfinder:task`, HITL)
- [x] [Scaffold Astro project](tickets/0004-scaffold-astro-project.md) (`wayfinder:task`, AFK)
- [x] [Implement pages and PDF](tickets/0005-implement-pages-and-pdf.md) (`wayfinder:task`, AFK)
- [x] [Update GitHub profile README](tickets/0006-update-github-profile-readme.md) (`wayfinder:task`, AFK)
- [x] [Set up deployment workflow](tickets/0007-setup-deployment-workflow.md) (`wayfinder:task`, HITL account steps + AFK workflow)
- [x] [Hosting topology](tickets/0008-hosting-topology.md) (`wayfinder:grilling`, HITL)
- [x] [Confirm published personal data](tickets/0009-confirm-published-personal-data.md) (`wayfinder:grilling`, HITL)
- [x] [Make a clean `npm ci` pass](tickets/0010-fix-clean-install.md) (`wayfinder:task`, AFK)
- [x] [Pre-launch UI fixes](tickets/0011-prelaunch-ui-fixes.md) (`wayfinder:task`, AFK)
- [x] [SEO launch basics](tickets/0012-seo-launch-basics.md) (`wayfinder:task`, AFK)
- [x] [Apply audit copy changes](tickets/0013-apply-audit-copy-changes.md) (`wayfinder:task`, AFK)
- [x] [Build the PDF CV](tickets/0014-build-pdf-cv.md) (`wayfinder:task`, AFK)
- [x] [JSON-LD rebuild](tickets/0015-json-ld-rebuild.md) (`wayfinder:task`, AFK)
- [x] [Overview visual pass](tickets/0016-overview-visual-pass.md) (`wayfinder:task`, AFK)
- [x] [Search engine registration](tickets/0017-search-engine-registration.md) (`wayfinder:task`, HITL)
- [x] [New content grilling](tickets/0018-content-grilling.md) (`wayfinder:grilling`, HITL)
- [x] [Migrate runtime to Bun](tickets/0019-migrate-runtime-to-bun.md) (`wayfinder:task`, AFK)
- [x] [Post-launch polish and Wayfinder map finalization](tickets/0020-post-launch-polish-and-finalization.md) (`wayfinder:task`, AFK)
- [x] [New projects and AI profile grilling](tickets/0021-projects-and-ai-profile-grilling.md) (`wayfinder:grilling`, HITL)
- [x] [External CV review](tickets/0022-cv-review-comments.md) (`wayfinder:grilling`, HITL)

## Not yet specified

None. The frontier has reached the destination; all open questions, design choices, infrastructure setups, and polish recommendations have been resolved.

## Out of scope

- Dynamic backend / CMS server infrastructure (the site is static-first only).
- Public blogging platform or commenting systems (scope is limited to the 2-page Live CV and Overview).
- Buying and attaching a custom domain: completed in [ADR 0004](../adr/0004-custom-domain-ansaganie-dev.md) (`ansaganie.dev`).
- Dedicated case-study subpages (R-H1): preserves the strictly 2-page Live CV architecture (Overview & CV) and avoids enterprise NDA / translation overhead.
- Authoring new external technical blog posts / articles (R-H3): outside website repository scope.
