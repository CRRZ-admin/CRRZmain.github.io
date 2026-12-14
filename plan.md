# crrz.org upgrade plan

Repo: `CRRZmain/CRRZmain.github.io` (GitHub Pages, custom domain `crrz.org` via `CNAME`).
Baseline reviewed: commit `fd440f5` (2025-11-19). Live site matches it.

This plan can be executed by a coding agent or by Jan in Cursor. Work in small PRs against `main`. Do not merge without Jan's approval. Never delete `CNAME`.

---

## 1. Goals

- Modern, fast, static site that still deploys to GitHub Pages on `crrz.org`.
- Replace the generic company brochure with a client-oriented **solution scope**: clear service offerings / engagement packages.
- Remove the Team section.
- Proper bilingual site: `/` (EN) and `/sl/` (SI), with `hreflang`.
- Fix every issue listed in section 7.
- Good SEO, accessibility (WCAG 2.2 AA) and social previews.

## 2. Non-goals

- No backend, CMS or database.
- No prices, client names, results, testimonials or certifications unless Jan supplies them.
- Trading/quant tooling is offered as package 5.8 (confirmed by Jan); no performance or return claims.
- No domain change. Keep `crrz.org`.
- No blog in the first version (can be added later with Astro content collections).

---

## 3. Stack

### Recommended: Astro (static output) + plain CSS, deployed by GitHub Actions

- **Astro**: outputs plain HTML with zero JS by default, has built-in i18n routing (`/` and `/sl/`), components/layouts to avoid duplicated markup between languages, content collections for service packages and case studies (Markdown per language), and official `@astrojs/sitemap`.
- **Plain CSS** (one global stylesheet + scoped component styles, CSS custom properties for tokens): the site is small; Tailwind would add a build dependency for little gain. Acceptable alternative if the implementer prefers it.
- **Minimal JS**: only what is needed (e.g. mobile menu toggle). No jQuery, no Bootstrap, no slider libraries, no animation libraries.
- **Deploy**: GitHub Actions workflow using `withastro/action` + `actions/deploy-pages`. Pages source must be switched to "GitHub Actions" in repo settings (Jan does this once, or approves it).
- **Custom domain**: keep `CNAME` containing `crrz.org` in `public/` so it is copied to the build output.

### Alternatives considered

| Option | Why not chosen |
|---|---|
| Plain HTML/CSS, no build | Fewest moving parts, but duplicated markup for EN/SI and repeated header/footer; harder to keep consistent. Acceptable fallback if Jan does not want Node in the repo. |
| Eleventy | Good static generator, but i18n and component ergonomics are weaker than Astro's. |
| Next.js static export | Heavier runtime/hydration than needed for a brochure site. |
| Keep Bootstrap 3 + jQuery and restyle | Carries old dependencies, dead plugin code and ~4 MB page weight; does not meet the "modern" goal. |
| Tailwind | Fine, but unnecessary for a site of this size. |

---

## 4. Information architecture

Single page per language, anchor navigation.

| # | Section | Content |
|---|---|---|
| 0 | Header | Logo/wordmark "CRRZ", nav: Services, Process, Projects, About, Contact, language switch (EN / SI linking to the other URL). |
| 1 | Hero | Value proposition + one-sentence subline + primary CTA "Discuss your project" (→ contact) + secondary CTA "See services". No auto-rotating slider. |
| 2 | Solution scope / Services | Cards or stacked blocks for each package (section 5). Each: problem, deliverables, process & timeline, what we need from you. |
| 3 | How we work | Short generic process across engagements (e.g. intro call → scope & proposal → build with regular check-ins → handover & documentation → optional support). TODO(Jan): confirm steps. |
| 4 | Projects / Case studies | Decided: first case study is **Order capture app** (from `order-capture-demo`), shown as a delivered solution with a link to the live app https://order-capture-demo-523265570025.europe-west1.run.app (Python on Google Cloud Run). No link to the private repo. Other projects only if Jan adds them later. |
| 5 | About | Short, company-level paragraph based on existing About text (ML, data science, process automation, data analysis, cloud). No team grid, no photos of members. TODO(Jan): keep "team" wording or switch to individual/freelancer wording. |
| 6 | Contact | Decided: `mailto:info@crrz.org` as primary + simple contact form (Formspree; Jan creates the account/form ID, until then mailto only). **No phone, no street address.** LinkedIn: https://www.linkedin.com/company/crrz |
| 7 | Footer | © year (static build year or current year), company name, language switch, privacy note if a form is used (TODO(Jan)). |

Hero draft (EN, starting point, to be confirmed):
- Headline: **"Machine learning and data solutions that get to production."**
- Subline: "CRRZ builds machine learning models, data analysis and automated data processes, from first assessment to deployment in the cloud."
- Alternative A: **"Senior ML & data engineering, without the agency overhead."** Subline: "A compact team that scopes, builds and ships ML, data and automation projects, and you talk directly to the engineers doing the work."
- Alternative B: **"From messy data and manual work to systems that run themselves."** Subline: "CRRZ helps companies optimize workflows, automate data processes and put machine learning into production."
- Positioning (decided by Jan): present as CRRZ, a compact freelance engineering firm (small, senior, hands-on; direct contact with the engineers doing the work). Use "we", no team grid.
- TODO(Jan): approve hero wording.

Remove: Team section, slider, commented-out portfolio/price/social/map/newsletter blocks.

---

## 5. Solution scope: draft content (EN)

Based only on what the current site says CRRZ does: machine learning, data science, data analysis, process automation, cloud. Timelines are **indicative placeholders**. TODO(Jan): confirm or replace every timeline. No prices.

### 5.1 Discovery & data audit
- **Problem it solves:** You have data and an idea, but it is unclear whether the data supports it or where to start.
- **What you get:**
  - Review of available data sources, quality and gaps
  - Assessment of feasibility for analysis, automation or ML
  - Recommended approach and prioritized next steps
  - Short written summary
- **Typical process:** kickoff call → access to data/samples → review → findings walkthrough.
- **Timeline:** TODO(Jan) (placeholder: 1–2 weeks).
- **What we need from you:** sample data or read access, a description of the business question, a contact person.

### 5.2 Data analysis & insights
- **Problem it solves:** Data exists but patterns and answers are hard to extract; decisions are not data-driven.
- **What you get:**
  - Cleaned and prepared dataset
  - Analysis answering the agreed questions
  - Visualizations / dashboard or report
  - Interpretation and recommendations
- **Typical process:** define questions → prepare data → analyze → review draft → final report/dashboard.
- **Timeline:** TODO(Jan) (placeholder: 2–4 weeks).
- **What we need from you:** data exports or access, the questions to answer, preferred output format (report, BI tool). Name BI tools: Tableau, Grafana, Power BI.

### 5.3 Machine learning model / proof of concept
- **Problem it solves:** You want to know whether ML can predict, classify or optimize something in your business before committing to a full build.
- **What you get:**
  - Prepared training/evaluation data
  - Baseline and candidate models
  - Evaluation against agreed metrics
  - PoC results, limitations and recommendation on whether to proceed
- **Typical process:** define target and success metric → data preparation → modeling → evaluation → results review.
- **Timeline:** TODO(Jan) (placeholder: 3–6 weeks).
- **What we need from you:** historical data with the target outcome, domain context, definition of what "good" means.

### 5.4 Data pipeline & process automation
- **Problem it solves:** Manual, repetitive data work (exports, cleaning, reporting) costs time and causes errors.
- **What you get:**
  - Automated data ingestion, cleaning and transformation
  - Scheduled or triggered runs
  - Logging and basic error handling
  - Documentation
- **Typical process:** map current manual process → design pipeline → implement → test on real data → handover.
- **Timeline:** TODO(Jan) (placeholder: 2–6 weeks).
- **What we need from you:** description of the current process, access to sources/systems, where outputs should land.

### 5.5 Work & process optimization
- **Problem it solves:** Teams lose time on slow, manual or error-prone workflows (handoffs, approvals, reporting, data entry) and it is unclear where AI or automation would actually pay off.
- **What you get:**
  - Map of the current workflow with bottlenecks and time/error hotspots
  - Prioritized list of improvements (automation, AI assistants, tooling, process changes) with expected effort
  - Implementation of the agreed quick wins
  - Before/after comparison on agreed metrics (e.g. time per task)
- **Typical process:** interviews and workflow mapping → bottleneck analysis → improvement plan → implement quick wins → measure → handover.
- **Timeline:** TODO(Jan) (placeholder: 2–4 weeks).
- **What we need from you:** access to the people doing the work, descriptions or recordings of current workflows, tools in use.

### 5.6 Production deployment & cloud
- **Problem it solves:** A model, analysis or pipeline works locally but is not available, reliable or maintainable in production.
- **What you get:**
  - Deployment of the model/pipeline to a cloud environment
  - API, batch job or scheduled service as appropriate
  - Secure configuration and storage
  - Deployment documentation
- **Typical process:** review existing solution → choose architecture → deploy → test → handover.
- **Timeline:** TODO(Jan) (placeholder: 2–4 weeks).
- **What we need from you:** cloud account/access (or decision on provider), existing code/model, operational requirements. Name cloud providers: AWS, Google Cloud.

### 5.7 Ongoing support (optional)
- **Problem it solves:** Models, pipelines and data change over time and need monitoring and maintenance.
- **What you get:**
  - Monitoring of pipelines/models
  - Fixes and updates
  - Periodic review of results / retraining when needed
  - Small improvements
- **Typical process:** agreed scope → regular check-ins → monthly or periodic summary. TODO(Jan): support model.
- **Timeline:** ongoing.
- **What we need from you:** access to the deployed systems, a contact person.

### 5.8 Trading & quantitative tooling
- **Problem it solves:** Traders and small funds need reliable market data, a way to test strategy ideas properly and automation around research and execution, but lack the engineering time to build it.
- **What you get:**
  - Market and broker data pipelines (historical + live), cleaned and stored
  - Backtesting and research tooling for strategy ideas
  - Analytics and monitoring dashboards for strategies and positions
  - Broker/API integration and automation (e.g. Interactive Brokers), on request
- **Typical process:** define instruments, data sources and the research question → data pipeline → backtesting/analysis tooling → review → optional automation and monitoring.
- **Timeline:** TODO(Jan) (placeholder: 2–6 weeks).
- **What we need from you:** data sources/broker accounts, strategy or research goals, constraints (markets, frequency, risk rules).
- **Wording rule:** engineering services only. No investment advice, no return or performance claims. TODO(Jan): confirm IBKR may be named.

### Slovenian version
- Translate the approved EN scope into SI after Jan approves the EN text. TODO(Jan): review SI wording.

---

## 6. Performance, SEO and accessibility targets

### Performance (Lighthouse, mobile, on the deployed `https://crrz.org/`)
- Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- LCP < 2.0 s, CLS < 0.05, TBT < 100 ms.
- Total transferred size on first load < 500 KB (currently ~4.3 MB).
- JS shipped < 20 KB; no third-party JS except the form provider if used.
- Fonts: self-host (e.g. via `@fontsource`) or system font stack; `font-display: swap`. No render-blocking Google Fonts request.

### Images
- Use Astro `<Image />` / `astro:assets`: AVIF/WebP with fallback, responsive `srcset`, explicit width/height.
- Hero/background images: none required; if used, ≤ 200 KB each at 1920 px wide.
- Icons: inline SVG instead of Font Awesome font files (~500 KB today).
- `loading="lazy"` for below-the-fold images.

### SEO
- Unique `<title>` and meta description per language.
- `<link rel="canonical">` per page (`https://crrz.org/`, `https://crrz.org/sl/`).
- `hreflang` alternates on both pages: `en`, `sl`, `x-default` → `/`. `<html lang="en">` / `<html lang="sl">`.
- `og:title`, `og:description`, `og:url`, `og:type`, `og:image` (1200×630 PNG/JPG, absolute URL), `og:locale`.
- Twitter tags with `name=` (`twitter:card=summary_large_image`, `twitter:image`).
- Favicon set: `favicon.ico` + `favicon.svg` + `apple-touch-icon.png` (logo: take the CRRZ logo from the LinkedIn company page https://www.linkedin.com/company/crrz; if it can't be retrieved in usable quality, generate a simple "CRRZ" text mark).
- `robots.txt` allowing all and pointing to the sitemap; `sitemap-index.xml` from `@astrojs/sitemap` including both languages.
- JSON-LD: `ProfessionalService` (name "CRRZ d.o.o.", url, email, sameAs LinkedIn; no telephone, no address) — no invented fields (no ratings, no founding data).
- Language switch must be real links between `/` and `/sl/`, not JS + `localStorage`.

### Accessibility (WCAG 2.2 AA)
- Text contrast ≥ 4.5:1 (≥ 3:1 for large text). Fixes needed today: white on `#009ee3` (3:1), `#818181` on white (3.9:1).
- One `h1` per page (the hero headline), logical heading order.
- Visible focus styles, skip-to-content link, keyboard-operable mobile menu with `aria-expanded`.
- All links/buttons have accessible names; images have meaningful `alt` or `alt=""` if decorative.
- Respect `prefers-reduced-motion`.
- Form fields have labels; errors are announced.
- Automated check: axe (or Lighthouse a11y) reports 0 serious/critical violations.

---

## 7. Problems from the review that the migration must fix

| # | Problem (current) | Fix |
|---|---|---|
| 1 | `js/main.js:186` throws `Uncaught ReferenceError: google is not defined` (dead Google Maps code); prevents `wow.init()` | Remove all Google Maps code. |
| 2 | `favicon.ico` referenced but returns 404 | Add favicon set. |
| 3 | No `og:image` / `twitter:image`; Twitter tags use `property` | Add images; use `name`. |
| 4 | No canonical, `robots.txt` 404, `sitemap.xml` 404, no JSON-LD | Add all. |
| 5 | SI only via JS; sets `lang="si"` | Real `/sl/` URL, `lang="sl"`, `hreflang`. |
| 6 | Hero says only "CRRZ – Data science solutions."; no CTA | New hero with value proposition and CTA. |
| 7 | Slides 2–3 are stock photos without text (one shows "Quiz load query failed") | Remove slider. |
| 8 | No portfolio; commented-out template portfolio with "Lorem ipsum" / "Wall street" | New Projects section with placeholders; delete template leftovers. |
| 9 | About: empty left column (`col-md-4` / `#works`), text offset right | New layout. |
| 10 | Team stacked vertically; generic avatars for Grega and Uroš; decorative quote marks | Remove Team section. |
| 11 | No contact form, no CTA, LinkedIn links commented out and pointing to linkedin.com homepage | Contact section with form + mailto fallback; social links TODO(Jan). |
| 12 | Contrast failures; slider arrows without names; empty `h3` in About; "About us" is `h3` | Fixed by new markup and palette; verify with axe. |
| 13 | ~4.3 MB / 93 requests; large backgrounds (banner-1 924 KB, banner-3 747 KB, banner-2 419 KB, parallax 924 KB); 7 CSS + 11 JS files | New stack, optimized images, inline SVG icons. |
| 14 | "Service" singular; typo "automatization" | Correct copy. |
| 15 | Old libraries: jQuery 1.11.1, Bootstrap 3 | Remove. |
| 16 | `.idea/` committed; unused images in repo | Remove (section 9). |
| 17 | Possible transient horizontal overflow on mobile (405 px vs 390 px seen once) | Verify new site at 320/390 px: no horizontal scroll. |

---

## 8. Work breakdown (PR-sized steps)

Each PR: builds locally (`npm run build`), passes checks, includes before/after Lighthouse or screenshots where relevant. Merge only with Jan's approval.

### Phase 1: foundation and structure (no content from Jan needed; use placeholders)

**PR 1.1: Scaffold Astro**
- Add Astro project (`package.json`, `astro.config.mjs` with `site: 'https://crrz.org'`, `src/`, `public/`).
- Move `CNAME` to `public/CNAME` (content `crrz.org`).
- Keep old site files untouched for now OR move them aside; the deployed site must not break until cut-over. Simplest: build Astro alongside, and remove legacy files in PR 1.4 at cut-over.
- Add `.gitignore` (`node_modules`, `dist`, `.astro`).
- Acceptance: `npm ci && npm run build` succeeds; `dist/CNAME` equals `crrz.org`; `dist/index.html` exists.

**PR 1.2: Layout, design tokens, base components**
- Base layout: `<head>` with title, description, canonical, hreflang, OG/Twitter, favicon links, JSON-LD.
- Header with nav + language switch, footer, skip link.
- Global CSS tokens (colors with AA contrast, type scale, spacing), responsive layout.
- Acceptance: axe 0 serious/critical on layout; no horizontal scroll at 320 px and 390 px; Lighthouse a11y ≥ 95 locally.

**PR 1.3: Sections with placeholder content (EN + SI)**
- Sections: Hero, Solution scope (8 packages from section 5, timelines marked "TODO(Jan)"), How we work, Projects (placeholder cards clearly marked "Placeholder"), About (short, from existing text), Contact (mailto fallback; form placeholder until Formspree ID exists).
- Content in content collections or per-language data files so EN/SI share markup.
- SI text: translate placeholders; existing SI texts from `js/translations.js` may be reused for About.
- No Team section.
- Acceptance: `/` and `/sl/` render all sections; language switch links between them; `hreflang` correct; every unconfirmed item visibly marked `TODO(Jan)` in source (and optionally on preview, not in production — decide in PR).

**PR 1.4: GitHub Actions deploy + cut-over**
- Workflow `.github/workflows/deploy.yml`: on push to `main` and `workflow_dispatch`; build with `withastro/action`, deploy with `actions/deploy-pages`; PR builds run build only.
- Remove legacy files: old `index.html`, `css/`, `js/`, `fonts/`, legacy `img/`, `.idea/`, old Themefisher `LICENSE` (keep a note of template origin if required).
- Jan switches Pages source to "GitHub Actions" and confirms custom domain + "Enforce HTTPS" still set.
- Acceptance: `https://crrz.org/` and `https://crrz.org/sl/` serve the new site; `CNAME` intact; `www` and `crrzmain.github.io` still redirect; HTTPS works; Lighthouse targets in section 6 met.

**PR 1.5: SEO assets and checks**
- `robots.txt`, sitemap via `@astrojs/sitemap`, `og:image` (1200×630), favicon set, JSON-LD.
- Add a CI check (e.g. Lighthouse CI or `lychee` link check) on PRs.
- Acceptance: `/robots.txt`, `/sitemap-index.xml`, `/og-image.png`, favicons return 200; validators show correct OG tags; link check passes.

### Phase 2: real content (needs Jan)

**PR 2.1: Solution scope final copy**
- Replace placeholder timelines and confirm package list, wording, About wording.
- Acceptance: no `TODO(Jan)` left in service/about copy; EN approved; SI translation reviewed.

**PR 2.2: Projects / case studies**
- Add approved anonymized write-ups (candidates: `ML_optimization`, `test_ibkr`, `order-capture-demo`). No links to private repos.
- Acceptance: only content Jan approved; no client names unless approved; images optimized.

**PR 2.3: Contact form and profiles**
- Formspree (or chosen provider) form with spam protection (honeypot), success/error states, `mailto` fallback.
- LinkedIn/GitHub links if provided.
- Privacy note if required.
- Acceptance: test submission arrives; form works without JS or shows fallback; keyboard accessible.

### Phase 3: polish (optional)
- 404 page, print styles, minor animation with reduced-motion support, analytics: decided yes, cookie-free GoatCounter (no consent banner needed); Jan creates the GoatCounter site code.
- Acceptance: Lighthouse targets still met.

---

## 9. Cleanup checklist

- Delete `.idea/` and add it to `.gitignore`.
- Delete dead Google Maps code (`js/main.js` map block, commented map script/section) — removed with legacy files.
- Delete unused images: `img/portfolio/*`, `img/slider/affinity.jpeg`, `img/slider/cinelli.jpeg`, `img/slider/banner.jpg`, `img/member-1.jpg`, `img/author.jpg`, `img/parallax/testimonial.jpg`, `img/uros.jpeg`, `img/jan.jpeg`, `img/empty-avatar.png`, unused slider/parallax banners once the slider is gone.
- Delete unused plugin CSS/JS (fancybox, owl carousel, slit-slider, boxer, lightview, superslides, easing, modernizr, Font Awesome).
- Delete commented-out template sections (portfolio, price, social, newsletter, map).
- Update `README.md`: stack, local dev (`npm ci`, `npm run dev`), build, deploy, i18n structure, where content lives.

---

## 10. Decisions (Jan, 2026-12-14)

- Positioning: CRRZ as a compact freelance engineering firm, "we", no team grid.
- Packages: 5.1–5.8 approved, including 5.5 Work & process optimization and 5.8 Trading & quantitative tooling.
- Projects: Order capture app as the first delivered solution, linking the live demo.
- Contact: email + form, no phone or address. LinkedIn company page linked.
- Logo: from LinkedIn, fallback text mark.
- Tools to name: AWS, Google Cloud; Tableau, Grafana, Power BI.
- Stack: Astro (confirmed, our recommendation).
- Pages source: switch to GitHub Actions at cut-over (required for Astro; Jan flips the setting when PR 1.4 is ready).
- Analytics: yes, cookie-free GoatCounter.

## 11. Open questions for Jan

1. Hero headline: pick one of the drafts in section 4 or rewrite.
2. Realistic timelines for each package (currently placeholders).
3. Keep the current blue `#009ee3` as the brand colour?
4. Formspree and GoatCounter: Jan creates the accounts and provides the form ID and site code.
5. May Interactive Brokers be named in 5.8?
