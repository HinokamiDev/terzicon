import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Tree', tr: 'Ağaç' },
  topic: 'Weather and nature',
  sectors: ['home', 'travel'],
  words: {
    en: ['forest', 'park', 'plant a tree', 'garden'],
    tr: ['orman', 'fidan', 'yeşil alan', 'bahçe'],
  },
  aliases: { sfSymbols: ['tree'] },
};

export function draw(p) {
  return {
    body: [circle(12, 9, 7)],
    details: ['M12 18V9.4M12 13.2L14.8 10.4'],
    lines: [`M12 15.4V${round(22 - capInset(p))}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'donate a tree', 'save the forest', 'trunk and leaves', 'environment', 'garden centre',
    'shade in the park', 'buy saplings', 'sapling', 'evergreen', 'eco', 'picnic spot',
    'carbon offset', 'tree', 'deciduous tree', 'forest', 'nature', 'green area', 'plant a tree',
    'oak', 'woods', 'greenery', 'garden', 'landscape', 'leafy tree',
  ],
  tr: [
    'ağaç dikelim', 'fidan bağışı', 'doğaya katkı', 'ormanı koru', 'gölgesinde oturulan',
    'gövdeli ve yapraklı', 'çınar', 'meşe', 'bahçeye ne dikilir', 'fidan satın al',
    'bahçe ürünleri', 'doğal yaşam', 'çevre', 'yeşillik', 'piknik yeri', 'yapraklı ağaç', 'ağaç',
    'yeşil ağaç', 'orman', 'park', 'doğa', 'ağaç dikmek', 'fidan', 'yuvarlak ağaç',
    'yaprak döken ağaç', 'yeşil alan', 'ağaçlandırma', 'bahçe', 'peyzaj', 'gölge veren',
  ],
};
