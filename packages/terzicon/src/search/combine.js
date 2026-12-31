// Combinations in words: "umbrella+off", "umbrella off", "şemsiye kapalı". The search stays as it is.
// Only when it has no clear answer are the last words read as a sign.
import {
  INSIDE,
  describeCombination,
  insteadOf,
  parseCombination,
  suits,
} from '../../../draw/combine.js';
import { normalize } from './language.js';

const SIGN_WORDS = {
  off: 'off, disabled, turned off, switched off, crossed out, kapali, kapat, devre disi, yasak',
  plus: 'add new create ekle yeni olustur',
  minus: 'remove minus cikar eksilt azalt kaldir',
  cross: 'cancel canceled cancelled rejected iptal reddet reddedildi',
  check: 'done approved confirmed completed verified tamam tamamlandi onayli onaylandi onayla',
  lock: 'locked lock secure kilitli kilitle',
  search: 'find search ara bul',
  clock: 'pending scheduled history waiting bekliyor bekleyen zamanla gecmis',
  alert: 'problem error warning issue sorun sorunlu hata uyari',
  heart: 'favorite favourite liked favori favorilere',
  pencil: 'edit rename duzenle',
  down: 'download indir',
  swap: 'swap exchange', // not "change": "dil değiştir" is about the language
};
const PHRASES = Object.entries(SIGN_WORDS)
  .flatMap(([sign, words]) => words.split(/, | (?!.*, )/).map((phrase) => [phrase, sign]))
  .sort(([a], [b]) => b.length - a.length);

const MOST_WORDS = 4;

const answer = ({ icon, sign, inside = false }) => {
  const spelled = `${icon.name}+${sign}${inside ? `+${INSIDE}` : ''}`;
  const { name: title } = describeCombination({ title: icon.title, about: {}, sign, inside });
  return {
    name: spelled,
    title,
    base: icon,
    sign,
    inside,
    suits: suits(drawingOf(icon), sign, inside),
    instead: insteadOf(drawingOf(icon), sign),
  };
};
/** An icon with several drawings is judged by the first of them. */
const drawingOf = ({ name, variants }) => (variants ? `${name}-${variants[0]}` : name);

/** The drawn or added icon that a combination stands for, if the set has it. */
export const madeOf = ({ icons }, { base, sign, inside }) =>
  icons.find(
    (icon) =>
      icon.stands === `${base} ${sign}` ||
      (icon.sign === sign &&
        (icon.base === base ||
          (icon.variantOf ? false : `${icon.base}-${icon.baseVariant}` === base)) &&
        !!icon.inside === inside),
  );

/**
 * "camera+off" or "camera-off", spelled out.
 * @returns {{ icon: object } | { name: string, title: object, base: object, suits: boolean } | null}
 */
export function readCombination(set, text) {
  const wanted = parseCombination(
    text
      .trim()
      .toLowerCase()
      .replace(/\s*\+\s*/g, '+'),
  );
  if (!wanted) return null;
  const icon = madeOf(set, wanted);
  if (icon) return { icon };
  const isBase = ({ name }) => name === wanted.base;
  // An icon of another sector is not here, but a set can have it with a sign on it.
  const base = set.icons.find(isBase) || set.elsewhere?.find(isBase);
  if (!base || base.logo || base.sign || base.stands) return null;
  return answer({ icon: base, sign: wanted.sign, inside: wanted.inside });
}

/**
 * "şemsiye kapalı": a clear icon and a word for a sign. For questions that the search cannot answer.
 * With `result`, a sure answer of the search, it takes more: the exact name of that very icon and a sign.
 * "Bulut kapalı" is a crossed out cloud, although an overcast sky is called that as well.
 */
export function guessCombination(set, search, text, result) {
  const query = ` ${normalize(text)} `;
  if (query.trim().split(' ').length > MOST_WORDS) return null; // a story, not the name of a thing
  for (const [phrase, sign] of PHRASES) {
    if (!query.includes(` ${phrase} `)) continue;
    const rest = query.replace(` ${phrase} `, ' ').trim();
    if (!rest) continue;
    if (result?.certain) {
      const { title, sign: own } = result.icons[0];
      const isName = [title.en, title.tr].some((name) => normalize(name) === rest);
      if (!isName || own) continue;
    }
    const { icons, isWord } = search(rest, 1);
    const [base] = icons;
    if (!base || !isWord || base.logo || base.sign || base.stands || base.variantOf) continue;
    const icon = madeOf(set, { base: base.name, sign, inside: false });
    if (icon) return { icon };
    const found = answer({ icon: base, sign });
    if (found.suits) return found;
  }
  return null;
}
