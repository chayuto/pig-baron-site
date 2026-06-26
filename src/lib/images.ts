/**
 * Local photography, optimised at build time.
 *
 * All photos are the client's own (downloaded from their WordPress media
 * library into src/assets/images). Astro + sharp convert them to WebP, size
 * them and hash them at build — nothing is fetched from a third party at
 * runtime, which is both the self-contained requirement and an SEO/perf win.
 *
 * Reference images by their bare filename (no extension), e.g. img('pbroast3').
 * The carousel/ subfolder and the root uploads are merged into one flat map;
 * a dimension suffix like "-300x234" is also aliased to its stem.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/**/*.{jpg,jpeg,png}',
  { eager: true },
);

const map: Record<string, ImageMetadata> = {};
for (const path in files) {
  const base = (path.split('/').pop() || '').replace(/\.(jpe?g|png)$/i, '');
  map[base] = files[path].default;
  // alias "melandaparkpig-300x234" -> "melandaparkpig"
  const stem = base.replace(/-\d+x\d+$/, '');
  if (stem !== base && !(stem in map)) map[stem] = files[path].default;
}

/** Resolve a local image by bare filename. Throws at build if missing. */
export function img(name: string): ImageMetadata {
  const m = map[name];
  if (!m) {
    throw new Error(
      `[images] unknown image "${name}". Available: ${Object.keys(map).sort().join(', ')}`,
    );
  }
  return m;
}

export const IMAGES = map;
