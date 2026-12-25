// Puts together the npm package in dist/npm and packs it into dist/: npm run pack
//
// The source is many small files; the package is a few bundled ones, so that `npx terzicon` starts fast.
//   bin/terzicon.js     the command
//   lib/                its parts: measuring, drawing threads, and set-command.js, which is copied into
//                       every set so that the set can search and copy icons on its own
//   dist/               the brandless base set
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SOURCE = path.join(ROOT, 'packages/terzicon');
const OUT = path.join(ROOT, 'dist/npm');

/** In the repository load.js reads the icons and the logos; a bundle has to import every file by name. */
const allIcons = {
  name: 'all-icons',
  setup(esbuild) {
    esbuild.onLoad({ filter: /packages[\\/]draw[\\/]load\.js$/ }, () => {
      const names = fs
        .readdirSync(path.join(ROOT, 'icons'))
        .filter((file) => file.endsWith('.js'))
        .map((file) => file.slice(0, -3));
      const imports = names.map((name, i) => `import * as i${i} from '../../icons/${name}.js';`);
      const entries = names.map((name, i) => `${JSON.stringify(name)}: i${i}`);
      return {
        resolveDir: path.join(ROOT, 'packages/draw'),
        contents: `import { createLibrary } from './library.js';
import { logoModules } from './logos.js';
import logos from '../../logos/logos.json';
${imports.join('\n')}
export const loadIcons = async () => createLibrary({ ${entries.join(', ')}, ...logoModules(logos) });`,
      };
    });
  },
};

/** The formats for apps read a Swift, Java or C# file next to them. A bundle carries its text. */
const nativeSources = {
  name: 'native-sources',
  setup(esbuild) {
    const read = /fs\.readFileSync\(new URL\('([^']+)', import\.meta\.url\), 'utf8'\)/g;
    esbuild.onLoad({ filter: /packages[\\/][\w-]+[\\/]index\.js$/ }, ({ path: file }) => ({
      contents: fs
        .readFileSync(file, 'utf8')
        .replace(read, (_, name) =>
          JSON.stringify(fs.readFileSync(path.join(path.dirname(file), name), 'utf8')),
        ),
    }));
  },
};

const options = {
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  outdir: OUT,
  external: ['pathkit-wasm'],
  plugins: [allIcons, nativeSources],
  logLevel: 'warning',
};

if (!fs.existsSync(path.join(SOURCE, 'dist/icons.json'))) {
  console.error('Build the base set first: npm run build');
  process.exit(1);
}
fs.rmSync(OUT, { recursive: true, force: true });
await build({
  ...options,
  splitting: true,
  chunkNames: 'lib/[name]-[hash]',
  entryPoints: {
    'bin/terzicon': path.join(SOURCE, 'bin/terzicon.js'),
    'lib/draw-worker': path.join(SOURCE, 'src/set/draw-worker.js'),
  },
});
await build({
  ...options,
  entryPoints: { 'lib/set-command': path.join(SOURCE, 'src/cli/set-command.js') },
});

const copy = (from, to) =>
  fs.cpSync(from, path.join(OUT, to), {
    recursive: true,
    filter: (file) => path.basename(file) !== 'test',
  });
for (const runtime of ['set/drawings', 'set/react', '../../element', '../../vue', '../../svelte']) {
  copy(path.join(SOURCE, 'src', runtime), `lib/${path.basename(runtime)}`);
}
copy(path.join(SOURCE, 'dist'), 'dist');
copy(path.join(SOURCE, 'skill'), 'skill');
copy(path.join(SOURCE, 'package.json'), 'package.json');
for (const file of ['README.md', 'LICENSE', 'NOTICE']) copy(path.join(ROOT, file), file);

const [report] = JSON.parse(
  execFileSync('npm', ['pack', '--json', '--pack-destination', path.join(ROOT, 'dist')], {
    cwd: OUT,
    encoding: 'utf8',
    shell: process.platform === 'win32', // npm is a .cmd file there
    stdio: ['ignore', 'pipe', 'ignore'],
  }),
);
const megabytes = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
console.log(
  `dist/${report.filename}: ${report.entryCount} files, ${megabytes(report.size)} packed, ${megabytes(report.unpackedSize)} on disk`,
);
