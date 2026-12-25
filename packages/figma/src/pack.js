// A set as one compressed block: that is how the plain set travels inside the plugin, and how Figma
// remembers the set that a person opened. Runs in Node and in the browser.
import { SET_FILES } from './read-set.js';

const through = async (data, stream) =>
  new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(stream)).arrayBuffer());

/** @param {Record<string, string>} files  contents of SET_FILES by name */
export const packFiles = (files) =>
  through(JSON.stringify(SET_FILES.map((name) => files[name])), new CompressionStream('gzip'));

/** @param {Uint8Array} bytes */
export async function unpackFiles(bytes) {
  const texts = JSON.parse(
    new TextDecoder().decode(await through(bytes, new DecompressionStream('gzip'))),
  );
  return Object.fromEntries(SET_FILES.map((name, i) => [name, texts[i]]));
}
