import { capInset, movePath, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Axe', tr: 'Balta' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['hatchet', 'ax', 'lumberjack', 'firewood'],
    tr: ['nacak', 'el baltası', 'oduncu', 'odun kesme'],
  },
};

/** Drawn upright, then turned, so that the handle fills the square. */
export function draw(p) {
  const c = capInset(p);
  const blade =
    'M14.4 3.4C11.4 4.2 8.4 3.2 6 0.8C2.4 5.2 2.4 11.6 6 16C8.4 13.6 11.4 12.6 14.4 13.4z';
  const turn = (data) => movePath(rotatePath(data, 45), -0.4, 1.7, 0.96);
  return {
    body: [turn(blade)],
    lines: [turn(`M14.2 ${round(0.4 + c)}L14.2 ${round(23.2 - c)}`)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chop', 'chop wood', 'woodcutting', 'cut down a tree', 'logging', 'split wood', 'split logs',
    'woodsman', 'camping axe', 'sharp tool with a handle', 'forestry', 'tree felling',
    'axe throwing', 'timber', 'bushcraft', 'need wood for the stove', 'get rid of a tree',
    'paul bunyan', 'blade on a wooden handle', 'tomahawk', 'viking weapon', 'fire axe',
    'battle axe', 'hardware store tool', 'tree removal service', 'cleave', 'sharpen the blade',
  ],
  tr: [
    'odun kırmak', 'ağaç kesmek', 'odun yarmak', 'kamp baltası', 'odunculuk', 'saplı keskin alet',
    'orman işi', 'balta girmemiş orman', 'kışlık odun', 'şömine odunu', 'kütük yarmak',
    'balta atma', 'baltayla kesmek', 'tomruk', 'ağaç kesimi', 'çift ağızlı balta',
    'sobaya odun lazım', 'bahçedeki ağacı devireceğim', 'sapı ağzı demir', 'oduncunun omzundaki',
    'nalbur aleti', 'tahra', 'keser gibi alet', 'satır gibi keskin', 'teber', 'viking silahı',
    'itfaiyeci baltası', 'odun kırma aleti', 'hırdavat', 'budama ve kesim hizmeti',
    'baltayı bilemek', 'savaş baltası',
  ],
};
