#!/usr/bin/env node
/**
 * Headless visual check for pig-baron-site.
 *
 * Drives Chromium headless against a running dev/preview server, captures a
 * full-page screenshot of each route at desktop + mobile widths, and records
 * any browser console errors / uncaught page errors. Writes the PNGs + a
 * report.json, prints a summary, and exits non-zero if anything errored — so
 * it works both as an agent's "go look at the pages" tool and as a CI gate.
 *
 * Usage:
 *   node scripts/visual-check.mjs [flags]
 *
 * Flags:
 *   --base=http://localhost:4321   server origin (default)
 *   --out=/tmp/pb-visual           output dir for PNGs + report.json
 *   --routes=scripts/routes.json   route list (default: sibling routes.json)
 *   --only=/menu/,/faq/            comma list — limit to these paths
 *   --viewport=both|desktop|mobile (default both)
 *   --no-scroll                    skip the lazy-load scroll pass
 *   --wait=400                     extra ms after networkidle
 *
 * Requires Playwright: `npm i -D playwright && npx playwright install chromium`
 */
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { mkdir, writeFile, readFile, readdir } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ---- args ----
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)(?:=(.*))?$/);
    return m ? [m[1], m[2] ?? true] : [a, true];
  }),
);
const BASE = (args.base || 'http://localhost:4321').replace(/\/$/, '');
const OUT = resolve(args.out || '/tmp/pb-visual');
const ROUTES_FILE = resolve(args.routes || join(__dirname, 'routes.json'));
const ONLY = args.only
  ? String(args.only)
      .split(',')
      .map((s) => s.trim())
  : null;
const VIEWPORT = args.viewport || 'both';
const SCROLL = args['no-scroll'] ? false : true;
const WAIT = Number(args.wait || 400);

// ---- playwright (lazy, with a friendly hint if missing) ----
let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error(
    '\n✗ Playwright is not installed.\n  Run:  npm i -D playwright && npx playwright install chromium\n',
  );
  process.exit(2);
}

const config = JSON.parse(await readFile(ROUTES_FILE, 'utf8'));
const VIEWPORTS = config.viewports || {
  desktop: { width: 1280, height: 900 },
  mobile: { width: 390, height: 844 },
};
const vpNames = VIEWPORT === 'both' ? Object.keys(VIEWPORTS) : [VIEWPORT];

/** Enumerate every built route from dist/**\/index.html (for --all). */
async function enumerateDist(distDir) {
  const out = [];
  async function walk(dir, rel) {
    let entries;
    try {
      entries = await readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (ent.isDirectory()) await walk(join(dir, ent.name), `${rel}${ent.name}/`);
      else if (ent.name === 'index.html') {
        out.push({
          path: rel === '' ? '/' : `/${rel}`,
          name: rel === '' ? 'home' : rel.replace(/\/$/, '').replace(/\//g, '__'),
        });
      }
    }
  }
  await walk(distDir, '');
  return out.sort((a, b) => a.path.localeCompare(b.path));
}

let routes;
if (args.all) {
  routes = await enumerateDist(resolve(args.dist || 'dist'));
  if (!routes.length) {
    console.error('✗ --all found no routes. Run `npm run build` first, or pass --dist=<path>.');
    process.exit(2);
  }
} else {
  routes = config.routes || [];
}
if (ONLY) routes = routes.filter((r) => ONLY.includes(r.path));

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
const report = [];
let failures = 0;

for (const route of routes) {
  for (const vp of vpNames) {
    const size = VIEWPORTS[vp];
    const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));

    const url = BASE + route.path;
    const file = join(OUT, `${route.name}-${vp}.png`);
    let status = 0;
    try {
      // 'domcontentloaded', NOT 'load'/'networkidle'. A render-blocking external
      // stylesheet (e.g. the Google Fonts <link>) stalls the load event for ~30s
      // per route when the font CDN is slow or unreachable (offline, CI, firewall),
      // and networkidle may never settle at all. We return as soon as the DOM is
      // parsed, then bound every readiness wait below — so the check stays quick
      // and reliable regardless of off-origin resources.
      const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      status = resp ? resp.status() : 0;
      if (SCROLL) {
        await page.evaluate(async () => {
          await new Promise((res) => {
            let y = 0;
            const step = () => {
              window.scrollBy(0, window.innerHeight);
              y += window.innerHeight;
              if (y < document.body.scrollHeight) setTimeout(step, 60);
              else {
                window.scrollTo(0, 0);
                setTimeout(res, 120);
              }
            };
            step();
          });
        });
      }
      // Let lazy images decode before the final shot — otherwise below-the-fold
      // photos can screenshot blank and read as "missing image". Bounded poll
      // (never awaits an image that will never load — that would hang).
      // NOTE: options go in the THIRD arg — waitForFunction(fn, arg, options).
      // Passing {timeout} as the 2nd arg makes it the page-function argument and
      // silently falls back to the 30s default, so a single never-`complete`
      // lazy image below the fold stalls every capture for 30s. Bound it for real.
      try {
        await page.waitForFunction(
          () => Array.from(document.images).every((i) => i.complete),
          undefined,
          { timeout: 4000 },
        );
      } catch {}
      // Give web fonts a bounded chance to swap in so headings aren't shot in a
      // fallback face — but race a timeout so a slow/blocked font CDN can't hang us.
      try {
        await Promise.race([
          page.evaluate(() => (document.fonts ? document.fonts.ready : null)),
          page.waitForTimeout(2000),
        ]);
      } catch {}
      if (WAIT) await page.waitForTimeout(WAIT);
      await page.screenshot({ path: file, fullPage: true });
    } catch (e) {
      pageErrors.push(`navigation/screenshot failed: ${String(e)}`);
    }

    // Horizontal-overflow detection — a common responsive bug that screenshots
    // HIDE when the page has `overflow-x: hidden` (the content still spills, the
    // scrollbar's just suppressed). Worth flagging, especially at mobile width.
    let overflow = 0;
    try {
      overflow = await page.evaluate(
        () =>
          Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) -
          window.innerWidth,
      );
    } catch {}

    const ok = status === 200 && consoleErrors.length === 0 && pageErrors.length === 0;
    if (!ok) failures++;
    report.push({
      route: route.path,
      name: route.name,
      viewport: vp,
      status,
      file,
      overflow,
      consoleErrors,
      pageErrors,
      ok,
    });
    await ctx.close();
  }
}

await browser.close();
await writeFile(join(OUT, 'report.json'), JSON.stringify(report, null, 2));

// ---- summary ----
console.log(`\nVisual check — ${BASE}  (${report.length} captures → ${OUT})\n`);
for (const r of report) {
  const mark = r.ok ? '✓' : '✗';
  const errs = [...r.consoleErrors, ...r.pageErrors];
  console.log(`  ${mark} ${r.name.padEnd(14)} ${r.viewport.padEnd(8)} [${r.status}] ${r.file}`);
  for (const e of errs.slice(0, 5)) console.log(`      ! ${e}`);
  if (r.overflow > 2)
    console.log(
      `      ⚠ horizontal overflow: +${r.overflow}px (hidden by overflow-x, but content spills)`,
    );
}
console.log(
  `\n${failures === 0 ? '✓ all clear' : `✗ ${failures} capture(s) with errors`} — read report.json + the PNGs to assess fidelity.\n`,
);
process.exit(failures === 0 ? 0 : 1);
