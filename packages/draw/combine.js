// Icons made of two: "camera+off", "folder+plus". Nobody draws them and they are on no list. They come
// to be when somebody asks for one, with every state, size and font weight of a drawn icon.
//
//   camera+lock          the sign in a corner, the one that suits the icon better
//   camera+off           crossed out
//   folder+plus+inside   on the face of the icon instead of beside it: "into" and not "one more"
//
// Dashes work as well, the way other sets write it: camera-lock. In files the name has dashes.
import { FITS } from './fits.js';
import { signs } from './signs.js';

export const OFF = 'off';
export const INSIDE = 'inside';
export const SIGNS = [...Object.keys(signs), OFF];

/** Signs that are only lines can be drawn as small as the face of an icon asks for. */
export const FACE_SIGNS = ['plus', 'minus', 'cross', 'check'];

/** Other words for the signs, as people write them after a plus. */
const OTHER_NAMES = {
  add: 'plus',
  new: 'plus',
  remove: 'minus',
  x: 'cross',
  close: 'cross',
  ok: 'check',
  tick: 'check',
  slash: OFF,
  time: 'clock',
  edit: 'pencil',
  warning: 'alert',
  download: 'down',
  delivery: 'truck',
};

/** What the sign adds to the name of an icon. */
const SIGN_TITLES = {
  plus: { en: 'add', tr: 'ekle' },
  minus: { en: 'remove', tr: 'çıkar' },
  cross: { en: 'cancel', tr: 'iptal' },
  check: { en: 'done', tr: 'tamam' },
  arrow: { en: 'forward', tr: 'ilerle' },
  incoming: { en: 'incoming', tr: 'gelen' },
  outgoing: { en: 'outgoing', tr: 'giden' },
  down: { en: 'download', tr: 'indir' },
  swap: { en: 'swap', tr: 'değiştir' },
  truck: { en: 'delivery', tr: 'teslimat' },
  search: { en: 'search', tr: 'ara' },
  clock: { en: 'time', tr: 'zaman' },
  alert: { en: 'problem', tr: 'sorun' },
  lock: { en: 'locked', tr: 'kilitli' },
  heart: { en: 'favorite', tr: 'favori' },
  pencil: { en: 'edit', tr: 'düzenle' },
  off: { en: 'off', tr: 'kapalı' },
};
export const signTitle = (sign, language) => SIGN_TITLES[sign][language];

/**
 * Reads "camera+off", "camera-off" and "bank-with-check". Whether there is a camera is not known here.
 * @returns {{ base: string, sign: string, inside: boolean } | null}
 */
export function parseCombination(name) {
  const isInside = /[+-]inside$/.test(name);
  const rest = isInside ? name.slice(0, -INSIDE.length - 1) : name;
  const plus = rest.match(/^([a-z0-9-]+)\+([a-z]+)$/);
  if (plus) {
    const sign = SIGNS.includes(plus[2]) ? plus[2] : OTHER_NAMES[plus[2]];
    return sign ? { base: plus[1], sign, inside: isInside } : null;
  }
  const dash = rest.match(/^([a-z0-9-]+?)(?:-with)?-([a-z]+)$/);
  if (!dash || !SIGNS.includes(dash[2])) return null;
  return { base: dash[1], sign: dash[2], inside: isInside };
}

/** How an icon takes signs. What is null does not work for it, and `not` lists single signs. */
export const fitOf = (name) => ({ corner: 'bottom', slash: 'down', face: null, ...FITS[name] });

/** Whether an icon still says what it is with this sign. */
export function suits(name, sign, inside = false) {
  const { corner, slash, face, not } = fitOf(name);
  if (inside) return !!face && FACE_SIGNS.includes(sign);
  return !!(sign === OFF ? slash : corner && !not?.includes(sign));
}

/** Another way to say much the same, for an icon that a sign does not suit. */
export function insteadOf(name, sign) {
  const others = { off: ['cross', 'lock'], cross: [OFF], plus: [], minus: [OFF] }[sign] || [OFF];
  return others.find((other) => suits(name, other)) || null;
}

/** "Umbrella" with a slash is "Umbrella, off". */
export function titleOf(title, sign, inside, language) {
  const place = inside ? { en: ' inside', tr: ' içine' }[language] : '';
  const [before, after] = language === 'tr' ? [place, ''] : ['', place];
  return `${title},${before} ${signTitle(sign, language)}${after}`;
}

/** What the catalog knows about a combination. On the website icons come without words. */
export function describeCombination({ title, about, sign, inside }) {
  const say = (language) => title && titleOf(title[language], sign, inside, language);
  const name = { en: say('en'), tr: say('tr') };
  return {
    ...about,
    name,
    label: name,
    words: { en: [], tr: [] },
    aliases: undefined,
    hint: undefined,
  };
}
