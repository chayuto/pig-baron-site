/* Site-wide constants: nav, footer, contact + quote-form wiring. */

export type NavKey = 'our-pigs' | 'feasts' | 'menu' | 'faq' | 'blog';

export const SITE = {
  name: 'The Pig Baron',
  tagline: 'Spit Roast Catering',
  blurb:
    'Whole pig or lamb on a spit is our specialty. Slow-roasted, free-range, cooked on-site across Sydney.',

  /** Where quote requests go. With FORM_ENDPOINT empty, the form opens a
   *  prefilled mailto: to this address — works with no backend. */
  recipient: 'hello@thepigbaron.com.au',

  /** Paste a form service URL (e.g. a Formspree endpoint) to POST JSON instead
   *  of using the mailto: fallback. Leave "" for the no-backend mailto flow. */
  FORM_ENDPOINT: '',

  social: {
    facebook: 'https://www.facebook.com/thepigbaron',
    instagram: 'https://instagram.com/thepigbaron/',
    twitter: 'https://twitter.com/thepigbaron',
  },
} as const;

/** Top-nav items (in order). `key` matches the active-link highlight. */
export const NAV: { key: NavKey; label: string; href: string }[] = [
  { key: 'our-pigs', label: 'Our pigs', href: '/our-pigs' },
  { key: 'feasts', label: 'Feasts', href: '/feasts' },
  { key: 'menu', label: 'Menu', href: '/menu' },
  { key: 'faq', label: 'FAQ', href: '/faq' },
  { key: 'blog', label: 'Blog', href: '/blog' },
];

/** Footer "Explore" column. */
export const EXPLORE: { label: string; href: string }[] = [
  { label: 'About us', href: '/about' },
  { label: 'Our pigs', href: '/our-pigs' },
  { label: 'Feasts', href: '/feasts' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];
