# CRRZ d.o.o. Website

Company website for CRRZ d.o.o., a compact freelance engineering firm specializing in machine learning, data science, process automation, and data analysis.

**Live site:** [https://crrz.org](https://crrz.org)

## Stack

- **[Astro](https://astro.build/)** - Static site generator with zero JS by default
- **Plain CSS** - Custom properties for design tokens, no frameworks
- **GitHub Actions** - Automated deployment to GitHub Pages

## Development

```bash
# Install dependencies
npm ci

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable Astro components
├── data/          # Content data (translations, services, projects)
├── layouts/       # Page layouts
├── pages/         # EN (/) and SI (/sl/) pages
│   ├── index.astro
│   └── sl/
│       └── index.astro
└── styles/        # Global CSS with design tokens

public/
├── CNAME          # Custom domain (crrz.org)
├── images/        # Static images
├── favicon.*      # Favicon files
├── og-image.png   # Social preview image
└── robots.txt     # Search engine directives
```

## Internationalization

The site is available in English, Slovenian and German:
- `/` - English version (`lang="en"`)
- `/sl/` - Slovenian version (`lang="sl"`)
- `/de/` - German version (`lang="de"`)

Every page includes `hreflang` alternates (en, sl, de, x-default).

## Service pages

- `/services/`, `/sl/services/`, `/de/services/` - overview
- `/services/ai-agent-security/`, `/services/order-automation/`, `/services/codebase-audit/` (same slugs under `/sl/` and `/de/`)
- Markdown versions: `/services/<slug>.md` (also under `/sl/` and `/de/`)

Content lives in `src/data/offerings.ts`.

## Files for search engines and AI agents

- `/llms.txt`, `/llms-full.txt`, `/services.json`, `/robots.txt`, `/sitemap-index.xml`, `/.well-known/security.txt`

## Deployment

The site deploys automatically via GitHub Actions when pushing to `main`.

**Prerequisites** (one-time setup by repository admin):
1. Set GitHub Pages source to "GitHub Actions" in repository settings
2. Configure custom domain `crrz.org`
3. Enable "Enforce HTTPS"

## Configuration

Environment variables (optional):
- `PUBLIC_FORMSPREE_ID` - Formspree form ID for contact form
- `PUBLIC_GOATCOUNTER_CODE` - GoatCounter site code for analytics

## License

Proprietary - CRRZ d.o.o.
