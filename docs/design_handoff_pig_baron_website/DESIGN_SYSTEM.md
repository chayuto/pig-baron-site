# Pig Baron Website — Design System

Redesign of thepigbaron.com.au (Sydney spit-roast catering). Warm, smoky, editorial — confident not corporate. Keep this system consistent across every page.

## Palette
| Token | Hex | Use |
|---|---|---|
| Charcoal (bg) | `#181210` | Primary dark background |
| Card dark | `#221A16` | Cards/inputs on charcoal |
| Cream | `#F2E7D5` | Light section bg + body text on dark |
| Card cream | `#FBF4E7` | Cards on cream sections |
| Terracotta | `#CB5A2E` | Primary accent, CTAs, marquee |
| Amber | `#E2A33C` | Secondary accent, labels, numbers |
| Deep red | `#5E1B14` | Feature/quote sections (use sparingly) |
| Muted cream | `#D8C9B2` / `#B9A98F` / `#9C8E78` | Body/secondary/tertiary text on dark |
| Ink | `#2A231E` / `#4A4038` / `#6A5D4F` | Text on cream |

Background rhythm: alternate charcoal → cream → deep-red. Never two deep-reds adjacent. Max 1–2 bg colors per page section flow.

## Type (Google Fonts)
- **Bricolage Grotesque** (600/700/800) — display & headings. Tight tracking `-0.03em`, line-height ~0.96. Italic for emphasis lines.
- **Hanken Grotesk** (400–700) — body.
- **Space Mono** (400/700) — eyebrow labels, prices, meta. UPPERCASE, letter-spacing `0.14–0.18em`.

Eyebrow pattern: Space Mono 12px, amber/terracotta, uppercase, above every section H2.

## Components
- **Header**: sticky, `rgba(24,18,16,0.92)` + blur, circular "P" logo mark in terracotta. Active nav link = cream + 2px terracotta underline; inactive `#CdBfA8`. "Get a quote" = terracotta pill → Contact.
- **Footer**: 4 columns (brand / Explore / Get in touch / SBS badge) on charcoal. Identical across pages.
- **Buttons**: pill `border-radius:999px`. Primary = terracotta bg / charcoal text. Ghost = transparent + 1px border.
- **Cards**: `border-radius:18px`, 1px hairline border (`rgba(242,231,213,0.10)` on dark, `rgba(24,18,16,0.10)` on cream).
- **Marquee**: terracotta bar, Bricolage 700, `pbmarquee` keyframe, ✦ separators.
- **Images**: served via `https://images.weserv.nl/?url=thepigbaron.com.au/...` proxy. Dark overlays/gradients for text legibility.

## Pages (all .dc.html, cross-linked via relative hrefs)
`The Pig Baron` (home) · `About` · `Our Pigs` · `Feasts` · `Feast` (detail) · `Menu` · `Gallery` · `Blog` · `Testimonials` · `FAQ` · `Contact`

- Top nav (every page): Our pigs · Feasts · Menu · FAQ · Blog · Get a quote (→ Contact). Active link = cream + terracotta underline.
- Footer "Explore" (every page): About us · Our pigs · Feasts · Menu · Gallery · Blog · Testimonials · FAQ · Contact. "Get in touch" adds Twitter/X.
- **Feast.dc.html** is data-driven: `?feast=<slug>` renders one of 7 feasts (roman-feast, onassis, southern-cross, market-experience, wedding, diy, tailor-your-own) from a FEASTS map in the logic class. Feasts grid + DIY card link to it. Price guides only where the live site publishes them (Roman, Onassis, Southern Cross, DIY); others show "priced to your event".
- Blog posts are in-house articles, data-driven: `BlogPost.dc.html?post=<slug>` (10-golden-rules, 7-mistakes-hosting, top-5-snoop, loyalty-card, pre-logies) from a POSTS map. Originally authored in brand voice (legacy WP posts had no migratable body). Gallery has a logic-state lightbox.

## Voice
Cheeky, hearty, Aussie. "The Baron has his snout in a few troughs." Lead with theatre + flavour + free-range. Real testimonials, real menu prices (GST applies), real market details (Kirribilli).

## Build notes
- Design Components only. Inline styles only (no CSS classes beyond resets/keyframes). Data lives in the logic class `renderVals()`.
- Don't invent stats/menu items — content is sourced from the live site.

## Quote forms (home + Contact)
- Functional: uncontrolled inputs via `React.createRef()`, validation (name + valid email), inline error text, and a `submitted` success state with a reset.
- Submission: builds a formatted email and opens `mailto:hello@thepigbaron.com.au` (works with no backend). To POST to a real service instead, set `FORM_ENDPOINT` in the logic class (e.g. a Formspree URL) — it switches to `fetch` automatically.
- Contact form also captures service type (chips) + suburb; home form is the short version.
