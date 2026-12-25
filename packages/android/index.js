// Android: vector drawables, and a span that puts an icon next to text.
//
// The line has the text color of the theme, so it turns white in a dark theme. The other colors are
// resources that an app can replace. `terzicon_cart` switches to the selected drawing on its own when
// its view is selected or checked.
import fs from 'node:fs';

const SPAN = fs.readFileSync(new URL('./TerziconSpan.java', import.meta.url), 'utf8');

const COLORS = {
  i: '?android:attr/textColorPrimary',
  a: '@color/terzicon_accent',
  s: '@color/terzicon_secondary',
  t: '@color/terzicon_tint',
};

const XML = '<?xml version="1.0" encoding="utf-8"?>\n';
const NAMESPACE = 'xmlns:android="http://schemas.android.com/apk/res/android"';
const drawable = (name, content) => [`res/drawable/${name}.xml`, XML + content];

/** The base set has no colors of its own. There, everything takes the color of the text. */
const colorOf = (role, colors) => (/^#/.test(colors[role]) ? COLORS[role] : COLORS.i);

function vector({ paths, size, colors, mirrored }) {
  const attributes = [
    NAMESPACE,
    `android:width="${size}dp"`,
    `android:height="${size}dp"`,
    'android:viewportWidth="24"',
    'android:viewportHeight="24"',
    ...(mirrored ? ['android:autoMirrored="true"'] : []),
  ];
  const shapes = paths.map(
    ([role, data]) =>
      `    <path\n        android:fillColor="${colorOf(role, colors)}"\n        android:pathData="${data}" />\n`,
  );
  return `<vector ${attributes.join('\n    ')}>\n${shapes.join('')}</vector>\n`;
}

/** One drawable that contains others: a selector or a level list. */
const group = (tag, items) =>
  `<${tag} ${NAMESPACE}>\n${items
    .map(([name, condition]) => `    <item ${condition}android:drawable="@drawable/${name}" />\n`)
    .join('')}</${tag}>\n`;

const selector = (normal, selected) =>
  group('selector', [
    [selected, 'android:state_selected="true" '],
    [selected, 'android:state_checked="true" '],
    [normal, ''],
  ]);

/** The level is the weight of the text. Each drawing serves up to the middle of the next weight. */
const byWeight = (name, weights) =>
  group(
    'level-list',
    weights.map((weight, i) => {
      const last = i === weights.length - 1 ? 1000 : Math.floor((weight + weights[i + 1]) / 2);
      return [`${name}_${weight}`, `android:maxLevel="${last}" `];
    }),
  );

/** States that turn into another one when their view is selected. */
const SELECTED = { default: 'selected', badge: 'selected-badge' };

function iconFiles(icon, { sizes, text }, set) {
  const nameOf = (state) =>
    ['terzicon', icon.name, ...(state === 'default' ? [] : [state])].join('_').replaceAll('-', '_');
  const shape = (paths, size) =>
    vector({ paths, size, colors: set.colors, mirrored: icon.mirrorInRtl });
  return Object.entries(sizes).flatMap(([state, drawings]) => {
    const name = nameOf(state);
    const selected = sizes[SELECTED[state]] && nameOf(SELECTED[state]);
    const alone = set.sizes.flatMap((size) => {
      const suffix = size === 24 ? '' : `_${size}`;
      const drawing = shape(drawings[size], size);
      if (!selected) return [drawable(name + suffix, drawing)];
      const normal = `${name}_normal${suffix}`;
      return [
        drawable(normal, drawing),
        drawable(name + suffix, selector(normal, selected + suffix)),
      ];
    });
    const weights = Object.keys(text[state]).map(Number);
    return [
      ...alone,
      ...weights.map((weight) =>
        drawable(`${name}_text_${weight}`, shape(text[state][weight], 24)),
      ),
      drawable(`${name}_text`, byWeight(`${name}_text`, weights)),
    ];
  });
}

const span = ({ em, align }) =>
  SPAN.replace(/SIZE = [^;]+/, `SIZE = ${em}f`).replace(/ALIGN = [^;]+/, `ALIGN = ${align}f`);

function colorFiles(colors) {
  const lines = Object.entries(COLORS)
    .filter(([role]) => role !== 'i' && /^#/.test(colors[role] || ''))
    .map(([role, name]) => `    <color name="${name.split('/')[1]}">${colors[role]}</color>\n`);
  if (!lines.length) return [];
  return [['res/values/terzicon.xml', `${XML}<resources>\n${lines.join('')}</resources>\n`]];
}

/** Files for these icons, as [path, content]. The folder is the source folder of an app: src/main. */
export function androidFiles({ set, icons, drawingsOf }) {
  return [
    ['java/terzicon/TerziconSpan.java', span(set.text)],
    ...colorFiles(set.colors),
    ...icons.flatMap((icon) => iconFiles(icon, drawingsOf(icon), set)),
  ];
}
