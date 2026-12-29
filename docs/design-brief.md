# CRRZ.org — Professional Redesign Brief

**Client:** CRRZ d.o.o. (Jan Pavlin)  
**Domain:** https://crrz.org (EN, SL, DE)  
**Date:** 2026-12-29  
**Goal:** Elevate crrz.org from a minimal text-heavy landing page to a €5,000-calibre boutique AI, ML and AI-security engineering studio website—crafted, visually anchored, fast, and strictly factual.

---

## 1. Audience & Positioning

### Primary audiences
1. **SME owners & managing directors** (Slovenia, DACH, broader EU): facing manual document/order bottlenecks or worried about staff pasting company data into AI tools without visibility. They want clarity, reliability, and direct accountability—not AI buzzwords.
2. **CTOs, engineering leads & IT managers** (EU & DACH): deploying LLM agents, coding assistants, or ML pipelines into production. They care about prompt injection, tool-permission boundaries, data hygiene, and maintainable code.
3. **International technical buyers** (via Malt and referrals): looking for a senior solo/compact ML & AI engineering partner who ships production systems and hands over clean documentation.

### Tone of voice
- **Confident, technical, understated.** Jan dislikes self-promotion and hype.
- **Evidence over claims.** Never invent client logos, testimonials, certifications, or synthetic metrics. Show working systems instead: live interactive demos, free browser-side tools, and the one real measured result from CRRZ's own test email agent (**6 of 10 attacks succeeded without defence; 0 of 10 with defence**).

---

## 2. Five-Second Message & Page Narrative

### 5-second test (above the fold)
Within 5 seconds of landing on `/`, `/sl/`, or `/de/`, a visitor should grasp:
1. **What CRRZ does:** Production ML, workflow automation, and AI agent security testing.
2. **Who it is for:** Teams that need reliable data and AI systems—not prototypes that stall.
3. **Proof it is real:** A visual defence-layer diagram in the hero with the real 6/10 → 0/10 test-agent result, plus immediate paths to discuss a project or inspect live demos.

### Homepage narrative flow
1. **Hero (Split layout over custom network background):** Positioning headline + subline + dual CTAs + compact defence-layer architecture card.
2. **Problem → Solutions (`#solutions`):** Three concrete operational bottlenecks paired with CRRZ's three packaged offerings (AI Agent Security Testing, Automated Order Capture, Codebase Risk & Security Audit).
3. **Proof: Live Demos & Free Tools (`#projects`, dark slate band):** Browser-framed real screenshots of all four live systems (`agentsecurity.crrz.org`, `orders.crrz.org`, `/shadow-ai/`, `/agent-config-scan/`) so visitors can verify capability before sending an email.
4. **How We Work (`#process`):** Five-step horizontal timeline (Intro call → Scope & proposal → Build with check-ins → Handover & documentation → Optional support) paired with a defence-in-depth engineering diagram.
5. **Engineering Services (`#services`):** Eight expandable capability cards in a 2-column grid (`align-items: start` so expanding one card pushes subsequent rows down without stretching its neighbour).
6. **About CRRZ (`#about`):** Compact founder/engineering ethos section with three working principles and factual company details (CRRZ d.o.o., Slovenia, EN/SL/DE). No stock photography or fabricated credentials.
7. **Contact (`#contact`):** Two-column direct contact hub—one-click copyable `info@crrz.org`, LinkedIn, response expectations, and either a Formspree form (when configured) or a structured quick-brief composer that pre-fills `mailto:info@crrz.org`.
8. **Footer:** Four-column dark slate footer covering Brand & Privacy, Services, Live Demos & Tools, and Language / Machine-readable links (`llms.txt`, `services.json`).

---

## 3. Visual System

### Typography (100% self-hosted WOFF2, `latin` + `latin-ext` for SL `čšž` & DE `äöüß`)
- **Display & Headings:** `Plus Jakarta Sans` (600, 700), tight tracking (`-0.025em`), crisp geometric authority.
- **Body & UI:** `Inter` (400, 500, 600), line-height `1.65`, optimised for long-form technical reading.
- **Mono labels & code:** `JetBrains Mono` (400, 500) for section eyebrows, step numbers, diagram labels, and badges.
- **Type scale:** Fluid `clamp()` headings from `1.25rem` (H4) to `3.25rem` (Hero H1), body `1rem` (16px), lead `1.125–1.25rem`. All `@font-face` rules use `font-display: swap`.

### Colour system (preserving CRRZ brand orange & teal)
| Role | Token | Hex | Contrast note |
|---|---|---|---|
| Brand Primary | `--color-primary` | `#c2410c` | 4.87:1 on `#fff` (AA) |
| Primary Dark (hover / tinted links) | `--color-primary-dark` | `#9a3412` | 7.18:1 on `#fff` (AAA) |
| Primary Accent (dark surfaces / decorative) | `--color-primary-light` | `#fb923c` | 8.2:1 on `#0f172a` |
| Secondary Accent | `--color-secondary` | `#0d9488` | Decorative / badges |
| Secondary Text | `--color-secondary-dark` | `#0f766e` | 5.47:1 on `#fff` (AA) |
| Ink Primary | `--color-text` | `#0f172a` | 17.8:1 on `#fff` |
| Ink Muted | `--color-text-muted` | `#475569` | 7.5:1 on `#fff` |
| Surface Light | `--color-bg` | `#ffffff` | Base |
| Surface Slate Tint | `--color-bg-alt` | `#f8fafc` | Alternating sections |
| Surface Warm Tint | `--color-bg-warm` | `#fffaf5` | Founder / editorial band |
| Surface Dark | `--color-bg-dark` | `#0f172a` | Proof band & Footer |
| Border | `--color-border` | `#e2e8f0` | Subtle structural lines |

### Spacing, grid & section rhythm
- Max container width: `1200px` (`840px` narrow reading measure), `24px` horizontal padding.
- Section vertical padding: `clamp(4rem, 7vw, 6rem)`.
- **Alternating rhythm:** Light hero with network artwork → White Solutions → **Dark Slate Live Demos & Tools** → Slate-tint Process → White Services → Warm-tint About → Slate-tint Contact → Dark Slate Footer. No two adjacent bands share the same flat surface.

---

## 4. Iconography, Diagrams & Component Library

- **Icons:** Clean 2px-stroke geometric SVGs in tinted icon badges (`40px × 40px`, soft orange or teal fill).
- **Custom SVG diagrams (inline, zero external requests, crisp at any DPI):**
  1. **Agent Defence Layer diagram** (Hero & AI Agent Security service page): Untrusted input → Policy & tool boundary → Agent → Verified output.
  2. **Order Capture Pipeline diagram** (Order Automation service page): Email / PDF / Excel → Extraction & validation → ERP-ready table.
  3. **Codebase Risk Audit diagram** (Codebase Audit service page): Repo & dependencies → Security + Architecture review → Prioritised action plan.
  4. **Process Timeline** (Homepage): Connected 5-step engineering workflow.
- **Component library:**
  - Frosted-glass sticky Header with pill language switcher.
  - Browser-framed Demo Showcase Cards with real WebP screenshots (19–33 KB each, `loading="lazy"`, explicit width/height).
  - Expandable Service `<details>` Cards in a 2-column `align-items: start` grid.
  - Offering Page split hero + sticky Quick Summary card + custom SVG diagram + interactive `<details>` FAQ + bottom CTA banner.
  - Refined Tool Page chrome (`/shadow-ai/`, `/agent-config-scan/`) preserving all existing interactive JS and API contracts.
- **Micro-interactions:** Subtle `2px` card lift on hover, smooth chevron rotation on `<details>`, crisp focus-visible rings (`3px solid #f97316`), all disabled cleanly under `prefers-reduced-motion: reduce`.
- **Dark/light considerations:** Primary site remains light-first (matching existing brand & readability for SME/DACH buyers) with intentional dark slate (`#0f172a`) editorial bands for the Demo Showcase and Footer to create contrast and technical gravitas.

---

## 5. Mobile-First Behaviour, Accessibility & Performance

- **Mobile-first:** Single-column stacking below `768px` / `960px`, full-width touch-friendly CTAs (`>= 44px` height), zero horizontal overflow at `320px` and `390px`, dedicated 23 KB mobile hero WebP.
- **Accessibility (WCAG AA):** Semantic landmarks (`header`, `nav`, `main`, `article`, `footer`), skip-to-content link, `aria-hidden="true"` on decorative SVGs, `>= 4.5:1` normal text contrast and `>= 3:1` large text contrast across both light and dark bands, keyboard-accessible `<details>` accordions.
- **Performance targets:** Static Astro HTML, zero runtime JS frameworks, self-hosted WOFF2 with `font-display: swap`, WebP images under 95 KB with explicit dimensions, Lighthouse Performance & Accessibility >= 90 on mobile.
- **SEO & machine-readable preservation:** Zero changes to existing URLs, canonicals, `hreflang`, JSON-LD, `llms.txt`, `llms-full.txt`, `services.json`, `sitemap`, `robots.txt`, or `security.txt`.
