// The React components are the reference for the other frameworks: with the same props every one of
// them has to write the same tags, attributes and paths.
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as icons from 'terzicon';
import * as text from 'terzicon/text';

/** [module, component, props]. For an IconButton `icon` is the name of a component. */
export const CASES = [
  ...[
    {},
    { size: 20 },
    { size: 16, selected: true },
    { size: '1em', badge: true },
    { selected: true, badge: true },
    { half: true },
    { title: 'Bag' },
    { 'aria-label': 'Bag' },
    { 'aria-labelledby': 'bag' },
    { id: 'bag', class: 'wide', 'data-test': 'x' },
    { animate: true },
    { animate: true, selected: true, badge: true },
  ].map((props) => ['icons', 'Cart', props]),
  ['icons', 'Star', { half: true }],
  ['icons', 'Star', { half: true, animate: true }],
  ['icons', 'Menu', { selected: true, animate: true }],
  ...[
    {},
    { weight: 610 },
    { weight: 900, selected: true },
    { title: 'Bag' },
    { class: 'wide' },
  ].map((props) => ['text', 'Cart', props]),
  ...[
    { icon: 'Cart' },
    { icon: 'Cart', lang: 'tr', size: 20, badge: true },
    { icon: 'Favorite', label: 'Save', selected: false },
    { icon: 'Favorite', label: 'Save', selected: true, animate: false },
  ].map((props) => ['icons', 'IconButton', props]),
];

const readStyle = (style) =>
  style
    .split(';')
    .map((rule) => rule.replace(/\s/g, ''))
    .filter(Boolean)
    .sort()
    .join(';');

/** Tags with their attributes in alphabetical order; comments and white space do not count. */
function normalize(html) {
  return [...html.replace(/<!--.*?-->/gs, '').matchAll(/<(\/?[a-z]+)([^>]*)>/g)]
    .filter(([, tag]) => tag !== '/path')
    .map(([, tag, attributes]) => {
      const list = [...attributes.matchAll(/([\w:-]+)="([^"]*)"/g)].map(
        ([, name, value]) => `${name}="${name === 'style' ? readStyle(value) : value}"`,
      );
      return [tag, ...list.sort()].join(' ');
    });
}

const react = { icons, text };

/**
 * @param {(module: string, component: string, props: object) => string | Promise<string>} render
 */
export async function assertSameAsReact(render) {
  for (const [module, component, props] of CASES) {
    const { class: className, icon, ...rest } = props;
    const expected = renderToStaticMarkup(
      createElement(react[module][component], {
        ...rest,
        ...(className ? { className } : {}),
        ...(icon ? { icon: icons[icon] } : {}),
      }),
    );
    const name = `${module} ${component} ${JSON.stringify(props)}`;
    assert.deepEqual(normalize(await render(module, component, props)), normalize(expected), name);
  }
}
