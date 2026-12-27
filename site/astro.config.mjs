import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import llms from 'starlight-llms-txt';
import { sectors } from '../packages/terzicon/data/sectors.js';
import { drawingsPlugin } from './drawings-plugin.js';
import { texts } from './src/i18n.js';
import { project } from './src/project.js';
import { presets } from './src/preset-names.js';
import { typesetPage } from './src/typesetting.js';

const iconCount = fs.readdirSync(new URL('../icons/', import.meta.url)).length;

/** Stands in for the address of the site while project.js has none. It never reaches a page. */
const NO_ADDRESS = 'https://terzicon.example';

const filesIn = (dir, ending) =>
  fs
    .readdirSync(dir, { recursive: true })
    .filter((file) => ending.test(file))
    .map((file) => path.join(fileURLToPath(dir), file));

/** Decides line breaks in every finished page. */
const typesetting = {
  name: 'typesetting',
  hooks: {
    'astro:build:done': ({ dir }) => {
      for (const page of filesIn(dir, /\.html$/)) {
        fs.writeFileSync(page, typesetPage(fs.readFileSync(page, 'utf8')));
      }
    },
  },
};

/** Without an address every link stays inside the site, and there is no sitemap to announce. */
const addresses = {
  name: 'addresses',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (project.site) {
        const sitemap = new URL('sitemap-index.xml', project.site);
        fs.appendFileSync(new URL('robots.txt', dir), `Sitemap: ${sitemap}\n`);
        return;
      }
      for (const file of filesIn(dir, /\.(html|txt)$/)) {
        const text = fs.readFileSync(file, 'utf8');
        const clean = text.replace(/<link rel="sitemap"[^>]*>/, '').replaceAll(NO_ADDRESS, '');
        if (clean !== text) fs.writeFileSync(file, clean);
      }
      for (const file of filesIn(dir, /sitemap.*\.xml$/)) fs.rmSync(file);
    },
  },
};

/** The license of the repository, for the link at the bottom of every page. */
const license = {
  name: 'license',
  hooks: {
    'astro:build:done': ({ dir }) =>
      fs.copyFileSync(new URL('../LICENSE', import.meta.url), new URL('license.txt', dir)),
  },
};

/** Skia for the browser, with its license. Only the copy button of an icon page loads it. */
const skia = {
  name: 'skia',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const require = createRequire(new URL('../packages/terzicon/', import.meta.url));
      const source = path.dirname(require.resolve('pathkit-wasm/package.json'));
      const target = path.join(fileURLToPath(dir), 'skia');
      fs.mkdirSync(target, { recursive: true });
      for (const file of ['bin/pathkit.js', 'bin/pathkit.wasm', 'LICENSE']) {
        fs.copyFileSync(path.join(source, file), path.join(target, path.basename(file)));
      }
    },
  },
};

export default defineConfig({
  site: project.site || NO_ADDRESS,
  trailingSlash: 'always',
  telemetry: false,
  vite: { plugins: [drawingsPlugin()], server: { fs: { allow: ['..'] } } },
  integrations: [
    starlight({
      title: 'Terzicon',
      description: texts.en.description,
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' }, tr: { label: 'Türkçe', lang: 'tr' } },
      pagefind: false,
      disable404Route: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
      customCss: ['./src/styles/shared.css', './src/styles/docs.css'],
      credits: false,
      ...(project.repository
        ? { editLink: { baseUrl: `${project.repository}/edit/main/site/` } }
        : {}),
      markdown: { headingLinks: false },
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/icon-180.png' } },
        { tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
        ...(project.site
          ? [
              {
                tag: 'meta',
                attrs: { property: 'og:image', content: `${project.site}/share.png` },
              },
            ]
          : []),
      ],
      components: {
        ThemeProvider: './src/components/BrandStyle.astro',
        ThemeSelect: './src/components/BrandLink.astro',
        Footer: './src/components/DocsFooter.astro',
        Search: './src/components/SearchBox.astro',
        LanguageSelect: './src/components/LanguageLink.astro',
      },
      expressiveCode: {
        defaultProps: { frame: 'none' },
        themes: ['github-light', 'github-dark'],
        useStarlightUiThemeColors: true,
        styleOverrides: {
          borderRadius: 'var(--corner)',
          frames: { shadowColor: 'transparent' },
        },
      },
      sidebar: [
        {
          label: texts.en.docs,
          translations: { tr: texts.tr.docs },
          items: ['docs/install', 'docs/usage', 'docs/brand', 'docs/principles', 'docs/ai'],
        },
        {
          label: texts.en.icons,
          translations: { tr: texts.tr.icons },
          items: [
            { label: 'All icons', translations: { tr: 'Bütün ikonlar' }, link: '/icons/' },
            ...presets.map((key) => ({
              label: sectors[key].en,
              translations: { tr: sectors[key].tr },
              link: `/icons/?sector=${key}`,
            })),
            {
              label: texts.en.logos,
              translations: { tr: texts.tr.logos },
              link: '/icons/?sector=logos',
            },
          ],
        },
      ],
      plugins: [
        llms({
          projectName: 'Terzicon',
          description: `An open source icon set (${project.license} license) that takes on the color, corners and line weight of a brand: ${iconCount} icons, a command line tool, SVG and React.`,
          details:
            'Do not draw icons, take them from the set. Every icon with its name and meanings (English and Turkish): /icons.json. Setup and rules for AI tools: /docs/ai/ (English), /tr/docs/ai/ (Turkish).',
        }),
      ],
    }),
    typesetting,
    skia,
    license,
    addresses,
  ],
});
