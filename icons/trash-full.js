import { capInset, evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Trash full', tr: 'Dolu çöp' },
  topic: 'Status and actions',
  sectors: ['software', 'home'],
  words: {
    en: ['full bin', 'overflowing bin', 'garbage'],
    tr: ['dolu çöp kutusu', 'taşan çöp', 'çöp doldu'],
  },
};

export function draw(p) {
  const a = round(2.4 + capInset(p));
  const y = 9.2;
  return {
    // The bin of "delete" without its lid, and what no longer fits.
    body: [
      path(
        [
          [4.6, y, 0],
          [19.4, y, 0],
          [18.4, 22],
          [5.6, 22],
        ],
        p,
      ),
    ],
    lines: [
      `M${a} ${y}H${round(24 - a)}`,
      line(
        [
          [7, y],
          [5.8, 4.3],
          [11.6, 2.8],
          [13.2, y],
        ],
        evenRadius(p, 0.6),
      ),
    ],
    solid: [
      path(
        [
          [15.4, y, 0],
          [14.6, 5.4],
          [16.4, 4.4],
          [18.6, 5.6],
          [18.6, y, 0],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    details: [p.simple ? 'M12 13.4V17.8' : 'M9.9 13.2V18M14.1 13.2V18'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'take out the garbage', 'bin is full', 'deleted items', 'deleted files', 'bin with paper',
    'overflowing garbage', 'bin with items', 'rubbish piled up', 'waste', 'clean up storage',
    'bring back deleted file', 'litter', 'take the bins out', 'garbage day', 'too much rubbish',
    'full waste basket', 'empty the trash', 'bin with paper inside', 'full recycle bin',
    'deleted items inside', 'bin is overflowing', 'rubbish', 'waste collection',
    'clear deleted files', 'trash can with stuff',
  ],
  tr: [
    'çöp taştı', 'silinen dosyalar', 'silinen öğeler', 'içinde kağıt olan çöp', 'çöp birikti',
    'çöpü çıkar', 'silineni geri getir', 'atıklar', 'çöp günü', 'silinmiş dosya var', 'yer aç',
    'ağzına kadar dolu', 'çöp kovası dolu', 'çöp yığını', 'kağıt atıklar', 'çöpü boşalt',
    'çöpü dök', 'çöpten kağıt taşan', 'içi dolu kova', 'silinenler var', 'geri dönüşüm kutusu dolu',
    'çöp kovası', 'silinen dosyalar burada', 'kapağı kapanmayan çöp', 'çöp toplama',
    'çöpü boşaltmak',
  ],
};
