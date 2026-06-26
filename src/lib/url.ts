/**
 * Internal-link helper that respects Astro's configured `base`.
 *
 * import.meta.env.BASE_URL is "/" for a user/org page or custom domain, and
 * "/<repo>/" for a GitHub project page. Joining through here means every
 * internal link + local asset works regardless of where the site is hosted —
 * change the `base` in astro.config.mjs and everything follows.
 */
export function link(path = '/'): string {
  const base = import.meta.env.BASE_URL || '/';
  const baseSlash = base.endsWith('/') ? base : base + '/';
  const clean = path.replace(/^\/+/, '');
  return baseSlash + clean;
}
