// Loads Skia in Node.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { createFlattener } from './flatten.js';

const require = createRequire(import.meta.url);
const EVENTS = ['uncaughtException', 'unhandledRejection'];

export async function loadFlattener() {
  const file = require.resolve('pathkit-wasm/bin/pathkit.js');
  const before = EVENTS.map((event) => process.listeners(event));
  const skia = await require(file)({ wasmBinary: fs.readFileSync(file.replace(/js$/, 'wasm')) });
  // The library takes over the error handlers of the whole process; give them back.
  EVENTS.forEach((event, i) => {
    for (const listener of process.listeners(event)) {
      if (!before[i].includes(listener)) process.off(event, listener);
    }
  });
  return createFlattener(skia);
}
