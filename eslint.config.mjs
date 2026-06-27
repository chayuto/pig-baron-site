// Flat ESLint config for the Pig Baron Astro site.
//
// Three surfaces, three global environments:
//   - .astro components: frontmatter is TS, the <script> blocks run in the browser.
//   - src/**/*.ts: build-time TypeScript (Node-ish, but no browser/Node globals needed).
//   - scripts + config: Node tooling that ALSO ships browser code inside
//     Playwright's page.evaluate(), so those files see both global sets.
//
// We lean on the recommended presets and only soften what would create noise
// without catching real bugs (unused vars prefixed with _ are intentional;
// empty catch blocks are a deliberate best-effort pattern in the harness).
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import globals from 'globals';

export default tseslint.config(
  {
    ignores: ['dist/', '.astro/', 'node_modules/', 'docs/', 'src/assets/'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    // Astro components and their client-side <script> blocks target the browser.
    files: ['**/*.astro'],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
  {
    // Node-side tooling: config files and the headless visual-check scripts.
    // The scripts pass functions into page.evaluate(), which execute in the
    // browser, so they legitimately reference both Node and browser globals.
    files: ['**/*.config.{js,mjs,cjs}', 'scripts/**', '**/skills/**/scripts/**'],
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
);
