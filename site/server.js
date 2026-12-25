// Serves the finished site and measures addresses, on this computer only: node server.js [8571]
// With --published it only serves the files, like the host of the public site.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';
import { findBrowser } from '../packages/terzicon/src/measure/browser.js';
import { measureForSite } from './measure.js';

const DIST = path.join(import.meta.dirname, 'dist');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
};
const LONGEST_REQUEST = 2000;
const port = Number(process.argv[2]) || 8571;

// The files know nothing about this server. It marks the pages it serves, and only then they show
// the address box. So a page without a measuring server never offers to measure.
const canMeasure = !process.argv.includes('--published') && !!findBrowser();
const prepare = (file) => {
  const content = fs.readFileSync(file);
  if (!canMeasure || path.extname(file) !== '.html') return content;
  return content.toString().replace('<html ', '<html data-measure ');
};

async function readBody(request) {
  let body = '';
  for await (const chunk of request) {
    body += chunk;
    if (body.length > LONGEST_REQUEST) return null;
  }
  return body;
}

async function answerMeasure(request, send) {
  const body = await readBody(request);
  if (body === null) return send(413, 'text/plain', '');
  try {
    const { address } = JSON.parse(body);
    return send(200, TYPES['.json'], JSON.stringify(await measureForSite(String(address || ''))));
  } catch (error) {
    console.error(error.message);
    const known = ['address', 'bot-check'].includes(error.code) ? error.code : 'failed';
    return send(422, TYPES['.json'], JSON.stringify({ error: known }));
  }
}

const server = http.createServer(async (request, response) => {
  const send = (status, type, body) => {
    const zip = /text|json|xml/.test(type) && /gzip/.test(request.headers['accept-encoding'] || '');
    response.writeHead(status, {
      'content-type': type,
      'cache-control': 'no-store',
      ...(zip ? { 'content-encoding': 'gzip' } : {}),
    });
    response.end(zip ? zlib.gzipSync(body) : body);
  };
  // Another website must not be able to reach this server through a name that points here.
  if (![`127.0.0.1:${port}`, `localhost:${port}`].includes(request.headers.host)) {
    return send(403, 'text/plain', '');
  }
  const { pathname } = new URL(request.url, 'http://localhost');
  if (canMeasure && pathname === '/measure' && request.method === 'POST')
    return answerMeasure(request, send);

  let file = path.join(DIST, decodeURIComponent(pathname));
  if (!file.startsWith(DIST)) return send(403, 'text/plain', '');
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  const exists = fs.existsSync(file);
  if (!exists) file = path.join(DIST, '404.html');
  const type = TYPES[path.extname(file)] || 'application/octet-stream';
  return send(exists ? 200 : 404, type, prepare(file));
});

server.listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`));
