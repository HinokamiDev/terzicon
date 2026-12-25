// The part of the plugin that runs inside Figma. The window (ui.js) reads the set and sends icons here,
// a few at a time, so that Figma can breathe and the person can stop.
/* global figma, __html__ */
import { createLibrary } from './library.js';

const SAVED_SET = 'set';
const LANGUAGE = 'language';
const library = createLibrary(figma);
const tell = (/** @type {object} */ message) => figma.ui.postMessage(message);

/** @type {Record<string, (message: any) => Promise<void>>} */
const actions = {
  async open() {
    const [saved, language] = await Promise.all(
      [SAVED_SET, LANGUAGE].map((key) => figma.clientStorage.getAsync(key)),
    );
    tell({ type: 'start', saved: saved || null, language });
    tell({ type: 'in-file', icons: await library.listIcons() });
  },
  /** The set that was opened last comes back the next time. Without bytes it is forgotten. */
  async remember({ bytes }) {
    if (bytes) await figma.clientStorage.setAsync(SAVED_SET, bytes);
    else await figma.clientStorage.deleteAsync(SAVED_SET);
  },
  async language({ language }) {
    await figma.clientStorage.setAsync(LANGUAGE, language);
  },
  async insert({ icon, options }) {
    const { instance } = await library.insertIcon(icon, options);
    figma.commitUndo();
    tell({ type: 'inserted', name: icon.name, instance });
  },
  async save({ icons, colors, last }) {
    const result = await library.saveIcons(icons, colors);
    if (last) figma.commitUndo();
    tell({ type: 'saved', ...result });
  },
};

// On the left, so that the window does not cover the middle, where icons appear.
const { bounds, zoom } = figma.viewport;
figma.showUI(__html__, {
  width: 380,
  height: 620,
  themeColors: true,
  ...(bounds ? { position: { x: bounds.x + 12 / zoom, y: bounds.y + 12 / zoom } } : {}),
});

figma.ui.onmessage = async (/** @type {any} */ message) => {
  try {
    await actions[message.type](message);
  } catch (error) {
    tell({ type: 'failed', action: message.type, detail: String(error) });
  }
};

figma.on('drop', ({ items, node, x, y, absoluteX, absoluteY }) => {
  const item = items.find(({ type }) => type === 'application/x-terzicon');
  if (!item) return true;
  const { icon, options } = JSON.parse(item.data);
  const drop = { parent: node, x, y, absoluteX, absoluteY };
  figma.ui.onmessage?.({ type: 'insert', icon, options: { ...options, drop } }, { origin: '' });
  return false;
});
