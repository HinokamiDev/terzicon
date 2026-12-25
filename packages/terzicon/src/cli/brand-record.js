// brand.json: what was measured, what was chosen by hand, and which site it belongs to. The file is
// also the proof that a folder was made by this command and may be written again.
import fs from 'node:fs';
import path from 'node:path';
import { UsageError } from './arguments.js';

const FILE = 'brand.json';

/** People commit this file, so names, passwords and tokens in the address stay out of it. */
export function publicAddress(site) {
  const address = new URL(site);
  address.username = '';
  address.password = '';
  address.search = '';
  address.hash = '';
  return address.href;
}

const SECOND_LEVEL = /^(com|co|org|net|gov|edu|gen|web|ac|or|ne)$/;

/** Name of a brand from its address: www.shop.example.co.uk gives "example". */
export function nameFromHost(host) {
  if (/^[\d.]+$/.test(host) || !host.includes('.')) return host;
  const labels = host.split('.');
  const suffix = labels.at(-1).length === 2 && SECOND_LEVEL.test(labels.at(-2)) ? 2 : 1;
  return labels.at(-1 - suffix) || labels[0];
}

/** Letters and digits only, for folder and package names. "Çiçek" becomes "cicek". */
export const plainName = (text) =>
  text
    .toLowerCase()
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/[^a-z0-9]/g, '');

const isRecord = (value) =>
  !!(value?.site && value.brand?.typeface && Array.isArray(value.sectors));

/** The record of an earlier run, or null for a new or empty folder. Stops at any other folder. */
export function readRecord(folder, say) {
  if (!fs.existsSync(folder) || !fs.readdirSync(folder).length) return null;
  const file = path.join(folder, FILE);
  let record = null;
  try {
    record = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    if (error instanceof SyntaxError) throw new UsageError(say.unreadable(file), 1);
    if (error.code !== 'ENOENT') throw error;
  }
  if (!isRecord(record)) throw new UsageError(say.folderInUse(folder), 1);
  return record;
}

export const writeRecord = (folder, record) =>
  fs.writeFileSync(path.join(folder, FILE), JSON.stringify(record, null, 2) + '\n');
