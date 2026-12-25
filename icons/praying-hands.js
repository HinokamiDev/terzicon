import { mirrorPath } from '#draw';

export const about = {
  name: { en: 'Praying hands', tr: 'Dua eden eller' },
  topic: 'Games and culture',
  sectors: ['books', 'health'],
  words: { en: ['folded hands', 'prayer', 'please'], tr: ['dua', 'birleşen eller', 'lütfen'] },
};

/** Two flat hands, palm to palm, with the sleeves below. */
export function draw() {
  const cuff = 'M3.2 16.6L8.6 21.6L7.2 22.6L1.8 18z';
  return {
    body: [
      'M12 3C11.4 1.6 9 1.6 8.6 3.4L6.8 11.4L4.4 14.4L9.6 19.4L12 17.2L14.4 19.4L19.6 14.4L17.2 11.4L15.4 3.4C15 1.6 12.6 1.6 12 3z',
    ],
    details: ['M12 3V16.4'],
    cutouts: ['M12 1V18'],
    solid: [cuff, mirrorPath(cuff)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'folded hands', 'please', 'pray', 'prayer', 'thank you', 'thanks', 'gratitude', 'blessing',
    'namaste', 'worship', 'begging', 'hope', 'high five', 'palms together', 'bless you',
    'i beg you', 'faith', 'condolences', 'pray for us', 'hoping for a miracle', 'get well prayers',
    'two hands pressed together', 'sorry forgive me', 'amen', 'namaskar', 'much appreciated',
    'prayer request', 'fingers pointing up', 'god help me', 'thoughts and prayers', 'grateful',
  ],
  tr: [
    'dua', 'birleşen eller', 'dua eden eller', 'lütfen', 'rica ederim', 'yalvarıyorum', 'teşekkür',
    'minnettarım', 'şükür', 'avuç birleştirme', 'inşallah', 'saygı selamı', 'ibadet', 'dua et',
    'amin', 'allah razı olsun', 'başınız sağ olsun', 'niyaz', 'ne olur', 'inanç',
    'başıma kötü bir şey geldi', 'allah yardım etsin', 'iyileşsin diye dua',
    'avuçları yapıştırılmış eller', 'iki el yan yana', 'tövbe', 'yakarış', 'şükürler olsun',
    'hayırlısı olsun', 'çok teşekkür ederim', 'taziye', 'ricacıyım', 'manevi destek', 'dua köşesi',
  ],
};
