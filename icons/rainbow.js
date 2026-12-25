import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Rainbow', tr: 'Gökkuşağı' },
  topic: 'Weather and nature',
  sectors: ['baby', 'travel'],
  words: {
    en: ['colourful arc', 'after the rain'],
    tr: ['renk kuşağı', 'yağmur sonrası', 'renkli kemer'],
  },
  aliases: { sfSymbols: ['rainbow'] },
};

export function draw(p) {
  const r = [10 - p.weight / 2, ...(p.simple ? [4.6] : [6.2, 2.9])];
  return {
    lines: r.map(
      (a) =>
        `M${round(12 - a)} ${round(18.6 - capInset(p))}V17A${round(a)} ${round(a)} 0 0 1 ${round(12 + a)} 17V${round(18.6 - capInset(p))}`,
    ),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'colour options', 'all colours', 'colors in the sky', 'bow in the sky', 'pot of gold',
    'sun and rain', 'inclusive', 'kids room decor', 'stripes in an arch', 'after the storm',
    'bright and cheerful', 'seven colours', 'rainbow', 'colors', 'colorful', 'spectrum', 'arc',
    'pride', 'diversity', 'after rain', 'multicolor', 'weather', 'hope', 'colour arch', 'lgbt',
  ],
  tr: [
    'kuşak kuşak renkler', 'alkım', 'gökte renkli köprü', 'ucunda altın olan', 'güneşli yağmur',
    'her renkten var', 'renk renk', 'renk seçenekleri', 'iç içe yaylar', 'çocuk odası süsü',
    'eleğimsağma', 'anaokulu süsü', 'yağmur dindi', 'her şey güzel olacak', 'gökkuşağı',
    'yedi renk', 'renkli yay', 'rengarenk', 'ebemkuşağı', 'yağmurdan sonra', 'renkler',
    'renk yelpazesi', 'çeşitlilik', 'gurur', 'umut', 'hava durumu', 'renkli kavis', 'neşeli',
    'doğa olayı',
  ],
};
