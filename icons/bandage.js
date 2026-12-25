import { circle, path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Bandage', tr: 'Yara bandı' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['plaster', 'band aid', 'wound', 'cut', 'dressing'],
    tr: ['yara', 'bant', 'kesik', 'ilk yardım malzemesi', 'pansuman'],
  },
  aliases: { sfSymbols: ['bandage'] },
};

export function draw(p) {
  return {
    body: [rotatePath(path(rect(7, 1.4, 10, 21.2, { radius: 4.6 }), p), 45)],
    details: [rotatePath('M7 8L17 8M7 16L17 16', 45)],
    dots: p.simple
      ? [circle(12, 12, 1.4)]
      : [
          [12, 10],
          [12, 14],
          [10, 12],
          [14, 12],
        ].map(([x, y]) => circle(x, y, 0.95)),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'i cut my finger', 'bleeding', 'scraped knee', 'blister from shoes', 'sticks on a wound',
    'sticky strip', 'adhesive bandage', 'sticking plaster', 'first aid kit', 'first aid supplies',
    'wound care', 'minor injury', 'small cut', 'scratch', 'gauze', 'boo boo', 'heal', 'healing',
    'patch', 'hotfix', 'quick fix',
  ],
  tr: [
    'elimi kestim', 'parmağım kesildi', 'kanıyor', 'dizim sıyrıldı', 'çocuk düştü',
    'ayağıma ayakkabı vurdu', 'yaraya yapıştırılan', 'ten rengi bant', 'çapraz bant',
    'delikli bant', 'yapışkan bant', 'yara örtüsü', 'yarayı kapat', 'plaster', 'flaster', 'sargı',
    'sargı bezi', 'gazlı bez', 'ilk yardım çantası', 'ecza dolabı', 'yara bakımı', 'sıyrık',
    'küçük yaralanma', 'iyileşme', 'düzeltme', 'yama',
  ],
};
