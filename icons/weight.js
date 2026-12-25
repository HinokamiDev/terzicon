import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Weight', tr: 'Ağırlık' },
  topic: 'Vans and cargo',
  sectors: ['automotive', 'logistics'],
  words: { en: ['payload', 'load capacity'], tr: ['yük kapasitesi', 'taşıma kapasitesi', 'tonaj'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [6.6, 8.6],
          [17.4, 8.6],
          [21.4, 21.6],
          [2.6, 21.6],
        ],
        p,
      ),
    ],
    lines: [circle(12, 5.6, round(3.6 - p.weight / 2))],
    details: p.simple ? [] : ['M8.6 17H15.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'weight', 'payload', 'load capacity', 'mass', 'heavy', 'kilograms', 'kettlebell',
    'how much it weighs', 'max load', 'carrying capacity', 'tonnage', 'weigh', 'how heavy is it',
    'can i lift it', 'overloaded', 'how many tonnes', 'gym weight', 'lbs', 'pounds',
    'light or heavy', 'dumbbell', 'weight limit', 'too heavy', 'iron with handle',
  ],
  tr: [
    'ağırlık', 'yük kapasitesi', 'taşıma kapasitesi', 'tonaj', 'kilo', 'kaç kilo', 'ne kadar ağır',
    'yük limiti', 'azami yük', 'dambıl', 'gülle ağırlık', 'kilogram', 'kaldırma gücü',
    'istiap haddi', 'çok yüklersem ne olur', 'kaç ton taşır', 'tek başıma kaldırabilir miyim',
    'hafif mi ağır mı', 'tartı', 'sıklet', 'basküldeki değer', 'spor salonu demiri', 'halter',
    'yük taşıma sınırı', 'okka', 'taşıması zor mu', 'paketin kilosu', 'gram', 'aşırı yük',
    'en fazla kaç kilo',
  ],
};
