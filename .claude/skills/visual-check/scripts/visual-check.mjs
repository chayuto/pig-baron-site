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
import { mkdir, writeFile, readFile } from 'node:fs/promises';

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
const ONLY = args.only ? String(args.only).split(',').map((s) => s.trim()) : null;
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
let routes = config.routes || [];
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
      const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      status = resp ? resp.status() : 0;
      if (SCROLL) {
        await page.evaluate(async () => {
          await new Promise((res) => {
            let y = 0;
            const step = () => {
              window.scrollBy(0, window.innerHeight);
              y += window.innerHeight;
              if (y < document.body.scrollHeight) setTimeout(step, 60);
              else { window.scrollTo(0, 0); setTimeout(res, 120); }
            };
            step();
          });
        });
      }
      if (WAIT) await page.waitForTimeout(WAIT);
      await page.screenshot({ path: file, fullPage: true });
    } catch (e) {
      pageErrors.push(`navigation/screenshot failed: ${String(e)}`);
    }

    const ok = status === 200 && consoleErrors.length === 0 && pageErrors.length === 0;
    if (!ok) failures++;
    report.push({ route: route.path, name: route.name, viewport: vp, status, file, consoleErrors, pageErrors, ok });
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
}
console.log(
  `\n${failures === 0 ? '✓ all clear' : `✗ ${failures} capture(s) with errors`} — read report.json + the PNGs to assess fidelity.\n`,
);
process.exit(failures === 0 ? 0 : 1);
