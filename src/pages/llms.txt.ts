import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { FEASTS, FEAST_ORDER } from '../data/feasts';

/**
 * /llms.txt - a clean, factual brief for AI answer engines (ChatGPT, Perplexity,
 * Google AI Overviews, Claude, etc.). The emerging GEO convention: give models a
 * crawlable, structured summary of who the business is and where to find detail,
 * so they cite accurate facts. Built from the same data the pages use, base-aware.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = site?.href.replace(/\/$/, '') ?? 'https://thepigbaron.com.au';
  const base = import.meta.env.BASE_URL;
  const u = (path = '') => `${origin}${base}${path}`.replace(/([^:])\/{2,}/g, '$1/');

  const feastLines = FEAST_ORDER.map((slug) => {
    const f = FEASTS[slug];
    const price =
      f.prices && f.prices.length
        ? f.prices.map((p) => `${p.guests} ${p.price}`).join(', ')
        : 'priced to your event';
    return `- ${f.name} (${f.tag}): ${price} - ${u(`feasts/${slug}/`)}`;
  });

  const body = `# The Pig Baron

> Sydney spit-roast catering. Free-range whole pig and lamb, slow-roasted on-site by our chefs; DIY spit hire; and the Kirribilli Markets food stall.

The Pig Baron is a catering business in Sydney, NSW, Australia. We slow-roast whole free-range pigs and lambs on custom stainless-steel gas spits, cooked on-site and carved at your table, with a side of theatre. We also hire spits for DIY events and run a popular stall at the Kirribilli Markets.

## Key facts
- Business: The Pig Baron - spit-roast catering, DIY spit hire, market stall
- Location / service area: Sydney, NSW, Australia. DIY spit hire within ~20km of Drummoyne; full catering travels further across Sydney.
- Meat: 100% free-range whole pigs and lambs; no added hormones or antibiotics.
- Cooked on-site by a chef who carves and serves; gas spits work indoors or out, in any weather.
- Minimum 25 guests per catering package (30 for a whole pig only; 40 for the Market Experience).
- Every catering package includes bread rolls, biodegradable plates, cutlery, napkins, foil leftover trays and homemade sauces.
- Booking: 25% deposit secures the date; final guest numbers due one week prior. Prices subject to GST.
- Contact: ${SITE.recipient}
- Markets: Kirribilli Markets - 1st & 2nd Sunday and 4th Saturday each month, 8am–3pm, Burton St, Kirribilli (next to Milsons Point station).

## Feast packages
${feastLines.join('\n')}

## Menu
Off the spit: whole pig, whole lamb, smokey beef brisket, rolled pork roast, pulled pork, lamb legs. 16 signature salads, homemade sauces, potatoes, breads and canapés (tartlets $48/dozen, arancini $42/dozen). Full menu: ${u('menu/')}

## Key pages
- Home: ${u()}
- Feasts & packages: ${u('feasts/')}
- Full menu: ${u('menu/')}
- Our pigs (free-range story): ${u('our-pigs/')}
- Gallery: ${u('gallery/')}
- Blog (tips & guides): ${u('blog/')}
- FAQ (pricing, guest numbers, what's included): ${u('faq/')}
- Contact / get a quote: ${u('contact/')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
