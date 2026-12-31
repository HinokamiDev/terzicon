// Runs the command line as a person would. Needs the base set: npm run build
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test, { after } from 'node:test';
import { fileURLToPath } from 'node:url';

const COMMAND = fileURLToPath(new URL('../bin/terzicon.js', import.meta.url));
const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-test-'));
after(() => fs.rmSync(folder, { recursive: true, force: true }));

function run(...args) {
  const env = { ...process.env, LANG: 'en_US.UTF-8', LC_ALL: '' };
  const result = spawnSync(process.execPath, [COMMAND, ...args], {
    cwd: folder,
    encoding: 'utf8',
    env,
  });
  return { code: result.status, out: result.stdout.trim(), error: result.stderr.trim() };
}
const read = (file) => fs.readFileSync(path.join(folder, file), 'utf8');
const TURKISH = /[çğıöşüÇĞİÖŞÜ]/;

test('search answers briefly', () => {
  const { code, out } = run('search', 'return a product, test drive, scorpion');
  assert.equal(code, 0);
  assert.equal(
    out,
    'return a product: return\ntest drive: test-drive\nscorpion: not drawn yet (closest spider)',
  );
  assert.ok(run('search', 'cart').out.length < 300);
});

test('both languages work, and each stays in its own', () => {
  assert.match(run('ara', 'kargom nerede').out, /^track-order {2}Sipariş takibi/);
  assert.match(run('ara', 'tavus kuşu').out, /henüz çizilmedi/);
  assert.match(run('search', 'peacock', '--lang', 'tr').out, /henüz çizilmedi/);
  for (const args of [
    ['help'],
    ['search', 'peacock'],
    ['search'],
    ['get'],
    ['get', 'peacock'],
    ['get', 'menu', '--state', 'selected'],
    ['get', 'cart', '--size', '7'],
    ['get', 'cart', '--nope'],
    ['adapt'],
    ['adapt', 'example.com'],
    ['adapt', 'example.com', '--sector', 'space'],
  ]) {
    const { out, error } = run(...args);
    assert.ok(out || error, args.join(' '));
    assert.doesNotMatch(out + error, TURKISH, args.join(' '));
  }
});

test('--help works after every command, in its language', () => {
  assert.match(run('get', '--help').out, /^Usage: terzicon/);
  assert.match(run('al', '--help').out, TURKISH);
});

test('mistakes get a short answer and exit code 2', () => {
  const typo = run('serach', 'cart');
  assert.equal(typo.code, 2);
  assert.match(typo.error, /Did you mean "search"\?/);
  assert.match(run('adapt', 'x.com', '--sector', 'fashion', '--corner', '9').error, /0 and 3.6/);
  assert.match(run('uyarla', 'x.com', '--sektor', 'moda', '--murekkep', 'red').error, /Renk/);
  assert.match(run('get', 'cart', '--size').error, /needs a value/);
});

test('get writes files, prints only their paths and never overwrites', () => {
  assert.equal(
    run('get', 'add to cart', 'test drive').out,
    'icons/add-to-cart.svg\nicons/test-drive.svg',
  );
  assert.equal(
    run('al', 'sepet', '--hal', 'secili', '--boy', '20').out,
    'icons/cart-selected-20.svg',
  );
  assert.match(read('icons/cart-selected-20.svg'), /width="20"/);
  fs.writeFileSync(path.join(folder, 'icons/test-drive.svg'), 'mine');
  assert.equal(run('get', 'test-drive').code, 1);
  assert.equal(read('icons/test-drive.svg'), 'mine');
  assert.equal(run('get', 'test-drive', '--overwrite').code, 0);
});

test('get has a drawing with a lighter line for pictures', () => {
  run('get', 'cart', '--size', '48', '--out', 'large');
  run('get', 'cart', '--out', 'usual');
  assert.match(read('large/cart-48.svg'), /width="48".*fill="currentColor" d="M/s);
  assert.notEqual(
    read('large/cart-48.svg').match(/ d="[^"]+/)[0],
    read('usual/cart.svg').match(/ d="[^"]+/)[0],
  );
});

test('two colors: the outline in ink, one part in the accent', () => {
  assert.match(run('get', 'podcast', '--state', 'two-tone').error, /--accent/);
  const { error } = run(
    ...['get', 'podcast', 'cloud', '--state', 'two-tone', '--size', '48', '--out', 'two'],
    ...['--color', '#231F20', '--accent', '#B11F24'],
  );
  assert.match(error, /one piece.*cloud/);
  const svg = read('two/podcast-two-tone-48.svg');
  assert.match(svg, /fill="#231F20"/);
  assert.match(svg, /fill="#B11F24"/);
  assert.doesNotMatch(read('two/cloud-two-tone-48.svg'), /#B11F24/);
  assert.match(run('al', 'podcast', '--hal', 'iki-renk', '--yazi', '400').error, /tek başına/);
});

test('get says when the icons are not in the style of the brand', () => {
  assert.match(run('get', 'cart', '--out', 'plain', '--color', '#231F20').error, /terzicon adapt/);
  assert.match(run('al', 'sepet', '--yer', 'markasiz').error, /terzicon uyarla/);
});

test('get knows other formats', () => {
  run('get', 'cart', '--color', '#00573f', '--out', 'green');
  assert.match(read('green/cart.svg'), /fill="#00573f"/);
  run('get', 'menu', '--format', 'unity', '--out', 'unity');
  assert.match(read('unity/menu.svg'), /fill-opacity="0".*#FFFFFF/s);
  run('get', 'chevron.right', '--format', 'react', '--out', 'react');
  assert.match(read('react/ChevronRight.jsx'), /export function ChevronRight\(props\)/);
  const next = run('get', 'cart', '--text', '610', '--out', 'text');
  assert.match(next.out, /SF Pro 600: width and height [\d.]+em/);
});

test('get puts chosen icons in one file for pages without a framework', () => {
  const names = ['cart', 'star'];
  const { out, error } = run('get', ...names, '--format', 'sprite', '--text', '400,610');
  assert.equal(out, 'icons/terzicon-sprite.svg');
  assert.match(error, /href="#cart-text-400"/);
  const ids = [...read(out).matchAll(/<symbol id="([^"]+)"/g)].map(([, id]) => id);
  for (const id of ['cart', 'cart-selected-badge-16', 'star-half-20', 'star-half-text-600']) {
    assert.ok(ids.includes(id), id);
  }
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => /^(cart|star)(-|$)/.test(id)));

  assert.equal(run('get', 'cart', '--format', 'element').out, 'icons/terzicon-icon.js');
  const script = read('icons/terzicon-icon.js');
  assert.doesNotMatch(script, /^(import|export) /m);
  assert.equal(script.match(/"name":"cart"/g).length, 1, 'text drawings only when asked for');
  assert.match(run('get', 'cart', '--format', 'element', '--size', '16').error, /one file/);
  assert.match(run('get', 'cart', '--text', '400,500').error, /between 100 and 900/);
});

test('an icon and a sign make a new icon', () => {
  const { code, out } = run('get', 'umbrella+off', 'folder+plus+inside', 'cart', '--out', 'made');
  assert.equal(code, 0);
  assert.match(out, /umbrella-off\.svg\n.*folder-plus-inside\.svg\n.*cart\.svg/);
  assert.match(read('made/umbrella-off.svg'), /^<svg[^>]*>(<path [^>]*\/>)+<\/svg>/);
  // What is drawn already comes as it is.
  assert.match(run('get', 'package+check', '--out', 'made').out, /delivered\.svg/);
  assert.match(run('get', 'folder-minus', '--format', 'react', '--out', 'made').out, /FolderMinus/);
});

test('a sign that ruins an icon is refused, with one that works', () => {
  const { code, error } = run('get', 'clock+off');
  assert.equal(code, 1);
  assert.match(error, /clock\+off: .* This works: clock\+cross/);
  assert.match(run('get', 'peacock+off').error, /No icon "peacock\+off"/);
  // One wrong name among several: the message is about that one only.
  const mixed = run('get', 'rain+off', 'folder+minus', 'reminder+off');
  assert.equal(mixed.code, 1);
  assert.match(mixed.error, /^No icon "reminder\+off"/);
  assert.doesNotMatch(mixed.error, /rain|folder\+minus/);
});

test('search offers a combination after its own answers', () => {
  assert.match(run('ara', 'şemsiye kapalı').out, /\numbrella\+off kurulabilir: npx terzicon get/);
  assert.match(run('search', 'umbrella+off').out, /^umbrella\+off can be made/);
  assert.doesNotMatch(run('ara', 'kamera kapalı').out, /kurulabilir/); // drawn: camera-off
  // An overcast sky is "kapalı" too, but this is the name of an icon and a sign.
  assert.match(run('ara', 'bulut kapalı').out, /cloud\+off kurulabilir/);
  assert.doesNotMatch(run('ara', 'dil değiştir').out, /kurulabilir/);
  assert.match(run('search', 'camera+off').out, /^camera-off /);
  const [{ combine, icons }] = JSON.parse(run('search', 'umbrella+off', '--json').out);
  assert.equal(combine.name, 'umbrella+off');
  assert.deepEqual(icons, []);
});

test('--json is for programs', () => {
  const [answer] = JSON.parse(run('search', 'home', '--json').out);
  assert.equal(answer.icons[0].component, 'Home');
  assert.equal(answer.certain, true);
  assert.ok(JSON.parse(run('list', '--json').out).length > 600);
});

test('skill writes instructions, in the language of the command', () => {
  assert.equal(run('skill').out, '.claude/skills/terzicon/SKILL.md');
  assert.match(read('.claude/skills/terzicon/SKILL.md'), /npx terzicon adapt/);
  assert.equal(run('beceri').code, 1, 'leaves a different file alone');
});

test('--version', () => {
  assert.match(run('--version').out, /^\d+\.\d+\.\d+$/);
});
