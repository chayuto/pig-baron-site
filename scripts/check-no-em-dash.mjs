#!/usr/bin/env node
/**
 * check-no-em-dash.mjs - keep em-dash "AI slop" out of the repo.
 *
 * The em-dash (U+2014, the long dash) is a tell-tale sign of machine-written
 * prose, and we keep it out of the project entirely: visible site copy AND
 * internal code, comments and docs. This script scans every text file and
 * exits non-zero if it finds one, so CI can gate it.
 *
 * Run with --fix to rewrite each em-dash to a plain hyphen-minus ('-'). Because
 * a dash is conventionally written with surrounding spaces, a spaced em-dash
 * collapses to a spaced hyphen, and a standalone placeholder em-dash (e.g.
 * `price: '<em-dash>'`) collapses to a single '-'; both read naturally.
 *
 * En-dashes (U+2013) are deliberately NOT touched: numeric ranges like
 * "18-20kg" written with an en-dash are correct typography, not slop.
 *
 * It matches the dash by its U+2014 code point, never the literal glyph,
 * so the check never flags itself.
 *
 * Usage:
 *   node scripts/check-no-em-dash.mjs          # check; exit 1 if any found
 *   node scripts/check-no-em-dash.mjs --fix    # rewrite em-dash -> '-'
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, relative, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// U+2014 em-dash, built from its code point so this file stays glyph-free.
const EM_DASH = String.fromCharCode(0x2014);
const EM_DASH_RE = new RegExp(EM_DASH, 'g');

const FIX = process.argv.slice(2).includes('--fix');

// Repo root is the parent of this scripts/ dir, so the scan covers the whole
// project no matter where the command is run from.
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// Generated output and the VCS dir: nothing here is hand-authored.
const IGNORE_DIRS = new Set(['node_modules', 'dist', '.astro', '.git']);
// Generated or machine-managed single files.
const SKIP_FILES = new Set(['package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', '.DS_Store']);
// Binary assets (fonts, images, archives) - reading them as text is pointless.
const BINARY_EXT = new Set([
  '.woff2',
  '.woff',
  '.ttf',
  '.otf',
  '.eot',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.avif',
  '.gif',
  '.ico',
  '.pdf',
  '.zip',
  '.gz',
  '.mp4',
  '.webm',
  '.mp3',
  '.wav',
]);

async function walk(dir, files = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!IGNORE_DIRS.has(entry.name)) await walk(full, files);
    } else if (entry.isFile()) {
      if (SKIP_FILES.has(entry.name)) continue;
      if (BINARY_EXT.has(extname(entry.name).toLowerCase())) continue;
      files.push(full);
    }
  }
  return files;
}

const files = await walk(ROOT);
let total = 0;
const offenders = [];

for (const file of files) {
  let text;
  try {
    text = await readFile(file, 'utf8');
  } catch {
    continue; // unreadable / not text - skip
  }
  if (!text.includes(EM_DASH)) continue;

  const count = (text.match(EM_DASH_RE) || []).length;
  total += count;
  const rel = relative(ROOT, file);

  if (FIX) {
    await writeFile(file, text.replace(EM_DASH_RE, '-'));
    offenders.push({ rel, count });
    continue;
  }

  // Check mode: report every line:col so the failure is actionable.
  text.split('\n').forEach((line, i) => {
    let idx = line.indexOf(EM_DASH);
    while (idx !== -1) {
      console.log(`  ${rel}:${i + 1}:${idx + 1}`);
      idx = line.indexOf(EM_DASH, idx + 1);
    }
  });
  offenders.push({ rel, count });
}

if (FIX) {
  if (total === 0) {
    console.log('No em-dashes found - nothing to fix.');
  } else {
    console.log(`\nReplaced ${total} em-dash(es) with '-' across ${offenders.length} file(s):`);
    for (const { rel, count } of offenders.sort((a, b) => b.count - a.count)) {
      console.log(`  ${String(count).padStart(4)}  ${rel}`);
    }
  }
  process.exit(0);
}

if (total === 0) {
  console.log('✓ No em-dashes (U+2014) found.\n');
  process.exit(0);
}

console.error(
  `\n✗ Found ${total} em-dash(es) (U+2014) in ${offenders.length} file(s).\n` +
    `  The em-dash reads as AI-generated "slop"; use a plain hyphen '-' instead.\n` +
    `  Auto-fix:  npm run lint:prose:fix\n`,
);
process.exit(1);
