# The Pig Baron - website

Marketing site for **The Pig Baron**, a Sydney spit-roast catering business (catering, DIY spit hire, and the Kirribilli Markets stall). Built as a fast, fully static **Astro** site - no backend - and deployable to **GitHub Pages**.

It is the modern, responsive rebuild recommended by the SEO engagement in the sibling `pig-baron-seo` repo: mobile-first, real-text navigation, self-hosted WebP imagery, per-page titles/meta, and LocalBusiness + FAQ structured data.

**Live:** https://chayuto.github.io/pig-baron-site/

## Stack

- **[Astro](https://astro.build)** (static output) - one template per route, two data-driven route sets generated at build time.
- **No framework runtime** - interactions (quote form, FAQ accordion, gallery lightbox, mobile nav, marquee) are small vanilla-JS islands.
- **`astro:assets`** - every photo is converted to WebP, sized, and hashed at build.
- **Self-hosted fonts** - Bricolage Grotesque / Hanken Grotesk / Space Mono as bundled woff2 with `font-display: swap` and `unicode-range` subsets; **no off-origin requests** (faster LCP, works offline / behind a firewall).
- **`@astrojs/sitemap`** + a generated `robots.txt`.

## Project structure

```
src/
  data/         content (site, feasts, posts, menu, testimonials, faqs, gallery)
  assets/images real photography (carousel/ + root) - optimised at build
  assets/fonts  self-hosted woff2 (Bricolage Grotesque, Hanken Grotesk, Space Mono)
  lib/          link() (base-aware URLs) + images() (WebP map)
  styles/       global.css (tokens + primitives) + fonts.css (@font-face)
  components/   Header, Footer, QuoteForm, FaqAccordion, GalleryGrid, Marquee, Img
  layouts/      Base.astro - SEO head, fonts, header/footer
  pages/        13 routes (incl. /feasts/[slug] ×7 and /blog/[slug] ×5)
.github/workflows/             ci.yml (quality + smoke test) · deploy.yml (Pages)
docs/           original design handoff (reference only - not shipped)
```

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static output -> dist/
npm run preview      # serve the built dist/

npm run check        # astro check - type-check .astro + .ts
npm run lint         # eslint
npm run lint:prose   # fail on em-dash "AI slop" (lint:prose:fix rewrites them)
npm run format       # prettier --write (format:check verifies, doesn't write)
```

Requires Node 18.20.8+/20.3+/22+ (CI uses Node 20).

## Continuous integration

Two workflows, kept separate so deploys stay fast:

- **`ci.yml`** runs on every pull request and push to `main`:
  - **quality** - `format:check` → `lint` → `lint:prose` → `check` (type-check) →
    `build`. A clean build alone doesn't prove the code lints, type-checks, or stays
    free of em-dash "AI slop", so every step gates a merge.
  - **smoke** - builds, serves `dist/`, and drives headless Chromium over every route
    (visual check) plus the interactions (FAQ, lightbox, quote-form submit, mobile nav).
    Screenshots upload as a CI artifact. This is the same `visual-check` skill you can
    run locally (`.claude/skills/visual-check/`).
- **`deploy.yml`** builds and deploys to GitHub Pages on push to `main` only.

Run the whole quality gate locally before pushing:

```bash
npm run format:check && npm run lint && npm run lint:prose && npm run check && npm run build
```

The **`lint:prose`** gate keeps em-dashes (U+2014, the long dash) out of the repo - in
both shipped copy and internal code/docs - because they read as machine-written "slop".
Use a plain hyphen instead; `npm run lint:prose:fix` rewrites any that slip in. (En-dashes
in numeric ranges like `18-20kg` are intentionally left alone.)

## Deploy to GitHub Pages

The included workflow builds and deploys on every push to `main`.

1. Push this repo to GitHub.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions** (one-time).
3. Push to `main`. The site publishes at your Pages URL - this repo is live at <https://chayuto.github.io/pig-baron-site/>.

**Base path is automatic.** `actions/configure-pages` passes the right `base_path`/`origin` to the build, so the site works whether it's a **project page** (`username.github.io/pig-baron-site/`) or a **user page** (`username.github.io/`). Every internal link and asset goes through `link()` / `astro:assets`, so nothing hardcodes the host.

Deploying to the real domain (`thepigbaron.com.au`)? Point DNS at Pages, set the custom domain in Settings → Pages, and the default `site` in `astro.config.mjs` is already correct.

## Customise

- **Quote form** - no backend by default: it opens a prefilled `mailto:` to the address in `src/data/site.ts` (`recipient`). To POST to a real service instead (e.g. Formspree), set `FORM_ENDPOINT` there.
- **Content** - every menu item, price, feast, blog post, testimonial and FAQ lives in `src/data/*`. Edit those; pages re-render.
- **Photos** - drop files in `src/assets/images/` (or `/carousel/`) and reference them by bare filename via `<Img name="..." />`. They're sourced from the client's WordPress library; swap for higher-res originals when available.
- **Social/contact** - `src/data/site.ts`.

## SEO

Per-route `<title>` + meta description, canonical URLs, Open Graph/Twitter tags, `lang="en-AU"`, `og:locale=en_AU`, sitewide **LocalBusiness/Caterer** JSON-LD, **FAQPage** JSON-LD on `/faq`, a sitemap and robots.txt, responsive layout, and lazy WebP images. See the `seo-audit` skill (`.claude/skills/seo-audit/`) for the full methodology and what to verify before/after launch.

## Notes

- `npm audit` flags an `esbuild` advisory - it only affects the **dev server on Windows** and has no bearing on the built static site or the deployed Pages output. The "fix" forces a breaking Astro major; not applied.
