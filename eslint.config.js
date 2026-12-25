import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['**/.claude/**', '**/dist/', '**/node_modules/', '**/.astro/', '.try-*/'] },
  js.configs.recommended,
  { rules: { 'no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_' }] } },
  { languageOptions: { globals: { ...globals.node } } },
  // These files also hold functions that run inside a page.
  {
    files: [
      'site/src/**',
      'site/checks/**',
      'packages/terzicon/src/measure/**',
      'packages/element/**',
      'examples/**',
      'tools/examples.js',
    ],
    languageOptions: { globals: globals.browser },
  },
];
