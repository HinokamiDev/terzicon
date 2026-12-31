// The code samples of an icon page. A framework gets a tab only when it is in this list, and
// checks/code.js runs its sample: no sample without a run, no framework here before its package works.
//
// `example` gets { name, component, label, states, language }, and `spelled` when the command wants
// another name: "umbrella+lock" makes "umbrella-lock". `nextToText` is optional.

/** The name that the docs use too, in the language of the page. */
const packageFor = (language) => (language === 'tr' ? 'terzicon-ornek' : 'terzicon-example');

/** One line for each thing an icon can show. `size` is the way a framework writes a number. */
const uses = ({ component, label, states }, size) => [
  `<${component} />`,
  ...(states.includes('selected') ? [`<${component} selected />`] : []),
  ...(states.includes('badge') ? [`<${component} badge />`] : []),
  `<${component} ${size}="20" title="${label}" />`,
];

const inTemplate = (lines) =>
  ['<template>', ...lines.map((line) => `  ${line}`), '</template>'].join('\n');

const inScript = (tag, line) => `<${tag}>\n  ${line}\n</script>\n`;

export const frameworks = [
  {
    id: 'react',
    label: 'React',
    language: 'jsx',
    example: (icon) =>
      [
        `import { ${icon.component} } from '${packageFor(icon.language)}';`,
        '',
        ...uses(icon, 'size').map((line) => line.replace('size="20"', 'size={20}')),
      ].join('\n'),
    nextToText: ({ component, label, language }) =>
      `import { ${component} } from '${packageFor(language)}/text';

<a href="#"><${component} weight={600} /> ${label}</a>`,
  },
  {
    id: 'vue',
    label: 'Vue',
    language: 'html',
    example: (icon) =>
      [
        `<script setup>\nimport { ${icon.component} } from '${packageFor(icon.language)}/vue';\n</script>\n`,
        inTemplate(uses(icon, ':size')),
      ].join('\n'),
    nextToText: ({ component, label, language }) =>
      [
        `<script setup>\nimport { ${component} } from '${packageFor(language)}/vue/text';\n</script>\n`,
        inTemplate([`<a href="#"><${component} :weight="600" /> ${label}</a>`]),
      ].join('\n'),
  },
  {
    id: 'svelte',
    label: 'Svelte',
    language: 'svelte',
    example: (icon) =>
      [
        inScript(
          'script',
          `import { ${icon.component} } from '${packageFor(icon.language)}/svelte';`,
        ),
        ...uses(icon, 'size').map((line) => line.replace('size="20"', 'size={20}')),
      ].join('\n'),
    nextToText: ({ component, label, language }) =>
      [
        inScript('script', `import { ${component} } from '${packageFor(language)}/svelte/text';`),
        `<a href="#"><${component} weight={600} /> ${label}</a>`,
      ].join('\n'),
  },
  {
    id: 'html',
    label: 'HTML',
    language: 'html',
    example: ({ name, spelled = name, label, states, language }) => {
      const icon = (attributes) => `<terzicon-icon name="${name}"${attributes}></terzicon-icon>`;
      return [
        `<!-- terzicon ${language === 'tr' ? 'al' : 'get'} ${spelled} ${language === 'tr' ? '--bicim' : '--format'} element -->`,
        '<script src="terzicon-icon.js" defer></script>',
        '',
        icon(''),
        ...(states.includes('selected') ? [icon(' selected')] : []),
        ...(states.includes('badge') ? [icon(' badge')] : []),
        icon(` size="20" title="${label}"`),
      ].join('\n');
    },
  },
];

/** The command that gives one icon. */
export const commandFor = (spelled, language) =>
  `npx terzicon ${language === 'tr' ? 'al' : 'get'} ${spelled}`;
