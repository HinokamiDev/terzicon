// Formats that write a whole icon at once, with every state, size and text weight. Each one is a
// function that gets the set and answers with files.
import { androidFiles } from '../../../android/index.js';
import { flutterFiles } from '../../../flutter/index.js';
import { reactNativeFiles } from '../../../react-native/index.js';
import { swiftuiFiles } from '../../../swiftui/index.js';
import { uitoolkitFiles } from '../../../uitoolkit/index.js';
import { readExports } from '../set/read-exports.js';

export const PLATFORMS = {
  swiftui: swiftuiFiles,
  android: androidFiles,
  'react-native': reactNativeFiles,
  flutter: flutterFiles,
  uitoolkit: uitoolkitFiles,
};

/** Drawings of these icons, for the functions above: { sizes, text }, both by state. */
export function readDrawings(folder, icons) {
  const components = icons.map((icon) => icon.component);
  const [sizes, text] = ['icons', 'text'].map((file) => readExports(folder, file, components));
  const drawings = new Map(
    icons.map((icon, i) => [icon.name, { sizes: sizes[i].states, text: text[i].states }]),
  );
  return (icon) => drawings.get(icon.name);
}
