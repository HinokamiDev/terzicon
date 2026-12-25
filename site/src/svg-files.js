// SVG files of icons for the brand of the visitor, made in the browser.
import { createFlattener } from '../../packages/terzicon/src/flatten/flatten.js';
import { fileName } from '../../packages/terzicon/src/set/svg-file.js';
import { statesOf, svgToCopy } from './look.js';
import LICENSE from '../../LICENSE?raw';

let flattener;
/** Loads Skia the first time that somebody needs it. */
export function loadFlattener() {
  flattener ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/skia/pathkit.js';
    script.onerror = reject;
    script.onload = () =>
      window
        .PathKitInit({ locateFile: () => '/skia/pathkit.wasm' })
        .then((skia) => resolve(createFlattener(skia)), reject);
    document.head.append(script);
  });
  flattener.catch(() => (flattener = null)); // the next click tries again
  return flattener;
}

/** It goes along with the files, as the license asks. */
export const license = { name: 'LICENSE.txt', text: LICENSE };

/** Every state of every icon: cart.svg, cart-selected.svg. `onStep` hears how many icons are done. */
export async function svgFiles(brand, names, onStep) {
  const { flatten } = await loadFlattener();
  const files = [];
  for (const [i, name] of names.entries()) {
    for (const state of statesOf(name)) {
      const text = svgToCopy(brand, name, flatten, { state });
      files.push({ name: `${fileName(name, state)}.svg`, text });
    }
    if (i % 12 === 0) {
      onStep?.(i);
      await new Promise((resolve) => setTimeout(resolve)); // lets the page breathe
    }
  }
  return files;
}

export function download(blob, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
