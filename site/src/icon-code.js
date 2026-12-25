// One icon as code that stands on its own: paste it into a project and it works, without the package.
// checks/code.js runs what this file writes.
const indent = (text, by) => text.replace(/^(?=.)/gm, ' '.repeat(by));

/** The SVG with one path on each line and attributes that every use needs. */
function parts(svg) {
  const [, attributes, content] = svg.match(/^<svg([^>]*)>(.*)<\/svg>$/s);
  return { attributes, content: content.replaceAll('/><', '/>\n<') };
}

const tag = ({ attributes, content }, extra) =>
  `<svg${attributes} aria-hidden="true"${extra}>\n${indent(content, 2)}\n</svg>`;

export const formats = {
  svg: { label: 'SVG', file: (icon) => `${icon.name}.svg`, write: ({ svg }) => svg },
  react: {
    label: 'React',
    file: (icon) => `${icon.component}.jsx`,
    write({ svg, component }) {
      const styled = svg.replace(
        /style="vertical-align:([^"]+)"/,
        "style={{ verticalAlign: '$1' }}",
      );
      const drawing = tag(parts(styled), ' {...props}');
      return `export function ${component}(props) {\n  return (\n${indent(drawing, 4)}\n  );\n}\n`;
    },
  },
  vue: {
    label: 'Vue',
    file: (icon) => `${icon.component}.vue`,
    write: ({ svg }) => `<template>\n${indent(tag(parts(svg), ''), 2)}\n</template>\n`,
  },
  svelte: {
    label: 'Svelte',
    file: (icon) => `${icon.component}.svelte`,
    write: ({ svg }) =>
      `<script>\n  let props = $props();\n</script>\n\n${tag(parts(svg), ' {...props}')}\n`,
  },
  html: {
    label: 'HTML',
    file: (icon) => `${icon.name}.html`,
    // On a page the line takes the color of the words around it: white on a dark button.
    write: ({ svg, ink }) =>
      `${tag(parts(svg.replaceAll(`fill="${ink}"`, 'fill="currentColor"')), '')}\n`,
  },
};
