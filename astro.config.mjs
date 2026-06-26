// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment config for GitHub Pages.
 *
 * - For a PROJECT page  (https://<user>.github.io/<repo>/) set BASE_PATH=/<repo>
 * - For a USER/ORG page (https://<user>.github.io/) or a custom domain, leave BASE_PATH unset.
 *
 * The included GitHub Actions workflow injects BASE_PATH + SITE_URL automatically
 * from the repository's Pages settings, so in CI you don't have to set anything.
 * Locally these default to "/" so `npm run dev` / `npm run build` just work.
 */
const base = process.env.BASE_PATH || '/';
const site = process.env.SITE_URL || 'https://thepigbaron.com.au';

export default defineConfig({
  site,
  base,
  // Build clean directory-style URLs (/about/ -> about/index.html).
  trailingSlash: 'ignore',
  build: {
    // Emit <a href> without forcing trailing slashes; pairs with the link() helper.
    format: 'directory',
  },
  integrations: [sitemap()],
});
