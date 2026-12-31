export const about = {
  name: { en: 'Harp', tr: 'Arp' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['lyre', 'string instrument', 'pedal harp'],
    tr: ['harp', 'çeng', 'lir', 'telli çalgı'],
  },
};

/** Column, curved neck and a sound box that leans, with strings between them. */
export function draw() {
  return {
    body: [
      'M2.6 22V4.4A2.4 2.4 0 0 1 5 2C10.4 2 10 7.4 14.2 7.4C16.6 7.4 16.8 4.6 19.4 4.6C21.8 4.6 22.8 7.4 21.2 9.4L11 22z',
    ],
    details: ['M8.4 5V21M12.2 8V18M16 8V13.6'],
    cutouts: ['M8.4 7V18.4M12.2 10.4V15.4M16 10V11.4'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'harp', 'string instrument', 'orchestra', 'classical music', 'harpist', 'angelic', 'lyre',
    'melody', 'cupid', 'symphony', 'strings', 'angel music', 'celtic harp', 'play the harp',
    'irish harp', 'heavenly music', 'angel plays it', 'guinness logo', 'many vertical strings',
    'triangular frame strings', 'plucked with fingers', 'ireland symbol', 'heaven instrument',
    'tall string instrument', 'pluck strings', 'fairy music',
  ],
  tr: [
    'arp', 'harp', 'telli çalgı', 'klasik müzik', 'orkestra', 'melek çalgısı', 'tel çekmek',
    'antik çalgı', 'çeng', 'melodi', 'senfoni', 'lir', 'arp çalmak', 'arpçı', 'büyük telli çalgı',
    'huzur veren müzik', 'cennette çalınan', 'meleklerin çaldığı', 'üçgen çerçeveli telli',
    'parmakla çekilen teller', 'dik duran büyük çalgı', 'irlanda sembolü', 'guinness logosu',
    'çok telli çalgı', 'otururken çalınan', 'telleri tek tek çekmek', 'peri masalı müziği',
    'dikey teller', 'uyku müziği', 'kavisli çerçeveli çalgı',
  ],
};
