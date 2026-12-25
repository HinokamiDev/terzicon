// What can be imported from a set. The package.json of `terzicon` has the same list, and a test
// compares the two.

/** @param {string} root  where the set is, seen from its package.json: "." or "./dist" */
export function setExports(root) {
  const code = (file) => ({ types: `${root}/${file}.d.ts`, default: `${root}/${file}.js` });
  // Tools find Svelte components by the condition "svelte".
  const svelte = (file) => ({
    types: `${root}/${file}.d.ts`,
    svelte: `${root}/${file}.js`,
    default: `${root}/${file}.js`,
  });
  const file = (name) => [`./${name}`, `${root}/${name}`];
  return {
    '.': code('react/index'),
    './text': code('react/text'),
    './drawings': code('drawings/icons'),
    './drawings/text': code('drawings/text'),
    './element': code('element/index'),
    './vue': code('vue/index'),
    './vue/text': code('vue/text'),
    './svelte': svelte('svelte/index'),
    './svelte/text': svelte('svelte/text'),
    ...Object.fromEntries(
      ['terzicon.css', 'svg/*', 'sprite.svg', 'iconify.json', 'icons.json'].map(file),
    ),
    './package.json': './package.json',
  };
}

/** Each framework is optional: a project has one of them. */
export function peers() {
  const versions = { react: '>=17', svelte: '>=5', vue: '>=3.3' };
  return {
    peerDependencies: versions,
    peerDependenciesMeta: Object.fromEntries(
      Object.keys(versions).map((name) => [name, { optional: true }]),
    ),
  };
}
