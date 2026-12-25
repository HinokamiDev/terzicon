// Reads every finished page: links, titles, descriptions, headings, ids, language pairs, whose the
// project is, and what machines read.
import fs from 'node:fs';
import path from 'node:path';
import { languageOf, translatedAddress } from '../src/i18n.js';
import { project } from '../src/project.js';

const DIST = path.join(import.meta.dirname, '../dist');
const LONGEST_DESCRIPTION = 165;
const problems = [];
const titles = new Map();

const pages = fs.readdirSync(DIST, { recursive: true }).filter((file) => file.endsWith('.html'));
const exists = (address) => {
  const file = path.join(DIST, decodeURIComponent(address));
  return fs.existsSync(file) && (fs.statSync(file).isFile() || fs.existsSync(`${file}/index.html`));
};
const withoutScripts = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '');

const iconCount = fs.readdirSync(path.join(import.meta.dirname, '../../icons')).length;
const logoCount = JSON.parse(
  fs.readFileSync(path.join(import.meta.dirname, '../../logos/logos.json')),
).length;

for (const file of pages) {
  const html = fs.readFileSync(path.join(DIST, file), 'utf8');
  const address = `/${file.replace(/index\.html$/, '')}`;
  const is404 = file.includes('404');
  const report = (text) => problems.push(`${address}: ${text}`);
  const visible = withoutScripts(html).replaceAll('\u00a0', ' ');

  const title = html.match(/<title>([^<]*)/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)/)?.[1];
  if (!title) report('no title');
  if (!is404) {
    if (!description) report('no description');
    if (description?.length > LONGEST_DESCRIPTION) report(`long description`);
    if (titles.has(title)) report(`same title as ${titles.get(title)}`);
    titles.set(title, address);
  }
  const headings = (html.match(/<h1[\s>]/g) || []).length;
  if (headings !== (is404 ? 2 : 1)) report(`${headings} h1`);
  if (!/<main/.test(html)) report('no main');
  if (!is404 && !/rel="canonical"/.test(html)) report('no canonical address');
  if (/\{\{|undefined|\[object/.test(visible)) report('an empty value on the page');

  const ids = [...visible.matchAll(/<[^>]*\sid="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((id) => !/^s?c?\d+_\d+$/.test(id));
  const repeated = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (repeated.length) report(`repeated id ${repeated[0]}`);

  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (!exists(link)) report(`broken link ${link}`);
  }
  // Whose this is, on every page
  const footer = html.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)?.[0] || '';
  for (const fact of [project.name, project.version, project.license, project.author]) {
    if (!footer.includes(fact)) report(`the footer does not say ${fact}`);
  }
  if (!footer.replace(/<[^>]+>/g, '').includes(`${project.name} ${project.version}. `)) {
    report('words in the footer stick together');
  }
  if (project.repository && !footer.includes(project.repository)) report('no link to the code');
  // The page of a logo links to its owner, who may be on GitHub.
  const ours = html.replace(/<p class="logo-owner"[\s\S]*?<\/p>/, '');
  if (!project.repository && /href="[^"]*github\.com/.test(ours)) report('a repository is linked');
  if (/<a[^>]*href=""/.test(visible)) report('an empty link');
  if (/\.example\b/.test(visible.match(/<head[\s\S]*?<\/head>/)?.[0])) {
    report('the head has a made-up address');
  }
  if (is404) continue;

  const language = languageOf(address);
  if (html.match(/<html[^>]*lang="(\w+)/)?.[1] !== language) report('wrong language');
  if (address === '/' || address === '/tr/') {
    const first = visible.match(/<h1[\s\S]*?class="map-take/)?.[0] || '';
    for (const fact of [iconCount.toLocaleString(language), project.license, project.author]) {
      if (!first.includes(fact)) report(`the first screen does not say ${fact}`);
    }
    if (!/<header[\s\S]{0,400}Terzicon/.test(visible)) report('no name at the top');
    const wall = visible.match(/<ul id="set"[\s\S]*?<\/ul>/)[0];
    const [items, links] = [/<li/g, /<li><a href="\/(tr\/)?icons\//g].map(
      (pattern) => (wall.match(pattern) || []).length,
    );
    if (!items || links !== items) report(`${items - links} icons on the wall lead nowhere`);
  }
  const pairs = [...html.matchAll(/<link rel="alternate" hreflang="([\w-]+)" href="([^"]+)"/g)];
  const other = language === 'tr' ? 'en' : 'tr';
  const pair = pairs.find(([, code]) => code === other)?.[2];
  if (!pair) report('no link to the other language');
  else if (new URL(pair, 'https://site.test').pathname !== translatedAddress(address)) {
    report(`wrong page in the other language: ${pair}`);
  }
  if (language === 'en') {
    const text = visible
      .replace(/<(style|svg)[\s\S]*?<\/\1>/g, ' ')
      .replace(/<a[^>]*lang="tr"[\s\S]*?<\/a>/g, ' ')
      .replace(/<option[\s\S]*?<\/option>/g, ' ');
    const turkish = text.match(/[^<>"]{0,24}[çğıöşüÇĞİÖŞÜ][^<>"]{0,24}/);
    if (turkish) report(`Turkish text: ${turkish[0].trim()}`);
  }
}

// What machines read
const read = (file) => fs.readFileSync(path.join(DIST, file), 'utf8');
const index = read('llms.txt');
if (!index.includes(`${iconCount} icons`)) problems.push('llms.txt: wrong number of icons');
for (const file of ['llms.txt', 'llms-full.txt', 'llms-small.txt', 'robots.txt']) {
  if (read(file).includes('terzicon.example')) problems.push(`${file}: a made-up address`);
}
for (const [, link] of index.matchAll(/\]\(([^)]+)\)/g)) {
  const { origin, pathname } = new URL(link, project.site || 'https://site.test');
  if (origin !== new URL(project.site || 'https://site.test').origin || !exists(pathname)) {
    problems.push(`llms.txt: broken link ${link}`);
  }
}
const listed = JSON.parse(read('icons.json')).icons.filter((icon) => !icon.variantOf).length;
if (listed !== iconCount + logoCount) {
  problems.push(`icons.json: ${listed} icons instead of ${iconCount} and ${logoCount} logos`);
}
if (exists('/sitemap-index.xml') !== !!project.site) problems.push('sitemap without an address');

for (const problem of [...new Set(problems)].slice(0, 30)) console.log(problem);
console.log(`${pages.length} pages; ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
