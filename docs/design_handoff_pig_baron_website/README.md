# Handoff: The Pig Baron — Website Redesign

## Overview
A complete redesign of **thepigbaron.com.au**, a Sydney spit-roast catering business. The redesign replaces the dated WordPress theme with a warm, smoky, editorial brand system. It is a **13-page marketing website** (home, about, services, menu, gallery, blog + articles, testimonials, FAQ, contact) with a working quote-request form, an interactive FAQ accordion, a gallery lightbox, and two data-driven templates (feast detail pages and blog articles).

The goal of this build: take a tired catering site and make it feel confident, appetising and unmistakably *theirs* — without inventing content. Every menu item, price, testimonial and market detail is sourced from the live site.

---

## About the Design Files
The files in `designs/` are **design references created in HTML** — prototypes that show the intended look, layout and behaviour. **They are not production code to ship directly.**

They are authored as "Design Components" (`.dc.html`): each file is plain HTML markup plus a small `<script type="text/x-dc">` logic class (a `renderVals()` method that returns the data and handlers the markup binds to). A runtime file, `designs/support.js`, lets them open straight in a browser so you can click through the real thing. **You do not need to keep the `.dc.html` format or `support.js`.**

**Your task:** recreate these designs in the target environment using its established patterns and libraries. This site has **no existing codebase yet**, so choose the most appropriate stack. Recommended: **Next.js (App Router) + React**, or **Astro** if you want a content-site-first approach with minimal JS — both map cleanly onto the page/route structure below. The two data-driven templates (Feast, BlogPost) should become dynamic routes.

If the client wants to stay on **WordPress**, implement this as a custom block theme: the design system → `theme.json` + global styles, each page → a template, and the Feast/Blog data → custom post types (or ACF), matching the structure documented here.

---

## Fidelity
**High-fidelity (hifi).** Final colours, typography, spacing, copy and interactions are all specified. Recreate the UI pixel-accurately using the codebase's libraries. Exact hex values, font families, weights and the type scale are listed in **Design Tokens** below.

---

## Design System

### Color palette
| Token | Hex | Use |
|---|---|---|
| Charcoal (bg) | `#181210` | Primary dark page background |
| Card dark | `#221A16` | Cards / inputs on charcoal |
| Cream | `#F2E7D5` | Light section background; body text on dark |
| Card cream | `#FBF4E7` | Cards on cream sections |
| Terracotta | `#CB5A2E` | Primary accent, CTAs, marquee, active states |
| Amber | `#E2A33C` | Secondary accent, eyebrow labels, numerals |
| Deep red | `#5E1B14` | Feature / quote sections (use sparingly) |
| Muted cream 1 | `#D8C9B2` | Body text on dark |
| Muted cream 2 | `#B9A98F` | Secondary text on dark |
| Muted cream 3 | `#9C8E78` | Tertiary text on dark |
| Nav inactive | `#CdBfA8` | Inactive top-nav links (note: this is the literal value used; treat as ≈ `#CDBFA8`) |
| Footer link | `#C8BAA2` | Footer link text |
| Ink 1 | `#2A231E` | Headings/text on cream |
| Ink 2 | `#4A4038` | Body text on cream |
| Ink 3 | `#6A5D4F` | Secondary text on cream |
| Hairline (on dark) | `rgba(242,231,213,0.10)` | Card borders on charcoal |
| Hairline (on cream) | `rgba(24,18,16,0.10)` | Card borders on cream |

**Background rhythm:** sections alternate charcoal → cream → deep-red down each page. Never place two deep-red sections adjacent. Most page flows use 2 background colours with deep-red as an occasional accent band.

### Typography (Google Fonts)
- **Bricolage Grotesque** — display & headings. Weights 600/700/800. Tight tracking (`letter-spacing: -0.03em` on H2s, `-0.035em` on hero H1s), line-height ~0.94–0.98. Italic used for emphasis words inside headlines (e.g. "*open flame*", "*specialty*").
- **Hanken Grotesk** — body copy. Weights 400–700. Line-height 1.5–1.72 for paragraphs.
- **Space Mono** — eyebrow labels, prices, meta, dates, byline. Always UPPERCASE for eyebrows, `letter-spacing: 0.14–0.18em`.

**Eyebrow pattern (used above almost every section H2):** Space Mono, 12px, uppercase, colored amber `#E2A33C` (on dark) or terracotta `#CB5A2E` (on cream), letter-spacing 0.18em.

Google Fonts import used:
```
https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap
```

### Shared components
- **Header** — sticky top bar, `background: rgba(24,18,16,0.92)` + `backdrop-filter: blur(12px)`, 1px bottom hairline. Left: circular 38px terracotta "P" logo mark (Bricolage 800, charcoal glyph) + "The Pig Baron" wordmark. Right: nav links + a terracotta pill "Get a quote" → Contact. Inner max-width 1240px, padding 16px 32px.
  - Top-nav items: **Our pigs · Feasts · Menu · FAQ · Blog · Get a quote**.
  - Active link = cream `#F2E7D5`, weight 700, 2px terracotta bottom-border (`padding-bottom: 2px`). Inactive = `#CdBfA8`, weight 500.
- **Footer** — charcoal, 4 columns inside max-width 1240px: (1) brand mark + one-line blurb, (2) **Explore** link list, (3) **Get in touch** (email, Facebook, Instagram, Twitter/X), (4) **As featured on** SBS badge. Below: a hairline rule + copyright row in Space Mono. Identical on every page.
  - Explore list: About us · Our pigs · Feasts · Menu · Gallery · Blog · Testimonials · FAQ · Contact.
- **Buttons** — pill shape `border-radius: 999px`. Primary = terracotta background, charcoal text, weight 700. Ghost = transparent, 1px border (`rgba(242,231,213,0.30)` on dark / `rgba(24,18,16,0.4)` on cream), weight 600. Header CTA padding `11px 20px`; body CTAs `16px 30px`, font-size 16px.
- **Cards** — `border-radius: 18px` (smaller cards 14–16px), 1px hairline border per the palette table.
- **Marquee** (home only) — terracotta bar, charcoal text, Bricolage 700, 17px, scrolling left infinitely; ✦ separators between phrases; 2px charcoal top & bottom borders. See Interactions.

---

## Screens / Views

> Layout note that applies to every page: a sticky **Header** at top and the shared **Footer** at the bottom. Main content is centered in a **max-width: 1240px** container with **32px** horizontal padding (forms/article bodies use narrower inner max-widths, noted per page). Section vertical padding is typically **72–104px**. All pages are single-column-of-stacked-sections, responsive down by collapsing the multi-column grids to fewer columns.

### 1. Home — `The Pig Baron.dc.html`
- **Purpose:** brand-first landing; route visitors to feasts, menu and a quote.
- **Sections, in order:**
  1. **Hero** — full-bleed background photo (pig on the spit) at `opacity: 0.46` over charcoal, with a top-to-bottom charcoal gradient + a terracotta radial glow top-right. Eyebrow pill "Spit-Roast Catering — Sydney" (amber, 1px amber border, dot). H1 `clamp(48px, 8vw, 116px)`, Bricolage 800: "The whole hog, over *open flame.*" ("open flame" terracotta + italic). Sub-paragraph max-width 56ch, `#D8C9B2`. Two CTAs ("Get a quote →" primary → Contact, "See the menu" ghost → Menu). Stat row (3 items: 100% free-range pork / On-site cooked & carved / SBS as featured on) above a hairline.
  2. **Marquee** — see Interactions.
  3. **What we do** (cream bg) — eyebrow + H2 "The Baron has his snout in a few troughs." + 3 image cards (Functions & Corporate / Spit Hire / Markets & Festivals), each: 188px image, mono index label, H3, body. (Cards link to Feasts.)
  4. **The ritual** (deep-red bg) — left: eyebrow "Why the spit" + large italic pull-quote about self-basting; right: 4 numbered step cards (Stuff & season / Turn low & slow / Self-baste / Carve on-site).
  5. **Feasts** (charcoal) — eyebrow + H2 "Choose your feast." + a 3-col grid of 6 image cards over gradient scrims (each links to a Feast detail page).
  6. **Menu** (cream) — eyebrow + H2 "On the spit & on the table." + 3 columns: "Off the spit" (roast list), "Signature salads" (dark card, 2-col name+price), "Homemade sauces". CTA "Tailor your own menu →".
  7. **Our pigs / free-range** (charcoal) — 2-col: image w/ amber pill caption + copy with chip tags (Certified free-range / BFA certified / No hormones).
  8. **Markets** (cream) — 2-col: copy + a Kirribilli markets info box (left terracotta accent border) ; photo collage (brekky roll hero + 2).
  9. **Testimonials** (deep-red) — centered eyebrow + H2 + 3-col quote cards (6 shown).
  10. **Quote / CTA** (terracotta bg) — left: H2 "Hungry yet? Let's talk." + email; right: the **quote form** (see Interactions → Forms).
- **Note:** there is an auto-generated print variant in the project (`The Pig Baron-print-*.dc.html`) — ignore it, it is not part of the design.

### 2. About — `About.dc.html`
- **Purpose:** the "what we do" overview / brand story; routes to detail pages.
- Hero (image + dimmed) "Pig & lamb on a spit is our *specialty*." → "What we do" 3 service cards (Functions & corporate → Feasts, Spit hire → Feast?feast=diy, Markets → Contact) on cream → "Why the spit" philosophy band (deep-red) with pull-quote + 3 value cards → split panel (Our pigs / Markets, each a full-bleed linked card) → SBS band (cream) → CTA (terracotta).

### 3. Our Pigs — `Our Pigs.dc.html`
- **Purpose:** the free-range story / provenance.
- Hero "Free-range just *tastes better*." → terracotta **stat strip** (100% / 5% of Aussie farms / 0 hormones) → 2-col story (image + copy + chip tags) → "Why the spit" ritual band (deep-red) with 4 numbered steps → sustainability + SBS split (cream) → CTA (terracotta).

### 4. Feasts — `Feasts.dc.html`
- **Purpose:** hub for the 7 catering packages + the catering-vs-DIY explainer.
- Banner (image + dimmed) "Choose your feast." → **two-option** explainer (Option A: full catering / Option B: DIY spit hire) as 2 large image-topped cards (DIY card links to `Feast.dc.html?feast=diy`) → **packages grid** (cream): 3-col, 6 cards (Roman Feast, Onassis, Southern Cross, Market Experience, Wedding, Tailor Your Own) — each card links to `Feast.dc.html?feast=<slug>` → "Every package includes" band (deep-red, 4 numbered items) → footer.

### 5. Feast detail (data-driven) — `Feast.dc.html?feast=<slug>`
- **Purpose:** one template renders any of **7 feasts**, selected by the `feast` URL query param.
- **Slugs & data:** `roman-feast`, `onassis`, `southern-cross`, `market-experience`, `wedding`, `diy`, `tailor-your-own`. All content lives in a `FEASTS` map in the logic class (see that file). Invalid/missing slug falls back to `roman-feast`.
- **Layout:** Banner (feast hero image as dimmed background, eyebrow = cuisine tag pill, H1 = feast name, tagline, CTAs) → 2-col body: **left** = "What's on the table" (numbered includes list) OR a "How it's served" styles list (Wedding uses 3 service-style cards instead of an includes list); **right** (sticky) = a price card *or* a "Priced to your event" card, plus a "Good to know" card (per-feast note + universal-inclusions line for catering feasts) → "Explore the other feasts" 3-col strip linking to the other 6 → CTA (deep-red) → footer.
- **Per-feast specifics that must be preserved exactly:**
  - **Roman Feast** (Italian): whole pig (garlic, rosemary, fennel, sea-salt crackling), rustic rosemary-garlic potato, caprese salad, penne pomodoro salad, grissini wrapped in Parma ham, focaccia. **Price guide: 25 guests $1950 · 50 $3050 · 100 $4250.**
  - **Onassis** (Greek): whole lamb (sea salt, nutmeg, oregano rub), roasted lemon potatoes, Greek salad, watermelon salad, mezze platter (dips, dolmades, haloumi, mixed olives), pita bread. **Price guide: 25 $2050 · 50 $3150 · 100 $4350.**
  - **Southern Cross** (Aussie): beef + lamb + pork on one spit, classic coleslaw, Caesar salad, gravy + apple sauce + mint jelly, bread rolls & butter. **Price guide: 25 $1950 · 50 $2450 · 100 $3250.**
  - **Market Experience** (street): a trio of roll stations — *Whole pig / pulled-pork & crackling rolls* (The Classic, The Saigon, The Baron), *Texas beef brisket rolls* (Texas, Cowboy), *Slow-cooked lamb rolls* (Hercules, Lambo). Note: gravy/mint available; **minimum 40 guests**; whole-pig option with extra fillings on request. No public price guide.
  - **Wedding** (celebration): three serving styles — Banquet buffet, Market experience, Table service. No public price guide.
  - **DIY spit hire**: how-it-works (size the animal to guests: 15kg pig ~25, 20kg ~35, 25kg ~45, 18–20kg lamb ~35; prep + delivery + set-up + start the cook + next-day pickup; gas not charcoal — usable in any weather incl. total fire ban). **Hire prices: 15kg pig $830 · 20kg $880 · 25kg $990 · 18–20kg lamb $800.** Delivery within 20km of Drummoyne: free ≤5km, $30 ≤10km, $50 ≤15km, $70 ≤20km. Refundable $150 cleaning deposit per spit.
  - **Tailor Your Own**: build from the full menu (whole roast + any salads/sides/sauces/canapés). No price guide.

### 6. Menu — `Menu.dc.html`
- **Purpose:** the full catering menu.
- Banner "On the spit & on the table." → 3-col dark cards (Off the spit / Homemade sauces / Potatoes + Bread) → **Salads** section (cream): 2-col list of **16 salads**, each name + one-line description + price (Caesar $135 … Moroccan Cauliflower $128) → **Canapés & starters** (deep-red): 6 tartlet types ($48/dozen, min 3 dozen) + a finger-food card (arancini $42/dozen) + a vegetarian note → CTA (terracotta). All data is in the logic class; prices subject to GST. (See file for the exact 16 salads, sauces, potato/bread prices, tartlet list.)

### 7. Gallery — `Gallery.dc.html`
- **Purpose:** photo gallery with lightbox.
- Banner → **masonry grid** (CSS `column-count: 4`, 14px gap) of 16 photos; some have a Space-Mono caption over a bottom gradient. Clicking a photo opens the **lightbox** (see Interactions) → CTA (deep-red).

### 8. Blog (index) — `Blog.dc.html`
- **Purpose:** article index.
- Banner "The blog." → **featured post** (2-col: image + meta/title/teaser, links to the article) → **post grid** (2-col, 4 cards, each: 132px thumbnail + category + date + title + teaser) → CTA (terracotta). All cards link **internally** to `BlogPost.dc.html?post=<slug>`.

### 9. Blog article (data-driven) — `BlogPost.dc.html?post=<slug>`
- **Purpose:** one template renders any of **5 articles**, selected by the `post` query param.
- **Slugs:** `10-golden-rules`, `7-mistakes-hosting`, `top-5-snoop`, `loyalty-card`, `pre-logies`. Content lives in a `POSTS` map in the logic class. Invalid slug → falls back to `10-golden-rules`.
- **Layout:** article hero (dimmed image background, category pill + date, H1) → body in a **720px** inner column: large lede paragraph, optional intro paragraphs, an optional **numbered points list** (used by the list-style posts), optional outro paragraphs, then a Pig Baron byline row → "More from the Baron" 3-col related-posts strip (cream) → CTA (terracotta).
- **Content note for the developer:** these article bodies were **written in-house for this redesign** (the legacy WordPress posts had no migratable body text — fetching them returned only a title and date). Treat them as solid first drafts in the brand voice; the client should review specifics, especially the loyalty-card perks and the Pre-Logies recap.

### 10. Testimonials — `Testimonials.dc.html`
- **Purpose:** social proof.
- Deep-red banner "They raved about the *crackling*." → **masonry** (`column-count: 3`) of **10 real testimonial cards**, each: terracotta quote glyph, quote, and a circular initial chip + name → CTA (terracotta). The 10 names: Dian Paruit, Kathy Harcus, Louise Alves, Jas & Nick, Railea & Theo, Rick & Amanda, Marie Leahy, Jasmine Clements, Sue Cooper, Julie.

### 11. FAQ — `FAQ.dc.html`
- **Purpose:** answer pre-booking questions.
- Banner "Questions, answered." → **accordion** of 12 Q&As in a 1000px column (see Interactions) → CTA band (deep-red). First item open by default.

### 12. Contact — `Contact.dc.html`
- **Purpose:** capture a quote request.
- Banner "Hungry yet? Let's talk." → 2-col: **left** = the full quote form (name, email, event date, suburb, guests, a service-type chip selector, message; see Interactions → Forms); **right** = a terracotta "email us directly" card, a Kirribilli **markets schedule** card, and a "DIY spit hire area" note (20km of Drummoyne) → "Got a question first?" band linking to FAQ (deep-red) → footer.

---

## Interactions & Behavior

### Navigation
- Standard page-to-page links via the header, footer and in-content CTAs. In a framework build these become route links.
- **Two pages are query-param driven:** `Feast.dc.html?feast=<slug>` and `BlogPost.dc.html?post=<slug>`. Recreate as dynamic routes: `/feasts/[slug]` and `/blog/[slug]`. Invalid slug → fall back to the first item (or 404, your call).

### Quote form (Home short version + Contact full version)
- **Fields:** Home = name, email, event date, guests, message. Contact = name, email, event date, suburb, guests, **service-type chip selector** (Full catering / DIY spit hire / Markets / Not sure yet — single-select, selected chip = terracotta fill), message.
- **Validation:** on submit — **name required**, **email required and must match** a basic email pattern (`/^[^@\s]+@[^@\s]+\.[^@\s]+$/`). Invalid fields show inline error text below the field (terracotta-ish `#E8895B` on dark). Typing in a field clears the current errors.
- **Submission behaviour:** builds a formatted plain-text summary (all fields + selected service type) and opens a `mailto:hello@thepigbaron.com.au` with a prefilled subject and body — so it works with **no backend**. The logic class exposes a `FORM_ENDPOINT` constant; **if set to a URL (e.g. a Formspree endpoint), it POSTs JSON via `fetch` instead** of using mailto. On success it swaps the form for an inline **success state** (checkmark, "Request sent — the Baron's on it.", an "Open email again" link, and a "Send another" reset).
- **Implementation:** uses uncontrolled inputs read on submit (refs), not controlled state, to avoid re-render churn. In React, replicate with `useRef` per field + a `submitted` state, or a form library — match the validation rules and the success/reset UX.
- **For production:** wire `FORM_ENDPOINT` to the client's real form service or a serverless function that emails the team.

### FAQ accordion
- 12 items. Exactly **one open at a time** (the open index is tracked in state; clicking the open one closes it → none open). Open item: terracotta-tinted background `rgba(203,90,46,0.10)`, terracotta border, the "+" glyph rotates 45° to an "×". Smooth `max-height`/`opacity` transition on the answer (~0.3s ease). First item open on load.

### Gallery lightbox
- Clicking a thumbnail opens a fixed full-screen overlay (`rgba(12,9,8,0.94)`) with the large image (max 78vh), a caption + an "n / 16" counter, and three circular controls: **‹ prev**, **next ›**, **✕ close**. Prev/next wrap around (modulo). Clicking the backdrop closes; clicking the image does not (stop-propagation). Tracked via a single `open` index in state (null = closed). Recommend also wiring Esc-to-close and arrow keys in production.

### Marquee (home)
- Horizontal infinite scroll of a phrase strip (free-range whole pigs ✦ golden crackling ✦ …). Implemented as a duplicated track translated `-50%` over a linear keyframe loop (`32s linear infinite`). In production, respect `prefers-reduced-motion` (pause/disable).

### Hover/active states
- Buttons darken/lift subtly; nav links are color-only. Cards that are links have no special hover in the mock beyond cursor — feel free to add a subtle lift/scale per the codebase's conventions. Chip selector and FAQ rows have the state changes described above.

---

## State Management
Minimal, all local/UI state:
- **Contact/Home form:** field refs; `errors` object; `submitted` boolean; `service` (selected chip, Contact only); a stored `mailtoHref` for the success state's "open again" link.
- **FAQ:** `open` index (number; -1/none allowed).
- **Gallery:** `open` index (number | null) for the lightbox.
- **Feast / BlogPost:** read-only selection from the URL query param → look up the entry in the `FEASTS` / `POSTS` map. No mutable state.

No global state or data fetching is required for the static content. The only network action is the optional form POST (if `FORM_ENDPOINT` is configured) or the `mailto:` fallback.

---

## Design Tokens

**Colors:** see the Design System palette table above (charcoal `#181210`, card-dark `#221A16`, cream `#F2E7D5`, card-cream `#FBF4E7`, terracotta `#CB5A2E`, amber `#E2A33C`, deep-red `#5E1B14`, plus the muted-cream and ink text ramps and hairline rgba values).

**Typography scale (clamp ranges used):**
- Hero H1: `clamp(44px, 7vw, 96px)` (home goes to `116px`), Bricolage 800, letter-spacing −0.035em, line-height ~0.94.
- Section H2: `clamp(28px, 4–5vw, 56–60px)`, Bricolage 800, letter-spacing −0.03em.
- H3 (cards): 19–26px, Bricolage 700, letter-spacing −0.02em.
- Lede / large body: `clamp(17px, 2vw, 23px)`, Hanken 500.
- Body: 14–17px, Hanken 400–500, line-height 1.5–1.72.
- Eyebrow/meta/price: 11–13px, Space Mono, uppercase, letter-spacing 0.1–0.18em.

**Spacing:** container max-width **1240px** (forms 1080px, article body 720px, FAQ 1000px); horizontal padding **32px**; section vertical padding **64–104px**; card padding **20–40px**; grid gaps **12–22px**.

**Radius:** cards **18px** (small 14–16px), pills/buttons **999px**, logo mark **50%**, inputs **10px**.

**Shadows:** the dark UI leans on 1px hairline borders rather than shadows. Lightbox image uses `0 20px 60px rgba(0,0,0,0.6)`. Add subtle shadows per the codebase's system if desired.

**Effects:** header `backdrop-filter: blur(12px)` over `rgba(24,18,16,0.92)`; hero images dimmed to `opacity: 0.30–0.46` under charcoal gradients; feast/article hero images implemented as dimmed CSS `background-image` layers (not `<img>`), with gradient overlays as siblings.

---

## Assets
- **Photography:** all images are the client's own, currently served from their WordPress uploads via an image proxy: `https://images.weserv.nl/?url=thepigbaron.com.au/wp-content/uploads/...` (with a `&w=` width param on gallery/blog thumbnails for performance). **For production, migrate these images to the client's own CDN / media library** and replace the proxy URLs. The referenced files include the `carousel/` set (e.g. `pbroast2.jpg`, `pbroast3.jpg`, `pbclassic.jpg`, `pbmarketstall.jpg`, `brekky-roll.jpg`, `lamb-roll.jpg`, `lerishes.jpg`, `vietroll.jpg`, `pbbrekky.jpg`, `market1complr_03/06/09/12/28/29/31.jpg`), plus `melandaparkpig-300x234.jpg` and `wedding.jpg`.
- **Logo:** the "P" mark is rendered in CSS (terracotta circle + Bricolage glyph), not an image asset. Swap for the client's real logo if they have a vector.
- **Icons:** none — the design deliberately avoids icon clutter. Glyphs used are typographic (✦ in the marquee, “ for quotes, +/× in the accordion, ‹ › ✕ in the lightbox).
- **Fonts:** Bricolage Grotesque, Hanken Grotesk, Space Mono — all Google Fonts (self-host in production for performance).
- **"As featured on SBS":** rendered as a bordered text badge; replace with the real SBS logo (with permission) if desired.

---

## Files
In `designs/` (open any in a browser to see the live reference; `support.js` is the runtime that makes them render and is **not** needed in production):

| File | Route it represents |
|---|---|
| `The Pig Baron.dc.html` | `/` (home) |
| `About.dc.html` | `/about` |
| `Our Pigs.dc.html` | `/our-pigs` |
| `Feasts.dc.html` | `/feasts` |
| `Feast.dc.html` | `/feasts/[slug]` (7 slugs — data in its logic class) |
| `Menu.dc.html` | `/menu` |
| `Gallery.dc.html` | `/gallery` |
| `Blog.dc.html` | `/blog` |
| `BlogPost.dc.html` | `/blog/[slug]` (5 slugs — data in its logic class) |
| `Testimonials.dc.html` | `/testimonials` |
| `FAQ.dc.html` | `/faq` |
| `Contact.dc.html` | `/contact` |
| `support.js` | DC runtime (reference only — do not ship) |

`DESIGN_SYSTEM.md` (next to this README) is the condensed brand system used while building — handy as a quick reference.

### How to read a `.dc.html` file
- The markup between `<x-dc>…</x-dc>` is the template. `{{ name }}` are data bindings; `<sc-for>` is a loop; `<sc-if>` is a conditional.
- The `<script type="text/x-dc">` block at the bottom is a `class Component` with a `renderVals()` method returning the data/handlers the template binds to. **The real content (menu items, prices, feast/blog data, testimonials, FAQ Q&As) lives there** — copy it straight out into your data layer.
- Styling is all inline on the elements (no external CSS), so computed values are visible directly in the markup.

---

## Suggested implementation order
1. Set up the project + design tokens (colors, fonts, type scale) and the shared **Header** + **Footer** + button/card primitives.
2. Build the static pages: Home, About, Our Pigs, Menu, Gallery, Testimonials, FAQ, Contact.
3. Build the two dynamic routes from their data maps: Feasts/`/feasts/[slug]` and Blog/`/blog/[slug]`.
4. Wire the quote form to a real endpoint (replace the `mailto:` fallback).
5. Migrate images off the weserv proxy to the client's media library; self-host fonts; add `prefers-reduced-motion` handling for the marquee.
6. Add the polish: keyboard support for the lightbox, focus states, and accessibility pass (alt text, form labels, color-contrast check on muted text).
