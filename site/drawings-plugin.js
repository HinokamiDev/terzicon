// Vite plugin for "virtual:drawings": the drawings of all icons without their words, which would
// only make the page heavier.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const NAME = 'virtual:drawings';
const ICONS = fileURLToPath(new URL('../icons/', import.meta.url));
const LIBRARY = fileURLToPath(new URL('../packages/draw/library.js', import.meta.url));
const LOGOS = fileURLToPath(new URL('../logos/logos.json', import.meta.url));
const LOGO_CODE = fileURLToPath(new URL('../packages/draw/logos.js', import.meta.url));
const PARTS = ['draw', 'mark', 'stands', 'options', 'variants'];

export function drawingsPlugin() {
  return {
    name: 'terzicon-drawings',
    resolveId: (id) => (id === NAME ? `\0${NAME}` : null),
    load(id) {
      if (id !== `\0${NAME}`) return null;
      const imports = [
        `import { createLibrary } from ${JSON.stringify(LIBRARY)};`,
        `import { drawLogos } from ${JSON.stringify(LOGO_CODE)};`,
      ];
      const entries = [];
      fs.readdirSync(ICONS).forEach((file, i) => {
        const source = fs.readFileSync(ICONS + file, 'utf8');
        const parts = PARTS.filter((part) =>
          new RegExp(`^export (?:const|function) ${part}\\b`, 'm').test(source),
        );
        const names = parts.map((part) => `${part} as ${part}${i}`);
        imports.push(`import { ${names.join(', ')} } from ${JSON.stringify(ICONS + file)};`);
        const fields = parts.map((part) => `${part}: ${part}${i}`);
        entries.push(`${JSON.stringify(file.slice(0, -3))}: { ${fields.join(', ')} }`);
      });
      const logos = JSON.parse(fs.readFileSync(LOGOS)).map(({ name, path, color }) => ({
        name,
        path,
        color,
      }));
      entries.push(`...drawLogos(${JSON.stringify(logos)})`);
      return `${imports.join('\n')}\nexport default createLibrary({ ${entries.join(',\n')} });`;
    },
  };
}
