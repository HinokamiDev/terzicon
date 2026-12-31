import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Jellyfish', tr: 'Denizanası' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books'],
  words: {
    en: ['jelly', 'medusa', 'sea jelly'],
    tr: ['medüz', 'deniz anası', 'dokunaçlı'],
  },
};

/** Scalloped bell over waving tentacles. */
export function draw(p) {
  const end = round(22 - capInset(p));
  return {
    body: [
      'M12 2C17.6 2 21 6 21 11.4C21 13.6 19 14.4 17.6 13C16.4 14.4 14.8 14.4 13.8 13.2C12.8 14.2 11.2 14.2 10.2 13.2C9.2 14.4 7.6 14.4 6.4 13C5 14.4 3 13.6 3 11.4C3 6 6.4 2 12 2z',
    ],
    lines: [
      'M5.4 13C4.6 15 6.6 16.6 5.4 19',
      `M9.8 13C8.8 16 11 18 9.6 ${end}`,
      `M14.2 13C15.2 16 13 18 14.4 ${end}`,
      'M18.6 13C19.4 15 17.4 16.6 18.6 19',
    ],
    details: p.simple ? null : ['M7 9.2C7.4 7.4 8.6 6.4 10.2 6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'jellyfish', 'jelly', 'medusa', 'tentacles', 'jellyfish sting', 'invertebrate', 'beach hazard',
    'sea jelly', 'stung by a jellyfish', 'see through sea animal', 'floating bell',
    'glowing in the dark sea', 'box jellyfish', 'stings in the water', 'no bones',
    'drifts with the current', 'warning for swimmers', 'moon jelly', 'dangling strings',
    'umbrella shaped sea creature', 'transparent swimmer', 'mushroom in the sea', 'floating blob',
    'spongebob catches them', 'wobbly sea thing', 'glowing sea creature', 'trailing arms',
    'burns your skin',
  ],
  tr: [
    'denizanası', 'medüz', 'dokunaçlı canlı', 'deniz beni yaktı', 'denizanası çarpması',
    'şeffaf deniz canlısı', 'şemsiye gibi hayvan', 'plajda tehlike', 'omurgasız', 'deniz anası',
    'denizde yakan', 'denizanası yanığı', 'jöle gibi hayvan', 'suda süzülen', 'denizanası uyarısı',
    'kemiksiz canlı', 'bacağımı yaktı', 'sahilde denizanası', 'püskülleri sarkan',
    'mantar gibi deniz canlısı', 'saydam yüzen', 'şemsiye başlı ipli', 'değince yakan',
    'denizde yumuşak şey', 'marmarada çoğalan', 'çan biçimli', 'ışık saçan deniz canlısı',
    'sünger bob avı', 'ağa takılan jöle', 'kaygan şeffaf', 'aşağı sallanan kollar',
    'denize girilmez uyarısı',
  ],
};
