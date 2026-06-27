#!/usr/bin/env node
/**
 * Headless interaction smoke-test for pig-baron-site.
 *
 * Screenshots prove pages *render*; this proves the client-side JS *works* —
 * the FAQ accordion, gallery lightbox, the quote form's submit→success swap,
 * and the mobile nav toggle. These are the bugs a static build and a screenshot
 * both miss (e.g. a form that sets `hidden` but stays visible because a CSS
 * `display` rule overrides it). Asserts on real DOM/computed state, prints a
 * pass/fail summary + report.json, and exits non-zero on any failure.
 *
 * Usage:  node scripts/interaction-check.mjs [--base=http://localhost:4321] [--out=/tmp/pb-interaction]
 *
 * Requires Playwright: `npm i -D playwright && npx playwright install chromium`
 */
import { resolve, join } from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)(?:=(.*))?$/);
    return m ? [m[1], m[2] ?? true] : [a, true];
  }),
);
const BASE = (args.base || 'http://localhost:4321').replace(/\/$/, '');
const OUT = resolve(args.out || '/tmp/pb-interaction');

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error(
    '\n✗ Playwright not installed. Run: npm i -D playwright && npx playwright install chromium\n',
  );
  process.exit(2);
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const results = [];

/** Run one named check; record pass/fail + detail; never throw out. */
async function check(name, viewport, fn) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const consoleErrors = [];
  page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
  page.on('pageerror', (e) => consoleErrors.push(String(e)));
  let ok = false;
  let detail;
  try {
    detail = (await fn(page)) ?? '';
    ok = true;
  } catch (e) {
    detail = String(e && e.message ? e.message : e);
  }
  if (consoleErrors.length) {
    ok = false;
    detail += ` | console errors: ${consoleErrors.slice(0, 3).join('; ')}`;
  }
  results.push({ name, ok, detail });
  await ctx.close();
}

const assert = (cond, msg) => {
  if (!cond) throw new Error(msg);
};

// ---- FAQ accordion ----
await check(
  'FAQ accordion: one-at-a-time, first open on load',
  { width: 1280, height: 900 },
  async (page) => {
    await page.goto(`${BASE}/faq/`, { waitUntil: 'domcontentloaded' });
    const items = page.locator('[data-faq]');
    assert((await items.count()) >= 3, 'expected >=3 FAQ items');
    assert(
      await items.nth(0).evaluate((el) => el.classList.contains('is-open')),
      'first item should be open on load',
    );
    await items.nth(1).locator('[data-faq-toggle]').click();
    assert(
      await items.nth(1).evaluate((el) => el.classList.contains('is-open')),
      'clicked item should open',
    );
    assert(
      !(await items.nth(0).evaluate((el) => el.classList.contains('is-open'))),
      'previously-open item should close',
    );
    await items.nth(1).locator('[data-faq-toggle]').click();
    assert(
      !(await items.nth(1).evaluate((el) => el.classList.contains('is-open'))),
      'clicking open item should close it',
    );
    return 'open/switch/close all correct';
  },
);

// ---- Gallery lightbox ----
await check(
  'Gallery lightbox: open / advance / close',
  { width: 1280, height: 900 },
  async (page) => {
    await page.goto(`${BASE}/gallery/`, { waitUntil: 'domcontentloaded' });
    const lb = page.locator('[data-lightbox]');
    assert(await lb.evaluate((el) => el.hidden), 'lightbox should start hidden');
    await page.locator('[data-gallery-item]').first().click();
    assert(!(await lb.evaluate((el) => el.hidden)), 'lightbox should open on thumbnail click');
    const c1 = await page.locator('[data-lb-counter]').textContent();
    await page.locator('[data-lb-next]').click();
    const c2 = await page.locator('[data-lb-counter]').textContent();
    assert(c1 !== c2, `counter should advance (was "${c1}", now "${c2}")`);
    await page.locator('[data-lb-close]').click();
    assert(await lb.evaluate((el) => el.hidden), 'lightbox should close');
    return `open, ${c1?.trim()} → ${c2?.trim()}, close`;
  },
);

// ---- Quote form submit → success swap (catches the hidden-but-visible bug) ----
await check(
  'Quote form: validation + submit hides form, shows success',
  { width: 1280, height: 900 },
  async (page) => {
    await page.goto(`${BASE}/contact/`, { waitUntil: 'domcontentloaded' });
    const form = page.locator('[data-form]').first();
    const success = page.locator('[data-success]').first();
    // empty submit → inline errors
    await form.locator('button[type="submit"]').click();
    assert(
      !(await page
        .locator('[data-error="name"]')
        .first()
        .evaluate((el) => el.hidden)),
      'empty submit should show name error',
    );
    assert(
      !(await page
        .locator('[data-error="email"]')
        .first()
        .evaluate((el) => el.hidden)),
      'empty submit should show email error',
    );
    // valid submit → form hidden (by COMPUTED display, not just the attribute), success shown
    await form.locator('[name="name"]').fill('Test Guest');
    await form.locator('[name="email"]').fill('test@example.com');
    await form.locator('button[type="submit"]').click();
    await page.waitForTimeout(150);
    const formDisplay = await form.evaluate((el) => getComputedStyle(el).display);
    assert(
      formDisplay === 'none',
      `form should be hidden after submit but computed display is "${formDisplay}"`,
    );
    assert(
      !(await success.evaluate((el) => el.hidden)),
      'success panel should be visible after submit',
    );
    return 'errors on empty; form hidden + success shown on valid submit';
  },
);

// ---- Mobile nav toggle ----
await check(
  'Mobile nav: hamburger toggles the menu open',
  { width: 390, height: 844 },
  async (page) => {
    await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
    const header = page.locator('[data-header]');
    const toggle = page.locator('[data-nav-toggle]');
    assert(await toggle.isVisible(), 'hamburger should be visible at mobile width');
    assert(
      !(await header.evaluate((el) => el.classList.contains('nav-open'))),
      'nav should start closed',
    );
    await toggle.click();
    assert(
      await header.evaluate((el) => el.classList.contains('nav-open')),
      'nav should open on toggle click',
    );
    return 'hamburger visible; toggles nav-open';
  },
);

await browser.close();
await writeFile(join(OUT, 'report.json'), JSON.stringify(results, null, 2));

const failed = results.filter((r) => !r.ok).length;
console.log(`\nInteraction check — ${BASE}\n`);
for (const r of results) console.log(`  ${r.ok ? '✓' : '✗'} ${r.name}\n      ${r.detail}`);
console.log(
  `\n${failed === 0 ? '✓ all interactions pass' : `✗ ${failed} interaction(s) failed`}\n`,
);
process.exit(failed === 0 ? 0 : 1);
