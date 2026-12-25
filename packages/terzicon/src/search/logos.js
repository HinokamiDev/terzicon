// Logos are found by the name of their owner and by nothing else. They stay out of the word index of the
// icons: "express shipping" is about a parcel, not about American Express.
import { distance, normalize } from './language.js';

/** "react logo", "instagram ikonu": says what kind of thing is wanted, not which one. */
const KIND = /^(logo|logos|logosu|logolari|icon|ikon|ikonu|simgesi)$/;
const LOGO = /^(logo|logos|logosu|logolari)$/;

/** Companies people look for whose logo is not in the set. An icon that only sounds alike is no help. */
const MISSING = [
  ...[
    'LinkedIn',
    'Slack',
    'Amazon',
    'Microsoft',
    'Windows',
    'Adobe',
    'Photoshop',
    'Canva',
    'Medium',
  ],
  ...[
    'Trendyol',
    'Hepsiburada',
    'n11',
    'Getir',
    'Yemeksepeti',
    'Sahibinden',
    'troy',
    'iyzico',
    'THY',
  ],
  ...['Aras Kargo', 'Yurtiçi Kargo', 'MNG Kargo', 'Sürat Kargo', 'PTT Kargo', 'Pegasus', 'Papara'],
];
const missing = new Map(MISSING.map((name) => [normalize(name), name]));

/** Names that people mean the company by, although an icon has the word too: a visa is in a passport. */
const COMPANY_FIRST = new Set(['visa']);

const split = (text) => text.split(' ').filter(Boolean);

/** @param {object[]} icons  entries of icons.json, logos among them */
export function createLogoSearch(icons) {
  const plain = icons.filter(({ logo }) => !logo);
  const texts = (icon) => [icon.title.en, icon.title.tr, ...icon.words.en, ...icon.words.tr];
  const everyday = new Set(plain.flatMap(texts).flatMap((text) => split(normalize(text))));
  const taken = new Set(plain.flatMap(texts).map(normalize)); // "x" is the close icon first
  const names = icons
    .filter(({ logo }) => logo)
    .flatMap((icon) => {
      const own = [...icon.words.en, ...icon.words.tr].map(normalize).filter(Boolean);
      return [...new Set(own)].map((name) => ({
        icon,
        name,
        // "Zoom" and "Apple" are words of their own, "Instagram" can only be the logo.
        isDistinct: split(name).some((word) => !everyday.has(word)),
      }));
    });
  const iconsOf = (list) => [...new Set(list.map(({ icon }) => icon))];

  /** Puts the logos that a query names into the answer of the icon search. */
  return function withLogos(text, result, limit) {
    if (!names.length) return result;
    const words = split(normalize(text));
    const wanted = words.filter((word) => !KIND.test(word)).join(' ');
    if (!wanted) return result;
    const saysLogo = words.some((word) => LOGO.test(word));
    const answer = (first, last = [], rest = {}) => {
      const listed = new Set([...first, ...result.icons.slice(0, limit), ...last]);
      const kept = [...listed].slice(0, limit);
      return { ...result, icons: kept, ...rest };
    };
    const nothing = { icons: [], certain: false, likely: false, single: false, ambiguous: false };
    const found = {
      certain: true,
      likely: true,
      isWord: true,
      single: true,
      ambiguous: false,
      notDrawn: null,
    };

    if (missing.has(wanted) && (saysLogo || !taken.has(wanted))) {
      const name = missing.get(wanted);
      return { ...nothing, notDrawn: { en: `${name} logo`, tr: `${name} logosu` } };
    }
    const exact = names.filter(({ name }) => name === wanted);
    if (exact.length) {
      if (saysLogo || !taken.has(wanted) || COMPANY_FIRST.has(wanted)) {
        // Icons whose words only sound like the name of a company are of no use beside its logo.
        const isGuess = !result.certain && !result.ambiguous;
        return isGuess ? { ...found, icons: iconsOf(exact) } : answer(iconsOf(exact), [], found);
      }
      const [first, ...others] = result.icons;
      return { ...result, icons: [first, ...iconsOf(exact), ...others].slice(0, limit) };
    }
    const mentioned = names.filter(
      ({ name, isDistinct }) => (isDistinct || saysLogo) && ` ${wanted} `.includes(` ${name} `),
    );
    if (mentioned.length) {
      return answer(iconsOf(mentioned), [], { ...found, certain: saysLogo, single: false });
    }
    if (wanted.includes(' ') || wanted.length < 3) return result;
    // Half a name while somebody types, or a name with one wrong letter
    const close = names.filter(
      ({ name }) =>
        name.startsWith(wanted) || (wanted.length >= 5 && distance(wanted, name, 1) <= 1),
    );
    if (!close.length) return result;
    if (saysLogo || (!result.certain && !everyday.has(wanted))) {
      return answer(iconsOf(close), [], { notDrawn: null });
    }
    if (result.certain && everyday.has(wanted)) return result; // "gemi" is a ship, not Gemini
    const room = Math.max(1, limit - Math.min(3, close.length));
    return {
      ...result,
      icons: [...result.icons.slice(0, room), ...iconsOf(close)].slice(0, limit),
    };
  };
}
