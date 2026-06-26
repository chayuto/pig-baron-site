import type { APIRoute } from 'astro';

/**
 * robots.txt with a correct, base-aware Sitemap URL.
 * Generated (not static in public/) so the Sitemap line follows whatever
 * `site` + `base` the build is configured with.
 */
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL; // "/" or "/<repo>/"
  const origin = site?.href.replace(/\/$/, '') ?? 'https://thepigbaron.com.au';
  const sitemap = `${origin}${base}sitemap-index.xml`.replace(/([^:])\/{2,}/g, '$1/');

  // Explicitly welcome the major answer-engine / AI crawlers (GEO): we WANT to
  // be cited in AI answers. Listing them is a clear allow signal; /llms.txt
  // gives them a clean factual brief.
  const aiBots = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'PerplexityBot',
    'Perplexity-User',
    'ClaudeBot',
    'Claude-User',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
    'Amazonbot',
    'meta-externalagent',
  ];

  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    ...aiBots.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `# AI brief: ${origin}${base}llms.txt`.replace(/([^:])\/{2,}/g, '$1/'),
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
