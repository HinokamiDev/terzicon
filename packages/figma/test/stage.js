// A page that stands in for Figma: it runs the built plugin with the imitation of Figma's API and shows
// its window in a frame. Bundled and opened by window.test.js.
/* global document, window, PLUGIN_CODE, PLUGIN_WINDOW */
import { createFakeFigma } from './fake-figma.js';

/** Figma puts its theme into the window, as a class and as colors. */
const DARK = `<style>:root{--figma-color-bg:#2c2c2c;--figma-color-bg-hover:#383838;
--figma-color-bg-secondary:#383838;--figma-color-text:#ffffff;--figma-color-text-secondary:#ffffffb2;
--figma-color-border:#444444}</style><script>document.documentElement.className='figma-dark'</script>`;

export function start({ saved = null, language, width = 380, dark = false } = {}) {
  const { figma, variables } = createFakeFigma();
  const frame = document.createElement('iframe');
  const memory = { set: saved, language };
  const listeners = {};
  const said = [];
  Object.assign(figma, {
    clientStorage: {
      getAsync: async (key) => memory[key],
      setAsync: async (key, value) => void (memory[key] = value),
      deleteAsync: async (key) => void delete memory[key],
    },
    commitUndo() {},
    on: (event, listener) => (listeners[event] = listener),
    showUI(html, { height }) {
      Object.assign(frame, {
        width,
        height,
        srcdoc: dark ? html.replace('<head>', `<head>${DARK}`) : html,
      });
      frame.style.border = 0;
      document.body.replaceChildren(frame);
    },
    ui: {
      onmessage: null,
      postMessage(message) {
        said.push(message.type);
        frame.contentWindow.postMessage({ pluginMessage: message }, '*');
      },
    },
  });
  window.onmessage = ({ data }) => {
    if (data.pluginMessage) figma.ui.onmessage(data.pluginMessage, { origin: 'null' });
    if (data.pluginDrop) {
      const { clientX, clientY, items } = data.pluginDrop;
      const place = { x: clientX, y: clientY, absoluteX: clientX, absoluteY: clientY };
      listeners.drop({ ...place, node: figma.currentPage, items, files: [] });
    }
  };
  new Function('figma', '__html__', PLUGIN_CODE)(figma, PLUGIN_WINDOW);

  const all = (selector) => [...frame.contentDocument.querySelectorAll(selector)];
  const one = (selector) => all(selector)[0];
  const sets = () =>
    figma.root.children.flatMap((page) =>
      page.findAllWithCriteria({
        types: ['COMPONENT_SET'],
        sharedPluginData: { namespace: 'terzicon', keys: ['icon'] },
      }),
    );
  return {
    figma,
    memory,
    said,
    variables,
    all,
    one,
    sets,
    text: (selector) => one(selector).textContent,
    names: () => all('.icon').map((icon) => icon.dataset.name),
    /** Waits until something is true. */
    async until(check, what) {
      for (let i = 0; i < 400; i++) {
        if (check()) return;
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
      throw new Error(`Waited too long for ${what || check}`);
    },
    change(selector, value) {
      const field = one(selector);
      field.value = value;
      const { Event } = frame.contentWindow;
      field.dispatchEvent(
        new Event(field.type === 'search' ? 'input' : 'change', { bubbles: true }),
      );
    },
    /** What a browser hands over when a person chooses a folder. */
    chooseFolder(files) {
      const input = one('#folder');
      const list = Object.entries(files).map(([path, content]) => {
        const file = new File([content], path.split('/').at(-1));
        Object.defineProperty(file, 'webkitRelativePath', { value: path });
        return file;
      });
      Object.defineProperty(input, 'files', { value: list, configurable: true });
      input.dispatchEvent(new Event('change'));
    },
  };
}
