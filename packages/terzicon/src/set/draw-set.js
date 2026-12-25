// Draws and flattens many icons at once, on several threads.
import os from 'node:os';
import { Worker } from 'node:worker_threads';

export const SIZES = [24, 20, 16];
/** From here on an icon is a picture: an app icon, a cover. Its line is lighter. */
export const DISPLAY = 48;
/** Marks the second color while drawing. Which color it is, is decided when the drawing is used. */
export const SECOND = '#fe0102';
const MOST_THREADS = 6;
const ICONS_PER_JOB = 12;

/**
 * @param {object} brand    from completeBrand
 * @param {string[]} names
 * @returns {Promise<object>} { cart: { default: { sizes: { 24: paths }, text: { 400: paths }, display: paths }, twoTone: { 24: paths } } }
 */
export async function drawSet(brand, names) {
  const jobs = [];
  for (let i = 0; i < names.length; i += ICONS_PER_JOB)
    jobs.push(names.slice(i, i + ICONS_PER_JOB));
  const threads = Math.min(jobs.length, MOST_THREADS, Math.max(1, os.availableParallelism() - 2));
  const drawings = {};

  const runThread = () =>
    new Promise((resolve, reject) => {
      const worker = new Worker(new URL('./draw-worker.js', import.meta.url), {
        workerData: { brand },
      });
      const next = () => worker.postMessage(jobs.shift() || null);
      worker.on('message', (result) => {
        if (result !== 'ready') Object.assign(drawings, result);
        next();
      });
      worker.on('error', reject);
      worker.on('exit', resolve);
    });
  await Promise.all(Array.from({ length: threads }, runThread));
  return drawings;
}
